// Worker の /api/snapshots を読むストア。
// トークンは扱わない: 要求は src/auth の関数だけを通し、URL・トークンはログにも lastError にも出さない。

import { githubFetch, subscribeAuthState, workerFetch, type AuthState } from "../auth";
import { changedNodeKeys } from "../model/derive";
import { parseDataJson } from "../model/normalize";
import type { RepoSnapshot } from "../model/types";
import { notifications } from "../notify/store";
import { clearCache, loadCache, saveCache } from "./cache";
import { watch, type Watch } from "./signals";

export interface RepoState {
  /** 失敗しても前回の値を残す。失敗を「空」として扱わないため。 */
  snapshot: RepoSnapshot | null;
  /** snapshot の元になった本文の content_hash。一覧の値がこれと同じなら本文は取らない。 */
  contentHash: string | null;
  /** 内容が確かな時刻。同期が成功していれば checked_at、失敗中は最後に変わった時刻。 */
  lastSuccessAt: number | null;
  /** Worker がこのリポの確認を最後に試みた時刻。同期が止まると進まない。 */
  checkedAt: number | null;
  lastError: string | null;
}

export interface StoreState {
  /** 表示用。取得 1 周が終わった時にだけ丸ごと差し替わる。例外は partial の間。 */
  repos: Record<string, RepoState>;
  /**
   * 表示できる内容が無いところからの取得中。repos は一覧の全リポを持ち、本文が届いた順に埋まる。
   * snapshot も lastError も null のリポは読み込み中。画面はこの間、行を並べ替えない。
   */
  partial: boolean;
  /** 確かめた利用者のログイン名。確認前は null。 */
  user: string | null;
  /** 利用者の確認か一覧の取得に失敗した理由。このとき repos は前回の内容のまま。 */
  lastError: string | null;
  /** 取得 1 周の進み。done は取得を終えた数（成功・失敗）、total は一覧の数。 */
  progress: { done: number; total: number };
  refreshing: boolean;
  /** repos がまだ前回の保存値のとき true。1 周終わると false。 */
  fromCache: boolean;
  /** repos のうち最も古い checkedAt。ブラウザが読んだ時刻ではない（同期の停滞が隠れるため）。 */
  lastSyncAt: number | null;
  /** checkedAt がこれより古ければ同期が止まっている。Worker が全体のリポジトリ数から決める。未取得は null。 */
  staleAfterMs: number | null;
  /** repos のうち直近の取得に失敗したリポ（前回の内容は repos に残る）。 */
  failed: string[];
  /** 直近の差し替えで新規になった・状態が変わったノードの nodeKey（derive.ts）。 */
  changed: string[];
}

/** 合図が届かない間の取得の間隔。 */
export const POLL_INTERVAL_MS = 60_000;
/** 合図が届く間の間隔。内容が変わらなくても checked_at は進むので、定期の取得は残す。 */
export const CONNECTED_POLL_INTERVAL_MS = 5 * 60_000;
export const MAX_CONCURRENCY = 4;

/** 一覧の 1 件。 */
interface Listed {
  repo: string;
  content_hash: string | null;
  changed_at: number | null;
  checked_at: number;
  last_error: string | null;
}

// 保存値のユーザー。ログインのたびに /user で確かめ、違えば消す。null は保存値なし。
let owner: string | null = null;
let verified = false;
// ユーザー切替・ログアウトのたびに進める。古い周が新しい状態へ書き込むのを防ぐ。
let epoch = 0;
// 読めなかった本文。同じ内容は取り直さない。保存しないのは、読み込み直したらパーサが新しいかもしれないため。
const unreadable = new Map<string, { hash: string; reason: string }>();

const cache = loadCache();
if (cache) owner = cache.login;

function emptyState(): StoreState {
  return {
    repos: {},
    partial: false,
    user: null,
    lastError: null,
    progress: { done: 0, total: 0 },
    refreshing: false,
    fromCache: false,
    lastSyncAt: null,
    staleAfterMs: null,
    failed: [],
    changed: [],
  };
}

let state: StoreState = cache
  ? { ...emptyState(), repos: cache.repos, fromCache: true, lastSyncAt: cache.syncedAt, failed: failedOf(cache.repos) }
  : emptyState();
const listeners = new Set<() => void>();

let started = false;
let auth: AuthState = "signed-out";
let unsubscribeAuth: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let running: Promise<void> | null = null;
/** 実行中の周が読んだ後の変化かもしれないので、終わったらもう 1 周する。 */
let again = false;
/** 最後の周が終わった時刻。 */
let readAt = 0;
let signals: Watch | null = null;

export function getStoreState(): StoreState {
  return state;
}

export function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function setState(patch: Partial<StoreState>) {
  state = { ...state, ...patch };
  for (const l of [...listeners]) l();
}

function failedOf(repos: Record<string, RepoState>): string[] {
  return Object.keys(repos).filter((n) => repos[n].lastError !== null).sort();
}

/** 保存値も表示も捨てる。前のユーザーの内容を残さない。 */
function reset() {
  epoch++;
  owner = null;
  verified = false;
  unreadable.clear();
  clearCache();
  setState(emptyState());
}

/** 取得 1 周の結果を表示用へ 1 回だけ入れる。 */
function commit(repos: Record<string, RepoState>, staleAfterMs: number | null) {
  const snaps = (r: Record<string, RepoState>) => Object.fromEntries(Object.entries(r).map(([n, v]) => [n, v.snapshot]));
  const checked = Object.values(repos).flatMap((r) => r.checkedAt ?? []);
  const lastSyncAt = checked.length ? Math.min(...checked) : null;
  const before = snaps(state.repos);
  const after = snaps(repos);
  setState({
    repos,
    partial: false,
    lastError: null,
    fromCache: false,
    lastSyncAt,
    staleAfterMs,
    failed: failedOf(repos),
    changed: changedNodeKeys(before, after),
  });
  notifications.ingest(before, after);
  if (owner !== null) saveCache({ login: owner, syncedAt: lastSyncAt, repos });
}

/** 一覧まで読めなかった周。内容は残し、どのリポも古いかもしれないことを示す。 */
function fail(reason: string) {
  const repos = Object.fromEntries(Object.entries(state.repos).map(([n, v]) => [n, { ...v, lastError: reason }]));
  setState({ repos, partial: false, lastError: reason, failed: failedOf(repos) });
}

const reasonOf = (e: unknown) => (e instanceof Error ? e.message : "fetch failed");

const visible = () => typeof document === "undefined" || document.visibilityState !== "hidden";
const active = () => started && auth === "signed-in" && visible();

// ---------------------------------------------------------------- 要求

async function ok(response: Promise<Response>): Promise<Response> {
  const res = await response;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

const read = (path: string) => ok(workerFetch(path, { cache: "no-store" }));

/** 今のトークンのユーザーを確かめる。保存値が別人のものなら捨てて true を返す。 */
async function verifyUser(): Promise<boolean> {
  if (verified) return false;
  const mine = epoch;
  const res = await ok(githubFetch("/user", { headers: { accept: "application/vnd.github+json" }, cache: "no-store" }));
  const { login } = (await res.json()) as { login?: unknown };
  if (typeof login !== "string") throw new Error("invalid response");
  // 待つ間にログアウトしていたら、消した後へ書き戻さない。
  if (mine !== epoch) return false;
  const switched = owner !== null && owner !== login;
  if (switched) reset();
  owner = login;
  verified = true;
  setState({ user: login });
  return switched;
}

async function readList(): Promise<{ list: Listed[]; staleAfterMs: number | null }> {
  const body = (await (await read("/snapshots")).json()) as { snapshots?: unknown; stale_after_ms?: unknown };
  if (!Array.isArray(body?.snapshots)) throw new Error("invalid response");
  const staleAfterMs = typeof body.stale_after_ms === "number" ? body.stale_after_ms : null;
  return { list: body.snapshots as Listed[], staleAfterMs };
}

async function readRepo(item: Listed, prev: RepoState | undefined): Promise<RepoState> {
  const { repo, content_hash: hash, last_error } = item;
  // checked_at は Worker 側の事実なので、本文を読めなくても進める。
  const kept = { ...(prev ?? { snapshot: null, contentHash: null, lastSuccessAt: null, lastError: null }), checkedAt: item.checked_at };
  let { snapshot, contentHash } = kept;
  if (hash !== null && hash !== contentHash) {
    const known = unreadable.get(repo);
    if (known?.hash === hash) return { ...kept, lastError: known.reason };
    try {
      const path = repo.split("/").map(encodeURIComponent).join("/");
      const text = await (await read(`/snapshots/${path}`)).text();
      const parsed = parseDataJson(text, { repo, fetchedAt: Date.now() });
      if (!parsed.ok) {
        const reason = `data.json: ${parsed.reason}`;
        unreadable.set(repo, { hash, reason });
        return { ...kept, lastError: reason };
      }
      snapshot = parsed.snapshot;
      contentHash = hash;
    } catch (e) {
      return { ...kept, lastError: reasonOf(e) };
    }
  }
  // checked_at は失敗した確認でも進む。失敗中に内容が確かなのは最後に変わった時刻まで。
  const lastSuccessAt = last_error !== null ? item.changed_at : item.checked_at;
  return { snapshot, contentHash, lastSuccessAt, checkedAt: item.checked_at, lastError: last_error };
}

/** 本文がまだ届いていないリポ。 */
const pending = (item: Listed): RepoState => ({ snapshot: null, contentHash: null, lastSuccessAt: null, checkedAt: item.checked_at, lastError: null });

/** 一覧の全リポを読む。途中で止められた（非表示・ログアウト）なら null。 */
async function readRepos(list: Listed[], mine: number): Promise<Record<string, RepoState> | null> {
  if (mine !== epoch) return null;
  const queue = [...list];
  const repos: Record<string, RepoState> = {};
  let done = 0;
  // 出せる内容が無ければ、本文を待たずに一覧のリポを出し、届いた順に埋める。
  const partial = list.length > 0 && (state.partial || Object.keys(state.repos).length === 0);
  setState({
    progress: { done, total: list.length },
    ...(partial && { partial, repos: Object.fromEntries(list.map((i) => [i.repo, state.repos[i.repo] ?? pending(i)])) }),
  });
  const worker = async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
      if (!active() || mine !== epoch) return;
      const read = await readRepo(item, state.repos[item.repo]);
      // 待つ間にログアウトしていたら、表示へ書き戻さない。
      if (mine !== epoch) return;
      repos[item.repo] = read;
      const shown = partial ? { ...state.repos, [item.repo]: read } : null;
      setState({ progress: { done: ++done, total: list.length }, ...(shown && { repos: shown, failed: failedOf(shown) }) });
    }
  };
  await Promise.all(Array.from({ length: Math.min(MAX_CONCURRENCY, list.length) }, worker));
  return done === list.length && mine === epoch ? repos : null;
}

// ---------------------------------------------------------------- 周期

/** 1 周読む。利用者が保存値と違うと分かって読み直しが要るなら true。 */
async function readOnce(): Promise<boolean> {
  const mine = epoch;
  // 利用者の確認は一覧と並べて進め、差し替えと保存の前に待つ。
  const checking = verifyUser();
  // 一覧が先に失敗しても、未処理の失敗にしない。
  checking.catch(() => {});
  const { list, staleAfterMs } = await readList().catch(async (e) => {
    // 利用者の入れ替わりは、理由を出す前に片付ける。後で捨てると理由ごと消える。
    if (await checking.catch(() => false)) return { list: null, staleAfterMs: null };
    throw e;
  });
  if (list === null) return true;
  const repos = await readRepos(list, mine);
  if (await checking) return true;
  if (repos && mine === epoch) commit(repos, staleAfterMs);
  return false;
}

async function runCycle() {
  setState({ refreshing: true });
  try {
    while (await readOnce()) setState({ refreshing: true });
  } catch (e) {
    // ログアウトや再ログイン待ちで落ちた要求は、取得の失敗として出さない。
    if (active()) fail(reasonOf(e));
  } finally {
    setState({ refreshing: false });
  }
}

function cycle(): Promise<void> {
  if (!active()) return Promise.resolve();
  if (timer) clearTimeout(timer);
  timer = null;
  running ??= runCycle().finally(() => {
    running = null;
    readAt = Date.now();
    if (again && active()) {
      again = false;
      void cycle();
    } else schedule();
  });
  return running;
}

/** 今より後の内容を読む。 */
function refresh() {
  if (running) again = true;
  else void cycle();
}

/** 次の周を、最後の周からの間隔で予約する。 */
function schedule() {
  if (timer) clearTimeout(timer);
  timer = null;
  if (!active() || running) return;
  const interval = signals?.connected ? CONNECTED_POLL_INTERVAL_MS : POLL_INTERVAL_MS;
  timer = setTimeout(() => void cycle(), Math.max(0, readAt + interval - Date.now()));
}

/** 合図の接続は、表示中でログインしている間だけ持つ。 */
function listen() {
  if (active()) signals ??= watch(refresh, schedule);
  else {
    again = false;
    signals?.close();
    signals = null;
  }
}

function onVisibility() {
  listen();
  if (visible()) void cycle();
  else schedule();
}

function onAuth(next: AuthState) {
  auth = next;
  listen();
  if (next === "signed-in") void cycle();
  else {
    // 次に signed-in になるトークンが同じユーザーとは限らない。確かめ直す。
    verified = false;
    if (next === "signed-out") reset();
    schedule();
  }
}

// ---------------------------------------------------------------- 公開

export function start() {
  if (started) return;
  started = true;
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibility);
  unsubscribeAuth = subscribeAuthState(onAuth);
}

export function stop() {
  if (!started) return;
  started = false;
  unsubscribeAuth?.();
  unsubscribeAuth = null;
  if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibility);
  listen();
  schedule();
}

/** 今すぐ取得する。 */
export function refreshNow(): Promise<void> {
  return cycle();
}

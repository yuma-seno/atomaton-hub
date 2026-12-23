def sub(p, old, new, n=1):
    s = open(p).read()
    assert s.count(old) == n, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
def cut(p, start, end, new):
    s = open(p).read()
    a = s.index(start); b = s.index(end) if end else len(s)
    open(p,'w').write(s[:a]+new+s[b:])

old=open('src/data/store.ts').read()
open('src/data/store.ts','w').write('''// Worker の /api/snapshots を読むストア。
// トークンは扱わない: 要求は src/auth の関数だけを通し、URL・トークンはログにも lastError にも出さない。

import { githubFetch, subscribeAuthState, workerFetch, type AuthState } from "../auth";
import { changedNodeKeys } from "../model/derive";
import { parseDataJson } from "../model/normalize";
import type { RepoSnapshot } from "../model/types";
import { notifications } from "../notify/store";
import { clearCache, loadCache, saveCache } from "./cache";

export interface RepoState {
  /** 失敗しても前回の値を残す。失敗を「空」として扱わないため。 */
  snapshot: RepoSnapshot | null;
  /** snapshot の元になった本文の content_hash。一覧の値がこれと同じなら本文は取らない。 */
  contentHash: string | null;
  lastSuccessAt: number | null;
  lastError: string | null;
}

export interface StoreState {
  /** 表示用。取得 1 周が終わった時にだけ丸ごと差し替わる（途中のリポの到着では変わらない）。 */
  repos: Record<string, RepoState>;
  /** 利用者の確認か一覧の取得に失敗した理由。このとき repos は前回の内容のまま。 */
  lastError: string | null;
  /** 取得 1 周の進み。done は取得を終えた数（成功・失敗）、total は一覧の数。 */
  progress: { done: number; total: number };
  refreshing: boolean;
  /** repos がまだ前回の保存値のとき true。1 周終わると false。 */
  fromCache: boolean;
  /** repos を最後に差し替えた（キャッシュ由来ならその保存時の）時刻。 */
  lastSyncAt: number | null;
  /** repos のうち直近の取得に失敗したリポ（前回の内容は repos に残る）。 */
  failed: string[];
  /** 直近の差し替えで新規になった・状態が変わったノードの nodeKey（derive.ts）。 */
  changed: string[];
}

export const POLL_INTERVAL_MS = 60_000;
export const MAX_CONCURRENCY = 4;

/** 一覧の 1 件。 */
interface Listed {
  repo: string;
  content_hash: string | null;
  changed_at: number | null;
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
    lastError: null,
    progress: { done: 0, total: 0 },
    refreshing: false,
    fromCache: false,
    lastSyncAt: null,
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
function commit(repos: Record<string, RepoState>) {
  const snaps = (r: Record<string, RepoState>) => Object.fromEntries(Object.entries(r).map(([n, v]) => [n, v.snapshot]));
  const now = Date.now();
  const before = snaps(state.repos);
  const after = snaps(repos);
  setState({
    repos,
    lastError: null,
    fromCache: false,
    lastSyncAt: now,
    failed: failedOf(repos),
    changed: changedNodeKeys(before, after),
  });
  notifications.ingest(before, after);
  if (owner !== null) saveCache({ login: owner, syncedAt: now, repos });
}

/** 一覧まで読めなかった周。内容は残し、どのリポも古いかもしれないことを示す。 */
function fail(reason: string) {
  const repos = Object.fromEntries(Object.entries(state.repos).map(([n, v]) => [n, { ...v, lastError: reason }]));
  setState({ repos, lastError: reason, failed: failedOf(repos) });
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

/** 今のトークンのユーザーを確かめる。保存値が別人のものなら捨てる。 */
async function verifyUser() {
  if (verified) return;
  const res = await ok(githubFetch("/user", { headers: { accept: "application/vnd.github+json" }, cache: "no-store" }));
  const { login } = (await res.json()) as { login?: unknown };
  if (typeof login !== "string") throw new Error("invalid response");
  if (owner !== null && owner !== login) reset();
  owner = login;
  verified = true;
}

async function readList(): Promise<Listed[]> {
  const body = (await (await read("/snapshots")).json()) as { snapshots?: unknown };
  if (!Array.isArray(body?.snapshots)) throw new Error("invalid response");
  return body.snapshots as Listed[];
}

async function readRepo(item: Listed, prev: RepoState | undefined): Promise<RepoState> {
  const { repo, content_hash: hash, last_error } = item;
  const kept = prev ?? { snapshot: null, contentHash: null, lastSuccessAt: null, lastError: null };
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
  // Worker の同期が失敗している間、内容が確かなのは最後に変わった時刻まで。
  const lastSuccessAt = last_error !== null ? item.changed_at : hash !== null ? Date.now() : kept.lastSuccessAt;
  return { snapshot, contentHash, lastSuccessAt, lastError: last_error };
}

/** 一覧の全リポを読む。途中で止められた（非表示・ログアウト）なら null。 */
async function readRepos(list: Listed[], mine: number): Promise<Record<string, RepoState> | null> {
  const queue = [...list];
  const repos: Record<string, RepoState> = {};
  let done = 0;
  setState({ progress: { done, total: list.length } });
  const worker = async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
      if (!active() || mine !== epoch) return;
      repos[item.repo] = await readRepo(item, state.repos[item.repo]);
      setState({ progress: { done: ++done, total: list.length } });
    }
  };
  await Promise.all(Array.from({ length: Math.min(MAX_CONCURRENCY, list.length) }, worker));
  return done === list.length && mine === epoch ? repos : null;
}

// ---------------------------------------------------------------- 周期

async function runCycle() {
  setState({ refreshing: true });
  try {
    await verifyUser();
    const mine = epoch;
    const repos = await readRepos(await readList(), mine);
    if (repos) commit(repos);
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
    schedule();
  });
  return running;
}

function schedule() {
  if (timer) clearTimeout(timer);
  timer = null;
  if (!active() || running) return;
  timer = setTimeout(() => void cycle(), POLL_INTERVAL_MS);
}

''' + old[old.index('function onVisibility() {'):].replace('/** 今すぐ取得する。レート制限の待機中は何もしない。 */','/** 今すぐ取得する。 */'))

p='src/data/cache.ts'
sub(p,'"hub.cache.v1";\nconst VERSION = 1;','"hub.cache.v1";\nconst VERSION = 2;')
sub(p,'    lastSuccessAt: typeof','    contentHash: typeof v.contentHash === "string" ? v.contentHash : null,\n    lastSuccessAt: typeof')
sub(p,'    excluded: v.excluded === true,\n','')

p='src/data/README.md'
sub(p,'データ取得（リポジトリ発見・data.json / index.html の取得とポーリング）。','データ取得。Worker の `/api/snapshots` を 60 秒ごとに読み、`content_hash` が変わったリポジトリだけ本文（`data.json`）を取る。')

p='src/model/types.ts'
sub(p,'  source: "data.json" | "index.html";','  source: "data.json";')
sub(p,'// epoch ms（index.html の data-updated）','// epoch ms')
sub(p,'agentLive: boolean; // .agent.live','agentLive: boolean; // エージェントが作業中')

p='src/auth/index.ts'
cut(p,'// ---- GitHub API ----',None,'''// ---- トークン付きの要求 ----

// 401 は 1 回だけ更新して再送する。宛先の制限は呼ぶ側の 2 つの関数が持つ。
async function authorized(url: URL | string, init: RequestInit): Promise<Response> {
  const send = (token: string) => {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${token}`);
    return fetch(url, { ...init, headers });
  };

  const tokens = await currentTokens();
  const res = await send(tokens.access_token);
  if (res.status !== 401) return res;
  const renewed = await refresh(tokens.access_token);
  return send(renewed.access_token);
}

export async function githubFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const url = new URL(path, GITHUB_API);
  // トークンを api.github.com 以外へ送らない。
  if (url.origin !== GITHUB_API) throw new Error("githubFetch only reaches api.github.com");
  return authorized(url, init);
}

/** Worker の API への要求。path は API の根からの "/..."。 */
export async function workerFetch(path: string, init: RequestInit = {}): Promise<Response> {
  // "//host" や URL を通すと、API の根が空の設定でトークンが他のホストへ出る。
  if (!/^\\/(?![\\/\\\\])/.test(path)) throw new Error("workerFetch only reaches the Worker API");
  return authorized(apiBase() + path, init);
}
''')
sub(p,'// 公開 API は githubFetch・startLogin','// 公開 API は githubFetch・workerFetch・startLogin')

p='src/ui/App.tsx'
sub(p,'Object.entries(state.repos).filter(([, e]) => !e.excluded);','Object.entries(state.repos);')
sub(p,'entries.length === 0 && (state.refreshing || state.discovering);','entries.length === 0 && state.refreshing;')
sub(p,'now={now} rateLimitedUntil={state.rateLimitedUntil} />','lastError={state.lastError} />')
sub(p,'          ) : entries.length === 0 ? (\n','          ) : entries.length === 0 && state.lastError !== null ? null : entries.length === 0 ? (\n')

p='src/ui/Panels.tsx'
cut(p,'/** 認証切れとレート制限だけ。','/** キャッシュが無い読み込み中。','''/** 認証切れと一覧の取得失敗。リポ 1 つの取得失敗はここに積まず、ヘッダーの ⚠ 1 つにまとめる。 */
export function Banners(props: { auth: AuthState; onLogin: () => void; lastError: string | null }) {
  return (
    <div class="banners">
      {props.auth === "reauth-required" ? (
        <div class="banner warn" role="alert">
          <span>Your sign-in has expired. The data on screen is unchanged.</span>
          <button type="button" onClick={props.onLogin}>Sign in again</button>
        </div>
      ) : null}
      {props.lastError !== null ? (
        <div class="banner warn" role="status">
          Could not load the latest data ({props.lastError}). Retrying.
        </div>
      ) : null}
    </div>
  );
}

''')
sub(p,'branch appear here.</p>','branch appear here after the next sync, which can take 30 minutes.</p>')

p='src/ui/README.md'
sub(p,'取得失敗はバナーを積まず、メニューの「Fetch status」とリポ見出しの注記に出す。','リポ 1 つの取得失敗はバナーを積まず、メニューの「Fetch status」とリポ見出しの注記に出す。一覧（または利用者の確認）の失敗だけは理由をバナーに出す。')

p='src/model/normalize.ts'
s=open(p).read()
head=s[:s.index('const STATES')]
head=head.replace('''/**
 * 取り込みの結果。失敗は reason で判別できる。呼び出し側は
 * data.json が "no-version" / "unsupported-version" なら index.html に
 * フォールバックし、どちらも失敗なら「取得失敗」として扱う。
 */''','/** 取り込みの結果。失敗は reason で判別できる。 */').replace('''export type NormalizeFailure =
  | "invalid-json"
  | "no-version"
  | "unsupported-version"
  | "invalid-shape"
  | "not-dashboard";''','export type NormalizeFailure = "invalid-json" | "unsupported-version" | "invalid-shape";')
body='''const STATES: readonly State[] = ["needs", "running", "open", "done"];
const SCHEMA_VERSION = 2;
const MAX_DEPTH = 64;

const fail = (reason: NormalizeFailure, message: string): NormalizeResult => ({ ok: false, reason, message });

/** 形の違いを見つけた時点で取り込み全体をやめる。一部だけの木は、消えた仕事と区別できない。 */
class Invalid extends Error {}
function check(cond: unknown, message: string): asserts cond {
  if (!cond) throw new Invalid(message);
}

/** atomaton の data.json（schemaVersion 2）を取り込む。repo と fetchedAt は context が正。 */
export function parseDataJson(text: string, context: NormalizeContext): NormalizeResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail("invalid-json", "data.json is not valid JSON");
  }
  if (!isRecord(raw)) return fail("invalid-shape", "data.json is not an object");
  if (raw.schemaVersion !== SCHEMA_VERSION) return fail("unsupported-version", "data.json schemaVersion is not 2");
  try {
    const roots = readRoots(raw.issues, raw.unlinkedPrs);
    return { ok: true, snapshot: { version: 1, repo: context.repo, source: "data.json", fetchedAt: context.fetchedAt, roots } };
  } catch (e) {
    if (e instanceof Invalid) return fail("invalid-shape", e.message);
    throw e;
  }
}

function readRoots(issues: unknown, unlinkedPrs: unknown): Node[] {
  // 複数の issue に紐づく PR は、紐づくすべての issue の下に載っている。画面は番号が一意である前提なので 1 か所に置く。
  const hosts = new Map<unknown, unknown[]>();
  const collect = (list: unknown, depth: number) => {
    check(depth <= MAX_DEPTH, "tree is too deep");
    check(Array.isArray(list), "issues must be an array");
    for (const issue of list) {
      check(isRecord(issue) && Array.isArray(issue.prs), "issue.prs must be an array");
      for (const pr of issue.prs) {
        check(isRecord(pr), "pull request is not an object");
        hosts.set(pr.number, [...(hosts.get(pr.number) ?? []), issue.number]);
      }
      collect(issue.children, depth + 1);
    }
  };
  collect(issues, 0);
  check(Array.isArray(unlinkedPrs), "unlinkedPrs must be an array");

  /** PR が名指しする順で最初の、実際に載せている issue。 */
  const home = (pr: Record<string, unknown>) => {
    const on = hosts.get(pr.number)!;
    return (Array.isArray(pr.issues) ? pr.issues.find((n) => on.includes(n)) : undefined) ?? on[0];
  };
  const issueNode = (issue: any): Node => ({
    ...node("issue", issue, issue.state),
    children: [
      ...issue.prs.filter((pr: any) => home(pr) === issue.number).map((pr: any) => node("pr", pr, pr.turnState)),
      ...issue.children.map(issueNode),
    ],
  });
  return [...(issues as unknown[]).map(issueNode), ...unlinkedPrs.map((pr) => node("pr", pr, isRecord(pr) ? pr.turnState : undefined))];
}

/** 子を持たない Node にする。 */
function node(kind: Node["kind"], raw: unknown, state: unknown): Node {
  check(isRecord(raw), "node is not an object");
  const { number, title, updatedAt, author, agent, commenters } = raw;
  check(Number.isSafeInteger(number) && (number as number) > 0, "number must be a positive integer");
  check(typeof title === "string", "title must be a string");
  check(STATES.includes(state as State), "state is not a known state");
  const time = typeof updatedAt === "string" ? Date.parse(updatedAt) : NaN;
  check(Number.isFinite(time), "updatedAt must be a date string");
  check(agent === undefined || agent === null || typeof agent === "string", "agent must be a string");
  check(Array.isArray(commenters), "commenters must be an array");
  return {
    kind,
    number: number as number,
    title,
    state: state as State,
    updatedAt: time,
    author: author === undefined || author === null ? null : login(author),
    agent: agent ?? null,
    agentLive: state === "running",
    commenters: commenters.map(login),
    children: [],
  };
}

function login(person: unknown): string {
  check(isRecord(person) && typeof person.login === "string", "a person must have a login");
  return person.login;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
'''
open(p,'w').write(head+body)

p='src/model/normalize.test.ts'
sub(p,'''  it("takes an issue's own state''','''  it("keeps a pull request whose first linked issue is not in the tree", () => {
    const doc = JSON.parse(json);
    for (const pr of [doc.issues[0].prs[0], doc.issues[0].children[0].prs[0]]) pr.issues = [99, 1];
    const roots = snapshotOf(JSON.stringify(doc)).roots;
    expect(all(roots).filter((n) => n.number === 20)).toHaveLength(1);
    expect(numbers(roots[0].children)).toContain(20);
  });

  it("takes an issue's own state''')

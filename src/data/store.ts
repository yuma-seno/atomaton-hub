// 発見（installations → リポ一覧）と取得（data.json / index.html）のストア。
// トークンは扱わない: GitHub への要求は githubFetch だけを通し、URL・トークンはログにも lastError にも出さない。

import { githubFetch, subscribeAuthState, type AuthState } from "../auth";
import { parseDataJson, parseIndexHtml, type NormalizeResult } from "../model/normalize";
import type { RepoSnapshot } from "../model/types";

export interface RepoState {
  /** 失敗しても前回の値を残す。失敗を「空」として扱わないため。 */
  snapshot: RepoSnapshot | null;
  lastSuccessAt: number | null;
  lastError: string | null;
  /** dashboard ブランチが無い（404）。次回の発見で再確認する。 */
  excluded: boolean;
}

export interface StoreState {
  discovering: boolean;
  repos: Record<string, RepoState>;
  rateLimitedUntil: number | null;
}

export const POLL_INTERVAL_MS = 60_000;
export const DISCOVERY_INTERVAL_MS = 30 * 60_000;
export const MAX_CONCURRENCY = 4;

const BRANCH = "atomaton-dashboard";
const RAW = { accept: "application/vnd.github.raw+json" };

class RateLimited extends Error {
  constructor(readonly until: number) {
    super("rate limited");
  }
}
class NotFound extends Error {}

let state: StoreState = { discovering: false, repos: {}, rateLimitedUntil: null };
const listeners = new Set<() => void>();
// リポごとの ETag。どのファイルの ETag かを持つ（別ファイルへ If-None-Match を送らないため）。
const etags = new Map<string, { source: "data.json" | "index.html"; etag: string }>();

let started = false;
let auth: AuthState = "signed-out";
let unsubscribeAuth: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let running: Promise<void> | null = null;
let lastDiscoveryAt: number | null = null;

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

function patchRepo(name: string, patch: Partial<RepoState>) {
  const cur = state.repos[name];
  if (!cur) return;
  setState({ repos: { ...state.repos, [name]: { ...cur, ...patch } } });
}

const visible = () => typeof document === "undefined" || document.visibilityState !== "hidden";
const active = () => started && auth === "signed-in" && visible();

// ---------------------------------------------------------------- 要求

/** 403/429 のうちレート制限と読めるものは待ち時間を持つ例外にする。 */
function rateLimitUntil(res: Response): number | null {
  if (res.status !== 403 && res.status !== 429) return null;
  const retryAfter = Number(res.headers.get("retry-after"));
  if (res.headers.get("retry-after") && Number.isFinite(retryAfter)) return Date.now() + retryAfter * 1000;
  const reset = Number(res.headers.get("x-ratelimit-reset"));
  if (res.headers.get("x-ratelimit-reset") && Number.isFinite(reset)) return reset * 1000;
  return res.status === 429 ? Date.now() + POLL_INTERVAL_MS : null;
}

async function api(path: string, init: RequestInit = {}): Promise<Response> {
  const res = await githubFetch(path, { ...init, cache: "no-store" });
  const until = rateLimitUntil(res);
  if (until !== null) throw new RateLimited(until);
  return res;
}

async function getJson<T>(path: string): Promise<{ body: T; next: string | null }> {
  const res = await api(path, { headers: { accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const link = res.headers.get("link")?.match(/<([^>]+)>;\s*rel="next"/);
  return { body: (await res.json()) as T, next: link ? link[1] : null };
}

async function pages<T>(first: string, pick: (body: any) => T[]): Promise<T[]> {
  const out: T[] = [];
  let next: string | null = first;
  while (next) {
    const page: { body: unknown; next: string | null } = await getJson(next);
    out.push(...pick(page.body));
    next = page.next;
  }
  return out;
}

// ---------------------------------------------------------------- 発見

async function discover() {
  setState({ discovering: true });
  try {
    const installations = await pages<{ id: number }>("/user/installations?per_page=100", (b) => b.installations ?? []);
    const names = new Set<string>();
    for (const inst of installations) {
      const repos = await pages<{ full_name: string }>(
        `/user/installations/${inst.id}/repositories?per_page=100`,
        (b) => b.repositories ?? [],
      );
      for (const r of repos) names.add(r.full_name);
    }
    const repos: Record<string, RepoState> = {};
    for (const name of names) {
      // 除外は解除して再確認させる。
      const prev = state.repos[name];
      repos[name] = prev ? { ...prev, excluded: false } : { snapshot: null, lastSuccessAt: null, lastError: null, excluded: false };
    }
    for (const name of etags.keys()) if (!names.has(name)) etags.delete(name);
    lastDiscoveryAt = Date.now();
    setState({ repos });
  } catch (e) {
    if (e instanceof RateLimited) throw e;
    // 失敗したら前回の一覧を保ち、次の周期で再試行する。
  } finally {
    setState({ discovering: false });
  }
}

// ---------------------------------------------------------------- 取得

type Source = "data.json" | "index.html";

async function readFile(repo: string, file: Source, etag: string | null) {
  const path = `/repos/${repo.split("/").map(encodeURIComponent).join("/")}/contents/${file}?ref=${BRANCH}`;
  const headers: Record<string, string> = { ...RAW };
  if (etag) headers["if-none-match"] = etag;
  const res = await api(path, { headers });
  if (res.status === 304) return { notModified: true as const };
  if (res.status === 404) throw new NotFound();
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return { notModified: false as const, text: await res.text(), etag: res.headers.get("etag") };
}

async function fetchRepo(repo: string) {
  const known = etags.get(repo);
  const ctx = () => ({ repo, fetchedAt: Date.now() });
  const sources: Source[] = ["data.json", "index.html"];
  let missing = 0;
  let failure = "invalid dashboard data";

  for (const file of sources) {
    const etag = known?.source === file && state.repos[repo]?.snapshot ? known.etag : null;
    let r;
    try {
      r = await readFile(repo, file, etag);
    } catch (e) {
      if (e instanceof NotFound) {
        missing++;
        continue;
      }
      throw e;
    }
    if (r.notModified) {
      patchRepo(repo, { lastSuccessAt: Date.now(), lastError: null });
      return;
    }
    const parsed: NormalizeResult = file === "data.json" ? parseDataJson(r.text, ctx()) : parseIndexHtml(r.text, ctx());
    if (!parsed.ok) {
      failure = `${file}: ${parsed.reason}`;
      continue;
    }
    if (r.etag) etags.set(repo, { source: file, etag: r.etag });
    else etags.delete(repo);
    patchRepo(repo, { snapshot: parsed.snapshot, lastSuccessAt: Date.now(), lastError: null });
    return;
  }
  if (missing === sources.length) {
    etags.delete(repo);
    patchRepo(repo, { excluded: true, lastError: null });
    return;
  }
  throw new Error(failure);
}

async function pool(names: string[]) {
  const queue = [...names];
  const worker = async () => {
    for (let name = queue.shift(); name !== undefined; name = queue.shift()) {
      if (!active() || state.rateLimitedUntil !== null) return;
      try {
        await fetchRepo(name);
      } catch (e) {
        if (e instanceof RateLimited) {
          setState({ rateLimitedUntil: e.until });
          return;
        }
        patchRepo(name, { lastError: e instanceof Error ? e.message : "fetch failed" });
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(MAX_CONCURRENCY, names.length) }, worker));
}

// ---------------------------------------------------------------- 周期

async function runCycle() {
  if (state.rateLimitedUntil !== null && state.rateLimitedUntil <= Date.now()) setState({ rateLimitedUntil: null });
  if (state.rateLimitedUntil !== null) return;
  try {
    if (lastDiscoveryAt === null || Date.now() - lastDiscoveryAt >= DISCOVERY_INTERVAL_MS) await discover();
    const names = Object.keys(state.repos).filter((n) => !state.repos[n].excluded);
    await pool(names);
  } catch (e) {
    if (e instanceof RateLimited) setState({ rateLimitedUntil: e.until });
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
  const wait = state.rateLimitedUntil === null ? 0 : state.rateLimitedUntil - Date.now();
  timer = setTimeout(() => void cycle(), Math.max(POLL_INTERVAL_MS, wait));
}

function onVisibility() {
  if (visible()) void cycle();
  else schedule();
}

function onAuth(next: AuthState) {
  auth = next;
  if (next === "signed-in") void cycle();
  else schedule();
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
  schedule();
}

/** 今すぐ取得する。レート制限の待機中は何もしない。 */
export function refreshNow(): Promise<void> {
  return cycle();
}

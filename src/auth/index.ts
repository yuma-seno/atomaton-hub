// 公開 API は githubFetch・workerFetch・workerSocket・startLogin・completeLogin・logout・subscribeAuthState だけ。
// トークンを返す関数は作らない: 呼び出し側がログや画面に出す経路を型の上で断つため。
// 更新トークンは 1 回限りなので、更新は必ず Web Lock の中で保存値を読み直してから行う。

import type { AppConfig } from "../model/types";

const STORAGE_KEY = "hub.auth.v1";
const PENDING_KEY = "hub.auth.pending";
const LOCK_NAME = "hub-auth-refresh";
const GITHUB_API = "https://api.github.com";
const REFRESH_MARGIN_MS = 5 * 60 * 1000;

export type AuthState = "signed-in" | "signed-out" | "reauth-required";

interface Tokens {
  access_token: string;
  expires_at: number;
  refresh_token: string;
  refresh_token_expires_at: number;
}

const apiBase = () => ((import.meta.env?.VITE_API_BASE as string | undefined) ?? "/api").replace(/\/+$/, "");

function readTokens(): Tokens | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return asTokens(JSON.parse(raw));
  } catch {
    return null;
  }
}

function asTokens(v: any): Tokens {
  if (
    typeof v?.access_token !== "string" || typeof v?.refresh_token !== "string" ||
    typeof v?.expires_at !== "number" || typeof v?.refresh_token_expires_at !== "number"
  ) {
    throw new Error("invalid token response");
  }
  return {
    access_token: v.access_token,
    expires_at: v.expires_at,
    refresh_token: v.refresh_token,
    refresh_token_expires_at: v.refresh_token_expires_at,
  };
}

// ---- 認証状態の購読 ----

let reauth = false;
const listeners = new Set<(s: AuthState) => void>();
let storageListening = false;

function currentState(): AuthState {
  if (readTokens()) return "signed-in";
  return reauth ? "reauth-required" : "signed-out";
}

function notify() {
  const s = currentState();
  for (const l of [...listeners]) l(s);
}

export function subscribeAuthState(listener: (state: AuthState) => void): () => void {
  if (!storageListening) {
    storageListening = true;
    // 他タブの更新・ログアウトを反映する。他タブでの失敗は signed-out として見える。
    addEventListener("storage", (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        reauth = false;
        notify();
      }
    });
  }
  listeners.add(listener);
  listener(currentState());
  return () => void listeners.delete(listener);
}

function save(t: Tokens) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(t));
  reauth = false;
  notify();
}

function failAuth(reason: string): never {
  localStorage.removeItem(STORAGE_KEY);
  reauth = true;
  notify();
  throw new Error(reason);
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  reauth = false;
  notify();
}

// ---- ログイン ----

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const randomString = () => b64url(crypto.getRandomValues(new Uint8Array(32)));

const redirectUri = () => `${location.origin}/auth/callback`;

export async function startLogin(): Promise<void> {
  const res = await fetch(`${apiBase()}/config`);
  if (!res.ok) throw new Error(`config failed: ${res.status}`);
  const { clientId } = (await res.json()) as Partial<AppConfig>;
  if (typeof clientId !== "string" || !clientId) throw new Error("invalid config response");

  const state = randomString();
  const verifier = randomString();
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  sessionStorage.setItem(PENDING_KEY, JSON.stringify({ state, verifier, search: location.search }));

  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri());
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "S256");
  location.assign(url.toString());
}

// /auth/callback で呼ぶ。URL の code は検証より先に消す。
export async function completeLogin(): Promise<void> {
  const params = new URLSearchParams(location.search);
  const code = params.get("code");
  const state = params.get("state");
  const error = params.get("error");
  history.replaceState(null, "", "/");

  const raw = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  if (error) throw new Error("authorization denied");
  if (!code || !state) throw new Error("missing code or state");
  const pending = raw ? JSON.parse(raw) : null;
  if (!pending || pending.state !== state) throw new Error("state mismatch");
  // ログイン前に開いていた画面（リポ・タブ・検索・設定）へ戻す。
  history.replaceState(null, "", `/${pending.search ?? ""}`);

  const res = await fetch(`${apiBase()}/token`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code, code_verifier: pending.verifier, redirect_uri: redirectUri() }),
  });
  if (!res.ok) throw new Error(`token exchange failed: ${res.status}`);
  save(asTokens(await res.json()));
}

// ---- 更新 ----

// used: 呼び出し側が使った access_token。保存値がそれと違えば他の更新が済んでいる。
// 失敗時は理由を問わずトークンを消す（更新トークンは 1 回限りで、再試行できない）。
function refresh(used: string | null): Promise<Tokens> {
  return navigator.locks.request(LOCK_NAME, async () => {
    const stored = readTokens();
    if (!stored) throw new Error("not signed in");
    // 待っている間に他の呼び出し・他タブが更新済みなら、更新しない。
    if (used === null ? stored.expires_at - Date.now() > REFRESH_MARGIN_MS : stored.access_token !== used) return stored;
    if (stored.refresh_token_expires_at <= Date.now()) failAuth("refresh token expired");
    let next: Tokens;
    try {
      const res = await fetch(`${apiBase()}/refresh`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refresh_token: stored.refresh_token }),
      });
      if (!res.ok) throw new Error(String(res.status));
      next = asTokens(await res.json());
    } catch {
      failAuth("token refresh failed");
    }
    save(next);
    return next;
  });
}

async function currentTokens(): Promise<Tokens> {
  const t = readTokens();
  if (!t) throw new Error("not signed in");
  return t.expires_at - Date.now() <= REFRESH_MARGIN_MS ? refresh(null) : t;
}

// ---- トークン付きの要求 ----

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
  if (!/^\/(?![\/\\])/.test(path)) throw new Error("workerFetch only reaches the Worker API");
  return authorized(apiBase() + path, init);
}

/** Worker の API への WebSocket。トークンは URL ではなくサブプロトコルで送る。 */
export async function workerSocket(path: string, protocol: string): Promise<WebSocket> {
  if (!/^\/(?![\/\\])/.test(path)) throw new Error("workerSocket only reaches the Worker API");
  const url = new URL(apiBase() + path, location.href);
  url.protocol = url.protocol === "http:" ? "ws:" : "wss:";
  return new WebSocket(url, [protocol, (await currentTokens()).access_token]);
}

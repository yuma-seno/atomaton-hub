import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const KEY = "hub.auth.v1";
const NOW = 1_800_000_000_000;

function memStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

const tokens = (n: number, expiresIn = 3600_000) => ({
  access_token: `at-${n}`, expires_at: NOW + expiresIn,
  refresh_token: `rt-${n}`, refresh_token_expires_at: NOW + 86400_000,
});
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });

let local: ReturnType<typeof memStorage>;
let session: ReturnType<typeof memStorage>;
let fetchMock: ReturnType<typeof vi.fn>;
let assign: ReturnType<typeof vi.fn>;
let replaceState: ReturnType<typeof vi.fn>;
let storageListener: (e: { key: string | null }) => void;
let lockChain: Promise<unknown>;
let apiCalls: { url: string; auth: string | null }[];
let console_: ReturnType<typeof vi.spyOn>[];

async function load() {
  vi.resetModules();
  return import("./index");
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  local = memStorage();
  session = memStorage();
  fetchMock = vi.fn();
  assign = vi.fn();
  replaceState = vi.fn();
  apiCalls = [];
  lockChain = Promise.resolve();
  vi.stubGlobal("localStorage", local);
  vi.stubGlobal("sessionStorage", session);
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("location", { origin: "https://hub.test", href: "https://hub.test/", protocol: "https:", host: "hub.test", search: "", assign });
  vi.stubGlobal("history", { replaceState });
  vi.stubGlobal("addEventListener", (_: string, l: typeof storageListener) => (storageListener = l));
  // 直列に実行するだけの Web Locks スタブ。
  vi.stubGlobal("navigator", {
    locks: { request: (_n: string, cb: () => Promise<unknown>) => (lockChain = lockChain.then(cb, cb)) },
  });
  console_ = (["log", "info", "warn", "error", "debug"] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const refreshCalls = () => fetchMock.mock.calls.filter((c) => String(c[0]).endsWith("/refresh"));

// api.github.com は Authorization が `Bearer good-*` なら 200、それ以外は 401。
function stubApi(isGood: (token: string) => boolean, onRefresh: () => Response | Promise<Response> = () => json(tokens(2))) {
  fetchMock.mockImplementation(async (input: unknown, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/refresh")) return onRefresh();
    const auth = new Headers(init?.headers).get("Authorization");
    apiCalls.push({ url, auth });
    return new Response("{}", { status: auth && isGood(auth.slice(7)) ? 200 : 401 });
  });
}

describe("login", () => {
  it("PKCE と state を含む認可 URL へ遷移し、verifier と state を sessionStorage に置く", async () => {
    fetchMock.mockResolvedValue(json({ clientId: "Iv1.abc", appSlug: "hub" }));
    const auth = await load();
    await auth.startLogin();
    expect(fetchMock.mock.calls[0][0]).toBe("/api/config");
    const url = new URL(assign.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe("https://github.com/login/oauth/authorize");
    expect(url.searchParams.get("client_id")).toBe("Iv1.abc");
    expect(url.searchParams.get("redirect_uri")).toBe("https://hub.test/auth/callback");
    expect(url.searchParams.get("code_challenge_method")).toBe("S256");
    const pending = JSON.parse(session.getItem("hub.auth.pending")!);
    expect(url.searchParams.get("state")).toBe(pending.state);
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pending.verifier));
    const expected = btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    expect(url.searchParams.get("code_challenge")).toBe(expected);
  });

  it("callback で code を URL から消し、交換したトークンを保存する", async () => {
    session.setItem("hub.auth.pending", JSON.stringify({ state: "s1", verifier: "v1" }));
    (location as any).search = "?code=c1&state=s1";
    fetchMock.mockResolvedValue(json(tokens(1)));
    const auth = await load();
    const states: string[] = [];
    auth.subscribeAuthState((s) => states.push(s));
    await auth.completeLogin();
    expect(replaceState).toHaveBeenCalledWith(null, "", "/");
    expect(replaceState.mock.invocationCallOrder[0]).toBeLessThan(fetchMock.mock.invocationCallOrder[0]);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/token");
    expect(JSON.parse(init.body)).toEqual({ code: "c1", code_verifier: "v1", redirect_uri: "https://hub.test/auth/callback" });
    expect(JSON.parse(local.getItem(KEY)!)).toEqual(tokens(1));
    expect(states).toEqual(["signed-out", "signed-in"]);
  });

  it("ログイン前に開いていた画面のクエリを、戻ってきた後に戻す", async () => {
    fetchMock.mockResolvedValueOnce(json({ clientId: "cid" })).mockResolvedValueOnce(json(tokens(1)));
    (location as any).search = "?repo=acme/widgets&view=done&q=fix";
    const auth = await load();
    await auth.startLogin();
    const state = new URL(assign.mock.calls[0][0]).searchParams.get("state");
    (location as any).search = `?code=c1&state=${state}`;
    await auth.completeLogin();
    expect(decodeURIComponent(replaceState.mock.calls.at(-1)![2])).toBe("/?repo=acme/widgets&view=done&q=fix");
  });

  it("state が一致しなければ拒否し、交換しない（code は消す）", async () => {
    session.setItem("hub.auth.pending", JSON.stringify({ state: "s1", verifier: "v1" }));
    (location as any).search = "?code=c1&state=evil";
    const auth = await load();
    await expect(auth.completeLogin()).rejects.toThrow("state mismatch");
    expect(replaceState).toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(local.getItem(KEY)).toBeNull();
  });
});

describe("githubFetch と更新", () => {
  it("Authorization を付けて api.github.com に送る。他のホストには送らない", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1), access_token: "good-1" }));
    stubApi((t) => t === "good-1");
    const auth = await load();
    expect((await auth.githubFetch("/user")).status).toBe(200);
    expect(apiCalls).toEqual([{ url: "https://api.github.com/user", auth: "Bearer good-1" }]);
    await expect(auth.githubFetch("//evil.test/x")).rejects.toThrow();
    await expect(auth.githubFetch("https://evil.test/x")).rejects.toThrow();
    expect(apiCalls).toHaveLength(1);
  });

  it("期限の 5 分前を過ぎていれば、送る前に更新する", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1, 4 * 60_000), access_token: "good-old" }));
    stubApi((t) => t === "at-2");
    const auth = await load();
    expect((await auth.githubFetch("/user")).status).toBe(200);
    expect(refreshCalls()).toHaveLength(1);
    expect(JSON.parse(refreshCalls()[0][1].body)).toEqual({ refresh_token: "rt-1" });
    expect(apiCalls).toEqual([{ url: "https://api.github.com/user", auth: "Bearer at-2" }]);
    expect(JSON.parse(local.getItem(KEY)!).access_token).toBe("at-2");
  });

  it("401 を受けたら 1 回だけ更新して再送する", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1)));
    stubApi((t) => t === "at-2");
    const auth = await load();
    expect((await auth.githubFetch("/user")).status).toBe(200);
    expect(refreshCalls()).toHaveLength(1);
    expect(apiCalls.map((c) => c.auth)).toEqual(["Bearer at-1", "Bearer at-2"]);
  });

  it("更新後も 401 なら繰り返さず、その応答を返す", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1)));
    stubApi(() => false);
    const auth = await load();
    expect((await auth.githubFetch("/user")).status).toBe(401);
    expect(refreshCalls()).toHaveLength(1);
    expect(apiCalls).toHaveLength(2);
  });

  it("同時に期限切れを見た複数の呼び出しは、更新 1 回に畳まれる", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1, 60_000)));
    stubApi((t) => t === "at-2");
    const auth = await load();
    const rs = await Promise.all([auth.githubFetch("/a"), auth.githubFetch("/b"), auth.githubFetch("/c")]);
    expect(rs.map((r) => r.status)).toEqual([200, 200, 200]);
    expect(refreshCalls()).toHaveLength(1);
  });

  it("同時に 401 を受けた呼び出しも、更新 1 回に畳まれる", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1)));
    stubApi((t) => t === "at-2");
    const auth = await load();
    const rs = await Promise.all([auth.githubFetch("/a"), auth.githubFetch("/b")]);
    expect(rs.map((r) => r.status)).toEqual([200, 200]);
    expect(refreshCalls()).toHaveLength(1);
  });

  it("更新に失敗したらトークンを消し、再ログイン状態を通知する", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1, 60_000)));
    stubApi(() => false, () => json({}, 400));
    const auth = await load();
    const states: string[] = [];
    auth.subscribeAuthState((s) => states.push(s));
    await expect(auth.githubFetch("/user")).rejects.toThrow();
    expect(local.getItem(KEY)).toBeNull();
    expect(states).toEqual(["signed-in", "reauth-required"]);
    expect(apiCalls).toHaveLength(0);
  });

  it("更新トークンが期限切れなら、更新を試みず再ログイン状態にする", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1, 60_000), refresh_token_expires_at: NOW - 1 }));
    stubApi(() => false);
    const auth = await load();
    const states: string[] = [];
    auth.subscribeAuthState((s) => states.push(s));
    await expect(auth.githubFetch("/user")).rejects.toThrow();
    expect(refreshCalls()).toHaveLength(0);
    expect(states.at(-1)).toBe("reauth-required");
  });

  it("他タブの storage イベントで状態を再評価する", async () => {
    const auth = await load();
    const states: string[] = [];
    auth.subscribeAuthState((s) => states.push(s));
    local.setItem(KEY, JSON.stringify(tokens(1)));
    storageListener({ key: KEY });
    expect(states).toEqual(["signed-out", "signed-in"]);
  });

  it("ログアウトでトークンを消す", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1)));
    const auth = await load();
    const states: string[] = [];
    auth.subscribeAuthState((s) => states.push(s));
    auth.logout();
    expect(local.getItem(KEY)).toBeNull();
    expect(states).toEqual(["signed-in", "signed-out"]);
  });
});

describe("workerFetch", () => {
  it("利用者トークンを付けて同じオリジンの /api に送る。他のホストには送らない", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1), access_token: "good-1" }));
    stubApi((t) => t === "good-1");
    const auth = await load();
    expect((await auth.workerFetch("/snapshots")).status).toBe(200);
    expect(apiCalls).toEqual([{ url: "/api/snapshots", auth: "Bearer good-1" }]);
    await expect(auth.workerFetch("//evil.test/x")).rejects.toThrow();
    await expect(auth.workerFetch("https://evil.test/x")).rejects.toThrow();
    expect(apiCalls).toHaveLength(1);
  });

  it("401 を受けたら 1 回だけ更新して再送する", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1)));
    stubApi((t) => t === "at-2");
    const auth = await load();
    expect((await auth.workerFetch("/snapshots")).status).toBe(200);
    expect(refreshCalls()).toHaveLength(1);
    expect(apiCalls.map((c) => c.auth)).toEqual(["Bearer at-1", "Bearer at-2"]);
  });
});

describe("workerSocket", () => {
  /** 作られた接続の、宛先とサブプロトコル。 */
  let opened: { url: URL; protocols: unknown }[];
  beforeEach(() => {
    opened = [];
    vi.stubGlobal(
      "WebSocket",
      class {
        constructor(url: string | URL, protocols: unknown) {
          opened.push({ url: new URL(url, "https://hub.test/"), protocols });
        }
      },
    );
  });

  it("同じオリジンの /api に接続し、トークンは URL ではなくサブプロトコルで送る。他のホストには接続しない", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1), access_token: "good-1" }));
    const auth = await load();
    await auth.workerSocket("/signals", "hub.v1");
    expect(opened).toHaveLength(1);
    const [{ url, protocols }] = opened;
    expect(["wss:", "https:"]).toContain(url.protocol);
    expect([url.host, url.pathname]).toEqual(["hub.test", "/api/signals"]);
    expect(url.href).not.toContain("good-1");
    expect(protocols).toEqual(["hub.v1", "good-1"]);
    await expect(auth.workerSocket("//evil.test/x", "hub.v1")).rejects.toThrow();
    await expect(auth.workerSocket("https://evil.test/x", "hub.v1")).rejects.toThrow();
    expect(opened).toHaveLength(1);
  });

  it("期限の 5 分前を過ぎていれば、更新してから接続する", async () => {
    local.setItem(KEY, JSON.stringify(tokens(1, 4 * 60_000)));
    stubApi(() => true);
    const auth = await load();
    await auth.workerSocket("/signals", "hub.v1");
    expect(refreshCalls()).toHaveLength(1);
    expect(opened.map((o) => o.protocols)).toEqual([["hub.v1", "at-2"]]);
  });
});

describe("トークンの秘匿", () => {
  it("公開 export は要求・ログイン/ログアウト・状態の購読だけ", async () => {
    const auth = await load();
    expect(Object.keys(auth).sort()).toEqual(["completeLogin", "githubFetch", "logout", "startLogin", "subscribeAuthState", "workerFetch", "workerSocket"]);
  });

  it("ログイン・更新・失敗を通しても console にトークンが出ない", async () => {
    local.setItem(KEY, JSON.stringify({ ...tokens(1, 60_000), access_token: "SECRET-AT", refresh_token: "SECRET-RT" }));
    stubApi((t) => t === "at-2");
    const auth = await load();
    await auth.githubFetch("/user");
    stubApi(() => false, () => json({}, 500));
    local.setItem(KEY, JSON.stringify({ ...tokens(3, 60_000), access_token: "SECRET-AT", refresh_token: "SECRET-RT" }));
    await auth.githubFetch("/user").catch(() => {});
    const printed = console_.flatMap((s) => s.mock.calls).flat().map(String).join("\n");
    expect(printed).not.toMatch(/SECRET|at-2|rt-/);
  });
});

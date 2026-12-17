// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const fetchMock = vi.fn();
let authListener: ((s: string) => void) | null = null;
vi.mock("../auth", () => ({
  githubFetch: (path: string, init?: RequestInit) => fetchMock(path, init),
  subscribeAuthState: (l: (s: string) => void) => {
    authListener = l;
    l("signed-in");
    return () => void (authListener = null);
  },
}));

import INDEX from "../model/fixtures/index.html?raw";
// モジュール状態（ETag・発見時刻）をテストごとに作り直す。
let store: typeof import("./store");
const getStoreState = () => store.getStoreState();
const refreshNow = () => store.refreshNow();
const start = () => store.start();
const stop = () => store.stop();
const subscribeStore = (l: () => void) => store.subscribeStore(l);

const snap = (repo: string) => JSON.stringify({ version: 1, repo, source: "data.json", fetchedAt: 1, roots: [] });
const json = (body: unknown, headers: Record<string, string> = {}, status = 200) =>
  new Response(JSON.stringify(body), { status, headers });
const text = (body: string, status = 200, headers: Record<string, string> = {}) => new Response(body, { status, headers });

type Handler = (path: string, init?: RequestInit) => Response | Promise<Response>;
let routes: Record<string, Handler>;
function route() {
  fetchMock.mockImplementation(async (path: string, init?: RequestInit) => {
    const key = path in routes ? path : Object.keys(routes).find((k) => k !== "/user" && path.startsWith(k));
    if (!key) return text("", 404);
    return routes[key](path, init);
  });
}
const calls = (prefix: string) => fetchMock.mock.calls.filter((c) => (c[0] as string).startsWith(prefix));
const flush = () => vi.advanceTimersByTimeAsync(0);
const setHidden = (h: boolean) => {
  Object.defineProperty(document, "visibilityState", { value: h ? "hidden" : "visible", configurable: true });
  document.dispatchEvent(new Event("visibilitychange"));
};

function oneRepo(name = "o/a") {
  routes["/user/installations?"] = () => json({ installations: [{ id: 1 }] });
  routes["/user/installations/1/repositories"] = () => json({ repositories: [{ full_name: name }] });
}

beforeEach(async () => {
  localStorage.clear(); // モジュール読み込み時にキャッシュを読むので、読み込みより先に消す。
  vi.resetModules();
  store = await import("./store");
  vi.useFakeTimers();
  vi.setSystemTime(1_000_000);
  fetchMock.mockReset();
  routes = { "/user": () => json({ login: "me" }) };
  route();
  setHidden(false);
});
afterEach(() => {
  stop();
  vi.useRealTimers();
});

describe("発見", () => {
  it("installations とリポジトリをページ送りで集める", async () => {
    routes["/user/installations?"] = (p) =>
      p.includes("page=2") ? json({ installations: [{ id: 2 }] }) : json({ installations: [{ id: 1 }] }, { link: '</user/installations?per_page=100&page=2>; rel="next"' });
    routes["/user/installations/1/repositories"] = (p) =>
      p.includes("page=2") ? json({ repositories: [{ full_name: "o/b" }] }) : json({ repositories: [{ full_name: "o/a" }] }, { link: '</user/installations/1/repositories?page=2>; rel="next"' });
    routes["/user/installations/2/repositories"] = () => json({ repositories: [{ full_name: "o/c" }] });
    start();
    await flush();
    expect(Object.keys(getStoreState().repos).sort()).toEqual(["o/a", "o/b", "o/c"]);
    expect(getStoreState().discovering).toBe(false);
  });

  it("30 分ごとに発見し直し、消えたリポを外す", async () => {
    oneRepo("o/a");
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    start();
    await flush();
    oneRepo("o/z");
    await vi.advanceTimersByTimeAsync(29 * 60_000);
    expect(calls("/user/installations?")).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(2 * 60_000);
    expect(calls("/user/installations?")).toHaveLength(2);
    expect(Object.keys(getStoreState().repos)).toEqual(["o/z"]);
  });
});

describe("取得", () => {
  it("data.json を raw・no-store で読み、snapshot にする", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    start();
    await flush();
    const [path, init] = calls("/repos/o/a/contents/data.json")[0];
    expect(path).toContain("ref=atomaton-dashboard");
    expect((init as RequestInit).cache).toBe("no-store");
    expect(new Headers((init as RequestInit).headers).get("accept")).toBe("application/vnd.github.raw+json");
    const r = getStoreState().repos["o/a"];
    expect(r.snapshot?.repo).toBe("o/a");
    expect(r.lastSuccessAt).toBe(1_000_000);
    expect(calls("/repos/o/a/contents/index.html")).toHaveLength(0);
  });

  it("data.json が 404 なら index.html を読む", async () => {
    oneRepo();
    routes["/repos/o/a/contents/index.html"] = () => text(INDEX);
    start();
    await flush();
    expect(getStoreState().repos["o/a"].snapshot?.source).toBe("index.html");
  });

  it("data.json の version が不明なら index.html にフォールバックする", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(JSON.stringify({ roots: [] }));
    routes["/repos/o/a/contents/index.html"] = () => text(INDEX);
    start();
    await flush();
    expect(getStoreState().repos["o/a"].snapshot?.source).toBe("index.html");
  });

  it("どちらも読めなければ取得失敗、どちらも 404 なら対象外", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text("garbage");
    routes["/repos/o/a/contents/index.html"] = () => text("<html></html>");
    start();
    await flush();
    expect(getStoreState().repos["o/a"].lastError).toBeTruthy();
    expect(getStoreState().repos["o/a"].excluded).toBe(false);
  });

  it("両方 404 のリポは対象外として記録し、次の周期では取りに行かない", async () => {
    oneRepo();
    start();
    await flush();
    expect(getStoreState().repos["o/a"].excluded).toBe(true);
    const n = fetchMock.mock.calls.length;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock.mock.calls.length).toBe(n);
  });

  it("ETag を If-None-Match で送り、304 では前回の snapshot を保つ", async () => {
    oneRepo();
    let n = 0;
    routes["/repos/o/a/contents/data.json"] = (_p, init) => {
      n++;
      if (n === 1) return text(snap("o/a"), 200, { etag: '"v1"' });
      expect(new Headers(init?.headers).get("if-none-match")).toBe('"v1"');
      return new Response(null, { status: 304 });
    };
    start();
    await flush();
    const first = getStoreState().repos["o/a"].snapshot;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(n).toBe(2);
    const r = getStoreState().repos["o/a"];
    expect(r.snapshot).toBe(first);
    expect(r.lastSuccessAt).toBe(1_060_000);
  });

  it("失敗しても前回の snapshot を残す", async () => {
    oneRepo();
    let fail = false;
    routes["/repos/o/a/contents/data.json"] = () => (fail ? text("", 500) : text(snap("o/a")));
    start();
    await flush();
    fail = true;
    await vi.advanceTimersByTimeAsync(60_000);
    const r = getStoreState().repos["o/a"];
    expect(r.snapshot).not.toBeNull();
    expect(r.lastError).toBe("HTTP 500");
    expect(r.lastSuccessAt).toBe(1_000_000);
  });
});

describe("周期", () => {
  it("60 秒間隔で取得する", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    start();
    await flush();
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(59_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(2);
  });

  it("同時 4 本まで", async () => {
    routes["/user/installations?"] = () => json({ installations: [{ id: 1 }] });
    routes["/user/installations/1/repositories"] = () =>
      json({ repositories: Array.from({ length: 10 }, (_, i) => ({ full_name: `o/r${i}` })) });
    let inFlight = 0;
    let max = 0;
    routes["/repos/"] = async (p) => {
      inFlight++;
      max = Math.max(max, inFlight);
      await new Promise((r) => setTimeout(r, 100));
      inFlight--;
      return text(snap(p.split("/").slice(2, 4).join("/")));
    };
    start();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(max).toBe(4);
    expect(calls("/repos/")).toHaveLength(10);
  });

  it("hidden の間は止まり、visible に戻ると即時に取得する", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    start();
    await flush();
    setHidden(true);
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(1);
    setHidden(false);
    await flush();
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(2);
  });

  it("reauth-required で止まり、signed-in に戻ると再開する", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    start();
    await flush();
    authListener!("reauth-required");
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(1);
    authListener!("signed-in");
    await flush();
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(2);
  });
});

describe("レート制限", () => {
  it("retry-after まで待つ", async () => {
    oneRepo();
    let limited = true;
    routes["/repos/o/a/contents/data.json"] = () =>
      limited ? text("", 429, { "retry-after": "300" }) : text(snap("o/a"));
    start();
    await flush();
    expect(getStoreState().rateLimitedUntil).toBe(1_300_000);
    // 1 周が終わっていないので表示用はまだ空。
    expect(getStoreState().repos).toEqual({});
    limited = false;
    await vi.advanceTimersByTimeAsync(299_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(2);
    expect(getStoreState().rateLimitedUntil).toBeNull();
    expect(getStoreState().repos["o/a"].snapshot).not.toBeNull();
  });

  it("403 は x-ratelimit-reset（epoch 秒）まで待つ", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text("", 403, { "x-ratelimit-reset": "1200" });
    start();
    await flush();
    expect(getStoreState().rateLimitedUntil).toBe(1_200_000);
  });

  it("待機中は refreshNow も取得しない", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text("", 429, { "retry-after": "300" });
    start();
    await flush();
    const n = fetchMock.mock.calls.length;
    await refreshNow();
    expect(fetchMock.mock.calls.length).toBe(n);
  });
});

describe("購読", () => {
  it("状態が変わると listener が呼ばれる", async () => {
    oneRepo();
    routes["/repos/o/a/contents/data.json"] = () => text(snap("o/a"));
    const l = vi.fn();
    const off = subscribeStore(l);
    start();
    await flush();
    expect(l).toHaveBeenCalled();
    off();
  });
});

describe("キャッシュと表示用の状態", () => {
  const cached = { version: 1, login: "me", syncedAt: 500, repos: { "o/a": { snapshot: JSON.parse(snap("o/a")), lastSuccessAt: 400, lastError: null, excluded: false } } };
  const reload = async () => {
    vi.resetModules();
    store = await import("./store");
  };

  it("キャッシュがあれば最初の状態に前回の repos が入る", async () => {
    localStorage.setItem("hub.cache.v1", JSON.stringify(cached));
    await reload();
    const s = getStoreState();
    expect(Object.keys(s.repos)).toEqual(["o/a"]);
    expect(s.fromCache).toBe(true);
    expect(s.lastSyncAt).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("壊れた JSON・版違いは無視して空から始める", async () => {
    for (const raw of ["{oops", JSON.stringify({ ...cached, version: 2 }), JSON.stringify({ ...cached, repos: 1 })]) {
      localStorage.setItem("hub.cache.v1", raw);
      await reload();
      expect(getStoreState().repos).toEqual({});
      expect(getStoreState().fromCache).toBe(false);
    }
  });

  it("途中のリポの到着では repos は変わらず、1 周が終わると 1 回だけ変わる", async () => {
    routes["/user/installations?"] = () => json({ installations: [{ id: 1 }] });
    routes["/user/installations/1/repositories"] = () => json({ repositories: [{ full_name: "o/a" }, { full_name: "o/b" }] });
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    routes["/repos/o/a/"] = () => text(snap("o/a"));
    routes["/repos/o/b/"] = async () => {
      await gate;
      return text(snap("o/b"));
    };
    const before = getStoreState().repos;
    const seen: unknown[] = [before];
    subscribeStore(() => {
      const r = getStoreState().repos;
      if (seen.at(-1) !== r) seen.push(r);
    });
    start();
    await flush();
    expect(getStoreState().progress).toEqual({ done: 1, total: 2 });
    expect(getStoreState().refreshing).toBe(true);
    expect(getStoreState().repos).toBe(before);
    release();
    await flush();
    expect(Object.keys(getStoreState().repos).sort()).toEqual(["o/a", "o/b"]);
    expect(getStoreState().refreshing).toBe(false);
    expect(getStoreState().fromCache).toBe(false);
    expect(seen).toHaveLength(2); // 初期値と、1 周完了時の差し替え
  });

  it("周の差し替え前に空にしない（キャッシュは取得中も見え続ける）", async () => {
    localStorage.setItem("hub.cache.v1", JSON.stringify(cached));
    await reload();
    oneRepo();
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    routes["/repos/o/a/contents/data.json"] = async () => {
      await gate;
      return text(snap("o/a"));
    };
    start();
    await flush();
    expect(getStoreState().repos["o/a"].snapshot).not.toBeNull();
    expect(getStoreState().fromCache).toBe(true);
    release();
    await flush();
    expect(getStoreState().fromCache).toBe(false);
    expect(getStoreState().repos["o/a"].lastSuccessAt).toBe(1_000_000);
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).repos["o/a"].lastSuccessAt).toBe(1_000_000);
  });

  it("ユーザーが変わっていたら前ユーザーのキャッシュを消し、表示に入れない", async () => {
    localStorage.setItem("hub.cache.v1", JSON.stringify({ ...cached, login: "someone-else" }));
    await reload();
    oneRepo("o/b");
    routes["/repos/o/b/contents/data.json"] = () => text(snap("o/b"));
    start();
    await flush();
    expect(Object.keys(getStoreState().repos)).toEqual(["o/b"]);
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).login).toBe("me");
  });

  it("ログアウトでキャッシュと表示を消す", async () => {
    localStorage.setItem("hub.cache.v1", JSON.stringify(cached));
    await reload();
    start();
    await flush();
    authListener!("signed-out");
    expect(localStorage.getItem("hub.cache.v1")).toBeNull();
    expect(getStoreState().repos).toEqual({});
  });

  it("失敗したリポは前回の内容を保ち、失敗一覧に出る", async () => {
    oneRepo();
    let fail = false;
    routes["/repos/o/a/contents/data.json"] = () => (fail ? text("", 500) : text(snap("o/a")));
    start();
    await flush();
    expect(getStoreState().failed).toEqual([]);
    fail = true;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(getStoreState().failed).toEqual(["o/a"]);
    expect(getStoreState().repos["o/a"].snapshot).not.toBeNull();
  });

  it("差し替えで新規・状態が変わったノードを changed に出す", async () => {
    oneRepo();
    const withNodes = (state: string, extra: boolean) =>
      JSON.stringify({
        version: 1, repo: "o/a", source: "data.json", fetchedAt: 1,
        roots: [
          { kind: "issue", number: 1, title: "t", state, updatedAt: 1, author: null, agent: null, agentLive: false, commenters: [], children: [] },
          ...(extra ? [{ kind: "issue", number: 2, title: "u", state: "open", updatedAt: 1, author: null, agent: null, agentLive: false, commenters: [], children: [] }] : []),
        ],
      });
    let body = withNodes("open", false);
    routes["/repos/o/a/contents/data.json"] = () => text(body);
    start();
    await flush();
    expect(getStoreState().changed).toEqual([]);
    body = withNodes("needs", true);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(getStoreState().changed).toEqual(["o/a#1", "o/a#2"]);
  });
});

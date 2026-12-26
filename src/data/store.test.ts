// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// 外との通信だけを差し替える。githubFetch は利用者の確認（/user）にだけ使ってよい。
const githubMock = vi.fn();
const workerMock = vi.fn();
let authListener: ((s: string) => void) | null = null;
/** ブラウザの WebSocket。開く・届く・切れるはテストが起こす。on* と addEventListener のどちらにも届く。 */
class FakeSocket extends EventTarget {
  onopen: ((e: Event) => void) | null = null;
  onmessage: ((e: MessageEvent) => void) | null = null;
  onclose: ((e: Event) => void) | null = null;
  readyState = 0;
  sent: string[] = [];
  closed = false;
  send(data: string) {
    this.sent.push(data);
  }
  close() {
    this.closed = true;
    this.readyState = 3;
  }
  open() {
    this.readyState = 1;
    this.emit(new Event("open"), this.onopen);
  }
  receive(data: string) {
    this.emit(new MessageEvent("message", { data }), this.onmessage);
  }
  drop() {
    this.readyState = 3;
    this.emit(new Event("close"), this.onclose);
  }
  private emit<E extends Event>(e: E, handler: ((e: E) => void) | null) {
    this.dispatchEvent(e);
    handler?.call(this, e);
  }
}
let sockets: FakeSocket[];
/** 接続の試み。既定はつながらない。 */
const socketMock = vi.fn();
vi.mock("../auth", () => ({
  workerSocket: (path: string, protocol: string) => socketMock(path, protocol),
  githubFetch: (path: string) => githubMock(path),
  workerFetch: (path: string) => workerMock(path),
  subscribeAuthState: (l: (s: string) => void) => {
    authListener = l;
    l("signed-in");
    return () => void (authListener = null);
  },
}));

// モジュール状態をテストごとに作り直す。
let store: typeof import("./store");
const state = () => store.getStoreState();
const repo = (name = "o/a") => state().repos[name];

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

/** Worker が D1 に持っているもの。テストはこれを書き換える。 */
interface Held {
  hash: string | null;
  body: string;
  error?: string | null;
  checkedAt?: number;
}
let held: Record<string, Held>;
let login: string;
/** Worker が GitHub を確認した時刻。ブラウザの現在時刻（1_000_000 から）とは別の値にする。 */
const CHECKED_AT = 700_000;
/** 一覧・本文の応答を丸ごと差し替える（失敗の再現）。 */
let override: Record<string, () => Response | Promise<Response>>;

function serve(path: string): Response | Promise<Response> {
  if (override[path]) return override[path]();
  if (path === "/snapshots") {
    return json({
      snapshots: Object.entries(held).map(([name, h]) => ({
        repo: name, content_hash: h.hash, changed_at: h.hash === null ? null : 500_000,
        checked_at: h.checkedAt ?? CHECKED_AT, last_error: h.error ?? null,
      })),
    });
  }
  const h = held[path.replace("/snapshots/", "")];
  return h && h.hash !== null ? new Response(h.body) : json({ error: "not_found" }, 404);
}

/** data.json。issue は [番号, 状態]。 */
const data = (...issues: [number, string][]) =>
  JSON.stringify({
    schemaVersion: 2,
    issues: issues.map(([number, s]) => ({
      number, state: s, title: `issue ${number}`, labels: [], commenters: [],
      updatedAt: "2026-12-01T00:00:00Z", children: [], prs: [],
    })),
    unlinkedPrs: [],
  });
const oneRepo = (name = "o/a") => (held = { [name]: { hash: "h1", body: data([1, "open"]) } });

const requests = (path: string) => workerMock.mock.calls.filter((c) => c[0] === path).length;
const bodies = () => workerMock.mock.calls.filter((c) => c[0] !== "/snapshots").length;
const flush = () => vi.advanceTimersByTimeAsync(0);
const nextPoll = () => vi.advanceTimersByTimeAsync(60_000);
const setHidden = (h: boolean) => {
  Object.defineProperty(document, "visibilityState", { value: h ? "hidden" : "visible", configurable: true });
  document.dispatchEvent(new Event("visibilitychange"));
};
async function reload() {
  store?.stop();
  vi.resetModules();
  store = await import("./store");
}
async function started() {
  store.start();
  await flush();
}

beforeEach(async () => {
  localStorage.clear(); // モジュール読み込み時にキャッシュを読むので、読み込みより先に消す。
  vi.useFakeTimers();
  vi.setSystemTime(1_000_000);
  held = {};
  override = {};
  login = "me";
  githubMock.mockReset().mockImplementation(async () => json({ login }));
  sockets = [];
  socketMock.mockReset().mockRejectedValue(new Error("unavailable"));
  workerMock.mockReset().mockImplementation(async (path: string) => serve(path));
  setHidden(false);
  await reload();
});
afterEach(() => {
  store.stop();
  vi.useRealTimers();
});

describe("Worker API から読む", () => {
  it("一覧と本文を Worker から読み、GitHub には利用者の確認しか送らない", async () => {
    held = { "o/a": { hash: "a1", body: data([1, "open"]) }, "o/b": { hash: "b1", body: data([2, "needs"]) } };
    await started();
    await nextPoll();
    expect(Object.keys(state().repos).sort()).toEqual(["o/a", "o/b"]);
    expect(repo("o/b").snapshot).toMatchObject({ repo: "o/b", roots: [{ number: 2, state: "needs" }] });
    expect(githubMock.mock.calls.map((c) => c[0])).toEqual(["/user"]);
  });

  it("content_hash が同じなら本文を取り直さない", async () => {
    oneRepo();
    await started();
    const first = repo().snapshot;
    await nextPoll();
    await nextPoll();
    expect(requests("/snapshots")).toBe(3);
    expect(requests("/snapshots/o/a")).toBe(1);
    expect(repo().snapshot).toBe(first);
    expect(repo().lastSuccessAt).toBe(CHECKED_AT);
  });

  it("content_hash が変わったリポジトリだけ本文を取る", async () => {
    held = { "o/a": { hash: "a1", body: data([1, "open"]) }, "o/b": { hash: "b1", body: data([2, "open"]) } };
    await started();
    held["o/b"] = { hash: "b2", body: data([2, "needs"]) };
    await nextPoll();
    expect(requests("/snapshots/o/a")).toBe(1);
    expect(requests("/snapshots/o/b")).toBe(2);
    expect(repo("o/b").snapshot?.roots[0].state).toBe("needs");
  });

  it("保存した内容の content_hash が同じなら、読み込み直しても本文を取らない", async () => {
    oneRepo();
    await started();
    await reload();
    await started();
    expect(requests("/snapshots/o/a")).toBe(1);
    expect(repo().snapshot?.roots).toHaveLength(1);
  });

  it("一覧から消えたリポジトリは表示からも消す", async () => {
    held = { "o/a": { hash: "a1", body: data() }, "o/b": { hash: "b1", body: data() } };
    await started();
    delete held["o/b"];
    await nextPoll();
    expect(Object.keys(state().repos)).toEqual(["o/a"]);
  });
});

describe("表示する時刻は Worker が GitHub を確認した時刻", () => {
  it("全体の時刻は、最も古い checked_at。ブラウザが読んだ時刻ではない", async () => {
    vi.setSystemTime(100_000_000);
    held = {
      "o/a": { hash: "a1", body: data(), checkedAt: 99_000_000 },
      "o/b": { hash: "b1", body: data(), checkedAt: 2_000_000 },
    };
    await started();
    await nextPoll();
    expect(state().lastSyncAt).toBe(2_000_000);
    expect(repo("o/a").lastSuccessAt).toBe(99_000_000);
    expect(repo("o/b").lastSuccessAt).toBe(2_000_000);
    expect(repo("o/b").checkedAt).toBe(2_000_000);
  });

  it("停滞とみなす時間は Worker の値を使う", async () => {
    override["/snapshots"] = () => json({ snapshots: [], stale_after_ms: 12_345 });
    await started();
    expect(state().staleAfterMs).toBe(12_345);
  });

  it("読み込み直した直後も、保存した checked_at を使う", async () => {
    oneRepo();
    await started();
    await reload();
    expect(state().lastSyncAt).toBe(CHECKED_AT);
    expect(repo().checkedAt).toBe(CHECKED_AT);
  });
});

describe("リポジトリごとの失敗", () => {
  it.each([404, 500])("本文が %i なら前回の内容を保って理由を出し、次の周期で取り直す", async (status) => {
    oneRepo();
    await started();
    held["o/a"] = { hash: "h2", body: data([1, "needs"]) };
    override["/snapshots/o/a"] = () => json({ error: "x" }, status);
    await nextPoll();
    expect(repo().lastError).toBe(`HTTP ${status}`);
    expect(repo().snapshot?.roots[0].state).toBe("open");
    expect(repo().lastSuccessAt).toBe(CHECKED_AT);
    expect(state().failed).toEqual(["o/a"]);
    delete override["/snapshots/o/a"];
    await nextPoll();
    expect(repo().lastError).toBeNull();
    expect(repo().snapshot?.roots[0].state).toBe("needs");
    expect(state().failed).toEqual([]);
  });

  it("Worker が同期できず本文が無いリポジトリは、本文を取らず理由を出す", async () => {
    held = { "o/a": { hash: null, body: "", error: "HTTP 500" } };
    await started();
    expect(bodies()).toBe(0);
    expect(repo().snapshot).toBeNull();
    expect(repo().lastError).toContain("HTTP 500");
    expect(state().failed).toEqual(["o/a"]);
  });

  it("Worker の同期が失敗していても、持っている内容は読み、理由を出す", async () => {
    held = { "o/a": { hash: "h1", body: data([1, "open"]), error: "data.json is too large for D1" } };
    await started();
    expect(repo().snapshot?.roots).toHaveLength(1);
    expect(repo().lastError).toContain("data.json is too large for D1");
    expect(repo().lastSuccessAt).toBe(500_000); // 内容が確かなのは最後に変わった時刻まで。
    await nextPoll();
    expect(repo().lastError).toContain("data.json is too large for D1");
    expect(requests("/snapshots/o/a")).toBe(1);
  });

  it("読めない本文は理由を出し、変わるまで取り直さない", async () => {
    held = { "o/a": { hash: "h1", body: JSON.stringify({ schemaVersion: 1 }) } };
    await started();
    await nextPoll();
    expect(repo().snapshot).toBeNull();
    expect(repo().lastError).toBe("data.json: unsupported-version");
    expect(requests("/snapshots/o/a")).toBe(1);
    held["o/a"] = { hash: "h2", body: data([1, "open"]) };
    await nextPoll();
    expect(repo().lastError).toBeNull();
    expect(repo().snapshot?.roots).toHaveLength(1);
  });
});

describe("一覧の失敗", () => {
  it.each([
    ["404", () => json({ error: "not_found" }, 404), "HTTP 404"],
    ["502", () => json({ error: "upstream_error" }, 502), "HTTP 502"],
    ["通信の失敗", () => Promise.reject(new TypeError("Failed to fetch")), "Failed to fetch"],
    ["形の違う応答", () => json({}), "invalid response"],
  ])("%s なら前回の内容を保って理由を出し、直れば消える", async (_name, respond, reason) => {
    oneRepo();
    await started();
    override["/snapshots"] = respond;
    await nextPoll();
    expect(state().lastError).toContain(reason);
    expect(repo().lastError).toContain(reason);
    expect(repo().snapshot?.roots).toHaveLength(1);
    expect(state().failed).toEqual(["o/a"]);
    expect(state().refreshing).toBe(false);
    delete override["/snapshots"];
    await nextPoll();
    expect(state().lastError).toBeNull();
    expect(repo().lastError).toBeNull();
    expect(state().failed).toEqual([]);
  });

  it("初回から失敗しても理由が出る", async () => {
    override["/snapshots"] = () => json({}, 502);
    await started();
    expect(state().lastError).toContain("HTTP 502");
    expect(state().repos).toEqual({});
  });

  it("利用者を確かめられなければ理由を出し、何も保存しない", async () => {
    oneRepo();
    githubMock.mockImplementation(async () => json({}, 403));
    await started();
    expect(state().lastError).toContain("HTTP 403");
    expect(state().refreshing).toBe(false);
    expect(localStorage.getItem("hub.cache.v1")).toBeNull();
  });
});

/** 応答を止めておき、release で流す。 */
function gate() {
  let release!: () => void;
  const wait = new Promise<void>((r) => (release = r));
  return { wait, release };
}
/** /user の応答だけを止める。 */
function slowUser() {
  const g = gate();
  githubMock.mockImplementation(async () => (await g.wait, json({ login })));
  return g;
}

describe("起動直後", () => {
  it("保存値が無ければ、一覧が届いた時点で全リポの行を持ち、本文は届いた順に入る", async () => {
    held = { "o/a": { hash: "h1", body: data([1, "open"]) }, "o/b": { hash: "h1", body: data([2, "needs"]) } };
    const a = gate();
    const b = gate();
    override["/snapshots/o/a"] = async () => (await a.wait, new Response(held["o/a"].body));
    override["/snapshots/o/b"] = async () => (await b.wait, new Response(held["o/b"].body));
    await started();
    expect(Object.keys(state().repos).sort()).toEqual(["o/a", "o/b"]);
    expect(repo("o/a").snapshot).toBeNull();
    expect(repo("o/b").snapshot).toBeNull();
    b.release();
    await flush();
    expect(repo("o/b").snapshot?.roots[0].number).toBe(2);
    expect(repo("o/a").snapshot).toBeNull();
    expect(state().refreshing).toBe(true);
    a.release();
    await flush();
    expect(repo("o/a").snapshot?.roots[0].number).toBe(1);
    expect(state().refreshing).toBe(false);
    expect(state().changed).toEqual([]);
  });

  it("一覧と本文は利用者の確認を待たずに取り、保存は確認の後にする", async () => {
    oneRepo();
    const user = slowUser();
    await started();
    expect(repo().snapshot?.roots).toHaveLength(1);
    expect(localStorage.getItem("hub.cache.v1")).toBeNull();
    user.release();
    await flush();
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).login).toBe("me");
  });

  it("保存値があれば、利用者の確認を待たずに取り、差し替えと保存は確認の後にする", async () => {
    oneRepo();
    await started();
    await reload();
    held["o/a"] = { hash: "h2", body: data([1, "needs"]) };
    const user = slowUser();
    await started();
    expect(requests("/snapshots/o/a")).toBe(2);
    expect(repo().snapshot?.roots[0].state).toBe("open");
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).repos["o/a"].contentHash).toBe("h1");
    user.release();
    await flush();
    expect(repo().snapshot?.roots[0].state).toBe("needs");
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).repos["o/a"].contentHash).toBe("h2");
  });

  it("保存値が別の利用者のものなら、確認が後から届いても、その内容を引き継がない", async () => {
    oneRepo();
    await started();
    await reload();
    // 同じ content_hash でも、別の利用者の保存値は使い回さない。
    login = "other";
    held["o/a"] = { hash: "h1", body: data([5, "open"]) };
    const user = slowUser();
    await started();
    user.release();
    await flush();
    expect(repo().snapshot?.roots[0].number).toBe(5);
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).login).toBe("other");
  });

  it("保存値があるのに利用者を確かめられなければ、表示も保存値も差し替えない", async () => {
    oneRepo();
    await started();
    await reload();
    held["o/a"] = { hash: "h2", body: data([1, "needs"]) };
    const user = gate();
    githubMock.mockImplementation(async () => (await user.wait, json({}, 403)));
    await started();
    // 本文が届いた後に失敗する順にする。
    user.release();
    await flush();
    expect(repo().snapshot?.roots[0].state).toBe("open");
    expect(JSON.parse(localStorage.getItem("hub.cache.v1")!).repos["o/a"].contentHash).toBe("h1");
    expect(state().lastError).toContain("HTTP 403");
  });

  it("一覧が先に失敗し、利用者が保存値と違うと後で分かっても、失敗の理由を残す", async () => {
    oneRepo();
    await started();
    await reload();
    login = "other";
    override["/snapshots"] = () => json({}, 502);
    const user = slowUser();
    await started();
    user.release();
    await flush();
    expect(state().repos).toEqual({});
    expect(state().lastError).toContain("HTTP 502");
  });

  it("読み込み中にログアウトしたら、後から届いた本文を表示にも保存値にも入れない", async () => {
    oneRepo();
    const body = gate();
    override["/snapshots/o/a"] = async () => (await body.wait, new Response(held["o/a"].body));
    await started();
    authListener!("signed-out");
    body.release();
    await flush();
    expect(state().repos).toEqual({});
    expect(localStorage.getItem("hub.cache.v1")).toBeNull();
  });
});

describe("周期", () => {
  it("60 秒間隔で一覧を読む", async () => {
    oneRepo();
    await started();
    await vi.advanceTimersByTimeAsync(59_000);
    expect(requests("/snapshots")).toBe(1);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(requests("/snapshots")).toBe(2);
  });

  it("本文の取得は同時 4 本まで", async () => {
    held = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`o/r${i}`, { hash: "h", body: data() }]));
    let inFlight = 0;
    let max = 0;
    workerMock.mockImplementation(async (path: string) => {
      if (path === "/snapshots") return serve(path);
      max = Math.max(max, ++inFlight);
      await new Promise((r) => setTimeout(r, 100));
      inFlight--;
      return serve(path);
    });
    store.start();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(max).toBe(4);
    expect(bodies()).toBe(10);
  });

  it("hidden の間は止まり、visible に戻ると即時に読む", async () => {
    oneRepo();
    await started();
    setHidden(true);
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(requests("/snapshots")).toBe(1);
    setHidden(false);
    await flush();
    expect(requests("/snapshots")).toBe(2);
  });

  it("reauth-required で止まり、signed-in に戻ると再開する", async () => {
    oneRepo();
    await started();
    authListener!("reauth-required");
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(requests("/snapshots")).toBe(1);
    authListener!("signed-in");
    await flush();
    expect(requests("/snapshots")).toBe(2);
  });
});

describe("表示の差し替えとキャッシュ", () => {
  const cached = {
    version: 3,
    login: "me",
    syncedAt: 900_000,
    repos: {
      "o/a": {
        snapshot: { version: 1, repo: "o/a", source: "data.json", fetchedAt: 900_000, roots: [] },
        contentHash: "h0", lastSuccessAt: 900_000, lastError: null,
      },
    },
  };
  const withCache = async (value: unknown = cached) => {
    localStorage.setItem("hub.cache.v1", JSON.stringify(value));
    await reload();
  };
  const saved = () => JSON.parse(localStorage.getItem("hub.cache.v1")!);

  it("壊れた JSON・版違いは無視して空から始める", async () => {
    for (const raw of ["{oops", JSON.stringify({ ...cached, version: 2 }), JSON.stringify({ ...cached, repos: 1 })]) {
      localStorage.setItem("hub.cache.v1", raw);
      await reload();
      expect(state().repos).toEqual({});
      expect(state().fromCache).toBe(false);
    }
  });

  // 版 2 の保存値には avatars が無い。hash が同じでも読み直さないと、アイコンが出ないままになる。
  it("版 2 の保存値は使わず、本文を読み直して avatars を持つ", async () => {
    oneRepo();
    const doc = JSON.parse(held["o/a"].body);
    doc.issues[0].author = { login: "alice", avatarUrl: "https://avatars.githubusercontent.com/u/1" };
    held["o/a"].body = JSON.stringify(doc);
    await withCache({ ...cached, version: 2, repos: { "o/a": { ...cached.repos["o/a"], contentHash: "h1" } } });
    await started();
    expect(repo().snapshot!.roots[0].avatars).toEqual({ alice: "https://avatars.githubusercontent.com/u/1" });
  });

  it("repos は本文が揃った時に 1 回だけ差し替わり、それまではキャッシュが見える", async () => {
    await withCache();
    held = { "o/a": { hash: "h1", body: data([1, "open"]) }, "o/b": { hash: "h1", body: data() } };
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    override["/snapshots/o/b"] = async () => (await gate, new Response(data()));
    const before = state().repos;
    const seen: unknown[] = [before];
    store.subscribeStore(() => {
      if (seen.at(-1) !== state().repos) seen.push(state().repos);
    });
    await started();
    expect(state().progress).toEqual({ done: 1, total: 2 });
    expect(state().refreshing).toBe(true);
    expect(state().repos).toBe(before);
    expect(state().fromCache).toBe(true);
    release();
    await flush();
    expect(Object.keys(state().repos).sort()).toEqual(["o/a", "o/b"]);
    expect(state().refreshing).toBe(false);
    expect(state().fromCache).toBe(false);
    expect(seen).toHaveLength(2);
    expect(saved().repos["o/a"].contentHash).toBe("h1");
  });

  it("ユーザーが変わっていたら前ユーザーのキャッシュを消し、表示に入れない", async () => {
    await withCache({ ...cached, login: "someone-else" });
    oneRepo("o/b");
    await started();
    expect(Object.keys(state().repos)).toEqual(["o/b"]);
    expect(saved().login).toBe("me");
  });

  it("ログアウトでキャッシュと表示を消し、次のログインでは本文を取り直す", async () => {
    oneRepo();
    await started();
    authListener!("signed-out");
    expect(localStorage.getItem("hub.cache.v1")).toBeNull();
    expect(state().repos).toEqual({});
    authListener!("signed-in");
    await flush();
    expect(requests("/snapshots/o/a")).toBe(2);
  });

  it("差し替えで新規・状態が変わったノードを changed に出す", async () => {
    oneRepo();
    await started();
    expect(state().changed).toEqual([]);
    held["o/a"] = { hash: "h2", body: data([1, "needs"], [2, "open"]) };
    await nextPoll();
    expect(state().changed).toEqual(["o/a#1", "o/a#2"]);
  });
});

describe("合図（WebSocket）", () => {
  const MINUTE = 60_000;
  const lists = () => requests("/snapshots");
  const socket = () => sockets[sockets.length - 1];
  const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
  /** 生存確認に応えながら時間を進める。 */
  async function alive(ms: number) {
    for (let t = 0; t < ms; t += 10_000) {
      await pass(10_000);
      socket().receive("pong");
    }
  }
  async function open() {
    socket().open();
    await flush();
  }

  beforeEach(async () => {
    socketMock.mockImplementation(async () => {
      sockets.push(new FakeSocket());
      return sockets[sockets.length - 1];
    });
    oneRepo();
    await started();
  });

  it("合図を受けると、定期の取得を待たずに取り直す", async () => {
    expect(socketMock).toHaveBeenCalledWith("/signals", "hub.v1");
    await open();
    held["o/a"] = { hash: "h2", body: data([1, "needs"]) };
    socket().receive("changed");
    await flush();
    expect(repo().snapshot?.roots[0].state).toBe("needs");
  });

  it("接続できたら一度取り直し、接続中の定期の取得は 5 分ごと", async () => {
    await open();
    expect(lists()).toBe(2);
    await alive(5 * MINUTE - 10_000);
    expect(lists()).toBe(2);
    await alive(10_000);
    expect(lists()).toBe(3);
  });

  it("切れたら 60 秒ごとに戻り、つなぎ直せたら取り直す", async () => {
    await open();
    socketMock.mockRejectedValue(new Error("unavailable"));
    socket().drop();
    await pass(MINUTE);
    expect(lists()).toBe(3);
    await pass(MINUTE);
    expect(lists()).toBe(4);
    socketMock.mockImplementation(async () => (sockets.push(new FakeSocket()), socket()));
    await pass(MINUTE);
    const before = lists();
    await open();
    expect(lists()).toBe(before + 1);
  });

  it("つながらない間は、間隔を延ばしながら試し、60 秒ごとに更新する", async () => {
    socketMock.mockRejectedValue(new Error("unavailable"));
    socket().drop();
    socketMock.mockClear();
    await pass(1000 + 2000 + 4000);
    expect(socketMock).toHaveBeenCalledTimes(3);
    await pass(10 * MINUTE);
    expect(socketMock.mock.calls.length).toBeLessThan(20);
    expect(lists()).toBeGreaterThanOrEqual(10);
  });

  it("取得の実行中に来た合図は、その取得の後にもう一度読む", async () => {
    await open();
    let release!: (r: Response) => void;
    override["/snapshots"] = () => new Promise<Response>((resolve) => (release = resolve));
    socket().receive("changed");
    await flush();
    socket().receive("changed");
    const stale = serve.bind(null, "/snapshots");
    delete override["/snapshots"];
    const before = lists();
    release((await stale()) as Response);
    await flush();
    expect(lists()).toBe(before + 1);
  });

  it("生存確認に応えが無ければ切って、つなぎ直す", async () => {
    await open();
    const first = socket();
    await pass(30_000);
    expect(first.sent).toEqual(["ping"]);
    await pass(30_000);
    expect(first.closed).toBe(true);
    await pass(1000);
    expect(socket()).not.toBe(first);
  });

  it.each([
    ["画面が隠れる", () => setHidden(true)],
    ["ログアウトする", () => authListener!("signed-out")],
    ["停止する", () => store.stop()],
  ])("%sと切断し、つなぎ直さない", async (_label, leave) => {
    await open();
    const first = socket();
    leave();
    await pass(5 * MINUTE);
    expect(first.closed).toBe(true);
    expect(sockets).toHaveLength(1);
  });
});

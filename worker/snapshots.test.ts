// /api/snapshots。D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import worker, { type Env } from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 23, 12, 0, 0);
const MINUTE = 60_000;
const ORIGIN = "https://hub.example.com";
const ALICE = "ghu_ALICE_TOKEN";
const BOB = "ghu_BOB_TOKEN";

// ---------------------------------------------------------------- 偽の GitHub

/** 利用者が見える installation と、その配下で見えるリポジトリの ID。 */
type Visible = Record<number, number[]>;

class FakeGitHub {
  users = new Map<string, Visible>();
  sent: { url: URL; headers: Headers }[] = [];
  pageSize = 100;
  /** Response を返すか投げれば、その要求はそれで応える。 */
  fail: (url: URL) => Response | null = () => null;

  readonly fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    this.sent.push({ url, headers: request.headers });
    const failed = this.fail(url);
    if (failed) return failed;
    if (url.origin !== "https://api.github.com") return new Response(null, { status: 404 });
    const visible = this.users.get((request.headers.get("authorization") ?? "").replace(/^Bearer /, ""));
    if (!visible) return new Response(null, { status: 401 });
    if (url.pathname === "/user/installations") {
      return this.page(url, "installations", Object.keys(visible).map((id) => ({ id: Number(id) })));
    }
    const match = /^\/user\/installations\/(\d+)\/repositories$/.exec(url.pathname);
    const repos = match ? visible[Number(match[1])] : undefined;
    if (!repos) return new Response(null, { status: 404 });
    return this.page(url, "repositories", repos.map((id) => ({ id })));
  };

  private page(url: URL, key: string, items: unknown[]): Response {
    const page = Number(url.searchParams.get("page") ?? 1);
    const next = new URL(url);
    next.searchParams.set("page", String(page + 1));
    const headers: Record<string, string> =
      page * this.pageSize < items.length ? { link: `<${next.href}>; rel="next"` } : {};
    return Response.json(
      { total_count: items.length, [key]: items.slice((page - 1) * this.pageSize, page * this.pageSize) },
      { headers },
    );
  }
}

// ---------------------------------------------------------------- 土台

let db: D1Database;
let dispose: () => Promise<void>;
let github: FakeGitHub;
let env: Env;
/** Worker が D1 に出した SQL。 */
let queries: string[];
let consoleSpies: ReturnType<typeof vi.spyOn>[];

beforeAll(async () => {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  db = proxy.env.DB;
  dispose = proxy.dispose;
  for (const path of Object.keys(MIGRATIONS).sort()) {
    const sql = MIGRATIONS[path].replace(/--.*$/gm, "");
    for (const statement of sql.split(";").map((s) => s.trim()).filter(Boolean)) {
      await db.prepare(statement).run();
    }
  }
}, 60_000);

afterAll(async () => {
  await dispose?.();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
  github = new FakeGitHub();
  vi.stubGlobal("fetch", github.fetch);
  consoleSpies = (["log", "info", "warn", "error", "debug"] as const).map((m) =>
    vi.spyOn(console, m).mockImplementation(() => {}),
  );
  queries = [];
  const watched = new Proxy(db, {
    get(target, key) {
      if (key === "prepare") return (sql: string) => (queries.push(sql), target.prepare(sql));
      const value = Reflect.get(target, key) as unknown;
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
  env = { DB: watched, GITHUB_CLIENT_ID: "cid", GITHUB_APP_SLUG: "my-app", GITHUB_CLIENT_SECRET: "s3cret-value" };
});

afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  const tables = await db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('repos', 'access_cache')")
    .all<{ name: string }>();
  await db.batch(tables.results.map((t) => db.prepare(`DELETE FROM ${t.name}`)));
});

interface Seed {
  installation: number;
  id: number;
  name: string;
  data?: string | null;
  hash?: string | null;
  changedAt?: number | null;
  checkedAt?: number | null;
  error?: string | null;
  excluded?: number;
}

async function seed(...repos: Seed[]) {
  for (const r of repos) {
    const data = r.data === undefined ? `{"repo":"${r.name}"}` : r.data;
    await db
      .prepare(
        "INSERT INTO repos (installation_id, repo_id, full_name, data, content_hash, changed_at, checked_at, last_error, excluded) " +
          "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .bind(
        r.installation,
        r.id,
        r.name,
        data,
        r.hash === undefined ? (data === null ? null : `hash-${r.name}`) : r.hash,
        r.changedAt === undefined ? NOW - 2 * MINUTE : r.changedAt,
        r.checkedAt === undefined ? NOW - MINUTE : r.checkedAt,
        r.error ?? null,
        r.excluded ?? 0,
      )
      .run();
  }
}

const get = (path: string, token: string | null = ALICE, init: { method?: string; headers?: Record<string, string> } = {}) =>
  worker.fetch(
    new Request(ORIGIN + path, {
      method: init.method,
      headers: { ...(token === null ? {} : { authorization: `Bearer ${token}` }), ...init.headers },
    }),
    env,
    {} as ExecutionContext,
  );

const listed = async (token = ALICE): Promise<string[]> => {
  const res = await get("/api/snapshots", token);
  expect(res.status).toBe(200);
  return ((await res.json()) as { snapshots: { repo: string }[] }).snapshots.map((s) => s.repo);
};

const readSnapshots = () => queries.some((sql) => /\b(FROM|JOIN)\s+repos\b/i.test(sql));

const sha256 = async (text: string) =>
  Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");

const PATHS = ["/api/snapshots", "/api/snapshots/o/a"];

// ---------------------------------------------------------------- 認可に失敗する

describe("認可できない要求には、保存した内容を読まずにエラーを返す", () => {
  beforeEach(async () => {
    await seed({ installation: 1, id: 10, name: "o/a" });
    github.users.set(ALICE, { 1: [10] });
  });

  const rejected = async (status: number, error: string, token: string | null = ALICE, headers?: Record<string, string>) => {
    for (const path of PATHS) {
      const res = await get(path, token, { headers });
      expect([res.status, await res.json()]).toEqual([status, { error }]);
      expect(res.headers.get("cache-control")).toBe("no-store");
    }
    expect(readSnapshots()).toBe(false);
  };

  it("認可できた要求は保存した内容を読む（下の検査が空振りしないことの確認）", async () => {
    await listed();
    expect(readSnapshots()).toBe(true);
  });

  it("トークンが無ければ 401 で、GitHub にも問い合わせない", async () => {
    await rejected(401, "unauthorized", null);
    await rejected(401, "unauthorized", null, { authorization: "Bearer " });
    await rejected(401, "unauthorized", null, { authorization: `Basic ${ALICE}` });
    expect(github.sent).toEqual([]);
  });

  it("GitHub が受け付けないトークンは 401", async () => {
    await rejected(401, "unauthorized", "ghu_UNKNOWN");
  });

  it.each([
    ["サーバーエラー", () => new Response(null, { status: 500 })],
    ["レート制限", () => new Response(null, { status: 403, headers: { "x-ratelimit-remaining": "0" } })],
    ["通信の失敗", (): Response => { throw new Error(`boom ${ALICE}`); }],
    ["JSON でない応答", () => new Response("<html>")],
  ])("GitHub の%sは 502", async (_label, respond) => {
    github.fail = respond;
    await rejected(502, "upstream_error");
  });

  it("配下のリポジトリ一覧が途中で欠けたら、読めた分も返さない", async () => {
    await seed({ installation: 2, id: 20, name: "p/b" });
    github.users.set(ALICE, { 1: [10], 2: [20] });
    github.fail = (url) => (url.pathname === "/user/installations/2/repositories" ? new Response(null, { status: 500 }) : null);
    await rejected(502, "upstream_error");
  });

  it("GitHub が応答しなければ、30 秒以内に打ち切って 502", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    vi.setSystemTime(NOW);
    // AbortSignal.timeout は偽の時計に乗らないので、乗る同じ振る舞いに差し替える。
    vi.spyOn(AbortSignal, "timeout").mockImplementation((ms) => {
      const deadline = new AbortController();
      setTimeout(() => deadline.abort(new DOMException("timed out", "TimeoutError")), ms);
      return deadline.signal;
    });
    let asked = () => {};
    const hanging = new Promise<void>((resolve) => (asked = resolve));
    vi.stubGlobal(
      "fetch",
      (_input: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
          asked();
        }),
    );

    const pending = get("/api/snapshots");
    await hanging;
    await vi.advanceTimersByTimeAsync(30_000);
    const res = await pending;

    expect([res.status, await res.json()]).toEqual([502, { error: "upstream_error" }]);
    expect(readSnapshots()).toBe(false);
  });

  it("期限の切れた前回の結果は、確認に失敗しても使わない", async () => {
    await listed();
    vi.setSystemTime(NOW + 10 * MINUTE);
    queries = [];
    github.fail = () => new Response(null, { status: 500 });
    await rejected(502, "upstream_error");
  });
});

// ---------------------------------------------------------------- 見える範囲

describe("GET /api/snapshots", () => {
  it("見えるリポジトリだけを、本文なしで返す", async () => {
    await seed(
      { installation: 1, id: 10, name: "o/a", changedAt: 1000, checkedAt: 2000 },
      { installation: 1, id: 11, name: "o/secret" },
      { installation: 2, id: 20, name: "p/other" },
      { installation: 3, id: 30, name: "q/c", data: null, changedAt: null, checkedAt: 3000, error: "HTTP 500" },
    );
    github.users.set(ALICE, { 1: [10], 3: [30] });

    const res = await get("/api/snapshots");

    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.json()).toEqual({
      snapshots: [
        { repo: "o/a", content_hash: "hash-o/a", changed_at: 1000, checked_at: 2000, last_error: null },
        { repo: "q/c", content_hash: null, changed_at: null, checked_at: 3000, last_error: "HTTP 500" },
      ],
      stale_after_ms: 90 * 60_000,
    });
  });

  it("data.json が無いと分かったリポジトリと、まだ確認していないリポジトリは出さない", async () => {
    await seed(
      { installation: 1, id: 10, name: "o/a" },
      { installation: 1, id: 11, name: "o/gone", excluded: 1 },
      { installation: 1, id: 12, name: "o/new", data: null, changedAt: null, checkedAt: null },
    );
    github.users.set(ALICE, { 1: [10, 11, 12] });
    expect(await listed()).toEqual(["o/a"]);
  });

  it("同じ repo_id でも、見えない installation の行は返さない", async () => {
    await seed({ installation: 1, id: 10, name: "o/a" }, { installation: 2, id: 10, name: "old-owner/a" });
    github.users.set(ALICE, { 1: [10] });
    expect(await listed()).toEqual(["o/a"]);
    expect((await get("/api/snapshots/old-owner/a")).status).toBe(404);
  });

  it("GitHub の一覧が複数ページでも全部見える", async () => {
    await seed(
      { installation: 1, id: 10, name: "o/a" },
      { installation: 1, id: 11, name: "o/b" },
      { installation: 2, id: 20, name: "p/c" },
    );
    github.users.set(ALICE, { 1: [10, 11], 2: [20] });
    github.pageSize = 1;
    expect(await listed()).toEqual(["o/a", "o/b", "p/c"]);
  });

  it("停滞とみなす時間は、見えない分も含む全リポジトリを 1 回 2 件ずつ一巡する時間に 1 回分を足す", async () => {
    const staleAfter = async () =>
      ((await (await get("/api/snapshots", ALICE)).json()) as { stale_after_ms: number }).stale_after_ms;
    github.users.set(ALICE, {});
    expect(await staleAfter()).toBe(90 * 60_000);
    await db
      .prepare(
        "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 40) " +
          "INSERT INTO repos (installation_id, repo_id, full_name) SELECT 999, i, 'x/' || i FROM n",
      )
      .run();
    const total = (await db.prepare("SELECT count(*) AS n FROM repos").first<{ n: number }>())!.n;
    expect(await staleAfter()).toBe((Math.ceil(total / 2) + 1) * 30 * 60_000);
  });

  it("見えるリポジトリが無ければ空の一覧", async () => {
    await seed({ installation: 1, id: 10, name: "o/a" });
    github.users.set(ALICE, {});
    expect(await listed()).toEqual([]);
  });
});

describe("GET /api/snapshots/{owner}/{repo}", () => {
  beforeEach(async () => {
    await seed(
      { installation: 1, id: 10, name: "o/a", data: '{ "version": 1,\n  "題": "原文" }\n' },
      { installation: 1, id: 11, name: "o/secret" },
      { installation: 1, id: 12, name: "o/gone", excluded: 1 },
      { installation: 1, id: 13, name: "o/empty", data: null },
    );
    github.users.set(ALICE, { 1: [10, 12, 13] });
  });

  it("保存した data.json の原文を返す", async () => {
    const res = await get("/api/snapshots/o/a");
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/json");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.text()).toBe('{ "version": 1,\n  "題": "原文" }\n');
  });

  it("権限が無い・存在しない・本文が無いは、区別できない同じ 404", async () => {
    const answers = [];
    for (const name of ["o/secret", "o/nothing", "o/gone", "o/empty"]) {
      const res = await get(`/api/snapshots/${name}`);
      answers.push({ status: res.status, headers: [...res.headers], body: await res.text() });
    }
    expect(answers[0].status).toBe(404);
    expect(JSON.parse(answers[0].body)).toEqual({ error: "not_found" });
    for (const answer of answers) expect(answer).toEqual(answers[0]);
  });
});

describe("要求の形", () => {
  it("GET 以外は 405、別 Origin は 403 で、GitHub にも問い合わせない", async () => {
    for (const path of PATHS) {
      expect((await get(path, ALICE, { method: "POST" })).status).toBe(405);
      expect((await get(path, ALICE, { headers: { origin: "https://evil.example" } })).status).toBe(403);
    }
    expect(github.sent).toEqual([]);
  });

  it("パスの形が違えば 404", async () => {
    for (const path of ["/api/snapshots/", "/api/snapshots/o", "/api/snapshots/o/a/b"]) {
      expect((await get(path)).status).toBe(404);
    }
  });
});

// ---------------------------------------------------------------- access_cache

describe("認可結果は 10 分だけ使い回す", () => {
  beforeEach(async () => {
    await seed({ installation: 1, id: 10, name: "o/a" }, { installation: 1, id: 11, name: "o/b" });
    github.users.set(ALICE, { 1: [10, 11] });
    github.users.set(BOB, { 1: [11] });
  });

  it("10 分未満は GitHub を引かず、10 分で引き直して権限の変化を反映する", async () => {
    await listed();
    const first = github.sent.length;
    github.users.set(ALICE, { 1: [10] });

    vi.setSystemTime(NOW + 10 * MINUTE - 1);
    expect(await listed()).toEqual(["o/a", "o/b"]);
    expect(github.sent.length).toBe(first);

    vi.setSystemTime(NOW + 10 * MINUTE);
    expect(await listed()).toEqual(["o/a"]);
    expect(github.sent.length).toBeGreaterThan(first);
  });

  it("別のトークンには使い回さない", async () => {
    expect(await listed(ALICE)).toEqual(["o/a", "o/b"]);
    expect(await listed(BOB)).toEqual(["o/b"]);
  });

  it("保存するのはトークンの SHA-256 で、期限切れの行は残さない", async () => {
    await listed(ALICE);
    const rows = async () => (await db.prepare("SELECT * FROM access_cache").all<Record<string, unknown>>()).results;
    expect(await rows()).toEqual([
      { token_hash: await sha256(ALICE), repo_ids: expect.any(String), expires_at: NOW + 10 * MINUTE },
    ]);
    expect(JSON.stringify(await rows())).not.toContain(ALICE);

    vi.setSystemTime(NOW + 11 * MINUTE);
    await listed(BOB);
    expect((await rows()).map((r) => r.token_hash)).toEqual([await sha256(BOB)]);
  });
});

describe("秘匿", () => {
  it("トークンとそのハッシュを、ログにもエラー応答にも出さない", async () => {
    await seed({ installation: 1, id: 10, name: "o/a" });
    github.users.set(ALICE, { 1: [10] });
    const bodies = [];
    for (const fail of [
      () => new Response(`bad ${ALICE}`, { status: 500 }),
      () => new Response(null, { status: 401 }),
      (): Response => { throw new Error(`boom ${ALICE}`); },
    ]) {
      github.fail = fail;
      const res = await get("/api/snapshots");
      expect(res.ok).toBe(false);
      bodies.push(await res.text());
    }
    github.fail = () => null;
    bodies.push(await (await get("/api/snapshots/o/nothing")).text());

    for (const s of [ALICE, await sha256(ALICE)]) expect(bodies.join()).not.toContain(s);
    expect(consoleSpies.every((s) => s.mock.calls.length === 0)).toBe(true);
  });
});

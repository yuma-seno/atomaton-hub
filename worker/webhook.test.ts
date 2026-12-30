// GitHub App の Webhook。POST /api/webhook に署名付きの知らせを送り、D1 と GitHub への要求で確かめる。
// D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { createHmac } from "node:crypto";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import { countingD1 } from "./fixtures/d1";
import { storedText } from "./fixtures/data";
import { FakeGitHub } from "./fixtures/github";
import worker, { type Env } from "./index";
import { sendWebPush } from "./webpush";

vi.mock("./webpush", () => ({ sendWebPush: vi.fn() }));
const send = vi.mocked(sendWebPush);

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 25, 12, 0, 0);
const MINUTE = 60_000;
const CYCLE = 30 * MINUTE;
const SECRET = "webhook-s3cret";
const DASHBOARD = "refs/heads/atomaton-dashboard";
const at = (ms: number) => new Date(ms).toISOString();

let db: D1Database;
let dispose: () => Promise<void>;
let github: FakeGitHub;
let privateKey: string;
let env: Env & { GITHUB_WEBHOOK_SECRET?: string; VAPID_PRIVATE_KEY?: string; VAPID_SUBJECT?: string };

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
  const pair = (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const der = new Uint8Array((await crypto.subtle.exportKey("pkcs8", pair.privateKey)) as ArrayBuffer);
  privateKey = `-----BEGIN PRIVATE KEY-----\n${btoa(String.fromCharCode(...der))}\n-----END PRIVATE KEY-----\n`;
}, 60_000);

afterAll(async () => {
  await dispose?.();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
  github = new FakeGitHub();
  vi.stubGlobal("fetch", github.fetch);
  vi.spyOn(console, "log").mockImplementation(() => {});
  env = {
    DB: db,
    GITHUB_CLIENT_ID: "cid",
    GITHUB_APP_SLUG: "my-app",
    GITHUB_CLIENT_SECRET: "s3cret-value",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
    GITHUB_WEBHOOK_SECRET: SECRET,
  };
});

afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  const tables = await db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '\\_cf%' ESCAPE '\\'")
    .all<{ name: string }>();
  await db.batch(tables.results.map((t) => db.prepare(`DELETE FROM ${t.name}`)));
});

/** waitUntil に渡された仕事も終わらせる。 */
function context() {
  const pending: Promise<unknown>[] = [];
  const ctx = { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => {} } as unknown as ExecutionContext;
  return { ctx, settled: () => Promise.all(pending) };
}

async function cron(at = NOW) {
  vi.setSystemTime(at);
  const { ctx, settled } = context();
  await (worker as ExportedHandler<Env>).scheduled!({ scheduledTime: at, cron: "*/30 * * * *", noRetry: () => {} }, env, ctx);
  await settled();
}

const sign = (body: string, secret = SECRET) => `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;

/** GitHub と同じく Origin を付けずに送る。signature に null を渡すと署名ヘッダーを付けない。 */
async function deliver(event: string, payload: object, signature?: string | null) {
  const body = JSON.stringify(payload);
  const headers: Record<string, string> = { "content-type": "application/json", "x-github-event": event };
  if (signature !== null) headers["x-hub-signature-256"] = signature ?? sign(body);
  const { ctx, settled } = context();
  const res = await (worker.fetch as (r: Request, e: Env, c: ExecutionContext) => Promise<Response>)(
    new Request("https://hub.example.com/api/webhook", { method: "POST", headers, body }),
    env,
    ctx,
  );
  await settled();
  return res;
}

const repoOf = (name: string) => {
  const { id } = github.repo(name);
  return { id, full_name: name };
};
const push = (name: string, ref = DASHBOARD, installation = 1) =>
  deliver("push", { ref, repository: repoOf(name), installation: { id: installation } });

/** data は、保存の形によらず原文にして返す。 */
const rows = async () => {
  const { results } = await db.prepare("SELECT * FROM repos ORDER BY full_name").all<{
    full_name: string; data: string | null; etag: string | null; excluded: number; last_error: string | null;
  }>();
  return Promise.all(results.map(async (r) => ({ ...r, data: await storedText(r.data) })));
};
const stored = async () => (await rows()).map((r) => [r.full_name, r.data]);

function change(name: string, version = 2) {
  Object.assign(github.repo(name), { data: `{"repo":"${name}","v":${version}}`, etag: `"${name}-${version}"` });
}

describe("署名", () => {
  beforeEach(async () => {
    github.install(1, "o/a");
    await cron();
    change("o/a");
    github.sent.length = 0;
  });

  const payload = () => ({ ref: DASHBOARD, repository: repoOf("o/a"), installation: { id: 1 } });

  it.each([
    ["別の合言葉で署名した", () => sign(JSON.stringify(payload()), "other")],
    ["別の本文の署名を使った", () => sign("{}")],
    ["形が違う", () => "sha256=zz"],
    ["署名が無い", () => null],
  ])("%s知らせは 401 で、何もしない", async (_label, signature) => {
    expect((await deliver("push", payload(), signature())).status).toBe(401);
    expect(github.sent).toEqual([]);
    expect(await stored()).toEqual([["o/a", '{"repo":"o/a"}']]);
  });

  it("合言葉が未設定なら、空の鍵の署名も 401", async () => {
    env.GITHUB_WEBHOOK_SECRET = undefined;
    expect((await deliver("push", payload(), sign(JSON.stringify(payload()), ""))).status).toBe(401);
    expect(github.sent).toEqual([]);
  });
});

describe("push", () => {
  beforeEach(async () => {
    github.install(1, "o/a", "o/b");
    await cron();
    change("o/a");
    change("o/b");
    github.sent.length = 0;
  });

  it("atomaton-dashboard への push は、そのリポジトリだけをその場で取り直す", async () => {
    expect((await push("o/a")).ok).toBe(true);

    expect(github.reads()).toEqual(["o/a"]);
    expect(await stored()).toEqual([
      ["o/a", '{"repo":"o/a","v":2}'],
      ["o/b", '{"repo":"o/b"}'],
    ]);
  });

  it("前回の ETag を付けて読み、304 なら内容を保つ", async () => {
    await push("o/a");
    github.sent.length = 0;

    await push("o/a");

    const read = github.sent.find((s) => github.target(s.url))!;
    expect(read.headers.get("if-none-match")).toBe('"o/a-2"');
    expect((await rows())[0]).toMatchObject({ data: '{"repo":"o/a","v":2}', etag: '"o/a-2"', last_error: null });
  });

  it.each(["refs/heads/main", "refs/tags/atomaton-dashboard", "refs/heads/atomaton-dashboard-2"])(
    "%s への push では GitHub を読まない",
    async (ref) => {
      expect((await push("o/a", ref)).ok).toBe(true);
      expect(github.sent).toEqual([]);
    },
  );

  it.each(["ping", "issues"])("%s の知らせは受け取るだけ", async (event) => {
    expect((await deliver(event, { ref: DASHBOARD, repository: repoOf("o/a"), installation: { id: 1 } })).ok).toBe(true);
    expect(github.sent).toEqual([]);
  });

  it("まだ発見していないリポジトリの push も、その場で保存する", async () => {
    github.installations.get(1)!.push({ id: 5000, name: "o/new", data: '{"repo":"new"}', etag: '"n-1"' });

    await push("o/new");

    expect(await stored()).toContainEqual(["o/new", '{"repo":"new"}']);
  });

  it("ブランチが消えた（404）なら excluded にする", async () => {
    github.repo("o/a").data = null;
    await push("o/a");
    expect((await rows())[0]).toMatchObject({ excluded: 1 });
  });

  it("取得に失敗しても前回の内容を保ち、last_error に残す", async () => {
    github.fail = (s) => (github.target(s.url) ? new Response(null, { status: 500 }) : null);

    await push("o/a");

    expect((await rows())[0]).toMatchObject({ data: '{"repo":"o/a"}' });
    expect((await rows())[0].last_error).toContain("500");
  });
});

describe("インストール", () => {
  const installation = (action: string, repositories = github.installations.get(1)!.map((r) => repoOf(r.name))) =>
    deliver("installation", { action, installation: { id: 1 }, repositories });

  it("インストールの直後に、Cron を待たずに初回の取得をする", async () => {
    github.install(1, "o/a", "o/b");

    expect((await installation("created")).ok).toBe(true);

    expect(await stored()).toEqual([
      ["o/a", '{"repo":"o/a"}'],
      ["o/b", '{"repo":"o/b"}'],
    ]);
  });

  it("追加されたリポジトリだけを、その場で取得する", async () => {
    github.install(1, "o/a");
    await cron();
    github.installations.get(1)!.push({ id: 5000, name: "o/new", data: '{"repo":"new"}', etag: '"n-1"' });
    github.sent.length = 0;

    await deliver("installation_repositories", {
      action: "added",
      installation: { id: 1 },
      repositories_added: [repoOf("o/new")],
      repositories_removed: [],
    });

    expect(github.reads()).toEqual(["o/new"]);
    expect(await stored()).toContainEqual(["o/new", '{"repo":"new"}']);
  });

  it("アンインストールの知らせの後、行は遅くとも次の Cron で消える", async () => {
    github.install(1, "o/a");
    github.install(2, "p/a");
    await cron();
    const repositories = [repoOf("o/a")];
    github.installations.delete(1);

    expect((await installation("deleted", repositories)).ok).toBe(true);
    await cron(NOW + CYCLE);

    expect((await rows()).map((r) => r.full_name)).toEqual(["p/a"]);
  });

  it("リポジトリが多くても 1 回の要求は 50 未満で、残りは Cron が取得する", async () => {
    const names = Array.from({ length: 60 }, (_, i) => `o/r${String(i).padStart(2, "0")}`);
    github.install(1, ...names);
    const d1 = countingD1(db);
    env.DB = d1.db;

    await installation("created");

    expect(github.reads().length).toBeGreaterThan(0);
    expect(github.sent.length + d1.executed()).toBeLessThan(50);
    const complete = async () => (await rows()).filter((r) => r.data !== null).length === names.length;
    for (let run = 1; run <= 10 && !(await complete()); run++) await cron(NOW + run * CYCLE);
    expect(await complete()).toBe(true);
  });
});

// ---------------------------------------------------------------- 通知

interface Issue {
  number: number;
  state?: "needs" | "running" | "open" | "done";
  author?: string;
  lastHumanComment?: { login: string; at: string };
}

const dataJson = (...issues: Issue[]) =>
  JSON.stringify({
    schemaVersion: 2,
    unlinkedPrs: [],
    issues: issues.map(({ number, state = "open", author = "alice", lastHumanComment }) => ({
      number,
      title: `issue ${number}`,
      state,
      updatedAt: at(NOW),
      author: { login: author },
      agent: null,
      commenters: [],
      prs: [],
      children: [],
      ...(lastHumanComment ? { lastHumanComment } : {}),
    })),
  });

const subscribe = (login: string, endpoint = `https://push.example.com/${login}`) =>
  db
    .prepare("INSERT INTO push_subscriptions (login, endpoint, p256dh, auth, created_at) VALUES (?, ?, 'P', 'A', ?)")
    .bind(login, endpoint, at(NOW))
    .run();

const follow = (login: string, rootKey: string) =>
  db.prepare("INSERT OR IGNORE INTO follows (login, root_key, created_at) VALUES (?, ?, ?)").bind(login, rootKey, at(NOW)).run();

const sent = () => send.mock.calls.map(([sub, payload]) => [sub.endpoint.split("/").pop(), payload.tag]).sort();

/** 参加する全実行がその地点に届くまで待つ。どちらかが先に終わったら残りを解き、タイムアウトにしない。 */
function createBarrier(parties: number) {
  let active = parties;
  let waiting = 0;
  let waiters: (() => void)[] = [];
  const flush = () => {
    const release = waiters;
    waiters = [];
    waiting = 0;
    for (const resolve of release) resolve();
  };
  return {
    wait: () => {
      if (active < 2) return Promise.resolve();
      waiting++;
      if (waiting >= active) {
        flush();
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => waiters.push(resolve));
    },
    leave: () => {
      active--;
      if (waiting >= active) flush();
    },
  };
}

/** notify_state と notify_queue の読み込み後で待ち合わせ、競合の最悪の重なりを決定的に起こす D1。 */
function barrierD1(real: D1Database, parties: number) {
  const originals = new WeakMap<D1PreparedStatement, D1PreparedStatement>();
  const seen = createBarrier(parties);
  const queue = createBarrier(parties);
  const barrierFor = (sql: string) => {
    if (/^\s*SELECT\b/i.test(sql) && /\bJOIN\s+notify_state\b/i.test(sql)) return seen;
    if (/^\s*SELECT\b/i.test(sql) && /\bFROM\s+notify_queue\b/i.test(sql)) return queue;
    return null;
  };
  const wrap = (statement: D1PreparedStatement, sql: string): D1PreparedStatement => {
    const barrier = barrierFor(sql);
    const wrapped = {
      bind: (...values: unknown[]) => wrap(statement.bind(...values), sql),
      run: () => statement.run(),
      all: async () => {
        const result = await statement.all();
        if (barrier) await barrier.wait();
        return result;
      },
      first: async (...args: [string?]) => {
        const result = await statement.first(...(args as [string]));
        if (barrier) await barrier.wait();
        return result;
      },
      raw: async (...args: [{ columnNames?: true }?]) => {
        const result = await statement.raw(...(args as []));
        if (barrier) await barrier.wait();
        return result;
      },
    } as unknown as D1PreparedStatement;
    originals.set(wrapped, statement);
    return wrapped;
  };
  return {
    db: {
      prepare: (sql: string) => wrap(real.prepare(sql), sql),
      batch: (statements: D1PreparedStatement[]) => real.batch(statements.map((s) => originals.get(s)!)),
    } as unknown as D1Database,
    leave: () => {
      seen.leave();
      queue.leave();
    },
  };
}

describe("通知", () => {
  beforeEach(() => {
    send.mockReset();
    send.mockResolvedValue({ status: 201 });
    github.fail = (s) => (s.url.pathname.endsWith("/permission") ? Response.json({ permission: "read" }) : null);
    env.VAPID_PUBLIC_KEY = "pub";
    env.VAPID_PRIVATE_KEY = "priv";
    env.VAPID_SUBJECT = "https://hub.example.com";
  });

  async function seedChangedRepo() {
    github.install(1, "o/a");
    github.repo("o/a").data = dataJson({ number: 1, state: "open", author: "alice" });
    await subscribe("alice");
    await follow("alice", "o/a#1");
    await cron();

    vi.setSystemTime(NOW + 10 * MINUTE);
    Object.assign(github.repo("o/a"), {
      data: dataJson(
        { number: 1, state: "open", author: "alice", lastHumanComment: { login: "bob", at: at(NOW + 5 * MINUTE) } },
        { number: 2, state: "needs", author: "alice" },
      ),
      etag: '"o/a-2"',
    });
    send.mockClear();
    github.sent.length = 0;
  }

  it("atomaton-dashboard への push の Webhook で、needs と lastHumanComment の通知がその場で送られる", async () => {
    await seedChangedRepo();

    expect((await push("o/a")).ok).toBe(true);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "needs:o/a#2"],
    ]);
    await cron(NOW + CYCLE);
    expect(send).toHaveBeenCalledTimes(2);
  });

  // 改名した直後の push は、新しい名前のフォローが無いまま通知を調べると、コメントを落とす。
  it.each([
    ["コメントの push が改名後の最初の知らせ", false],
    ["改名後、中身が同じ push の後にコメントの push", true],
  ])("改名の後のコメントは、Cron を待たずに作成者へ届く（%s）", async (_label, unchangedFirst) => {
    const issue = { number: 1, state: "open" as const, author: "alice" };
    github.install(1, "o/a");
    const repo = github.repo("o/a");
    repo.data = dataJson(issue);
    await subscribe("alice");
    await cron();
    repo.name = "o/renamed";
    if (unchangedFirst) await push("o/renamed");

    Object.assign(repo, {
      data: dataJson({ ...issue, lastHumanComment: { login: "bob", at: at(NOW + 5 * MINUTE) } }),
      etag: '"o/a-2"',
    });
    vi.setSystemTime(NOW + 10 * MINUTE);
    await push("o/renamed");

    expect(sent()).toEqual([["alice", "comment:o/renamed#1"]]);
  });

  it("cron 同士が同時に走り、notify_state と notify_queue の読み込み後で重なっても、通知は 1 回だけ", async () => {
    await seedChangedRepo();
    const barrier = barrierD1(db, 2);
    env.DB = barrier.db;

    await Promise.all([
      cron(NOW + 10 * MINUTE).finally(barrier.leave),
      cron(NOW + 10 * MINUTE).finally(barrier.leave),
    ]);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "needs:o/a#2"],
    ]);
  });

  it("cron と Webhook が同時に走り、notify_state と notify_queue の読み込み後で重なっても、通知は 1 回だけ", async () => {
    await seedChangedRepo();
    const barrier = barrierD1(db, 2);
    env.DB = barrier.db;

    await Promise.all([
      cron(NOW + 10 * MINUTE).finally(barrier.leave),
      push("o/a").finally(barrier.leave),
    ]);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "needs:o/a#2"],
    ]);
  });

  it("VAPID 設定済みの push Webhook でも、外部要求の合計は 50 未満", async () => {
    await seedChangedRepo();
    const d1 = countingD1(db);
    env.DB = d1.db;

    await push("o/a");

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "needs:o/a#2"],
    ]);
    expect(github.sent.length + send.mock.calls.length + d1.executed()).toBeLessThan(50);
  });

  it("VAPID 設定済みで 60 リポジトリの installation Webhook でも、通知しながら外部要求の合計は 50 未満", async () => {
    const names = Array.from({ length: 60 }, (_, i) => `o/r${String(i).padStart(2, "0")}`);
    github.install(1, ...names);
    for (const name of names) github.repo(name).data = dataJson({ number: 1, state: "needs", author: "alice" });
    await subscribe("alice");
    const d1 = countingD1(db);
    env.DB = d1.db;

    await deliver("installation", {
      action: "created",
      installation: { id: 1 },
      repositories: names.map((name) => repoOf(name)),
    });

    expect(github.reads().length).toBeGreaterThan(0);
    expect(send.mock.calls.length).toBeGreaterThan(0);
    expect(github.sent.length + send.mock.calls.length + d1.executed()).toBeLessThan(50);
  });
});

// ---------------------------------------------------------------- 根の作成者の自動フォロー

describe("push の後の自動フォロー", () => {
  const root = (number: number, login = "alice", title = "t") => ({ number, title, author: { login } });
  /** 200 件の根。GitHub の data.json は番号順とは限らない。 */
  const many = Array.from({ length: 200 }, (_, i) => root(i + 1));

  async function publish(version: number, issues: object[]) {
    Object.assign(github.repo("o/a"), { data: JSON.stringify({ issues }), etag: `"o/a-${version}"` });
  }
  const follows = async () =>
    (await db.prepare("SELECT login, root_key FROM follows").all<{ login: string; root_key: string }>()).results.map(
      (f) => `${f.login} ${f.root_key}`,
    );

  beforeEach(async () => {
    github.install(1, "o/a");
    await publish(1, many);
    await cron();
  });

  it("根の番号と作成者が同じなら、内容や並びが変わっても、根の数に比例して読まない", async () => {
    await publish(2, [...many].reverse().map((i) => ({ ...i, title: "renamed" })));
    const counted = countingD1(db);
    env.DB = counted.db;

    await push("o/a");

    expect(await stored()).toEqual([["o/a", github.repo("o/a").data]]);
    expect(counted.rowsRead()).toBeLessThan(20);
  });

  it("根が増えたら、その場で作成者をフォローにする", async () => {
    await publish(2, [...many, root(201, "bob")]);

    await push("o/a");

    expect(await follows()).toContain("bob o/a#201");
  });

  it("根の作成者が変わったら、その場で新しい作成者をフォローにする", async () => {
    await publish(2, [root(1, "bob"), ...many.slice(1)]);

    await push("o/a");

    expect(await follows()).toContain("bob o/a#1");
  });
});

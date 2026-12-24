// GitHub App の Webhook。POST /api/webhook に署名付きの知らせを送り、D1 と GitHub への要求で確かめる。
// D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { createHmac } from "node:crypto";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import { FakeGitHub } from "./fixtures/github";
import worker, { type Env } from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 25, 12, 0, 0);
const CYCLE = 30 * 60_000;
const SECRET = "webhook-s3cret";
const DASHBOARD = "refs/heads/atomaton-dashboard";

let db: D1Database;
let dispose: () => Promise<void>;
let github: FakeGitHub;
let privateKey: string;
let env: Env & { GITHUB_WEBHOOK_SECRET?: string };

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

const rows = async () =>
  (await db.prepare("SELECT * FROM repos ORDER BY full_name").all<{
    full_name: string; data: string | null; etag: string | null; excluded: number; last_error: string | null;
  }>()).results;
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
    let queries = 0;
    env.DB = { prepare: (sql: string) => (queries++, db.prepare(sql)), batch: db.batch.bind(db) } as D1Database;

    await installation("created");

    expect(github.reads().length).toBeGreaterThan(0);
    expect(github.sent.length + queries).toBeLessThan(50);
    const complete = async () => (await rows()).filter((r) => r.data !== null).length === names.length;
    for (let run = 1; run <= 10 && !(await complete()); run++) await cron(NOW + run * CYCLE);
    expect(await complete()).toBe(true);
  });
});

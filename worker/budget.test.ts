// Cron 1 回の外部要求の上限（Cloudflare 無料プランは 50）。GitHub への要求、Push の送信、D1 の文を合わせて数える。
// D1 は batch を 1 件と数えるが、ここでは文を 1 つずつ数えて厳しい側に置く。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import { countingD1 } from "./fixtures/d1";
import { FakeGitHub } from "./fixtures/github";
import worker, { type Env } from "./index";
import { sendWebPush } from "./webpush";

vi.mock("./webpush", () => ({ sendWebPush: vi.fn() }));
const send = vi.mocked(sendWebPush);

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 25, 12, 0, 0);
const CYCLE = 30 * 60_000;

let db: D1Database;
let dispose: () => Promise<void>;
let github: FakeGitHub;
let privateKey: string;
let d1: ReturnType<typeof countingD1>;
let env: Env & { VAPID_PRIVATE_KEY: string; VAPID_SUBJECT: string };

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
  github = new FakeGitHub();
  github.fail = (s) => (s.url.pathname.endsWith("/permission") ? Response.json({ permission: "read" }) : null);
  vi.stubGlobal("fetch", github.fetch);
  vi.spyOn(console, "log").mockImplementation(() => {});
  send.mockReset();
  send.mockResolvedValue({ status: 201 });
  d1 = countingD1(db);
  env = {
    DB: d1.db,
    GITHUB_CLIENT_ID: "cid",
    GITHUB_APP_SLUG: "my-app",
    GITHUB_CLIENT_SECRET: "s3cret-value",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
    VAPID_PUBLIC_KEY: "pub",
    VAPID_PRIVATE_KEY: "priv",
    VAPID_SUBJECT: "https://hub.example.com",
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

/** Cron を 1 回起こし、その回の外部要求の数を返す。 */
async function cron(run: number): Promise<number> {
  const at = NOW + run * CYCLE;
  vi.setSystemTime(at);
  const count = () => github.sent.length + send.mock.calls.length + d1.executed();
  const before = count();
  const pending: Promise<unknown>[] = [];
  await (worker as ExportedHandler<Env>).scheduled!(
    { scheduledTime: at, cron: "*/30 * * * *", noRetry: () => {} },
    env,
    { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => {} } as unknown as ExecutionContext,
  );
  await Promise.all(pending);
  return count() - before;
}

/** number 番から count 件の「手が必要」な Issue を持つ data.json。 */
const needs = (count: number) =>
  JSON.stringify({
    schemaVersion: 2,
    unlinkedPrs: [],
    issues: Array.from({ length: count }, (_, i) => ({
      number: i + 1,
      title: `issue ${i + 1}`,
      state: "needs",
      updatedAt: "2026-12-25T00:00:00Z",
      author: { login: "alice" },
      agent: null,
      commenters: [],
      prs: [],
      children: [],
    })),
  });

const subscribe = (endpoint: string) =>
  db.prepare("INSERT INTO push_subscriptions (login, endpoint, p256dh, auth, created_at) VALUES ('alice', ?, 'P', 'A', '')").bind(endpoint).run();

const delivered = () => send.mock.calls.map(([sub, payload]) => `${sub.endpoint} ${payload.tag}`);

/** 回すたびに上限を確かめる。done になった後も 2 回回して、送り直しが無いことを見られるようにする。 */
async function runUntil(done: () => Promise<boolean> | boolean, max: number) {
  let run = 0;
  while (run < max && !(await done())) expect(await cron(run++)).toBeLessThan(50);
  expect(await done()).toBe(true);
  for (let extra = 0; extra < 2; extra++) expect(await cron(run++)).toBeLessThan(50);
}

describe("Cron 1 回の外部要求は 50 未満", () => {
  it("送りきれない通知は次の回に続け、同じものを二度送らない", async () => {
    github.install(1, "o/a");
    github.repo("o/a").data = needs(80);
    await subscribe("https://push.example.com/1");

    await runUntil(() => send.mock.calls.length >= 80, 10);

    expect(new Set(delivered()).size).toBe(80);
    expect(delivered()).toHaveLength(80);
  }, 30_000);

  it("発見・取得・権限確認・送信・購読の削除がどれも多い回でも超えない", async () => {
    const repos: string[] = [];
    for (let id = 1; id <= 12; id++) {
      const names = [`u${id}/a`, `u${id}/b`, `u${id}/c`];
      github.install(id, ...names);
      names.forEach((n) => (github.repo(n).data = needs(1)));
      repos.push(...names);
    }
    await subscribe("https://push.example.com/kept");
    await subscribe("https://push.example.com/gone");
    send.mockImplementation(async (sub) => ({ status: sub.endpoint.endsWith("gone") ? 410 : 201 }));
    const kept = () => delivered().filter((d) => d.includes("/kept "));

    await runUntil(() => kept().length >= repos.length, 20);

    expect(new Set(kept()).size).toBe(repos.length);
    expect(kept()).toHaveLength(repos.length);
  }, 60_000);

  it("発見に失敗し続ける installation が多くても、残りの取得と通知は進む", async () => {
    for (let id = 1; id <= 20; id++) github.install(id, `broken${id}/a`);
    const repos = ["u21/a", "u22/a", "u23/a"];
    repos.forEach((name, i) => {
      github.install(21 + i, name);
      github.repo(name).data = needs(1);
    });
    github.fail = (s) => {
      if (s.url.pathname.endsWith("/permission")) return Response.json({ permission: "read" });
      const id = /^\/app\/installations\/(\d+)\/access_tokens$/.exec(s.url.pathname)?.[1];
      return Number(id) <= 20 ? new Response(null, { status: 403 }) : null;
    };
    await subscribe("https://push.example.com/1");

    await runUntil(() => send.mock.calls.length >= repos.length, 10);

    expect(new Set(delivered()).size).toBe(repos.length);
  }, 60_000);

  it("画面への合図も数えて超えず、合図に失敗しても取得と通知は進む", async () => {
    let signals = 0;
    // 宛先の引き方（get / getByName）にも呼び方（fetch / RPC）にもよらず、1 回の呼び出しを 1 件と数える。
    const stub = new Proxy(
      {},
      {
        get: (_, name) =>
          name === "then"
            ? undefined
            : async () => {
                signals++;
                throw new Error("unavailable");
              },
      },
    );
    env.SIGNALS = {
      idFromName: () => null,
      idFromString: () => null,
      newUniqueId: () => null,
      get: () => stub,
      getByName: () => stub,
    } as unknown as DurableObjectNamespace;
    github.install(1, "o/a");
    github.repo("o/a").data = needs(80);
    await subscribe("https://push.example.com/1");

    let run = 0;
    for (; run < 10 && send.mock.calls.length < 80; run++) {
      const before = signals;
      expect((await cron(run)) + signals - before).toBeLessThan(50);
    }

    expect(send.mock.calls).toHaveLength(80);
    expect(signals).toBe(1);
  }, 30_000);

  // 画面の「not synced」のしきい値は、この下限を前提にする（worker/access.ts の CHECKED_PER_RUN）。
  it("発見が予算を使い切り、通知がある回でも、2 件は確認する", async () => {
    const names = Array.from({ length: 12 }, (_, i) => `u${i + 1}/a`);
    names.forEach((name, i) => {
      github.install(i + 1, name);
      github.repo(name).data = needs(1);
    });
    await subscribe("https://push.example.com/1");
    for (let run = 0; run < 8; run++) await cron(run);

    for (let run = 8; run < 14; run++) {
      const before = github.reads().length;
      await cron(run);
      expect(github.reads().length - before).toBeGreaterThanOrEqual(2);
    }
  }, 60_000);

  it("一覧が何ページもあっても超えず、最後まで取得して通知する", async () => {
    // リポジトリの一覧が 10 ページ（今の上限いっぱい）になる installation を並べる。
    github.pageSize = 3;
    const repos: string[] = [];
    for (let id = 1; id <= 3; id++) {
      const names = Array.from({ length: 30 }, (_, i) => `u${id}/r${String(i).padStart(2, "0")}`);
      github.install(id, ...names);
      names.forEach((n) => (github.repo(n).data = needs(1)));
      repos.push(...names);
    }
    await subscribe("https://push.example.com/1");

    await runUntil(() => send.mock.calls.length >= repos.length, 40);

    expect(github.reads()).toEqual(expect.arrayContaining(repos));
    expect(new Set(delivered()).size).toBe(repos.length);
    expect(delivered()).toHaveLength(repos.length);
  }, 120_000);
});

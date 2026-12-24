// /api/push と /api/follows。D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import worker, { type Env } from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const ORIGIN = "https://hub.example.com";
const ALICE = "ghu_ALICE_TOKEN";
const BOB = "ghu_BOB_TOKEN";
const SUBSCRIPTION = { endpoint: "https://push.example.com/send/abc", keys: { p256dh: "P256", auth: "AUTH" } };

/** トークンごとの login と、installation 1 で見えるリポジトリの ID。 */
let users: Map<string, { login: string; repos: number[] }>;
let githubStatus: number | null;

async function fakeGitHub(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const request = new Request(input, init);
  const { pathname } = new URL(request.url);
  if (githubStatus !== null) return new Response(null, { status: githubStatus });
  const user = users.get((request.headers.get("authorization") ?? "").replace(/^Bearer /, ""));
  if (!user) return new Response(null, { status: 401 });
  if (pathname === "/user") return Response.json({ login: user.login });
  if (pathname === "/user/installations") return Response.json({ installations: [{ id: 1 }] });
  if (pathname === "/user/installations/1/repositories") {
    return Response.json({ repositories: user.repos.map((id) => ({ id })) });
  }
  return new Response(null, { status: 404 });
}

let db: D1Database;
let dispose: () => Promise<void>;
let env: Env;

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

const issue = (number: number, author: string | null, children: unknown[] = []) => ({
  number,
  title: `issue ${number}`,
  state: "open",
  updatedAt: "2026-12-23T00:00:00Z",
  author: author === null ? null : { login: author },
  agent: null,
  commenters: [],
  prs: [],
  children,
});

async function seedRepo(id: number, name: string, issues: unknown[], unlinkedPrs: unknown[] = []) {
  await db
    .prepare("INSERT INTO repos (installation_id, repo_id, full_name, data, checked_at) VALUES (1, ?, ?, ?, 0)")
    .bind(id, name, JSON.stringify({ schemaVersion: 2, issues, unlinkedPrs }))
    .run();
}

beforeEach(async () => {
  users = new Map([
    [ALICE, { login: "alice", repos: [10] }],
    [BOB, { login: "bob", repos: [10] }],
  ]);
  githubStatus = null;
  vi.stubGlobal("fetch", fakeGitHub);
  env = { DB: db, GITHUB_CLIENT_ID: "cid", GITHUB_APP_SLUG: "my-app", GITHUB_CLIENT_SECRET: "s3cret-value" };
  const unlinkedPr = { ...issue(5, "alice"), turnState: "open" };
  await seedRepo(10, "o/a", [issue(1, "alice", [issue(2, "alice")]), issue(3, "bob"), issue(4, null)], [unlinkedPr]);
  await seedRepo(20, "o/hidden", [issue(1, "alice")]);
});

afterEach(async () => {
  vi.unstubAllGlobals();
  const tables = await db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '\\_cf%' ESCAPE '\\'")
    .all<{ name: string }>();
  await db.batch(tables.results.map((t) => db.prepare(`DELETE FROM ${t.name}`)));
});

interface Call {
  method?: string;
  token?: string | null;
  origin?: string | null;
  body?: unknown;
}

function call(path: string, { method = "GET", token = ALICE, origin = ORIGIN, body }: Call = {}) {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (token !== null) headers.authorization = `Bearer ${token}`;
  if (origin !== null) headers.origin = origin;
  return worker.fetch(
    new Request(ORIGIN + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }),
    env,
    {} as ExecutionContext,
  );
}

const subscribe = (body: unknown = SUBSCRIPTION, token = ALICE) =>
  call("/api/push/subscribe", { method: "POST", body, token });
const unsubscribe = (endpoint: string, token = ALICE) =>
  call("/api/push/subscribe", { method: "DELETE", body: { endpoint }, token });
const follow = (rootKey: unknown, token = ALICE) =>
  call("/api/follows", { method: "PUT", body: { root_key: rootKey }, token });
const unfollow = (rootKey: unknown, token = ALICE) =>
  call("/api/follows", { method: "DELETE", body: { root_key: rootKey }, token });

const subscriptions = async () =>
  (await db.prepare("SELECT login, endpoint, p256dh, auth FROM push_subscriptions ORDER BY endpoint").all()).results;

async function follows(token = ALICE) {
  const res = await call("/api/follows", { token });
  expect(res.status).toBe(200);
  return ((await res.json()) as { follows: { root_key: string }[] }).follows;
}

describe("/api/config", () => {
  it("VAPID の公開鍵を返し、未設定なら null", async () => {
    const config = async () => (await (await call("/api/config", { token: null })).json()) as Record<string, unknown>;
    expect((await config()).vapidPublicKey).toBeNull();
    env.VAPID_PUBLIC_KEY = "BPublic";
    expect((await config()).vapidPublicKey).toBe("BPublic");
  });
});

describe("Push 購読", () => {
  it("トークンの login に紐づけて保存する", async () => {
    expect((await subscribe()).status).toBe(200);
    expect(await subscriptions()).toEqual([
      { login: "alice", endpoint: SUBSCRIPTION.endpoint, p256dh: "P256", auth: "AUTH" },
    ]);
  });

  it("同じ endpoint の再登録は、login と鍵を置き換える", async () => {
    await subscribe();
    await subscribe({ ...SUBSCRIPTION, keys: { p256dh: "P2", auth: "A2" } }, BOB);
    expect(await subscriptions()).toEqual([{ login: "bob", endpoint: SUBSCRIPTION.endpoint, p256dh: "P2", auth: "A2" }]);
  });

  it.each([
    ["endpoint が無い", { keys: SUBSCRIPTION.keys }],
    ["endpoint が https でない", { ...SUBSCRIPTION, endpoint: "http://push.example.com/send" }],
    ["keys が無い", { endpoint: SUBSCRIPTION.endpoint }],
    ["p256dh が無い", { ...SUBSCRIPTION, keys: { auth: "AUTH" } }],
    ["auth が無い", { ...SUBSCRIPTION, keys: { p256dh: "P256" } }],
  ])("%s 購読は 400", async (_name, body) => {
    expect((await subscribe(body)).status).toBe(400);
    expect(await subscriptions()).toEqual([]);
  });

  it("解除は自分の行だけを消す", async () => {
    await subscribe();
    expect((await unsubscribe(SUBSCRIPTION.endpoint, BOB)).status).toBe(200);
    expect(await subscriptions()).toHaveLength(1);
    expect((await unsubscribe(SUBSCRIPTION.endpoint)).status).toBe(200);
    expect(await subscriptions()).toEqual([]);
  });
});

describe("フォロー", () => {
  it("自分が作ったツリーの根を保存し、一覧に出し、解除できる", async () => {
    expect((await follow("o/a#1")).status).toBe(200);
    expect((await follow("o/a#1")).status).toBe(200);
    expect(await follows()).toEqual([{ root_key: "o/a#1" }]);
    expect(await follows(BOB)).toEqual([]);
    expect((await unfollow("o/a#1")).status).toBe(200);
    expect(await follows()).toEqual([]);
  });

  it("他人の解除は自分のフォローに影響しない", async () => {
    await follow("o/a#1");
    await unfollow("o/a#1", BOB);
    expect(await follows()).toEqual([{ root_key: "o/a#1" }]);
  });

  it.each([
    ["作成者が別の人", "o/a#3"],
    ["作成者が不明", "o/a#4"],
    ["根ではない子 Issue", "o/a#2"],
    ["自分が作った、issue に紐づかない PR", "o/a#5"],
    ["存在しない番号", "o/a#99"],
    ["トークンで見えない repo", "o/hidden#1"],
    ["保存していない repo", "o/none#1"],
  ])("%sは 403 で、保存しない", async (_name, rootKey) => {
    expect((await follow(rootKey)).status).toBe(403);
    expect(await follows()).toEqual([]);
  });

  it.each([undefined, 1, "o/a", "o/a#0", "a#1"])("root_key が %j なら 400", async (rootKey) => {
    expect((await follow(rootKey)).status).toBe(400);
    expect((await unfollow(rootKey)).status).toBe(400);
  });
});

const ENDPOINTS: [string, string, unknown][] = [
  ["POST", "/api/push/subscribe", SUBSCRIPTION],
  ["DELETE", "/api/push/subscribe", { endpoint: SUBSCRIPTION.endpoint }],
  ["GET", "/api/follows", undefined],
  ["PUT", "/api/follows", { root_key: "o/a#1" }],
  ["DELETE", "/api/follows", { root_key: "o/a#1" }],
];

describe.each(ENDPOINTS)("%s %s の門", (method, path, body) => {
  it("トークンが無ければ 401、GitHub が拒めば 401、GitHub の障害は 502", async () => {
    expect((await call(path, { method, body, token: null })).status).toBe(401);
    expect((await call(path, { method, body, token: "ghu_UNKNOWN" })).status).toBe(401);
    githubStatus = 500;
    expect((await call(path, { method, body })).status).toBe(502);
  });

  it("別の Origin は 403、GET 以外は Origin が無くても 403", async () => {
    expect((await call(path, { method, body, origin: "https://evil.example" })).status).toBe(403);
    expect((await call(path, { method, body, origin: null })).status).toBe(method === "GET" ? 200 : 403);
  });
});

it("対応しないメソッドは 405 で、使えるメソッドを示す", async () => {
  const res = await call("/api/follows", { method: "POST", body: {} });
  expect([res.status, res.headers.get("allow")]).toEqual([405, "GET, PUT, DELETE"]);
});

it("notify_seen は issue ごとに 1 行を持てる", async () => {
  const insert = db.prepare("INSERT INTO notify_seen (issue_key, needs_you, last_human_comment_at) VALUES (?, ?, ?)");
  await insert.bind("o/a#1", 1, null).run();
  await expect(insert.bind("o/a#1", 0, null).run()).rejects.toThrow();
});

// 根の作成者の自動フォロー。Cron と /api/follows だけを通して確かめる。
// D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import worker, { type Env } from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const ORIGIN = "https://hub.example.com";
const NOW = Date.UTC(2026, 11, 24, 12, 0, 0);
const CYCLE = 30 * 60_000;

// data.json の作成者。bot の login に [bot] が付かないことがあり、その場合はアイコンの URL で分かる。
const human = (login: string) => ({ login, avatarUrl: `https://avatars.githubusercontent.com/u/1?v=4` });
const ACTIONS = { login: "github-actions", avatarUrl: "https://avatars.githubusercontent.com/in/15368?v=4" };

interface Repo {
  id: number;
  name: string;
  data: string;
  version: number;
}

let repos: Repo[];

const issue = (number: number, author: object | null, children: unknown[] = []) => ({
  number,
  title: `issue ${number}`,
  state: "open",
  updatedAt: "2026-12-24T00:00:00Z",
  author,
  agent: null,
  commenters: [],
  prs: [],
  children,
});

const dataJson = (issues: unknown[], unlinkedPrs: unknown[] = []) =>
  JSON.stringify({ schemaVersion: 2, issues, unlinkedPrs });

const repo = (id: number, name: string, ...issues: unknown[]): Repo => ({ id, name, data: dataJson(issues), version: 1 });

/** data.json を置き換える。次の Cron が読み直す。 */
function publish(target: Repo, data: string) {
  target.data = data;
  target.version++;
}

/** ユーザーのトークンは `ghu_<login>`。 */
async function fakeGitHub(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const request = new Request(input, init);
  const { pathname } = new URL(request.url);
  const bearer = (request.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
  if (pathname === "/user") return Response.json({ login: bearer.replace(/^ghu_/, "") });
  if (pathname === "/user/installations") return Response.json({ installations: [{ id: 1 }] });
  if (pathname === "/user/installations/1/repositories") {
    return Response.json({ repositories: repos.map((r) => ({ id: r.id })) });
  }
  if (pathname === "/app/installations") return Response.json([{ id: 1 }]);
  if (pathname === "/app/installations/1/access_tokens") return Response.json({ token: "ghs_1" }, { status: 201 });
  if (pathname === "/installation/repositories") {
    return Response.json({ repositories: repos.map((r) => ({ id: r.id, full_name: r.name })) });
  }
  const file = repos.find((r) => pathname === `/repositories/${r.id}/contents/data.json`);
  if (!file) return new Response(null, { status: 404 });
  const etag = `"${file.id}-${file.version}"`;
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304 });
  return new Response(file.data, { headers: { etag } });
}

let db: D1Database;
let dispose: () => Promise<void>;
let env: Env;
let privateKey: string;
let time: number;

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
  const lines = btoa(String.fromCharCode(...der)).match(/.{1,64}/g)!;
  privateKey = `-----BEGIN PRIVATE KEY-----\n${lines.join("\n")}\n-----END PRIVATE KEY-----\n`;
}, 60_000);

afterAll(async () => {
  await dispose?.();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.stubGlobal("fetch", fakeGitHub);
  time = NOW;
  repos = [repo(10, "o/a", issue(1, human("alice")))];
  env = {
    DB: db,
    GITHUB_CLIENT_ID: "cid",
    GITHUB_APP_SLUG: "my-app",
    GITHUB_CLIENT_SECRET: "s3cret-value",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
  };
});

afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  const tables = await db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '\\_cf%' ESCAPE '\\'")
    .all<{ name: string }>();
  await db.batch(tables.results.map((t) => db.prepare(`DELETE FROM ${t.name}`)));
});

/** Cron を 1 回。前の回から 1 周期あけるので、毎回リポジトリの一覧も読み直す。 */
async function sync() {
  vi.setSystemTime((time += CYCLE));
  await (worker as ExportedHandler<Env>).scheduled!(
    { scheduledTime: time, cron: "*/30 * * * *", noRetry: () => {} },
    env,
    { waitUntil: () => {}, passThroughOnException: () => {} } as unknown as ExecutionContext,
  );
}

async function call(login: string, method: string, rootKey?: string) {
  const res = await worker.fetch(
    new Request(`${ORIGIN}/api/follows`, {
      method,
      headers: { authorization: `Bearer ghu_${login}`, origin: ORIGIN, "content-type": "application/json" },
      body: rootKey === undefined ? undefined : JSON.stringify({ root_key: rootKey }),
    }),
    env,
    {} as ExecutionContext,
  );
  expect(res.status).toBe(200);
  return res;
}

const follows = async (login: string) =>
  ((await (await call(login, "GET")).json()) as { follows: { root_key: string }[] }).follows.map((f) => f.root_key);

describe("根の作成者の自動フォロー", () => {
  it("初めて同期で見えた根を、作成者が 1 件だけフォローする", async () => {
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
  });

  it("後から現れた根もフォローする", async () => {
    await sync();
    publish(repos[0], dataJson([issue(1, human("alice")), issue(2, human("bob"))]));
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
    expect(await follows("bob")).toEqual(["o/a#2"]);
  });

  it("子 Issue と、Issue に紐づかない PR の作成者はフォローしない", async () => {
    const pr = { ...issue(9, human("carol")), turnState: "open" };
    publish(repos[0], dataJson([issue(1, human("alice"), [issue(2, human("bob"))])], [pr]));
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
    expect(await follows("bob")).toEqual([]);
    expect(await follows("carol")).toEqual([]);
  });

  it.each([
    ["アイコンが GitHub App のもの", ACTIONS],
    ["login が [bot] で終わる", { login: "dependabot[bot]" }],
  ])("bot の根には作らない（%s）", async (_, bot) => {
    publish(repos[0], dataJson([issue(1, bot), issue(2, null), issue(3, human("alice"))]));
    await sync();
    expect(await follows(bot.login)).toEqual([]);
    expect(await follows("alice")).toEqual(["o/a#3"]);
  });

  it("読めない data.json があっても、他のリポジトリの根はフォローする", async () => {
    repos.push({ id: 11, name: "o/broken", data: "<html>", version: 1 });
    repos.push({ id: 12, name: "o/odd", data: `{"issues":["x",{"number":1}]}`, version: 1 });
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
  });
});

describe("外したフォロー", () => {
  beforeEach(async () => {
    await sync();
    await call("alice", "DELETE", "o/a#1");
  });

  it("同期を繰り返しても、data.json が変わっても、戻らない", async () => {
    await sync();
    publish(repos[0], dataJson([issue(1, human("alice")), issue(2, human("alice"))]));
    await sync();
    await sync();
    // 外していない根は足される。
    expect(await follows("alice")).toEqual(["o/a#2"]);
  });

  it("リポジトリの名前が変わっても戻らない", async () => {
    repos[0].name = "o/renamed";
    await sync();
    // 改名だけでは data.json は 304 のままなので、読み直させてから確かめる。
    publish(repos[0], dataJson([issue(1, human("alice")), issue(2, human("alice"))]));
    await sync();
    expect(await follows("alice")).toEqual(["o/renamed#2"]);
  });

  it("リポジトリがいったん一覧から消えて戻っても、戻らない", async () => {
    const [removed] = repos.splice(0);
    await sync();
    repos.push(removed);
    await sync();
    expect(await follows("alice")).toEqual([]);
  });

  it("フォローを戻すと印が消え、以後の同期でも残る", async () => {
    await call("alice", "PUT", "o/a#1");
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
    await call("alice", "DELETE", "o/a#1");
    await sync();
    expect(await follows("alice")).toEqual([]);
  });
});

describe("他人の操作", () => {
  it("他人が同じ根を外しても、作成者の自動フォローは残る", async () => {
    await sync();
    await call("bob", "DELETE", "o/a#1");
    await sync();
    expect(await follows("alice")).toEqual(["o/a#1"]);
  });
});

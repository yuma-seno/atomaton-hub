// cron の後の通知。D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、外部との通信（GitHub と Push の送信）だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import worker from "./index";
import { notifyAfterSync } from "./notify";
import { largeDataJson } from "./fixtures/data";
import { sendWebPush } from "./webpush";

vi.mock("./webpush", () => ({ sendWebPush: vi.fn() }));
const send = vi.mocked(sendWebPush);

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 23, 12, 0, 0);
const MINUTE = 60_000;
const at = (ms: number) => new Date(ms).toISOString();

// ---------------------------------------------------------------- 偽の GitHub

/** o/a を見られなくなった login と、その応答（404、または権限 "none"）。ほかの login は見られる。 */
let lost: Map<string, 404 | "none">;
/** 権限の問い合わせが失敗する状態。 */
let githubDown: boolean;

async function fakeGitHub(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const { pathname } = new URL(new Request(input, init).url);
  if (/^\/app\/installations\/1\/access_tokens$/.test(pathname)) return Response.json({ token: "ghs_1" }, { status: 201 });
  const login = /^\/(?:repos\/o\/a|repositories\/10)\/collaborators\/([^/]+)\/permission$/.exec(pathname)?.[1];
  if (pathname === "/app/installations") return Response.json([{ id: 1 }]);
  // 鐘の操作（/api/follows）が使う。ユーザーのトークンは `ghu_<login>`。
  if (pathname === "/user") {
    const token = new Request(input, init).headers.get("authorization") ?? "";
    return Response.json({ login: token.replace(/^.*ghu_/, "") });
  }
  if (pathname === "/user/installations") return Response.json({ installations: [{ id: 1 }] });
  if (pathname === "/user/installations/1/repositories") return Response.json({ repositories: [{ id: 10 }] });
  if (pathname === "/installation/repositories") return Response.json({ repositories: [{ id: 10, full_name: "o/a" }] });
  if (pathname === "/repositories/10/contents/data.json" && dashboard !== null) return new Response(dashboard);
  if (login === undefined) return new Response(null, { status: 404 });
  if (githubDown) return new Response(null, { status: 502 });
  const answer = lost.get(login);
  return answer === 404 ? new Response(null, { status: 404 }) : Response.json({ permission: answer ?? "read" });
}

/** 次の sync が取り込む data.json。 */
let dashboard: string | null;

let privateKey: string;
let db: D1Database;
let dispose: () => Promise<void>;
let env: Parameters<typeof notifyAfterSync>[0];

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
  send.mockReset();
  send.mockResolvedValue({ status: 201 });
  lost = new Map();
  githubDown = false;
  dashboard = null;
  vi.stubGlobal("fetch", fakeGitHub);
  env = {
    DB: db,
    GITHUB_CLIENT_ID: "cid",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
    VAPID_PUBLIC_KEY: "pub",
    VAPID_PRIVATE_KEY: "priv",
    VAPID_SUBJECT: "mailto:push@example.com",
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

// ---------------------------------------------------------------- 土台

interface Issue {
  number: number;
  state?: "needs" | "running" | "open" | "done";
  author?: string;
  lastHumanComment?: { login?: string; at: string } | null;
  children?: Issue[];
  prs?: Pr[];
}

type Pr = Pick<Issue, "number" | "state" | "author" | "lastHumanComment">;

const prJson = ({ number, state = "open", author = "alice", lastHumanComment }: Pr): object => ({
  number,
  title: `pr ${number}`,
  turnState: state,
  updatedAt: at(NOW),
  author: { login: author },
  agent: null,
  commenters: [],
  ...(lastHumanComment !== undefined ? { lastHumanComment } : {}),
});

const issueJson = ({ number, state = "open", author = "alice", lastHumanComment, children = [], prs = [] }: Issue): object => ({
  number,
  title: `issue ${number}`,
  state,
  updatedAt: at(NOW),
  author: { login: author },
  agent: null,
  commenters: [],
  prs: prs.map(prJson),
  children: children.map(issueJson),
  ...(lastHumanComment ? { lastHumanComment } : {}),
});

const dataJson = (...issues: Issue[]) => JSON.stringify({ schemaVersion: 2, issues: issues.map(issueJson), unlinkedPrs: [] });

/** 同期が o/a の data.json を置き換えた状態にする。 */
async function synced(...issues: Issue[]) {
  const data = dataJson(...issues);
  await db
    .prepare(
      "INSERT INTO repos (installation_id, repo_id, full_name, data, content_hash, checked_at) VALUES (1, 10, 'o/a', ?1, ?2, 0) " +
        "ON CONFLICT (installation_id, repo_id) DO UPDATE SET data = ?1, content_hash = ?2",
    )
    // 同期と同じく、内容が違えば content_hash も違う。
    .bind(data, data)
    .run();
}

const subscribe = (login: string, endpoint = `https://push.example.com/${login}`) =>
  db
    .prepare("INSERT INTO push_subscriptions (login, endpoint, p256dh, auth, created_at) VALUES (?, ?, 'P', 'A', ?)")
    .bind(login, endpoint, at(NOW))
    .run();

const follow = (login: string, rootKey: string) =>
  db.prepare("INSERT INTO follows (login, root_key, created_at) VALUES (?, ?, ?)").bind(login, rootKey, at(NOW)).run();

/** 画面の鐘ボタンと同じ呼び出し。外すのは DELETE、戻すのは PUT。 */
async function bell(login: string, state: "on" | "off", rootKey: string) {
  const res = await worker.fetch(
    new Request("https://hub.example.com/api/follows", {
      method: state === "on" ? "PUT" : "DELETE",
      headers: { authorization: `Bearer ghu_${login}`, origin: "https://hub.example.com", "content-type": "application/json" },
      body: JSON.stringify({ root_key: rootKey }),
    }),
    env as Parameters<typeof worker.fetch>[1],
    {} as ExecutionContext,
  );
  expect(res.status).toBe(200);
}

const endpoints = async () =>
  (await db.prepare("SELECT endpoint FROM push_subscriptions ORDER BY endpoint").all<{ endpoint: string }>()).results.map(
    (r) => r.endpoint,
  );

/** 送った (宛先の login, payload の tag)。 */
const sent = () => send.mock.calls.map(([sub, payload]) => [sub.endpoint.split("/").pop(), payload.tag]).sort();

// ---------------------------------------------------------------- 手が必要

describe("「手が必要」の通知", () => {
  it("作成者の購読へ、題名と Issue の URL を送る", async () => {
    await subscribe("alice");
    await subscribe("bob");
    await synced({ number: 1, state: "needs", author: "alice" });

    await notifyAfterSync(env);

    expect(send.mock.calls.map(([sub, payload]) => [sub, payload])).toEqual([
      [
        { endpoint: "https://push.example.com/alice", keys: { p256dh: "P", auth: "A" } },
        { title: "手が必要: issue 1", body: "o/a#1", url: "https://github.com/o/a/issues/1", tag: "needs:o/a#1" },
      ],
    ]);
  });

  it("続いている間は 1 回だけ。外れてまた needs になったら、もう一度送る", async () => {
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });
    await notifyAfterSync(env);
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    await synced({ number: 1, state: "running" });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    await synced({ number: 1, state: "needs" });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("子 Issue が needs でも、親の通知にはしない", async () => {
    await subscribe("alice");
    await synced({ number: 1, children: [{ number: 2, state: "needs" }] });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#2"]]);
  });

  const BOT = "github-actions[bot]";

  it("bot が作った子は、根の作成者とツリーのフォロワーに届く", async () => {
    for (const login of ["alice", "carol", "dave"]) await subscribe(login);
    await follow("carol", "o/a#1");
    await follow("dave", "o/a#9");
    await synced({ number: 1, author: "alice", children: [{ number: 2, author: BOT, children: [{ number: 3, author: BOT, state: "needs" }] }] });

    await notifyAfterSync(env);

    expect(sent()).toEqual([
      ["alice", "needs:o/a#3"],
      ["carol", "needs:o/a#3"],
    ]);
  });

  it("根も bot が作った場合は、フォロワーに届く", async () => {
    await subscribe("alice");
    await subscribe("carol");
    await follow("carol", "o/a#1");
    await synced({ number: 1, author: BOT, children: [{ number: 2, author: BOT, state: "needs" }] });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["carol", "needs:o/a#2"]]);
  });

  it("作成者・根の作成者・フォロワーが同じ人なら、1 回だけ送る", async () => {
    await subscribe("alice");
    await follow("alice", "o/a#1");
    await synced({ number: 1, children: [{ number: 2, state: "needs" }] });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#2"]]);
  });

  it("PR は親 Issue が needs でなくても、PR の URL で 1 回だけ送る", async () => {
    await subscribe("alice");
    await subscribe("carol");
    await follow("carol", "o/a#1");
    await synced({ number: 1, author: "alice", prs: [{ number: 5, state: "needs", author: BOT }] });

    await notifyAfterSync(env);
    await notifyAfterSync(env);

    expect(sent()).toEqual([
      ["alice", "needs:o/a#5"],
      ["carol", "needs:o/a#5"],
    ]);
    expect(send.mock.calls[0][1]).toMatchObject({ title: "手が必要: pr 5", url: "https://github.com/o/a/pull/5" });
  });

  it("Issue に紐づかない PR は、その作成者に送る", async () => {
    await subscribe("alice");
    dashboard = JSON.stringify({ schemaVersion: 2, issues: [], unlinkedPrs: [prJson({ number: 7, state: "needs" })] });
    await db.prepare("INSERT INTO repos (installation_id, repo_id, full_name, data, checked_at) VALUES (1, 10, 'o/a', ?, 0)").bind(dashboard).run();

    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#7"]]);
  });
});

describe("cron", () => {
  it("約 6 MB の data.json も取り込んで通知し、根の作成者は鐘を付け直せる", async () => {
    await subscribe("alice");
    dashboard = largeDataJson(6_500_000);

    const handler: ExportedHandler<typeof env & { GITHUB_APP_SLUG: string; GITHUB_CLIENT_SECRET: string }> = worker;

    await handler.scheduled!(
      { scheduledTime: NOW, cron: "*/30 * * * *", noRetry: () => {} },
      { ...env, GITHUB_APP_SLUG: "my-app", GITHUB_CLIENT_SECRET: "s3cret" },
      { waitUntil: () => {}, passThroughOnException: () => {} } as unknown as ExecutionContext,
    );

    expect(sent()).toEqual([["alice", "needs:o/a#1"]]);
    await bell("alice", "off", "o/a#1");
    await bell("alice", "on", "o/a#1");
    expect((await db.prepare("SELECT login, root_key FROM follows").all()).results).toEqual([
      { login: "alice", root_key: "o/a#1" },
    ]);
  });

  it("その回の同期で取り込んだ「手が必要」を送る", async () => {
    await subscribe("alice");
    dashboard = dataJson({ number: 1, state: "needs" });
    const handler: ExportedHandler<typeof env & { GITHUB_APP_SLUG: string; GITHUB_CLIENT_SECRET: string }> = worker;

    await handler.scheduled!(
      { scheduledTime: NOW, cron: "*/30 * * * *", noRetry: () => {} },
      { ...env, GITHUB_APP_SLUG: "my-app", GITHUB_CLIENT_SECRET: "s3cret" },
      { waitUntil: () => {}, passThroughOnException: () => {} } as unknown as ExecutionContext,
    );

    expect(sent()).toEqual([["alice", "needs:o/a#1"]]);
  });
});

// ---------------------------------------------------------------- 鐘を外したツリー

describe("鐘を外したツリー", () => {
  beforeEach(async () => {
    await subscribe("alice");
    await follow("alice", "o/a#1");
    await synced({ number: 1 });
    await bell("alice", "off", "o/a#1");
  });

  it("根、子、PR が needs になっても、外した本人には送らない", async () => {
    await synced({
      number: 1,
      state: "needs",
      children: [{ number: 2, state: "needs", author: "bot", prs: [{ number: 5, state: "needs" }] }],
    });

    await notifyAfterSync(env);

    expect(send).not.toHaveBeenCalled();
  });

  it("同じツリーの他の宛先には届く", async () => {
    await subscribe("carol");
    await synced({ number: 1, children: [{ number: 2, state: "needs", author: "carol" }] });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["carol", "needs:o/a#2"]]);
  });

  it("本人の他のツリーの通知は届く", async () => {
    await synced({ number: 1, state: "needs" }, { number: 9, state: "needs" });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#9"]]);
  });

  it("鐘を戻すと、以後の「手が必要」は届く。外していた間のものは届かない", async () => {
    await synced({ number: 1, state: "needs" });
    await notifyAfterSync(env);

    await bell("alice", "on", "o/a#1");
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();

    await synced({ number: 1, state: "needs", children: [{ number: 2, state: "needs" }] });
    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#2"]]);
  });
});

// ---------------------------------------------------------------- 人間コメント

describe("人間コメントの通知", () => {
  /** follower を alice にして、基準の時刻を記録させる。 */
  async function followed(...issues: Issue[]) {
    await subscribe("alice");
    await follow("alice", "o/a#1");
    await synced(...issues);
    await notifyAfterSync(env);
    vi.setSystemTime(NOW + 30 * MINUTE);
  }
  const later = at(NOW + 10 * MINUTE);

  it("項目が無い data.json では、一度も送らない", async () => {
    await followed({ number: 1, children: [{ number: 2 }] });
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();
  });

  it("項目に login が無い（時刻だけ）なら送らない", async () => {
    await followed({ number: 1 });
    await synced({ number: 1, lastHumanComment: { at: later } });
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();
  });

  it("フォローしたツリーの子孫への他人のコメントを、1 回だけ送る", async () => {
    await followed({ number: 1, children: [{ number: 2, children: [{ number: 3 }] }] }, { number: 9 });
    await synced(
      { number: 1, children: [{ number: 2, children: [{ number: 3, lastHumanComment: { login: "bob", at: later } }] }] },
      { number: 9, lastHumanComment: { login: "bob", at: later } },
    );

    await notifyAfterSync(env);
    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "comment:o/a#3"]]);
    expect(send.mock.calls[0][1].url).toBe("https://github.com/o/a/issues/3");
  });

  it("通知した後に、より新しい他人のコメントが付いたら、もう一度送る", async () => {
    await followed({ number: 1 });
    await synced({ number: 1, lastHumanComment: { login: "bob", at: later } });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    vi.setSystemTime(NOW + 60 * MINUTE);
    await synced({ number: 1, lastHumanComment: { login: "bob", at: at(NOW + 40 * MINUTE) } });
    await notifyAfterSync(env);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "comment:o/a#1"],
    ]);
  });

  it("自分のコメントでは送らない", async () => {
    await followed({ number: 1 });
    await synced({ number: 1, lastHumanComment: { login: "alice", at: later } });
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();
  });

  it("同じ Issue を見る follower が複数でも、コメントした本人以外の全員に送る", async () => {
    await subscribe("carol");
    await follow("carol", "o/a#1");
    await followed({ number: 1 });
    await subscribe("bob");
    await follow("bob", "o/a#1");
    await synced({ number: 1, lastHumanComment: { login: "bob", at: later } });

    await notifyAfterSync(env);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["carol", "comment:o/a#1"],
    ]);
  });

  it("通知を調べた後にフォローしても、次のコメントは届き、前のコメントは届かない", async () => {
    await subscribe("alice");
    await synced({ number: 1 }, { number: 2, lastHumanComment: { login: "bob", at: at(NOW - MINUTE) } });
    await notifyAfterSync(env);
    await follow("alice", "o/a#1");
    await follow("alice", "o/a#2");
    vi.setSystemTime(NOW + 30 * MINUTE);
    await synced({ number: 1, lastHumanComment: { login: "bob", at: later } }, { number: 2, lastHumanComment: { login: "bob", at: at(NOW - MINUTE) } });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "comment:o/a#1"]]);
  });

  it("初回は、過去のコメントを送らない", async () => {
    await followed({ number: 1, lastHumanComment: { login: "bob", at: at(NOW - MINUTE) } });
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();
  });

  it("ツリー内の PR へのコメントは、PR の URL で送る", async () => {
    const tree = (lastHumanComment: Pr["lastHumanComment"]): Issue => ({
      number: 1,
      children: [{ number: 2, prs: [{ number: 5, lastHumanComment }] }],
    });
    await followed(tree(null));
    await synced(tree({ login: "bob", at: later }));

    await notifyAfterSync(env);
    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "comment:o/a#5"]]);
    expect(send.mock.calls[0][1]).toMatchObject({ title: "コメント: pr 5", url: "https://github.com/o/a/pull/5" });
  });

  it("PR の項目が null から古いコメントに変わっても送らない", async () => {
    await followed({ number: 1, prs: [{ number: 5, lastHumanComment: null }] });
    await synced({ number: 1, prs: [{ number: 5, lastHumanComment: { login: "bob", at: at(NOW - MINUTE) } }] });

    await notifyAfterSync(env);

    expect(send).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- D1 の読み取り

// 無料枠は 1 日の rows_read で数える。同期は Webhook のたびに走る。
it("調べ終えた data.json では、Issue やフォローの数に比例して読まない", async () => {
  await subscribe("alice");
  const issues = Array.from({ length: 200 }, (_, i) => ({ number: i + 1 }));
  await synced(...issues);
  // 1 つの文で入れる。文を 200 回送ると、負荷の高い実行でテストが時間切れになる。
  await db
    .prepare("INSERT INTO follows (login, root_key, created_at) SELECT 'alice', 'o/a#' || (value ->> 'number'), ?1 FROM json_each(?2)")
    .bind(at(NOW), JSON.stringify(issues))
    .run();
  await notifyAfterSync(env);

  let read = 0;
  const count = <T extends D1Result>(result: T) => ((read += result.meta.rows_read), result);
  const counting = (statement: D1PreparedStatement): D1PreparedStatement =>
    ({
      bind: (...values: unknown[]) => counting(statement.bind(...values)),
      all: async () => count(await statement.all()),
      run: async () => count(await statement.run()),
    }) as unknown as D1PreparedStatement;
  await notifyAfterSync({ ...env, DB: { prepare: (sql: string) => counting(db.prepare(sql)) } as unknown as D1Database });

  expect(read).toBeLessThan(10);
});

// ---------------------------------------------------------------- 閲覧権限

// 購読もフォローも、権限を失った後に行が残る。題名は private リポジトリの内容なので、送る前に確かめる。
describe("repo を見られなくなった人", () => {
  it.each([404, "none"] as const)("作成者でも「手が必要」を送らない（GitHub の応答が %s）", async (answer) => {
    await subscribe("alice");
    await subscribe("bob");
    lost.set("alice", answer);
    await synced({ number: 1, state: "needs", author: "alice" }, { number: 2, state: "needs", author: "bob" });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["bob", "needs:o/a#2"]]);
  });

  it("フォローしていてもコメントを送らない", async () => {
    await subscribe("alice");
    await subscribe("carol");
    await follow("alice", "o/a#1");
    await follow("carol", "o/a#1");
    await synced({ number: 1 });
    await notifyAfterSync(env);

    lost.set("alice", 404);
    vi.setSystemTime(NOW + 30 * MINUTE);
    await synced({ number: 1, lastHumanComment: { login: "bob", at: at(NOW + 10 * MINUTE) } });
    await notifyAfterSync(env);

    expect(sent()).toEqual([["carol", "comment:o/a#1"]]);
  });

  it("権限を確かめられないときは送らず、cron も止めない", async () => {
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    githubDown = true;
    await synced({ number: 1, state: "needs" }, { number: 2, state: "needs" });

    await expect(notifyAfterSync(env)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledTimes(1);
  });
});

describe("権限を確かめられなかった通知", () => {
  it("次に確かめられたときに、1 回だけ送る", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });
    githubDown = true;
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();

    githubDown = false;
    await notifyAfterSync(env);
    await notifyAfterSync(env);

    expect(sent()).toEqual([["alice", "needs:o/a#1"]]);
  });
});

// ---------------------------------------------------------------- 鍵が無い

describe("VAPID の鍵が未設定", () => {
  it("何も送らず、設定した後に今の「手が必要」を送る", async () => {
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });

    await notifyAfterSync({ ...env, VAPID_PUBLIC_KEY: undefined, VAPID_PRIVATE_KEY: undefined, VAPID_SUBJECT: undefined });
    expect(send).not.toHaveBeenCalled();

    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------- 送信の失敗

describe("送信の失敗", () => {
  it.each([404, 410])("%i の購読は消す", async (status) => {
    await subscribe("alice", "https://push.example.com/gone");
    await subscribe("alice", "https://push.example.com/kept");
    send.mockImplementation(async (sub) => ({ status: sub.endpoint.endsWith("gone") ? status : 201 }));
    await synced({ number: 1, state: "needs" });

    await notifyAfterSync(env);

    expect(await endpoints()).toEqual(["https://push.example.com/kept"]);
  });

  it("5xx と例外は握って、残りを送り、件数だけ出す", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    for (const name of ["a", "b", "c"]) await subscribe("alice", `https://push.example.com/${name}`);
    send.mockImplementation(async (sub) => {
      if (sub.endpoint.endsWith("a")) throw new Error(`boom ${sub.endpoint}`);
      return { status: sub.endpoint.endsWith("b") ? 503 : 201 };
    });
    await synced({ number: 1, state: "needs" });

    await expect(notifyAfterSync(env)).resolves.toBeUndefined();

    expect(send).toHaveBeenCalledTimes(3);
    expect(await endpoints()).toHaveLength(3);
    expect(log.mock.calls).toEqual([["push failed: 2"]]);
  });
});

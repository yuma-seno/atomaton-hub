// cron の後の通知。D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、送信（Push サービスとの通信）だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import { notifyAfterSync } from "./notify";
import { sendWebPush } from "./webpush";

vi.mock("./webpush", () => ({ sendWebPush: vi.fn() }));
const send = vi.mocked(sendWebPush);

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 23, 12, 0, 0);
const MINUTE = 60_000;
const at = (ms: number) => new Date(ms).toISOString();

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
}, 60_000);

afterAll(async () => {
  await dispose?.();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
  send.mockReset();
  send.mockResolvedValue({ status: 201 });
  env = { DB: db, VAPID_PUBLIC_KEY: "pub", VAPID_PRIVATE_KEY: "priv", VAPID_SUBJECT: "mailto:push@example.com" };
});

afterEach(async () => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  await db.batch(["repos", "push_subscriptions", "follows", "notify_seen"].map((t) => db.prepare(`DELETE FROM ${t}`)));
});

// ---------------------------------------------------------------- 土台

interface Issue {
  number: number;
  state?: "needs" | "running" | "open" | "done";
  author?: string;
  /** 本体がまだ書かない項目。形は notify.ts が読むもの。 */
  lastHumanComment?: { login?: string; at: string };
  children?: Issue[];
}

const issueJson = ({ number, state = "open", author = "alice", lastHumanComment, children = [] }: Issue): object => ({
  number,
  title: `issue ${number}`,
  state,
  updatedAt: at(NOW),
  author: { login: author },
  agent: null,
  commenters: [],
  prs: [],
  children: children.map(issueJson),
  ...(lastHumanComment ? { lastHumanComment } : {}),
});

/** 同期が o/a の data.json を置き換えた状態にする。 */
async function synced(...issues: Issue[]) {
  const data = JSON.stringify({ schemaVersion: 2, issues: issues.map(issueJson), unlinkedPrs: [] });
  await db
    .prepare(
      "INSERT INTO repos (installation_id, repo_id, full_name, data, checked_at) VALUES (1, 10, 'o/a', ?1, 0) " +
        "ON CONFLICT (installation_id, repo_id) DO UPDATE SET data = ?1",
    )
    .bind(data)
    .run();
}

const subscribe = (login: string, endpoint = `https://push.example.com/${login}`) =>
  db
    .prepare("INSERT INTO push_subscriptions (login, endpoint, p256dh, auth, created_at) VALUES (?, ?, 'P', 'A', ?)")
    .bind(login, endpoint, at(NOW))
    .run();

const follow = (login: string, rootKey: string) =>
  db.prepare("INSERT INTO follows (login, root_key, created_at) VALUES (?, ?, ?)").bind(login, rootKey, at(NOW)).run();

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

  it("初回は、過去のコメントを送らない", async () => {
    await followed({ number: 1, lastHumanComment: { login: "bob", at: at(NOW - MINUTE) } });
    await notifyAfterSync(env);
    expect(send).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------- 鍵が無い

describe("VAPID の鍵が未設定", () => {
  it("何も送らず、設定した後に今の「手が必要」を送る", async () => {
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });

    await notifyAfterSync({ DB: db });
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

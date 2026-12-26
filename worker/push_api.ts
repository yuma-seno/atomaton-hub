// Push 購読とツリーのフォローの保存。送信と cron がこの表を読む。
import { parseDataJson } from "../src/model/normalize";
import { authorize } from "./access";
import { Budget } from "./budget";
import { GitHubError, Requests } from "./github";
import { unpack } from "./stored_data";

const DEADLINE_MS = 10_000;
const ROOT_KEY = /^([\w.-]+\/[\w.-]+)#([1-9]\d*)$/;

export interface Reply {
  status: number;
  body: unknown;
}

/** body は GET では空。GitHub に確認できなければ投げる（トークンの拒否は status 401 の GitHubError）。 */
type Handler = (db: D1Database, token: string, body: Record<string, unknown>) => Promise<Reply>;

const ok = (body: unknown = {}): Reply => ({ status: 200, body });
const invalid: Reply = { status: 400, body: { error: "invalid_request" } };
const forbidden: Reply = { status: 403, body: { error: "forbidden" } };

const filled = (value: unknown): value is string => typeof value === "string" && value !== "";

/** キャッシュしない。呼ぶのは購読とフォローの操作だけで、失効したトークンをすぐ拒める。 */
async function loginOf(token: string): Promise<string> {
  const res = await new Requests(new Budget(1), AbortSignal.timeout(DEADLINE_MS)).send("/user", token);
  if (!res.ok) throw new GitHubError(res.status);
  return ((await res.json()) as { login: string }).login;
}

const subscribe: Handler = async (db, token, body) => {
  const { endpoint, keys } = body;
  const { p256dh, auth } = (keys ?? {}) as Record<string, unknown>;
  // 送信側はこの URL へ要求を出すので、https 以外は保存しない。
  if (!filled(endpoint) || !URL.canParse(endpoint) || new URL(endpoint).protocol !== "https:") return invalid;
  if (!filled(p256dh) || !filled(auth)) return invalid;
  const login = await loginOf(token);
  await db
    .prepare("INSERT OR REPLACE INTO push_subscriptions (login, endpoint, p256dh, auth, created_at) VALUES (?, ?, ?, ?, ?)")
    .bind(login, endpoint, p256dh, auth, new Date().toISOString())
    .run();
  return ok();
};

const unsubscribe: Handler = async (db, token, { endpoint }) => {
  if (!filled(endpoint)) return invalid;
  const login = await loginOf(token);
  await db.prepare("DELETE FROM push_subscriptions WHERE login = ? AND endpoint = ?").bind(login, endpoint).run();
  return ok();
};

const listFollows: Handler = async (db, token) => {
  const login = await loginOf(token);
  const { results } = await db
    .prepare("SELECT root_key FROM follows WHERE login = ? ORDER BY root_key")
    .bind(login)
    .all<{ root_key: string }>();
  return ok({ follows: results });
};

/**
 * 見える範囲と作成者を確かめるのは保存のときだけ。後でアクセスを失っても行は残るので、
 * 通知を送る側は、その人に今も見えるかを別に確かめること。
 */
const follow: Handler = async (db, token, { root_key }) => {
  const parsed = filled(root_key) ? ROOT_KEY.exec(root_key) : null;
  if (parsed === null) return invalid;
  const [rootKey, repo, number] = parsed;
  const visible = await authorize(db, token);
  const login = await loginOf(token);
  const data = await visible.data(repo);
  if (data === null) return forbidden;
  const result = parseDataJson(await unpack(data), { repo, fetchedAt: 0 });
  // 読めない data.json では作成者を確かめられないので、保存しない。
  // roots には issue に紐づかない PR も並ぶので、kind も見る。
  const mine =
    result.ok && result.snapshot.roots.some((n) => n.kind === "issue" && n.number === Number(number) && n.author === login);
  if (!mine) return forbidden;
  await db.batch([
    db
      .prepare(
        "DELETE FROM follow_opt_outs WHERE login = ? AND number = ? " +
          "AND repo_id IN (SELECT repo_id FROM repos WHERE full_name = ?)",
      )
      .bind(login, Number(number), repo),
    db
      .prepare("INSERT OR IGNORE INTO follows (login, root_key, created_at) VALUES (?, ?, ?)")
      .bind(login, rootKey, new Date().toISOString()),
  ]);
  return ok();
};

const unfollow: Handler = async (db, token, { root_key }) => {
  const parsed = filled(root_key) ? ROOT_KEY.exec(root_key) : null;
  if (parsed === null) return invalid;
  const [rootKey, repo, number] = parsed;
  const login = await loginOf(token);
  await db.batch([
    // 印はフォローしていた行からだけ作る。任意の root_key を送って行を増やせないように。
    db
      .prepare(
        "INSERT OR IGNORE INTO follow_opt_outs (login, repo_id, number) " +
          "SELECT f.login, r.repo_id, ?3 FROM follows f JOIN repos r ON r.full_name = ?4 " +
          "WHERE f.login = ?1 AND f.root_key = ?2",
      )
      .bind(login, rootKey, Number(number), repo),
    db.prepare("DELETE FROM follows WHERE login = ? AND root_key = ?").bind(login, rootKey),
  ]);
  return ok();
};

/** パスごとの、使えるメソッドとハンドラ。 */
export const PUSH_ROUTES: Record<string, Record<string, Handler> | undefined> = {
  "/api/push/subscribe": { POST: subscribe, DELETE: unsubscribe },
  "/api/follows": { GET: listFollows, PUT: follow, DELETE: unfollow },
};

// 同期（cron でも Webhook でも同じ経路）の後に、保存した data.json から通知することを見つけて notify_queue に積み、予算の続く限り Web Push する。
import { nodeKey, nodeUrl } from "../src/model/derive";
import { parseDataJson } from "../src/model/normalize";
import type { Node } from "../src/model/types";
import { Budget, MAX_SUBREQUESTS, metered } from "./budget";
import { appJwt, Requests } from "./github";
import { unpack, type StoredData } from "./stored_data";
import type { SyncEnv } from "./sync";
import { sendWebPush, type PushEnv, type PushSubscriptionJSON } from "./webpush";

/** data.json の各 Issue と PR の `{login, at}`。PR は会話欄のコメントだけで、レビューの本文と行コメントは入らない。 */
const HUMAN_COMMENT_FIELD = "lastHumanComment";
// 通知のために sync が残す予算。
export const NOTIFY_BUDGET = 18;
// 権限を確かめられないまま、これより古くなった通知は捨てる。Push の TTL と同じ。
const EXPIRES_AFTER_MS = 24 * 60 * 60_000;

interface Comment {
  login: string;
  at: string;
}

interface Repo {
  installation_id: number;
  repo_id: number;
  full_name: string;
  content_hash: string | null;
  /** notify_state を作った data.json。 */
  seen_hash: string | null;
  seen: string | null;
  data: string;
}

type StoredRepo = Omit<Repo, "data"> & { data: StoredData };

/** Issue か PR。 */
interface Entry {
  key: string;
  rootKey: string;
  rootNumber: number;
  rootAuthor: string | null;
  repo: Repo;
  node: Node;
  comment: Comment | undefined;
}

/** 番号ごとの [needs なら 1, 通知したコメントの基準の時刻]。null は移行前の行で、基準が無い。 */
type Seen = Record<string, [number, string | null]>;

type Payload = Parameters<typeof sendWebPush>[1];

interface Notice {
  login: string;
  installation_id: number;
  repo_id: number;
  payload: Payload;
  prev_hash: string | null;
}

interface Queued {
  id: number;
  login: string;
  endpoint: string;
  installation_id: number;
  repo_id: number;
  payload: string;
  created_at: number;
  /** 宛先の購読が別の人のものになっていれば null。 */
  p256dh: string | null;
  auth: string | null;
}

/** parseDataJson は知らない項目を落とすので、生の JSON から読む。形は parseDataJson が確かめた後に呼ぶ。 */
function readComments(data: string): Map<number, Comment> {
  // Issue と PR はリポジトリ内で番号を共有するので、番号だけで引ける。
  const comments = new Map<number, Comment>();
  const visit = (nodes: Record<string, unknown>[]) => {
    for (const node of nodes) {
      const { login, at } = (node[HUMAN_COMMENT_FIELD] ?? {}) as Partial<Record<keyof Comment, unknown>>;
      // login が無いと自分のコメントか分からないので、無いものとして扱う。
      if (typeof login === "string" && typeof at === "string" && Number.isFinite(Date.parse(at))) {
        comments.set(node.number as number, { login, at });
      }
      // PR のノードは prs も children も持たない。
      visit((node.prs ?? []) as Record<string, unknown>[]);
      visit((node.children ?? []) as Record<string, unknown>[]);
    }
  };
  visit((JSON.parse(data) as { issues: Record<string, unknown>[] }).issues);
  return comments;
}

function readEntries(repos: Repo[]): Entry[] {
  const entries = new Map<string, Entry>();
  for (const repo of repos) {
    const parsed = parseDataJson(repo.data, { repo: repo.full_name, fetchedAt: 0 });
    if (!parsed.ok) continue;
    const comments = readComments(repo.data);
    const visit = (node: Node, root: Node) => {
      const key = nodeKey(repo.full_name, node);
      const rootKey = nodeKey(repo.full_name, root);
      entries.set(key, { key, rootKey, rootNumber: root.number, rootAuthor: root.author, repo, node, comment: comments.get(node.number) });
      for (const child of node.children) visit(child, root);
    };
    for (const root of parsed.snapshot.roots) visit(root, root);
  }
  return [...entries.values()];
}

/**
 * 購読もフォローも、権限を失った後に行が残る。題名は private リポジトリの内容なので、送る直前に確かめる。
 * null は確かめられなかったことを表す。
 */
class Access {
  private readonly requests: Requests;
  private readonly tokens = new Map<number, Promise<string>>();
  private readonly answers = new Map<string, Promise<boolean | null>>();
  private jwt?: Promise<string>;
  failures = 0;

  constructor(budget: Budget, private readonly clientId: string, private readonly privateKey: string) {
    this.requests = new Requests(budget);
  }

  canSee(row: Queued): Promise<boolean | null> {
    const key = `${row.installation_id}/${row.repo_id}/${row.login}`;
    let answer = this.answers.get(key);
    if (answer === undefined) {
      answer = this.ask(row).catch(() => {
        this.failures++;
        return null;
      });
      this.answers.set(key, answer);
    }
    return answer;
  }

  private async ask({ installation_id, repo_id, login }: Queued): Promise<boolean> {
    // full_name は次の発見まで古いままで、同じ名前の別リポジトリを指しうるので ID で引く。
    const res = await this.requests.send(
      `/repositories/${repo_id}/collaborators/${encodeURIComponent(login)}/permission`,
      await this.token(installation_id),
    );
    if (res.status === 404) return false;
    const { permission } = (await res.json()) as { permission?: string };
    return permission !== undefined && permission !== "none";
  }

  private token(installationId: number): Promise<string> {
    let token = this.tokens.get(installationId);
    if (token === undefined) {
      token = this.issueToken(installationId);
      this.tokens.set(installationId, token);
    }
    return token;
  }

  private async issueToken(installationId: number): Promise<string> {
    this.jwt ??= appJwt(this.clientId, this.privateKey, Date.now());
    const res = await this.requests.send(`/app/installations/${installationId}/access_tokens`, await this.jwt, {
      method: "POST",
      body: JSON.stringify({ permissions: { metadata: "read" } }),
    });
    if (!res.ok) throw new Error("no installation token");
    return ((await res.json()) as { token: string }).token;
  }
}

/**
 * 予算に収まる分を古い順に送る。行は送る前に消す。途中で止まったときは、二度送るより落とす。
 * 権限を確かめられなかった行は列の後ろに積み直し、他の行の番を塞がないようにする。
 */
async function deliver(db: D1Database, budget: Budget, access: Access, env: PushEnv): Promise<void> {
  // 読み出し、削除、積み直し、購読の削除。
  if (!budget.has(4)) return;
  const { results } = await db
    .prepare(
      "SELECT q.*, s.p256dh, s.auth FROM notify_queue q " +
        "LEFT JOIN push_subscriptions s ON s.endpoint = q.endpoint AND s.login = q.login ORDER BY q.id LIMIT ?",
    )
    .bind(MAX_SUBREQUESTS)
    .all<Queued>();

  // 削除、積み直し、購読の削除の 3 文を残して、入る行を数える。
  const claimed: Queued[] = [];
  const planned = new Set<string>();
  const installations = new Set<number>();
  let cost = 3;
  for (const row of results) {
    if (row.p256dh !== null) {
      const check = `${row.installation_id}/${row.repo_id}/${row.login}`;
      let next = 1;
      // 初めての宛先は権限の確認、初めての installation はさらに token の発行。
      if (!planned.has(check)) next += installations.has(row.installation_id) ? 1 : 2;
      if (!budget.has(cost + next)) break;
      cost += next;
      planned.add(check);
      installations.add(row.installation_id);
    }
    claimed.push(row);
  }
  if (claimed.length === 0) return;
  const { results: deletedRows } = await db
    .prepare("DELETE FROM notify_queue WHERE id IN (SELECT value FROM json_each(?)) RETURNING id")
    .bind(JSON.stringify(claimed.map((r) => r.id)))
    .all<{ id: number }>();
  const deleted = new Set(deletedRows.map((r) => r.id));
  const owned = claimed.filter((r) => deleted.has(r.id));

  const retry: Queued[] = [];
  const gone: string[] = [];
  let failed = 0;
  for (const row of owned) {
    const { endpoint, p256dh, auth } = row;
    if (p256dh === null || auth === null) continue;
    const visible = await access.canSee(row);
    if (visible === null) retry.push(row);
    if (!visible) continue;
    budget.take();
    try {
      const { status } = await sendWebPush({ endpoint, keys: { p256dh, auth } }, JSON.parse(row.payload) as Payload, env);
      if (status === 404 || status === 410) gone.push(endpoint);
      else if (status >= 300) failed++;
    } catch {
      failed++; // 例外の文面には endpoint が入りうるので出さない。
    }
  }

  const unexpired = retry.filter((r) => Date.now() - r.created_at < EXPIRES_AFTER_MS);
  if (unexpired.length > 0) {
    await db
      .prepare(
        "INSERT INTO notify_queue (login, endpoint, installation_id, repo_id, payload, created_at) " +
          "SELECT value ->> 'login', value ->> 'endpoint', value ->> 'installation_id', value ->> 'repo_id', " +
          "value ->> 'payload', value ->> 'created_at' FROM json_each(?)",
      )
      .bind(JSON.stringify(unexpired))
      .run();
  }
  if (gone.length > 0) {
    await db
      .prepare("DELETE FROM push_subscriptions WHERE endpoint IN (SELECT value FROM json_each(?))")
      .bind(JSON.stringify(gone))
      .run();
  }
  if (access.failures > 0) console.log(`permission check failed: ${access.failures}`);
  if (failed > 0) console.log(`push failed: ${failed}`);
}

/** 通知に要る設定がそろっているか。 */
export function canNotify(env: SyncEnv & Partial<PushEnv>): env is SyncEnv & PushEnv & { HUB_GITHUB_APP_PRIVATE_KEY: string } {
  return !!(env.HUB_GITHUB_APP_PRIVATE_KEY && env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY && env.VAPID_SUBJECT);
}

/**
 * まだ調べていない内容の data.json から通知することを見つけて、notify_queue に積む。
 * D1 の rows_read を抑えるため、調べ終えたリポジトリは読まず、フォローは通知することがある根の分だけ読む。
 */
async function queueNotices(db: D1Database): Promise<void> {
  // 件数によらない文の数でまとめて読み書きする。
  const { results: stored } = await db
    .prepare(
      "SELECT r.installation_id, r.repo_id, r.full_name, r.content_hash, r.data, n.content_hash AS seen_hash, n.seen " +
        "FROM repos r LEFT JOIN notify_state n ON n.installation_id = r.installation_id AND n.repo_id = r.repo_id " +
        "WHERE r.excluded = 0 AND r.data IS NOT NULL AND (n.repo_id IS NULL OR n.content_hash IS NOT r.content_hash)",
    )
    .all<StoredRepo>();
  // 同時に展開すると、全リポジトリ分のストリームがメモリに並ぶ。
  const repos: Repo[] = [];
  for (const repo of stored) repos.push({ ...repo, data: await unpack(repo.data) });

  const now = new Date().toISOString();
  // data.json から消えた番号も残す。戻ったときに通知し直さないように。
  const states = new Map<Repo, Seen>();
  const events: (Entry & { becameNeeds: boolean; commented: Comment | undefined })[] = [];
  for (const entry of readEntries(repos)) {
    const { repo, node, comment } = entry;
    let seen = states.get(repo);
    if (seen === undefined) states.set(repo, (seen = JSON.parse(repo.seen ?? "{}") as Seen));
    const [needed, since] = seen[node.number] ?? [0, null];
    const needs = node.state === "needs";
    // 初めて見る Issue や PR は今を基準にするだけで、過去のコメントは通知しない。
    // フォローの有無によらず基準を持つ。後からフォローした人にも、次のコメントから届くように。
    let commentedAt = since ?? now;
    let commented: Comment | undefined;
    if (since !== null && comment && Date.parse(comment.at) > Date.parse(since)) {
      commentedAt = comment.at;
      commented = comment;
    }
    seen[node.number] = [needs ? 1 : 0, commentedAt];
    const becameNeeds = needs && !needed;
    if (becameNeeds || commented) events.push({ ...entry, becameNeeds, commented });
  }
  if (states.size === 0) return;

  const notices: Notice[] = [];
  if (events.length > 0) {
    const { results: follows } = await db
      .prepare("SELECT login, root_key FROM follows WHERE root_key IN (SELECT value FROM json_each(?))")
      .bind(JSON.stringify([...new Set(events.map((e) => e.rootKey))]))
      .all<{ login: string; root_key: string }>();
    const followers = new Map<string, string[]>();
    for (const { login, root_key } of follows) followers.set(root_key, [...(followers.get(root_key) ?? []), login]);
    // 鐘を外した人とツリー。作成者として宛先になる場合もあるので、フォローを消すだけでは止まらない。
    const { results: optOuts } = await db
      .prepare("SELECT login, repo_id, number FROM follow_opt_outs")
      .all<{ login: string; repo_id: number; number: number }>();
    const muted = new Set(optOuts.map((o) => `${o.login} ${o.repo_id}#${o.number}`));

    for (const { key, rootKey, rootNumber, rootAuthor, repo, node, becameNeeds, commented } of events) {
      const following = followers.get(rootKey) ?? [];
      const notify = (login: string, kind: "needs" | "comment", title: string, body: string) => {
        if (muted.has(`${login} ${repo.repo_id}#${rootNumber}`)) return;
        const payload = { title: `${title}: ${node.title}`, body, url: nodeUrl(repo.full_name, node), tag: `${kind}:${key}` };
        const { installation_id, repo_id, seen_hash: prev_hash } = repo;
        notices.push({ login, installation_id, repo_id, payload, prev_hash });
      };
      if (becameNeeds) {
        // エージェントが作った子や PR の作成者は bot で購読が無い。根の作成者とフォロワーで人に届ける。
        for (const login of new Set([node.author, rootAuthor, ...following])) {
          if (login !== null) notify(login, "needs", "手が必要", key);
        }
      }
      if (commented) {
        for (const login of following) {
          if (login !== commented.login) notify(login, "comment", "コメント", `${key} — ${commented.login}`);
        }
      }
    }
  }

  const changed = [...states].map(([{ installation_id, repo_id, content_hash, seen_hash }, seen]) => ({
    installation_id,
    repo_id,
    content_hash,
    seen,
    prev_hash: seen_hash,
  }));
  // 「通知した」の記録と列への追加は一緒に行う。片方だけ残ると、通知が落ちるか毎回積まれる。
  // 読んだ後に別の実行が記録を進めていたら反映せず、二重登録を防ぐ。反映しなかった内容は次の実行が調べる。
  // notify_queue への INSERT は、更新前の notify_state を参照するため先に並べる。
  await db.batch([
    db
      .prepare(
        "INSERT INTO notify_queue (login, endpoint, installation_id, repo_id, payload, created_at) " +
          "SELECT s.login, s.endpoint, n.value ->> 'installation_id', n.value ->> 'repo_id', n.value ->> 'payload', ?2 " +
          "FROM json_each(?1) n JOIN push_subscriptions s ON s.login = n.value ->> 'login' " +
          "LEFT JOIN notify_state t ON t.installation_id = n.value ->> 'installation_id' AND t.repo_id = n.value ->> 'repo_id' " +
          "WHERE t.content_hash IS n.value ->> 'prev_hash' ORDER BY n.key",
      )
      .bind(JSON.stringify(notices), Date.now()),
    db
      .prepare(
        "INSERT INTO notify_state (installation_id, repo_id, content_hash, seen) " +
          "SELECT c.value ->> 'installation_id', c.value ->> 'repo_id', c.value ->> 'content_hash', c.value ->> 'seen' " +
          "FROM json_each(?1) c LEFT JOIN notify_state t " +
          "ON t.installation_id = c.value ->> 'installation_id' AND t.repo_id = c.value ->> 'repo_id' " +
          "WHERE t.content_hash IS c.value ->> 'prev_hash' " +
          "ON CONFLICT (installation_id, repo_id) DO UPDATE SET content_hash = excluded.content_hash, seen = excluded.seen",
      )
      .bind(JSON.stringify(changed)),
  ]);
}

export async function notifyAfterSync(env: SyncEnv & Partial<PushEnv>, budget = new Budget()): Promise<void> {
  // 送れないうちに「通知した」と記録しない。
  if (!canNotify(env)) return;
  const { HUB_GITHUB_APP_PRIVATE_KEY: appKey, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = env;
  const db = metered(env.DB, budget);

  await queueNotices(db);
  await deliver(db, budget, new Access(budget, env.GITHUB_CLIENT_ID, appKey), {
    VAPID_PUBLIC_KEY,
    VAPID_PRIVATE_KEY,
    VAPID_SUBJECT,
  });
}

/** 同期を実行し、そのまま通知まで共通の予算と経路で進める。 */
export async function runAndNotify(
  env: SyncEnv & Partial<PushEnv>,
  run: (budget: Budget) => Promise<void>,
  budget = new Budget(),
): Promise<void> {
  await run(budget.sub(Math.max(0, budget.left - (canNotify(env) ? NOTIFY_BUDGET : 0))));
  await notifyAfterSync(env, budget);
}

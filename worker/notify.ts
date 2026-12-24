// cron の同期の後に、保存した data.json から通知することを見つけて Web Push する。
import { nodeKey, nodeUrl } from "../src/model/derive";
import { parseDataJson } from "../src/model/normalize";
import type { Node } from "../src/model/types";
import { appJwt, Requests } from "./github";
import type { SyncEnv } from "./sync";
import { sendWebPush, type PushEnv, type PushSubscriptionJSON } from "./webpush";

/** data.json の各 Issue の `{login, at}`。本体はまだ書かないので、決まった名前と形にここと readComments を合わせる。 */
const HUMAN_COMMENT_FIELD = "lastHumanComment";
// 無料プランの外部への要求 50 は sync と Push の送信も使う。超える分の確認は次の回に回す。
const MAX_PERMISSION_REQUESTS = 20;

interface Comment {
  login: string;
  at: string;
}

interface Repo {
  installation_id: number;
  repo_id: number;
  full_name: string;
  data: string;
}

/** Issue か PR。 */
interface Entry {
  key: string;
  rootKey: string;
  rootAuthor: string | null;
  repo: Repo;
  node: Node;
  comment: Comment | undefined;
}

interface Seen {
  issue_key: string;
  needs_you: number;
  last_human_comment_at: string | null;
}

type Payload = Parameters<typeof sendWebPush>[1];

interface Notice {
  login: string;
  payload: Payload;
}

/** parseDataJson は知らない項目を落とすので、生の JSON から読む。形は parseDataJson が確かめた後に呼ぶ。 */
function readComments(data: string): Map<number, Comment> {
  const comments = new Map<number, Comment>();
  const visit = (issues: Record<string, unknown>[]) => {
    for (const issue of issues) {
      const { login, at } = (issue[HUMAN_COMMENT_FIELD] ?? {}) as Partial<Record<keyof Comment, unknown>>;
      // login が無いと自分のコメントか分からないので、無いものとして扱う。
      if (typeof login === "string" && typeof at === "string" && Number.isFinite(Date.parse(at))) {
        comments.set(issue.number as number, { login, at });
      }
      visit(issue.children as Record<string, unknown>[]);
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
      // comments は Issue の番号で引くので、番号を共有しない PR には付かない。
      entries.set(key, { key, rootKey, rootAuthor: root.author, repo, node, comment: comments.get(node.number) });
      for (const child of node.children) visit(child, root);
    };
    for (const root of parsed.snapshot.roots) visit(root, root);
  }
  return [...entries.values()];
}

/**
 * 購読もフォローも、権限を失った後に行が残る。題名は private リポジトリの内容なので、送る前に確かめる。
 * null は確かめられなかったことを表す。
 */
class Access {
  private readonly requests = new Requests(MAX_PERMISSION_REQUESTS);
  private readonly tokens = new Map<number, Promise<string>>();
  private readonly answers = new Map<string, Promise<boolean | null>>();
  private jwt?: Promise<string>;
  failures = 0;

  constructor(private readonly clientId: string, private readonly privateKey: string) {}

  canSee(repo: Repo, login: string): Promise<boolean | null> {
    const key = `${repo.installation_id}/${repo.repo_id}/${login}`;
    let answer = this.answers.get(key);
    if (answer === undefined) {
      answer = this.ask(repo, login).catch(() => {
        this.failures++;
        return null;
      });
      this.answers.set(key, answer);
    }
    return answer;
  }

  private async ask(repo: Repo, login: string): Promise<boolean> {
    // full_name は次の発見まで古いままで、同じ名前の別リポジトリを指しうるので ID で引く。
    const res = await this.requests.send(
      `/repositories/${repo.repo_id}/collaborators/${encodeURIComponent(login)}/permission`,
      await this.token(repo.installation_id),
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

async function deliver(db: D1Database, env: PushEnv, sends: [PushSubscriptionJSON, Payload][]): Promise<void> {
  const gone: string[] = [];
  let failed = 0;
  for (const [subscription, payload] of sends) {
    try {
      const { status } = await sendWebPush(subscription, payload, env);
      if (status === 404 || status === 410) gone.push(subscription.endpoint);
      else if (status >= 300) failed++;
    } catch {
      failed++; // 例外の文面には endpoint が入りうるので出さない。
    }
  }
  if (gone.length > 0) {
    await db
      .prepare("DELETE FROM push_subscriptions WHERE endpoint IN (SELECT value FROM json_each(?))")
      .bind(JSON.stringify(gone))
      .run();
  }
  if (failed > 0) console.log(`push failed: ${failed}`);
}

export async function notifyAfterSync(env: SyncEnv & Partial<PushEnv>): Promise<void> {
  const { DB: db, HUB_GITHUB_APP_PRIVATE_KEY: appKey, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = env;
  // 送れないうちに「通知した」と記録しない。
  if (!appKey || !VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !VAPID_SUBJECT) return;

  // D1 の問い合わせは 1 回の実行で 50 までで、sync がほとんど使う。件数によらない数でまとめて読み書きする。
  const all = async <T>(sql: string) => (await db.prepare(sql).all<T>()).results;
  const repos = await all<Repo>(
    "SELECT installation_id, repo_id, full_name, data FROM repos WHERE excluded = 0 AND data IS NOT NULL",
  );
  const seen = new Map((await all<Seen>("SELECT * FROM notify_seen")).map((s) => [s.issue_key, s]));
  const follows = await all<{ login: string; root_key: string }>("SELECT login, root_key FROM follows");
  const rows = await all<{ login: string; endpoint: string; p256dh: string; auth: string }>(
    "SELECT login, endpoint, p256dh, auth FROM push_subscriptions",
  );

  const subscriptions = new Map<string, PushSubscriptionJSON[]>();
  for (const { login, endpoint, p256dh, auth } of rows) {
    subscriptions.set(login, [...(subscriptions.get(login) ?? []), { endpoint, keys: { p256dh, auth } }]);
  }
  const followers = new Map<string, string[]>();
  for (const { login, root_key } of follows) followers.set(root_key, [...(followers.get(root_key) ?? []), login]);

  const access = new Access(env.GITHUB_CLIENT_ID, appKey);
  const now = new Date().toISOString();
  const changed: Seen[] = [];
  const notices: Notice[] = [];

  for (const { key, rootKey, rootAuthor, repo, node, comment } of readEntries(repos)) {
    const before = seen.get(key);
    const needs = node.state === "needs";
    const following = followers.get(rootKey);
    let commentedAt = before?.last_human_comment_at ?? null;
    const wanted: Notice[] = [];
    const payload = (kind: "needs" | "comment", title: string, body: string): Payload => ({
      title: `${title}: ${node.title}`,
      body,
      url: nodeUrl(repo.full_name, node),
      tag: `${kind}:${key}`,
    });

    if (needs && !before?.needs_you) {
      // エージェントが作った子や PR の作成者は bot で購読が無い。根の作成者とフォロワーで人に届ける。
      for (const login of new Set([node.author, rootAuthor, ...(following ?? [])])) {
        if (login !== null) wanted.push({ login, payload: payload("needs", "手が必要", key) });
      }
    }
    if (following) {
      // 初めて見る Issue は今を基準にするだけで、過去のコメントは通知しない。
      if (commentedAt === null) commentedAt = now;
      else if (comment && Date.parse(comment.at) > Date.parse(commentedAt)) {
        commentedAt = comment.at;
        for (const login of following) {
          if (login !== comment.login) {
            wanted.push({ login, payload: payload("comment", "コメント", `${key} — ${comment.login}`) });
          }
        }
      }
    }

    // 1 人でも権限を確かめられなければ、このノードは記録も送信もせず、次の回にやり直す。
    const answers = await Promise.all(
      wanted.map((n) => (subscriptions.has(n.login) ? access.canSee(repo, n.login) : false)),
    );
    if (answers.includes(null)) continue;
    notices.push(...wanted.filter((_, i) => answers[i]));

    const next: Seen = { issue_key: key, needs_you: needs ? 1 : 0, last_human_comment_at: commentedAt };
    // 行が無いのは「needs でなく、基準も無い」と同じなので、その行は作らない。
    if (next.needs_you !== (before?.needs_you ?? 0) || next.last_human_comment_at !== (before?.last_human_comment_at ?? null)) {
      changed.push(next);
    }
  }

  // 送る前に記録する。記録に失敗したときに、同じ通知を毎回送らないように。
  if (changed.length > 0) {
    await db
      .prepare(
        "INSERT INTO notify_seen (issue_key, needs_you, last_human_comment_at) " +
          "SELECT value ->> 'issue_key', value ->> 'needs_you', value ->> 'last_human_comment_at' FROM json_each(?) WHERE true " +
          "ON CONFLICT (issue_key) DO UPDATE SET needs_you = excluded.needs_you, last_human_comment_at = excluded.last_human_comment_at",
      )
      .bind(JSON.stringify(changed))
      .run();
  }
  if (access.failures > 0) console.log(`permission check failed: ${access.failures}`);
  await deliver(
    db,
    { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT },
    notices.flatMap((n) => (subscriptions.get(n.login) ?? []).map((s): [PushSubscriptionJSON, Payload] => [s, n.payload])),
  );
}

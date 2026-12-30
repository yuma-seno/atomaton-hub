// GitHub の data.json を D1 に写す。Cron は installations の発見 → 古い順に条件付きで取得 → 根の作成者を自動でフォロー、の順。
// Webhook は知らせにあるリポジトリだけを同じ取得にかける。
import type { RepoId } from "./access";
import { Budget, BudgetExhausted, metered } from "./budget";
import { appJwt, GitHubError, RateLimited, Requests } from "./github";
import { announce } from "./signals";
import { pack, rootIssues } from "./stored_data";

export interface SyncEnv {
  DB: D1Database;
  GITHUB_CLIENT_ID: string;
  HUB_GITHUB_APP_PRIVATE_KEY?: string; // secret。PKCS#8 PEM
  SIGNALS?: DurableObjectNamespace; // 開いている画面への合図（signals.ts）
}

// 発見が 1 回の実行で使える予算。残りは取得に使う。収まらなかった installation は次の回の先頭になる。
const DISCOVERY_BUDGET = 18;
// 1 installation のリポジトリ一覧は 100 件 × この数まで。超える installation は発見に失敗する。
// 値を増やすときは、token・一覧・D1 の 3 文と、失敗の記録の 2 文が DISCOVERY_BUDGET に収まるようにする。
const MAX_REPO_PAGES = 10;
// 発見の失敗の記録（rate limit と順番）に残す文の数。
const FAILURE_RECORD = 2;
// Cron の間隔（30 分）より少し短くする。起動の揺れで 1 回おきにならないように。
const DISCOVERY_AFTER_MS = 25 * 60_000;
// D1 の行の上限は 2,000,000 バイト。他の列の分を空ける。圧縮した data と root_issues の合計にかける。
const MAX_DATA_BYTES = 1_900_000;

interface Installation {
  id: number;
  lastDiscoveryAt: number;
}

export interface RepoRef {
  id: number;
  full_name: string;
}

interface Repo {
  repo_id: number;
  installation_id: number;
  etag: string | null;
  content_hash: string | null;
  root_issues: string | null;
}

class Run {
  /** この実行で data.json の内容が変わったリポジトリ。 */
  readonly changed: RepoId[] = [];
  /** そのうち、根の番号か作成者が変わったか、改名されたリポジトリ。 */
  readonly rootsChanged: RepoId[] = [];
  private readonly db: D1Database;
  private readonly requests: Requests;
  private readonly tokens = new Map<number, string>();
  private readonly limited = new Set<number>();

  constructor(private readonly rawDb: D1Database, private readonly jwt: string, private readonly budget: Budget) {
    this.db = metered(rawDb, budget);
    this.requests = new Requests(budget);
  }

  private async token(installationId: number, requests = this.requests): Promise<string> {
    let token = this.tokens.get(installationId);
    if (token === undefined) {
      const res = await requests.send(`/app/installations/${installationId}/access_tokens`, this.jwt, {
        method: "POST",
        body: JSON.stringify({ permissions: { contents: "read" } }),
      });
      if (!res.ok) throw new GitHubError(res.status);
      token = ((await res.json()) as { token: string }).token;
      this.tokens.set(installationId, token);
    }
    return token;
  }

  private async limit(installationId: number, until: number, db = this.db): Promise<void> {
    this.limited.add(installationId);
    await db
      .prepare(
        "INSERT INTO sync_state (installation_id, rate_limited_until) VALUES (?1, ?2) " +
          "ON CONFLICT (installation_id) DO UPDATE SET rate_limited_until = ?2",
      )
      .bind(installationId, until)
      .run();
  }

  async discover(): Promise<void> {
    const state = await this.db
      .prepare("SELECT installation_id, last_discovery_at, rate_limited_until FROM sync_state")
      .all<{ installation_id: number; last_discovery_at: number | null; rate_limited_until: number | null }>();
    const known = new Map(state.results.map((s) => [s.installation_id, s]));

    let listed: number[];
    try {
      listed = await this.requests.pages("/app/installations?per_page=100", this.jwt, (body) =>
        (body as { id: number }[]).map((i) => i.id),
      );
    } catch {
      return; // 一覧が欠けたまま消すと、残っている installation の行を失う。
    }
    const ids = JSON.stringify(listed);
    await this.db.batch(
      ["repos", "sync_state"].map((table) =>
        this.db.prepare(`DELETE FROM ${table} WHERE installation_id NOT IN (SELECT value FROM json_each(?))`).bind(ids),
      ),
    );

    const now = Date.now();
    const due: Installation[] = listed
      .filter((id) => (known.get(id)?.rate_limited_until ?? 0) <= now)
      .map((id) => ({ id, lastDiscoveryAt: known.get(id)?.last_discovery_at ?? 0 }))
      .filter((i) => now - i.lastDiscoveryAt >= DISCOVERY_AFTER_MS)
      .sort((a, b) => a.lastDiscoveryAt - b.lastDiscoveryAt);
    const share = this.budget.sub(DISCOVERY_BUDGET);
    // 直前と同じ大きさが収まらなければ始めない。途中で切れた分の要求は無駄になり、取得の分が減るため。
    let previous = 0;
    for (const { id } of due) {
      if (!share.has(Math.max(previous, 1) + FAILURE_RECORD)) return;
      const before = share.used;
      try {
        await this.discoverRepos(id, share.sub(share.left - FAILURE_RECORD));
      } catch (e) {
        // 予算切れは印を付けない。次の回に先頭で、予算が丸ごとある状態から始める。
        if (e instanceof BudgetExhausted) return;
        // 行は変えない。順番は後ろに回す。失敗し続ける installation が他の番を奪わないように。
        // 記録も発見の枠から引く。失敗が続いても、取得と通知の分を使わないように。
        const db = metered(this.rawDb, share);
        if (e instanceof RateLimited) await this.limit(id, e.until, db);
        await this.markDiscovery(db, id).run();
      }
      previous = share.used - before;
    }
  }

  private async discoverRepos(installationId: number, budget: Budget): Promise<void> {
    const requests = new Requests(budget);
    const db = metered(this.rawDb, budget);
    const repos = await requests.pages(
      "/installation/repositories?per_page=100",
      await this.token(installationId, requests),
      (body) =>
        (body as { repositories: { id: number; full_name: string }[] }).repositories.map((r) => ({
          id: r.id,
          full_name: r.full_name,
        })),
      MAX_REPO_PAGES,
    );
    await db.batch([
      this.upsert(db, installationId, repos),
      db
        .prepare("DELETE FROM repos WHERE installation_id = ?1 AND repo_id NOT IN (SELECT value ->> 'id' FROM json_each(?2))")
        .bind(installationId, JSON.stringify(repos)),
      this.markDiscovery(db, installationId),
    ]);
  }

  /**
   * 改名した行は root_issues の末尾に空白を足し、次に内容が変わったときの比較（fetchDashboard）を不一致にする。
   * フォローは名前で持つので、新しい名前で作り直すため。NULL にしないのは、304 の間も Cron の自動フォローが読むから。
   */
  private upsert(db: D1Database, installationId: number, repos: RepoRef[]): D1PreparedStatement {
    return db
      .prepare(
        "INSERT INTO repos (repo_id, installation_id, full_name) " +
          "SELECT value ->> 'id', ?1, value ->> 'full_name' FROM json_each(?2) WHERE true " +
          "ON CONFLICT (installation_id, repo_id) DO UPDATE SET full_name = excluded.full_name, " +
          "root_issues = iif(full_name = excluded.full_name, root_issues, root_issues || ' ')",
      )
      .bind(installationId, JSON.stringify(repos));
  }

  async add(installationId: number, repos: RepoRef[]): Promise<void> {
    await this.upsert(this.db, installationId, repos).run();
  }

  private markDiscovery(db: D1Database, installationId: number): D1PreparedStatement {
    return db
      .prepare(
        "INSERT INTO sync_state (installation_id, last_discovery_at) VALUES (?1, ?2) " +
          "ON CONFLICT (installation_id) DO UPDATE SET last_discovery_at = ?2",
      )
      .bind(installationId, Date.now());
  }

  /** checked_at が古い順に、予算の続く限り取得する。取得できなかった行は古いまま残り、次の回の先頭になる。 */
  async fetchOldest(only?: { installationId: number; repos: RepoRef[] }): Promise<void> {
    const { results } = await this.db
      .prepare(
        "SELECT r.repo_id, r.installation_id, r.etag, r.content_hash, r.root_issues FROM repos r " +
          "LEFT JOIN sync_state s ON s.installation_id = r.installation_id " +
          "WHERE coalesce(s.rate_limited_until, 0) <= ?1 " +
          "AND (?2 IS NULL OR (r.installation_id = ?2 AND r.repo_id IN (SELECT value ->> 'id' FROM json_each(?3)))) " +
          "ORDER BY r.checked_at, r.repo_id LIMIT ?4",
      )
      .bind(Date.now(), only?.installationId ?? null, JSON.stringify(only?.repos ?? []), this.budget.left)
      .all<Repo>();
    for (const repo of results) {
      if (this.limited.has(repo.installation_id)) continue;
      // token（未発行なら）+ data.json + 結果の書き込み + 後に続く自動フォロー。
      if (!this.budget.has(this.tokens.has(repo.installation_id) ? 3 : 4)) return;
      try {
        await this.fetchDashboard(repo);
      } catch (e) {
        if (e instanceof RateLimited) await this.limit(repo.installation_id, e.until);
        // 通信の例外の文面は何を含むか分からないので、そのまま残さない。
        else await this.record(repo, "last_error = ?", e instanceof GitHubError ? e.message : "fetch failed");
      }
    }
  }

  /**
   * 人が作った根 Issue を作成者のフォローにする。作成者が外したもの（follow_opt_outs）は足さない。
   * 読み直した data.json だけを対象にしないのは、改名の後の 304 や、この機能より前に保存した行も拾うため。
   * SQL の中で読むのは Worker の CPU を使わないため。
   */
  async followRootAuthors(only: RepoId[] | null = null): Promise<void> {
    await this.db
      .prepare(
        "INSERT OR IGNORE INTO follows (login, root_key, created_at) " +
          "SELECT author, full_name || '#' || number, ?1 FROM (" +
          "SELECT r.repo_id, r.full_name, i.value ->> '$.number' AS number, i.value ->> '$.author.login' AS author, " +
          "coalesce(i.value ->> '$.author.avatarUrl', '') AS avatar " +
          "FROM repos r, json_each(r.root_issues) i WHERE r.excluded = 0 " +
          // 主キーで引く。全リポジトリの根を読むと D1 の rows_read が増える。
          "AND (?2 IS NULL OR (r.installation_id, r.repo_id) IN (SELECT value ->> 0, value ->> 1 FROM json_each(?2)))) AS root " +
          "WHERE author IS NOT NULL AND number IS NOT NULL " +
          // bot の login は data.json では [bot] が付かないことがある。GitHub App のアイコンは /in/ の下にある。
          "AND author NOT LIKE '%[bot]' AND avatar NOT LIKE 'https://avatars.githubusercontent.com/in/%' " +
          "AND NOT EXISTS (SELECT 1 FROM follow_opt_outs o " +
          "WHERE o.login = root.author AND o.repo_id = root.repo_id AND o.number = root.number)",
      )
      .bind(new Date().toISOString(), only && JSON.stringify(only))
      .run();
  }

  /** checked_at は必ず進める。失敗し続けるリポが順番の先頭に居座らないように。 */
  private async record(repo: Repo, set: string, ...values: unknown[]): Promise<void> {
    await this.db
      .prepare(`UPDATE repos SET checked_at = ?, ${set} WHERE installation_id = ? AND repo_id = ?`)
      .bind(Date.now(), ...values, repo.installation_id, repo.repo_id)
      .run();
  }

  private async fetchDashboard(repo: Repo): Promise<void> {
    const res = await this.requests.send(
      // full_name は次の発見まで古いままで、同じ名前の別リポジトリを指しうる。
      `/repositories/${repo.repo_id}/contents/data.json?ref=atomaton-dashboard`,
      await this.token(repo.installation_id),
      { headers: { accept: "application/vnd.github.raw+json", ...(repo.etag ? { "if-none-match": repo.etag } : {}) } },
    );
    if (res.status === 404) return this.record(repo, "excluded = 1, etag = NULL, last_error = NULL");
    if (res.status === 304) return this.record(repo, "excluded = 0, last_error = NULL");

    const bytes = await res.arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const hash = Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
    const etag = res.headers.get("etag");
    if (hash === repo.content_hash) return this.record(repo, "excluded = 0, last_error = NULL, etag = ?", etag);
    const data = await pack(bytes);
    const roots = rootIssues(bytes);
    // etag を残さない。残すと次の 304 でこの失敗が消える。
    if (data.byteLength + new TextEncoder().encode(roots).byteLength > MAX_DATA_BYTES) {
      return this.record(repo, "last_error = ?", "data.json is too large for D1");
    }
    await this.record(
      repo,
      "excluded = 0, last_error = NULL, etag = ?, content_hash = ?, data = ?, root_issues = ?, changed_at = ?",
      etag,
      hash,
      data,
      roots,
      Date.now(),
    );
    this.changed.push([repo.installation_id, repo.repo_id]);
    if (roots !== repo.root_issues) this.rootsChanged.push([repo.installation_id, repo.repo_id]);
  }
}

/** 同期を 1 回進め、内容が変わっていれば画面に合図する。途中で失敗しても、書けた分は知らせる。 */
async function run(env: SyncEnv, budget: Budget, steps: (run: Run) => Promise<void>): Promise<void> {
  if (!env.HUB_GITHUB_APP_PRIVATE_KEY) return;
  const jwt = await appJwt(env.GITHUB_CLIENT_ID, env.HUB_GITHUB_APP_PRIVATE_KEY, Date.now());
  // 合図の 1 件を先に取り分ける。
  const current = new Run(env.DB, jwt, env.SIGNALS ? budget.sub(budget.left - 1) : budget);
  try {
    await steps(current);
  } finally {
    if (env.SIGNALS) await announce(env.SIGNALS, budget, current.changed);
  }
}

export async function sync(env: SyncEnv, budget = new Budget()): Promise<void> {
  await run(env, budget, async (current) => {
    await current.discover();
    await current.fetchOldest();
    await current.followRootAuthors();
  });
}

/** 知らせのあったリポジトリをその場で取得する。予算に収まらない分は Cron が先頭から続ける。 */
export async function syncRepos(env: SyncEnv, installationId: number, repos: RepoRef[], budget = new Budget()): Promise<void> {
  if (repos.length === 0) return;
  await run(env, budget, async (current) => {
    await current.add(installationId, repos);
    await current.fetchOldest({ installationId, repos });
    // Webhook は多いので、根か名前が変わった分だけ。取りこぼしは Cron が拾う。
    if (current.rootsChanged.length > 0) await current.followRootAuthors(current.rootsChanged);
  });
}

// Cron 1 回分の同期。installations の発見 → 古い順に data.json を条件付きで取得して D1 に置く → 根の作成者を自動でフォローする。
import { appJwt, GitHubError, RateLimited, Requests } from "./github";

export interface SyncEnv {
  DB: D1Database;
  GITHUB_CLIENT_ID: string;
  HUB_GITHUB_APP_PRIVATE_KEY?: string; // secret。PKCS#8 PEM
}

// 無料プランは 1 回の実行につき、外部への要求が 50、D1 の問い合わせが 50、CPU が 10ms。
const MAX_REQUESTS = 45;
// D1 の問い合わせは batch の中の文も 1 つと数えて、最悪で 5 + 3 * MAX_DISCOVERIES + MAX_REPOS = 49。
// どちらかを増やすときは 50 以内か数え直す。
const MAX_DISCOVERIES = 8;
const MAX_REPOS = 20;
// 発見がここまで使ったら次の installation は始めない。取得の分を残すため。
const DISCOVERY_REQUESTS = 25;
// 1 installation のリポジトリ一覧は 100 件 × この数まで。超える installation は発見に失敗する。
// 上の値と合わせて発見は最大 35 要求になり、取得の分が必ず残る。
const MAX_REPO_PAGES = 10;
// Cron の間隔（30 分）より少し短くする。起動の揺れで 1 回おきにならないように。
const DISCOVERY_AFTER_MS = 25 * 60_000;
// D1 の行の上限は 2,000,000 バイト。他の列の分を空ける。
const MAX_DATA_BYTES = 1_900_000;

interface Installation {
  id: number;
  lastDiscoveryAt: number;
}

interface Repo {
  repo_id: number;
  installation_id: number;
  etag: string | null;
  content_hash: string | null;
}

class Run {
  private readonly requests = new Requests(MAX_REQUESTS);
  private readonly tokens = new Map<number, string>();
  private readonly limited = new Set<number>();

  constructor(private readonly db: D1Database, private readonly jwt: string) {}

  private async token(installationId: number): Promise<string> {
    let token = this.tokens.get(installationId);
    if (token === undefined) {
      const res = await this.requests.send(`/app/installations/${installationId}/access_tokens`, this.jwt, {
        method: "POST",
        body: JSON.stringify({ permissions: { contents: "read" } }),
      });
      if (!res.ok) throw new GitHubError(res.status);
      token = ((await res.json()) as { token: string }).token;
      this.tokens.set(installationId, token);
    }
    return token;
  }

  private async limit(installationId: number, until: number): Promise<void> {
    this.limited.add(installationId);
    await this.db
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
    for (const { id } of due.slice(0, MAX_DISCOVERIES)) {
      if (this.requests.used >= DISCOVERY_REQUESTS) return;
      try {
        await this.discoverRepos(id);
      } catch (e) {
        // 行は変えない。順番は後ろに回す。失敗し続ける installation が他の番を奪わないように。
        if (e instanceof RateLimited) await this.limit(id, e.until);
        await this.markDiscovery(id).run();
      }
    }
  }

  private async discoverRepos(installationId: number): Promise<void> {
    const repos = await this.requests.pages("/installation/repositories?per_page=100", await this.token(installationId), (body) =>
      (body as { repositories: { id: number; full_name: string }[] }).repositories.map((r) => ({
        id: r.id,
        name: r.full_name,
      })),
      MAX_REPO_PAGES,
    );
    const json = JSON.stringify(repos);
    await this.db.batch([
      this.db
        .prepare(
          "INSERT INTO repos (repo_id, installation_id, full_name) " +
            "SELECT value ->> 'id', ?1, value ->> 'name' FROM json_each(?2) WHERE true " +
            "ON CONFLICT (installation_id, repo_id) DO UPDATE SET full_name = excluded.full_name",
        )
        .bind(installationId, json),
      this.db
        .prepare("DELETE FROM repos WHERE installation_id = ?1 AND repo_id NOT IN (SELECT value ->> 'id' FROM json_each(?2))")
        .bind(installationId, json),
      this.markDiscovery(installationId),
    ]);
  }

  private markDiscovery(installationId: number): D1PreparedStatement {
    return this.db
      .prepare(
        "INSERT INTO sync_state (installation_id, last_discovery_at) VALUES (?1, ?2) " +
          "ON CONFLICT (installation_id) DO UPDATE SET last_discovery_at = ?2",
      )
      .bind(installationId, Date.now());
  }

  async fetchOldest(): Promise<void> {
    const { results } = await this.db
      .prepare(
        "SELECT r.repo_id, r.installation_id, r.etag, r.content_hash FROM repos r " +
          "LEFT JOIN sync_state s ON s.installation_id = r.installation_id " +
          "WHERE coalesce(s.rate_limited_until, 0) <= ? ORDER BY r.checked_at, r.repo_id LIMIT ?",
      )
      .bind(Date.now(), MAX_REPOS)
      .all<Repo>();
    for (const repo of results) {
      if (this.limited.has(repo.installation_id)) continue;
      if (!this.requests.has(this.tokens.has(repo.installation_id) ? 1 : 2)) return;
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
   * SQL の中で読むのは Worker の CPU を使わないため。1 件の壊れた値で文全体が失敗しないように CASE で除く。
   */
  async followRootAuthors(): Promise<void> {
    await this.db
      .prepare(
        "INSERT OR IGNORE INTO follows (login, root_key, created_at) " +
          "SELECT author, full_name || '#' || number, ?1 FROM (" +
          "SELECT repo_id, full_name, issue ->> '$.number' AS number, issue ->> '$.author.login' AS author, " +
          "coalesce(issue ->> '$.author.avatarUrl', '') AS avatar FROM (" +
          "SELECT r.repo_id, r.full_name, CASE WHEN i.type = 'object' THEN i.value ELSE '{}' END AS issue " +
          "FROM repos r, json_each(CASE WHEN json_valid(r.data) THEN r.data ELSE '{}' END, '$.issues') i " +
          "WHERE r.excluded = 0)) AS root " +
          "WHERE author IS NOT NULL AND number IS NOT NULL " +
          // bot の login は data.json では [bot] が付かないことがある。GitHub App のアイコンは /in/ の下にある。
          "AND author NOT LIKE '%[bot]' AND avatar NOT LIKE 'https://avatars.githubusercontent.com/in/%' " +
          "AND NOT EXISTS (SELECT 1 FROM follow_opt_outs o " +
          "WHERE o.login = root.author AND o.repo_id = root.repo_id AND o.number = root.number)",
      )
      .bind(new Date().toISOString())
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
    // etag を残さない。残すと次の 304 でこの失敗が消える。
    if (bytes.byteLength > MAX_DATA_BYTES) return this.record(repo, "last_error = ?", "data.json is too large for D1");
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const hash = Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
    const etag = res.headers.get("etag");
    if (hash === repo.content_hash) return this.record(repo, "excluded = 0, last_error = NULL, etag = ?", etag);
    await this.record(
      repo,
      "excluded = 0, last_error = NULL, etag = ?, content_hash = ?, data = ?, changed_at = ?",
      etag,
      hash,
      new TextDecoder().decode(bytes),
      Date.now(),
    );
  }
}

export async function sync(env: SyncEnv): Promise<void> {
  if (!env.HUB_GITHUB_APP_PRIVATE_KEY) return;
  const run = new Run(env.DB, await appJwt(env.GITHUB_CLIENT_ID, env.HUB_GITHUB_APP_PRIVATE_KEY, Date.now()));
  await run.discover();
  await run.fetchOldest();
  await run.followRootAuthors();
}

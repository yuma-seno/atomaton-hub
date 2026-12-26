// 利用者に見える範囲の確認と、その範囲だけの D1 読み出し。
// D1 には全利用者の private リポジトリが入っているので、API が repos を読む経路はここの authorize() だけにする。
import { Budget } from "./budget";
import type { StoredData } from "./stored_data";
import { Requests } from "./github";

const CACHE_MS = 10 * 60_000;
// 確認全体（全ページ）の期限。
const DEADLINE_MS = 10_000;
// 無料プランは 1 回の実行につき外部への要求が 50 まで。超える利用者は、一部だけ返さずに失敗する。
const MAX_REQUESTS = 45;
// Cron 1 回で必ず確認できるリポジトリ数の下限。発見が予算を使い切り、通知が有効な回の値（worker/budget.test.ts）。
const CHECKED_PER_RUN = 2;
const RUN_MS = 30 * 60_000;

// ?1 は許可済みの組。installation_id も突き合わせる（移管前のアカウントの行を拾わないように）。
const PERMITTED =
  "FROM json_each(?1) a JOIN repos r ON r.installation_id = a.value ->> 0 AND r.repo_id = a.value ->> 1 " +
  "WHERE r.excluded = 0";

export interface SnapshotSummary {
  repo: string;
  content_hash: string | null;
  changed_at: number | null;
  checked_at: number;
  last_error: string | null;
}

/** [installation_id, repo_id]。 */
export type RepoId = [number, number];

export interface VisibleSnapshots {
  /** この利用者（トークン）の確認結果を指すハッシュ。watching() に渡す。 */
  viewer: string;
  list(): Promise<SnapshotSummary[]>;
  /** checked_at がこれより古ければ、同期が止まっている。 */
  staleAfterMs(): Promise<number>;
  /** 保存した data.json。見えない・無い・本文が無いは区別せず null。 */
  data(fullName: string): Promise<StoredData | null>;
}

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function askGitHub(token: string): Promise<RepoId[]> {
  const github = new Requests(new Budget(MAX_REQUESTS), AbortSignal.timeout(DEADLINE_MS));
  const installations = await github.pages("/user/installations?per_page=100", token, (body) =>
    (body as { installations: { id: number }[] }).installations.map((i) => i.id),
  );
  const pairs: RepoId[] = [];
  for (const installation of installations) {
    const repos = await github.pages(`/user/installations/${installation}/repositories?per_page=100`, token, (body) =>
      (body as { repositories: { id: number }[] }).repositories.map((r): RepoId => [installation, r.id]),
    );
    pairs.push(...repos);
  }
  return pairs;
}

async function permitted(db: D1Database, hash: string, token: string): Promise<string> {
  const now = Date.now();
  const cached = await db
    .prepare("SELECT repo_ids FROM access_cache WHERE token_hash = ? AND expires_at > ?")
    .bind(hash, now)
    .first<{ repo_ids: string }>();
  if (cached) return cached.repo_ids;

  const pairs = JSON.stringify(await askGitHub(token));
  await db.batch([
    db.prepare("DELETE FROM access_cache WHERE expires_at <= ?").bind(now),
    db
      .prepare("INSERT OR REPLACE INTO access_cache (token_hash, repo_ids, expires_at) VALUES (?, ?, ?)")
      .bind(hash, pairs, now + CACHE_MS),
  ]);
  return pairs;
}

/** 確認できなければ投げる（GitHub がトークンを拒めば status 401 の GitHubError）。 */
export async function authorize(db: D1Database, token: string): Promise<VisibleSnapshots> {
  const viewer = await sha256(token);
  const pairs = await permitted(db, viewer, token);
  return {
    viewer,
    async staleAfterMs() {
      // 順番は全利用者の全リポジトリで回るので、この利用者に見えない行や除外した行も数える。
      const row = await db.prepare("SELECT count(*) AS repos FROM repos").first<{ repos: number }>();
      // 一巡に、起動の遅れの 1 回分を足す。最短は 3 回分。
      return Math.max(3, Math.ceil((row?.repos ?? 0) / CHECKED_PER_RUN) + 1) * RUN_MS;
    },
    async list() {
      const { results } = await db
        .prepare(
          "SELECT r.full_name AS repo, r.content_hash, r.changed_at, r.checked_at, r.last_error " +
            `${PERMITTED} AND r.checked_at IS NOT NULL ORDER BY r.full_name`,
        )
        .bind(pairs)
        .all<SnapshotSummary>();
      return results;
    },
    async data(fullName) {
      // 改名が次の発見まで反映されず同じ名前の行が 2 つあるときは、新しい方。
      const row = await db
        .prepare(`SELECT r.data ${PERMITTED} AND r.full_name = ?2 AND r.data IS NOT NULL ORDER BY r.changed_at DESC LIMIT 1`)
        .bind(pairs, fullName)
        .first<{ data: StoredData }>();
      return row?.data ?? null;
    },
  };
}

/**
 * 確認の期限が残っている viewer ごとに、changed のどれかが見えるか。期限切れの viewer は含まない。
 * GitHub には聞かないので、権限を外した影響は API と同じく確認の期限まで残る。
 */
export async function watching(db: D1Database, viewers: string[], changed: RepoId[]): Promise<Map<string, boolean>> {
  const { results } = await db
    .prepare(
      "SELECT token_hash, EXISTS (SELECT 1 FROM json_each(access_cache.repo_ids) a JOIN json_each(?2) c " +
        "ON a.value ->> 0 = c.value ->> 0 AND a.value ->> 1 = c.value ->> 1) AS sees " +
        "FROM access_cache WHERE token_hash IN (SELECT value FROM json_each(?1)) AND expires_at > ?3",
    )
    .bind(JSON.stringify(viewers), JSON.stringify(changed), Date.now())
    .all<{ token_hash: string; sees: number }>();
  return new Map(results.map((r) => [r.token_hash, r.sees === 1]));
}

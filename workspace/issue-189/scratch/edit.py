import re
def sub(path, start, end, new):
    s = open(path).read()
    i = s.index(start); j = s.index(end, i)
    open(path,'w').write(s[:i] + new + s[j:])
def rep(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path,'w').write(s.replace(old, new))
p='worker/notify.ts'
rep(p, '''interface Repo {
  installation_id: number;
  repo_id: number;
  full_name: string;
  data: string;
}

type StoredRepo = Omit<Repo, "data"> & { data: StoredData };
''', '''interface Repo {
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
''')
sub(p, 'interface Seen {', 'interface Queued {', '''/** 番号ごとの [needs なら 1, 通知したコメントの基準の時刻]。null は移行前の行で、基準が無い。 */
type Seen = Record<string, [number, string | null]>;

type Payload = Parameters<typeof sendWebPush>[1];

interface Notice {
  login: string;
  installation_id: number;
  repo_id: number;
  payload: Payload;
  prev_hash: string | null;
}

''')
sub(p, '  // 件数によらない文の数でまとめて読み書きする。', '  await deliver(db, budget,', '''  await queueNotices(db);
''')
rep(p, '''/** 同期を実行し''', '''/** 同期を実行し''')
rep(p, '''export async function notifyAfterSync(''', '''/**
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

export async function notifyAfterSync(''')
p='worker/sync.ts'
rep(p, '''  async followRootAuthors(): Promise<void> {''', '''  async followRootAuthors(only: RepoId[] | null = null): Promise<void> {''')
rep(p, '''          "FROM repos r, json_each(r.root_issues) i WHERE r.excluded = 0) AS root " +''', '''          "FROM repos r, json_each(r.root_issues) i WHERE r.excluded = 0 " +
          // 主キーで引く。全リポジトリの根を読むと D1 の rows_read が増える。
          "AND (?2 IS NULL OR (r.installation_id, r.repo_id) IN (SELECT value ->> 0, value ->> 1 FROM json_each(?2)))) AS root " +''')
rep(p, '''      .bind(new Date().toISOString())
      .run();''', '''      .bind(new Date().toISOString(), only && JSON.stringify(only))
      .run();''')
rep(p, '''    await current.fetchOldest({ installationId, repos });
    await current.followRootAuthors();''', '''    await current.fetchOldest({ installationId, repos });
    // Webhook は多いので、内容が変わった分だけ。改名などの取りこぼしは Cron が拾う。
    if (current.changed.length > 0) await current.followRootAuthors(current.changed);''')
p='worker/notify.test.ts'
rep(p, '''      "INSERT INTO repos (installation_id, repo_id, full_name, data, checked_at) VALUES (1, 10, 'o/a', ?1, 0) " +
        "ON CONFLICT (installation_id, repo_id) DO UPDATE SET data = ?1",
    )
    .bind(data)''', '''      "INSERT INTO repos (installation_id, repo_id, full_name, data, content_hash, checked_at) VALUES (1, 10, 'o/a', ?1, ?2, 0) " +
        "ON CONFLICT (installation_id, repo_id) DO UPDATE SET data = ?1, content_hash = ?2",
    )
    // 同期と同じく、内容が違えば content_hash も違う。
    .bind(data, data)''')
rep(p, '''  it("初回は、過去のコメントを送らない"''', '''  it("通知を調べた後にフォローしても、次のコメントは届き、前のコメントは届かない", async () => {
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

  it("初回は、過去のコメントを送らない"''')
rep(p, '''// ---------------------------------------------------------------- 閲覧権限''', '''// ---------------------------------------------------------------- D1 の読み取り

// 無料枠は 1 日の rows_read で数える。同期は Webhook のたびに走る。
it("調べ終えた data.json では、Issue やフォローの数に比例して読まない", async () => {
  await subscribe("alice");
  const issues = Array.from({ length: 200 }, (_, i) => ({ number: i + 1 }));
  await synced(...issues);
  for (const { number } of issues) await follow("alice", `o/a#${number}`);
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

// ---------------------------------------------------------------- 閲覧権限''')
p='worker/webhook.test.ts'
rep(p, "/\\bFROM\\s+notify_seen\\b/i", "/\\bJOIN\\s+notify_state\\b/i")
s=open(p).read().replace('notify_seen','notify_state'); open(p,'w').write(s)

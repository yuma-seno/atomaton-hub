-- 送る前の通知。1 回の実行で送りきれない分が次の回に残る。行は送る前に消すので、二度送らない。
CREATE TABLE notify_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  login TEXT NOT NULL,
  -- 購読を消すと、その宛先の行も消える。
  endpoint TEXT NOT NULL REFERENCES push_subscriptions (endpoint) ON DELETE CASCADE,
  -- アンインストールやリポジトリの除外で行が消えると、通知も消える。
  installation_id INTEGER NOT NULL,
  repo_id INTEGER NOT NULL,
  payload TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (installation_id, repo_id) REFERENCES repos (installation_id, repo_id) ON DELETE CASCADE
);
CREATE INDEX notify_queue_endpoint ON notify_queue (endpoint);
CREATE INDEX notify_queue_repo ON notify_queue (installation_id, repo_id);

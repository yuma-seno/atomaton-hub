CREATE TABLE repos (
  installation_id INTEGER NOT NULL,
  repo_id INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  etag TEXT,
  content_hash TEXT,
  data TEXT,
  changed_at INTEGER,
  checked_at INTEGER,
  last_error TEXT,
  excluded INTEGER NOT NULL DEFAULT 0,
  -- アカウントごとにキーを分ける。移管されたリポジトリが前のアカウントの行を引き継がないように。
  PRIMARY KEY (installation_id, repo_id)
);
CREATE INDEX repos_checked_at ON repos (checked_at);
CREATE TABLE sync_state (
  installation_id INTEGER PRIMARY KEY,
  -- 成否にかかわらず、直近に発見を試みた時刻。
  last_discovery_at INTEGER,
  rate_limited_until INTEGER
);

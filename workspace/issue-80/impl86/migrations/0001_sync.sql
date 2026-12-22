CREATE TABLE repos (
  repo_id INTEGER PRIMARY KEY,
  installation_id INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  etag TEXT,
  content_hash TEXT,
  html TEXT,
  changed_at INTEGER,
  checked_at INTEGER,
  last_error TEXT,
  excluded INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX repos_checked_at ON repos (checked_at);
CREATE TABLE sync_state (
  installation_id INTEGER PRIMARY KEY,
  last_discovery_at INTEGER,
  rate_limited_until INTEGER
);

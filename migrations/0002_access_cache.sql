-- 利用者トークンごとの認可結果。トークンそのものは置かない。
CREATE TABLE access_cache (
  token_hash TEXT PRIMARY KEY,
  -- [[installation_id, repo_id], ...]
  repo_ids TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);

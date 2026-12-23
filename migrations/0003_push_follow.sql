CREATE TABLE push_subscriptions (
  login TEXT NOT NULL,
  -- ブラウザごとに 1 つ。同じブラウザで別の人がログインし直せば、その人の行になる。
  endpoint TEXT PRIMARY KEY,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX push_subscriptions_login ON push_subscriptions (login);
CREATE TABLE follows (
  login TEXT NOT NULL,
  -- ツリーの根 Issue。"owner/repo#番号"
  root_key TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (login, root_key)
);
CREATE TABLE notify_seen (
  -- "owner/repo#番号"
  issue_key TEXT PRIMARY KEY,
  needs_you INTEGER NOT NULL,
  last_human_comment_at TEXT
);

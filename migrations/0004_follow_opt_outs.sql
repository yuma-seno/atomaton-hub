-- 利用者が外したフォロー。同期の自動フォローは、ここにあるツリーを足さない。
CREATE TABLE follow_opt_outs (
  login TEXT NOT NULL,
  -- follows の root_key と違い ID で持つ。改名や移管の後も外れたままにするため。
  repo_id INTEGER NOT NULL,
  -- 根 Issue の番号。
  number INTEGER NOT NULL,
  PRIMARY KEY (login, repo_id, number)
);

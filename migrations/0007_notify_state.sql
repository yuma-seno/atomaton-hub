-- D1 の rows_read を抑える。前回の状態を Issue ごとの行で持つと、同期のたびに全行を読む。
CREATE TABLE notify_state (
  installation_id INTEGER NOT NULL,
  repo_id INTEGER NOT NULL,
  -- seen を作った data.json。repos.content_hash と違えば、まだ通知を調べていない。
  content_hash TEXT,
  -- {"番号": [needs なら 1, 通知したコメントの基準の時刻]}
  seen TEXT NOT NULL,
  PRIMARY KEY (installation_id, repo_id),
  FOREIGN KEY (installation_id, repo_id) REFERENCES repos (installation_id, repo_id) ON DELETE CASCADE
);
INSERT INTO notify_state (installation_id, repo_id, seen)
SELECT r.installation_id, r.repo_id,
  json_group_object(substr(s.issue_key, length(r.full_name) + 2), json_array(s.needs_you, s.last_human_comment_at))
FROM repos r JOIN notify_seen s ON s.issue_key >= r.full_name || '#' AND s.issue_key < r.full_name || '$'
GROUP BY r.installation_id, r.repo_id;
DROP TABLE notify_seen;
-- 通知はフォロワーを根 Issue から引く。主キーは login が先なので使えない。
CREATE INDEX follows_root_key ON follows (root_key, login);

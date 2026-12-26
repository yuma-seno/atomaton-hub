-- data は gzip の BLOB で保存する（worker/stored_data.ts）。D1 の行は 2,000,000 バイトまでで、原文は超えうる。
-- 圧縮した data は SQL で読めないので、自動フォローが読む根 Issue の番号と作成者を別に持つ。
ALTER TABLE repos ADD COLUMN root_issues TEXT;
-- 前に保存した行は data.json が変わるまで取り直さないので、ここで埋める。
-- 大きい行は埋めない。data に足すと D1 の行の上限を超えて配置が失敗しうる。次に data.json が変わったときの取得で埋まる。
UPDATE repos SET root_issues = (
  SELECT json_group_array(json_object('number', i.value ->> '$.number', 'author', json(i.value -> '$.author')))
  FROM json_each(CASE WHEN json_valid(repos.data) THEN repos.data ELSE '{}' END, '$.issues') i
  WHERE i.type = 'object'
)
WHERE length(CAST(data AS BLOB)) < 1500000;

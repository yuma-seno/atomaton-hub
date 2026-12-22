# issue #86: 実装の下書き（レビューで「実装して」が来たら使う）
- 各ファイルはリポジトリと同じパスの全文コピー。data.json 版（installation ごとの複合キー）に更新済み。
  上書きコピーで npm test / build が通ることを確認した。
- migrations/0001_sync.sql はブランチのものが正（impl86/migrations は古いので使わない）。
- 残り: README（worker と Cron、保存内容: private を含む全リポの data.json を installation ごとのキーで保存、
  アンインストール時は次の Cron で repos / sync_state の行を削除、設定表に HUB_GITHUB_APP_PRIVATE_KEY（登録済み）、
  wrangler d1 create の人の作業）、update_pr、mark_ready_for_review。
- src/ は触らない（FE の読み込みは #88）。

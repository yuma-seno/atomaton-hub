# issue #86: 実装の下書き（レビューで「実装して」が来たら使う）

- このディレクトリの各ファイルはリポジトリと同じパスの全文コピー。BASE はコピー元の HEAD。
  BASE 以降に該当ファイルが変わっていなければ上書きコピーでよい。
- この状態で npm test 187 件通過（5 回連続）。build はテストの型修正後、実装込みでは未再実行。
- 残り: README（worker の説明・Cron、設定表に HUB_GITHUB_APP_PRIVATE_KEY、デプロイの人の作業）、
  build 再実行、PR 本文の更新（update_pr）、mark_ready_for_review。
- テストは src/model/fixtures/data.json を削除済み。

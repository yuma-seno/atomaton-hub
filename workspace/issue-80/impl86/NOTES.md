# issue #86: 実装の下書き（レビューで「実装して」が来たら使う）

- このディレクトリの各ファイルはリポジトリと同じパスの全文コピー。BASE はコピー元の HEAD。
  BASE 以降に該当ファイルが変わっていなければ上書きコピーでよい。
- この状態で npm test 187 件通過（5 回連続）。build はテストの型修正後、実装込みでは未再実行。
- 残り: README（worker の説明・Cron、設定表に HUB_GITHUB_APP_PRIVATE_KEY、デプロイの人の作業）、
  build 再実行、PR 本文の更新（update_pr）、mark_ready_for_review。
- テストは src/model/fixtures/data.json を削除済み。
- 追記: 土台（wrangler の DB、migrations、Env、空の scheduled）はブランチに commit 済み。
  下書きの worker/index.ts と wrangler.jsonc（Cron あり）は上書きコピーでよい。
  worker/sync.test.ts に前提の確認を 2 行足した後は、実装込みで未実行。

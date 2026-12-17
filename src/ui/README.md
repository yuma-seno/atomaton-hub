UI（Preact コンポーネント）。優先キューを中心にした画面を置く。

- `App.tsx` 状態・キー操作・hash の同期。`source`（ストア）と `auth` を props で受ける。
- `filter.ts` 絞り込みと URL hash の往復（入るのは絞り込みだけ）。`tree.ts` ツリーの絞り込みと開閉。
- `states.ts` 状態の語（`needs you` / `running` / `stale` / `open` / `done`）はここだけ。
- `source.ts` UI が見るストアの形。`src/data` の公開 API と同じ形。`stub.ts` は実ストアが入るまでの接続先で、入ったら消す。
- 他リポ由来の文字列はテキストノードでだけ描く。リンク先は `derive.nodeUrl` が作った URL だけ。
- ログイン後は、読めているリポジトリの一覧（`RepoList`。読めた／取得失敗）を出し、`installUrl` があるときはヘッダーと一覧に「リポジトリを追加・変更する」リンクを常設する。0 件のときは `NoRepos` がインストールを案内する。

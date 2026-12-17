UI（Preact コンポーネント）。「開いて 3 秒で自分の番が何件あるか分かる」1 画面。表示文言はすべて英語（コメントと README は日本語のまま）。

- `App.tsx` 状態・キー操作・hash の同期。`source`（ストア）と `auth` を props で受ける。
- 画面は上から、ヘッダー 1 行（`Header.tsx`。更新状態・テーマ・メニュー ⋯。通知ベルの場所は空けてあるが描かない）、見出し「N items need your turn」と List | Card の切り替え（`Hero`）、絞り込み（状態・リポジトリ・検索。`FilterBar`）、本体。
- 本体は `Views.tsx`。`ListView` はリポごとの見出しと入れ子のツリー、`CardView` はリポ 1 つにつき 1 枚（needs / stalled があれば橙の枠、無ければ小さな灰色のカード）。選んだ表示は `settings.ts` の `loadView` / `saveView`（localStorage `hub.view`、既定は list）。
- 開閉は `tree.ts`。needs を含む枝だけ開き、残りは畳んで「2 children · 1 PR」のような要約を出す。検索・状態の絞り込み中は全部開く。手で開閉した分は `overrides`。
- 行（`Rows.tsx` の `Row` / `RepoHead`）を押すと `IssueDialog.tsx` が開く（スマホでは下からのシート）。「Open in new tab」、✕、Esc、背景クリックで閉じる。
- 設定・取得状況・ヘルプ・リポジトリの追加・ログアウトはメニューから（`Panels.tsx`）。取得失敗はバナーを積まず、メニューの「Fetch status」とリポ見出しの注記に出す。
- 取得中は `StoreState.refreshing` / `fromCache` / `changed` に従う。保存値があればそれを出したまま「Updating n/m」を出し、無いときだけ骨組み（`Skeleton`）。
- `filter.ts` 絞り込み（検索とリポジトリ）と URL hash の往復。`states.ts` 状態の語（Needs you / Stalled / In progress / Open / Done）はここだけ。
- `source.ts` UI が見るストアの形。`src/data` の公開 API と同じ。
- 他リポ由来の文字列はテキストノードでだけ描く。リンク先は `derive.nodeUrl` が作った URL だけ。

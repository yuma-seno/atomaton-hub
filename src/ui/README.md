UI（Preact コンポーネント）。「開いて 3 秒で自分の番が何件あるか分かる」1 画面。表示文言はすべて英語（コメントと README は日本語のまま）。

- `App.tsx` 状態・キー操作・hash の同期。`source`（ストア）と `auth` を props で受ける。
- 画面は上から、ヘッダー 1 行（`Header.tsx`。更新状態・テーマ・メニュー ⋯。通知ベルは `Notifications.tsx`）、見出し「N items need your turn」と List | Card の切り替え（`Hero`）、絞り込み（状態・リポジトリ・検索。`FilterBar`）、本体。
- 本体は `Views.tsx`。`ListView` はリポごとの見出しと入れ子のツリー、`CardView` はリポ 1 つにつき 1 枚（needs があれば橙の枠、無ければ小さな灰色のカード）。選んだ表示は `settings.ts` の `loadView` / `saveView`（localStorage `hub.view`、既定は list）。
- 開閉は `tree.ts`。needs を含む枝だけ開き、残りは畳んで「2 children · 1 PR」のような要約を出す。PR は既定で畳み、PR 自身か配下が needs のときだけ出す（親の紫の「N PR」ラベルで開閉）。検索・状態の絞り込み中は全部開く。手で開閉した分は `overrides`（行）と `prs`（親ごとの PR）で、取得の差し替えでは触らない。一覧の右上の Collapse all / Expand all / Expand all except PRs（`Tools`）はこの 2 つを一括で置き換える。見た目は親 Issue とその配下を 1 枚の枠にまとめる（`Views.tsx` の `Group`）。既定の状態フィルタは Needs you。
- 行（`Rows.tsx` の `Row`）を押すと、その場で詳細（`Details`）と配下の行が開閉する（アコーディオン）。番号は行の先頭。題名のリンクだけが GitHub を新しいタブで開く。更新から 1 日を超えた日付は赤（`derive.isOutdated`）。エージェント名は作業中（`agentLive`）のときだけ出す。
- Issue の作成は、ヘッダー右上の「New Issue」（`NewIssueDialog.tsx` でリポジトリを選ぶ）と、リポ見出し・カードの「+」リンク。どちらも GitHub 標準の作成画面を新しいタブで開くだけで、API は呼ばない。
- 取得状況・ヘルプ・リポジトリの追加・ログアウトはメニューから（`Panels.tsx`）。リポ 1 つの取得失敗はバナーを積まず、メニューの「Fetch status」とリポ見出しの注記に出す。一覧（または利用者の確認）の失敗だけは理由をバナーに出す。
- 取得中は `StoreState.refreshing` / `fromCache` / `changed` に従う。保存値があればそれを出したまま「Updating n/m」を出し、無いときだけ骨組み（`Skeleton`）。
- 通知のオン・オフ（メニュー ⋯）と、自分が作った根 Issue の行の Follow / Following（押すと外れる）は `notifySettings.ts`。失敗はバナーに出す。
- `filter.ts` 絞り込み（検索・リポジトリ・行の条件）と URL hash の往復。条件に合わない行は出さず、下に合う行がある親だけ薄く出す（`tree.ts` の `filterGroups`）。`states.ts` 状態の語（Needs you / In progress / Open / Done）はここだけ。
- `source.ts` UI が見るストアの形。`src/data` の公開 API と同じ。
- 他リポ由来の文字列はテキストノードでだけ描く。リンク先は `derive.nodeUrl` / `derive.newIssueUrl` が作った URL だけ。

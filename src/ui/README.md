UI（Preact コンポーネント）。「開いて 3 秒で自分の番が何件あるか分かる」1 画面。表示文言はすべて英語（コメントと README は日本語のまま）。

- `App.tsx` 状態・キー操作・hash の同期。`source`（ストア）と `auth` を props で受ける。
- 画面は上から、ヘッダー 1 行（`Header.tsx`。更新状態・通知ベル `Notifications.tsx`・New Issue・メニュー ⋯。テーマはメニューの中と `t` キー）、その下に左のリポジトリ一覧（`RepoNav.tsx`）と本体。狭い画面（600px 以下）では一覧はヘッダーの ☰ で開く引き出しになる。
- 本体は絞り込み（状態・種類・Hide done・検索。`Header.tsx` の `FilterBar`）と、リポ 1 つにつき 1 枚のカード（`Views.tsx` の `Cards`）。リポジトリは左の一覧で 1 つか All を選び、URL hash `#repo=owner/name` に残る。カードは needs があるか選んでいるときに開き、見出しの三角で開閉する。見出しの件数はリポ全体の数で、行を絞っている間だけはカードに出ている行の数（薄い親も含み、畳んだ下は含まない）。
- 開閉は `tree.ts`。needs を含む枝だけ開き、残りは畳んで子の進み具合「1/4 done」と PR の件数を出す。PR は既定で畳み、PR 自身か配下が needs のときだけ出す（親の紫の「N PR」ラベルで開閉）。検索・状態・種類・Hide done で絞っている間は全部開く（リポジトリを選ぶのは絞り込みに数えない）。手で開閉した分は `overrides`（行とカード）と `prs`（親ごとの PR）で、取得の差し替えでは触らない。既定の状態は All。
- 行（`Rows.tsx` の `Row`）を押すと、その場で詳細（`Details`）と配下の行が開閉する（アコーディオン）。番号は行の先頭。題名のリンクだけが GitHub を新しいタブで開く。更新から 1 日を超えた日付は赤（`derive.isOutdated`）。エージェント名は作業中（`agentLive`）のときだけ出す。
- Issue の作成は、ヘッダー右上の「New Issue」（`NewIssueDialog.tsx` でリポジトリを選ぶ。狭い画面では出さない）と、カード見出しの「+ Issue」リンク。どちらも GitHub 標準の作成画面を新しいタブで開くだけで、API は呼ばない。
- 取得状況・ヘルプ・リポジトリの追加・ログアウトはメニューから（`Panels.tsx`）。リポ 1 つの取得失敗はバナーを積まず、メニューの「Fetch status」とカード見出しの注記に出す。一覧（または利用者の確認）の失敗だけは理由をバナーに出す。
- 取得中は `StoreState.refreshing` / `fromCache` / `changed` に従う。保存値があればそれを出したまま「Saved HH:MM · checking for updates」を出し（普段の取り直しは「Updating n/m」）、無いときだけ骨組み（`Skeleton`）。
- 通知のオン・オフ（メニュー ⋯）と、自分が作った根 Issue の行の Follow / Following（押すと外れる）は `notifySettings.ts`。失敗はバナーに出す。
- `filter.ts` 絞り込み（検索・リポジトリ・行の条件）と URL hash の往復。条件に合わない行は出さず、下に合う行がある親だけ薄く出す（`tree.ts` の `filterGroups`）。`states.ts` 状態の語（Needs you / In progress / Open / Done）はここだけ。
- `source.ts` UI が見るストアの形。`src/data` の公開 API と同じ。
- 他リポ由来の文字列はテキストノードでだけ描く。リンク先は `derive.nodeUrl` / `derive.newIssueUrl` が作った URL だけ。

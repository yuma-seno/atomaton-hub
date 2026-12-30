UI（Preact コンポーネント）。「開いて 3 秒で自分の番が何件あるか分かる」画面。表示文言はすべて英語（コメントと README は日本語のまま）。

- `App.tsx` 状態・キー操作・URL との同期。`source`（ストア）と `auth` を props で受ける。
- 画面は、ヘッダー 1 行（`Header.tsx`。検索・通知ベル `Notifications.tsx`・New issue）の下に、左のサイドバー（`RepoNav.tsx`。リポジトリと Settings。橙の数は Needs you のツリー数）と本体。幅 700px 以下ではサイドバーは ☰ で開く引き出しになり、ヘッダーの New issue は出さない。
- 本体はタブ（Active / Needs you / In progress / Done / All）と、リポの区切り線ごとのツリー（`TreeView.tsx`、行は `Rows.tsx`）。絞り込みの単位はツリー（根の Issue）で、件数もすべてツリー数。
- `tree.ts` がどのツリーを出し、どの行に並べるかを決める。In progress が当てる行は、自身が running で子孫がすべて done（子孫なしを含む）の行だけ（子の完了を待つ親にも running が付くため）。行の状態の形と並び順はこの判定を使わない。初めに閉じるのは全部 done のツリーの根だけ。Active では同じ親の下の done の行（下に done でない行があるものは残す）を、Needs you・In progress・検索の間は当たらない枝を「+ N more in this tree」にまとめる。Needs you・In progress・検索では当たった行までの経路を開く。All と Done は行をまとめない。行には作成者とコメントした人のアイコンを出す（コメントした人は data.json に載る直近の分だけ）。手の開閉は取得の差し替えでは触らない。
- 行は 1 行。左が状態の形・PR の印・題名（収まらなければ末尾を「…」にし、全文は title 属性）・更新の印、右が固定の列で #番号・作業中のエージェント（`agentLive` のときだけ）・子 Issue の進み具合・経過・人・フォロー（根のみ）。値が無くても列を残すので、題名の長さや階層で位置が変わらない。本体の幅が 640px 以下では、題名（2 行まで）の下の段に同じ項目を置き、#番号とエージェントだけ左に寄せる。Needs you は状態の形と行の地色で示す。人が 6 人を超える行は 4 人と「+N」にし、押すと残りの一覧が開く。PR は子 Issue より上に 1 行ずつ並べる。題名のリンクが GitHub を新しいタブで開く。配下のある行は、リンクとボタン以外のクリックでも開閉する。更新から 1 日を超えた経過は赤（`derive.isOutdated`）。
- `screenUrl.ts` リポ・タブ・検索・設定と URL のクエリ（`?page=&repo=&view=&q=`）の往復。既定値は書かない。画面の切り替えは履歴を積み、検索の打ち込みは置き換える。ログインをまたぐ復元は `src/auth` が持つ。
- `Settings.tsx` 通知・リポジトリの取得状況・テーマ・キー操作・アカウント。
- Issue の作成は、ヘッダーの New issue（`NewIssueDialog.tsx` でリポジトリを選ぶ）と、区切り線の「+ New issue」。どちらも GitHub の作成画面を新しいタブで開くだけで、API は呼ばない。
- リポ 1 つの取得失敗はバナーを積まず、そのリポの区切り線と設定画面に出す。一覧（または利用者の確認）の失敗はバナーに出す（`Panels.tsx`）。保存値があればそれを出したまま取り直し、無いときだけ骨組み（`Skeleton`）を出す。
- 通知のオン・オフとフォローは `notifySettings.ts`。失敗はバナーに出す。
- `states.ts` 状態の語（Needs you / In progress / Open / Done）はここだけ。`format.ts` 経過時間の表記。`settings.ts` テーマの保存。`source.ts` UI が見るストアの形（`src/data` の公開 API と同じ）。
- 他リポ由来の文字列はテキストノードでだけ描く。リンク先は `derive.nodeUrl` / `derive.newIssueUrl` が作った URL、`Rows.tsx` が login から作る人（bot は App）のページ、通知の行が `App.tsx` で repo と番号から作る `/issues/<番号>`、GitHub App のインストール先だけ。

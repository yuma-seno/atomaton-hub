# 画面の作り直し案(#169)

画像とプロトタイプ(prototype.html。ダウンロードしてブラウザで開くと動く)に対応する仕様。データは説明用。

## 区切り方
- 絞り込みの単位はツリー(根の Issue)。行は消さない。
- タブ: Active(既定。done でない行が 1 つでもあるツリー)/ Needs you / In progress(その状態の行か PR を含むツリー)/ Done(全部 done)/ All。
- 件数はすべてツリー数。サイドバーの橙の数は Needs you のツリー数。
- Active / Done / All は、全部 done の枝だけを初めは閉じる。開いた枝の中の done は灰色で残る。
- Needs you / In progress / 検索は、当たった行までの経路を開き、同じ親のほかの枝を「+ N more in this tree」にまとめる(押すと開く)。
- 検索はタブの中で効く。タブの外に当たりがあれば件数と「Show all」を出す。
- 廃止: Status チップ、Type(Issues / PRs)チップ、Hide done。

## ツリーの行
- 並び: 罫線・開閉・状態の形・題名・#番号・PR・子の進み具合・作業中エージェントと経過・フォロー(根のみ)。右端寄せはしない。本文の幅は 900px まで。
- PR は行にせず、Issue の行のタグにする。行の状態は Issue と PR のうち強いほう。Issue に紐づかない PR は行になる。
- タグの語(review / checks / merged)は例。今のデータ(Node)にあるのは状態だけなので、実装では状態から決める(needs / running / done)。done が merged か closed かは Node に無い。
- カードをやめ、リポ名の区切り線とツリーの区切り線だけにする。
- 行を押して出る詳細(Opened by、コメントした人など)は廃止する案。

## URL
- `?repo=owner/name&view=needs|running|done|all&q=…`、設定は `?page=settings`。既定値は書かない。
- タブ・リポ・画面の切り替えは pushState(戻るが効く)、検索の入力は replaceState。
- 古い `#repo=` は読み替えない。
- ログイン(/auth/callback)をまたいでクエリを戻す処理が要る。

## 設定画面
Notifications / Followed trees / Repositories(取得状況)/ Appearance / Keyboard / Account。今のメニュー ⋯ の中身を移したもので、新しく要るのはフォロー中ツリーの一覧だけ(データは既にある)。

## 色と形
状態は形と色の両方で区別: needs=橙の四角に !、running=青の時計、open=灰の丸、done=緑のチェック。
地 #FFFFFF / #151619、文字 #1C1C1A / #ECECEA、needs #B4410A / #FF9A5C、running・操作 #1D5FD1 / #7FB0FF、done #3D7A4A / #7BC98A、PR merged #6B3FC4 / #B99CFF。

## 確かめていないこと
- スマートフォンは 390px の静止画だけ。実機と読み上げは未確認。
- 100 ツリー規模の Done の見え方は未確認(畳んで 1 ツリー 1 行にはなる)。

データ取得。Worker の `/api/snapshots` を 60 秒ごとに読み、`content_hash` が変わったリポジトリだけ本文（`data.json`）を取る。

公開 API は `src/data/store.ts`: `subscribeStore(listener)`、`getStoreState()`、`start()` / `stop()` / `refreshNow()`。
`getStoreState()` は変更のたびに新しいオブジェクトを返す（同じ状態の間は同一参照）。

起動から一覧が出るまでの手順（画面を作り直しても、ここは `src/data` の中のまま）:

1. 読み込み時に localStorage の保存値を `repos` に入れる。画面は `start()` の結果を待たずに描ける。
2. `start()` は `GET /snapshots` と `GET /user` を並べて送る。
3. 出せる内容が無ければ、一覧が届いた時点で全リポを `repos` に入れ、本文が届いた順に埋める（`partial` が true）。画面はこの間、行を並べ替えない。
4. 保存値があれば、本文が揃うまで表示を差し替えない。
5. 差し替えと保存は `/user` の確認後にする。保存値と違う利用者なら、捨てて読み直す。`/user` に失敗したら保存しない。

画面は利用者のログイン名を `user` から読み、`/user` を自分で呼ばない。

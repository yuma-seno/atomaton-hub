データ取得。Worker の `/api/snapshots` を 60 秒ごとに読み、`content_hash` が変わったリポジトリだけ本文（`data.json`）を取る。

公開 API は `src/data/store.ts`: `subscribeStore(listener)`、`getStoreState()`、`start()` / `stop()` / `refreshNow()`。
`getStoreState()` は変更のたびに新しいオブジェクトを返す（同じ状態の間は同一参照）。

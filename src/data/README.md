データ取得（リポジトリ発見・data.json / index.html の取得とポーリング）。

公開 API は `src/data/store.ts`: `subscribeStore(listener)`、`getStoreState()`、`start()` / `stop()` / `refreshNow()`。
`getStoreState()` は変更のたびに新しいオブジェクトを返す（同じ状態の間は同一参照）。

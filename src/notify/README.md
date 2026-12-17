通知（「あなたの番」になった・止まった、をブラウザ内だけで知らせる）。UI には依存しない。

公開 API は `src/notify/store.ts` の `notifications`: `subscribe(listener)`、`getEvents()`（新しい順、`read` 付き）、
`unreadCount()`、`markRead(id)`、`markAllRead()`、`ingest(prev, next)`。

- `ingest` はデータ層（`src/data/store.ts` の `commit`）が取得 1 周の差し替えごとに 1 回呼ぶ。途中経過では呼ばない。
- 種別は `needs`（needs になった、または新規で最初から needs）と `stale`（stale になった）。識別は `repo#number`。同じ状態に留まるものは通知しない。
- 前回のスナップショットが無いリポ（初回）と取得に失敗したリポは何も出さない。
- 保存は localStorage の `hub.notify.v1`。最大 200 件（古い方から捨てる）。壊れた・版違いの値は捨てる。

// cron の同期の後の通知。テストを先に固定する段階なので、まだ何もしない。
import type { SyncEnv } from "./sync";
import type { PushEnv } from "./webpush";

export async function notifyAfterSync(_env: SyncEnv & Partial<PushEnv>): Promise<void> {}

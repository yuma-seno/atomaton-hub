// Web Push の購読と解除。テストを先に出すための空の実装で、まだ何もしない。
// 戻り値は操作後に購読しているか。Push が使えない環境では null。

export async function pushSubscribed(): Promise<boolean | null> {
  return null;
}

export async function subscribePush(_vapidPublicKey: string): Promise<boolean | null> {
  return null;
}

export async function unsubscribePush(): Promise<boolean | null> {
  return null;
}

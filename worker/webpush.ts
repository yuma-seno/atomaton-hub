// Web Push の送信。いまは型だけのスタブで、何も送らない。

export interface PushSubscriptionJSON {
  endpoint: string;
  keys: { p256dh: string; auth: string };
}

export interface PushEnv {
  VAPID_PUBLIC_KEY: string;
  VAPID_PRIVATE_KEY: string;
  VAPID_SUBJECT: string;
}

export async function sendWebPush(
  _sub: PushSubscriptionJSON,
  _payload: { title: string; body: string; url: string; tag: string },
  _env: PushEnv,
  _fetchImpl: typeof fetch = fetch,
): Promise<{ status: number }> {
  return { status: 0 };
}

// jsdom に無い Push のブラウザ API と、Worker（外部との通信）の偽物。
import { vi } from "vitest";

export const ENDPOINT = "https://push.example.com/send/abc";
export const KEYS = { p256dh: "P256", auth: "AUTH" };
/** base64url の 3 バイト [0xfb, 0xff, 0xbe]。`-` `_` を含み、復号の確認に使う。 */
export const VAPID_KEY = "-_--";

export function fakePushBrowser(o: { permission?: NotificationPermission; subscribed?: boolean } = {}) {
  let current: PushSubscription | null = null;
  const unsubscribe = vi.fn(async () => ((current = null), true));
  const subscription = { endpoint: ENDPOINT, unsubscribe, toJSON: () => ({ endpoint: ENDPOINT, keys: KEYS }) } as unknown as PushSubscription;
  if (o.subscribed) current = subscription;
  const subscribe = vi.fn(async (_: PushSubscriptionOptionsInit) => (current = subscription));
  const requestPermission = vi.fn(async () => o.permission ?? "granted");
  const registration = { pushManager: { subscribe, getSubscription: async () => current } };
  Object.defineProperty(navigator, "serviceWorker", {
    configurable: true,
    value: { ready: Promise.resolve(registration), getRegistration: async () => registration },
  });
  vi.stubGlobal("PushManager", class {});
  vi.stubGlobal("Notification", { requestPermission });
  return { subscribe, unsubscribe, requestPermission };
}

export function removePushBrowser() {
  delete (navigator as unknown as Record<string, unknown>).serviceWorker;
  vi.unstubAllGlobals();
}

export interface Sent {
  method: string;
  path: string;
  body: unknown;
}

// Worker がトークンを求めるパス。/api/config は無くても読める。
const NEEDS_TOKEN = ["/api/push/subscribe", "/api/follows"];

/** ログイン済みにして fetch を差し替える。`status` に "METHOD /api/path" を入れるとその応答を失敗にする。 */
export function fakeWorker(o: { follows?: string[]; vapidPublicKey?: string | null; status?: Record<string, number> } = {}) {
  localStorage.setItem(
    "hub.auth.v1",
    JSON.stringify({ access_token: "ghu_test", refresh_token: "ghr_test", expires_at: Date.now() + 3_600_000, refresh_token_expires_at: Date.now() + 7_200_000 }),
  );
  const sent: Sent[] = [];
  vi.stubGlobal("fetch", async (input: string | URL, init: RequestInit = {}) => {
    const method = init.method ?? "GET";
    const path = String(input);
    sent.push({ method, path, body: typeof init.body === "string" ? JSON.parse(init.body) : undefined });
    if (NEEDS_TOKEN.includes(path) && new Headers(init.headers).get("authorization") !== "Bearer ghu_test") return new Response("{}", { status: 401 });
    const status = o.status?.[`${method} ${path}`];
    if (status) return new Response("{}", { status });
    if (path === "/api/config") return Response.json({ clientId: "cid", appSlug: "app", vapidPublicKey: o.vapidPublicKey === undefined ? VAPID_KEY : o.vapidPublicKey });
    if (path === "/api/follows" && method === "GET") return Response.json({ follows: (o.follows ?? []).map((root_key) => ({ root_key })) });
    return Response.json({});
  });
  return { sent, writes: () => sent.filter((s) => s.method !== "GET") };
}

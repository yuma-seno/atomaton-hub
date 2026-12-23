// Web Push の購読と解除。表示は sw.js が持ち、ここは購読を Worker に届けるだけ。
// 戻り値は操作後に購読しているか。Push が使えない環境では null。

import { workerFetch } from "../auth";
import { sendJson } from "./send";

const supported = () => "serviceWorker" in navigator && "PushManager" in window;

async function pushManager(): Promise<PushManager | null> {
  if (!supported()) return null;
  return (await navigator.serviceWorker.ready).pushManager;
}

/** Worker に VAPID の鍵が設定されていなければ null。 */
export async function loadVapidKey(): Promise<string | null> {
  const res = await workerFetch("/config");
  if (!res.ok) throw new Error(`config failed: ${res.status}`);
  const { vapidPublicKey } = (await res.json()) as { vapidPublicKey?: unknown };
  return typeof vapidPublicKey === "string" && vapidPublicKey ? vapidPublicKey : null;
}

// 文字列のままでも仕様上は渡せるが、受け付けないブラウザがあるのでバイト列にする。
const decodeKey = (key: string) => Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export async function pushSubscribed(): Promise<boolean | null> {
  const manager = await pushManager();
  return manager && (await manager.getSubscription()) !== null;
}

/** 利用者の操作から直接呼ぶ（許可の確認を出せるのはその間だけのブラウザがある）。 */
export async function subscribePush(vapidPublicKey: string): Promise<boolean | null> {
  const manager = await pushManager();
  if (!manager) return null;
  if ((await Notification.requestPermission()) !== "granted") return false;
  const subscription = await manager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(vapidPublicKey) });
  try {
    await sendJson("POST", "/push/subscribe", subscription.toJSON());
  } catch (e) {
    // Worker が知らない購読を残すと、画面はオンなのに何も届かない。
    await subscription.unsubscribe();
    throw e;
  }
  return true;
}

export async function unsubscribePush(): Promise<boolean | null> {
  const manager = await pushManager();
  if (!manager) return null;
  const subscription = await manager.getSubscription();
  if (subscription) {
    // Worker が先。逆順で失敗すると、消せない行が Worker に残る。
    await sendJson("DELETE", "/push/subscribe", { endpoint: subscription.endpoint });
    await subscription.unsubscribe();
  }
  return false;
}

/** ログアウト用。このブラウザに届かなくすることを最優先し、トークンを消す前に呼ぶ。 */
export async function forgetPush(): Promise<void> {
  if (!supported()) return;
  // ready は登録に失敗していると解決しないので、ログアウトが止まる。
  const subscription = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
  if (!subscription) return;
  // unsubscribePush と逆の順。Worker が失敗や無応答でもブラウザ側は消える。残る行は次の送信が 404/410 になれば消える。
  await subscription.unsubscribe();
  await sendJson("DELETE", "/push/subscribe", { endpoint: subscription.endpoint });
}

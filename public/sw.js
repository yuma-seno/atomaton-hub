const CACHE = "shell";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(["/", "/index.html"])));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // GitHub など他オリジンと /api/* は素通しする。利用者ごとの応答をキャッシュに残さない。
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  event.respondWith(networkFirst(event));
});

async function networkFirst(event) {
  const { request } = event;
  const navigation = request.mode === "navigate";
  // どの画面も同じ殻なので "/" に置く。URL を鍵にすると /auth/callback の code が残る。
  const key = navigation ? "/" : request;
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    // 殻の HTML だけでは何も描けないので、読み込んだ JS/CSS も残す。
    // 画像などをタブで直接開いたときは、殻を上書きしない。
    if (response.ok && (!navigation || response.headers.get("Content-Type")?.startsWith("text/html"))) {
      event.waitUntil(cache.put(key, response.clone()));
    }
    return response;
  } catch (error) {
    const cached = await cache.match(key);
    if (cached) return cached;
    throw error;
  }
}

function notificationFrom(data) {
  let message;
  try {
    message = data?.json();
  } catch {
    // 読めなくても通知は出す。出さないとブラウザが購読を打ち切ることがある。
  }
  const { title = "atomaton hub", body, url, tag } = message ?? {};
  return { title, options: { body, tag, data: { url } } };
}

self.addEventListener("push", (event) => {
  const { title, options } = notificationFrom(event.data);
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url;
  if (url) event.waitUntil(self.clients.openWindow(url));
});

export function registerServiceWorker(): void {
  // 登録できなくても画面はそのまま使える。
  if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js").catch(() => {});
}

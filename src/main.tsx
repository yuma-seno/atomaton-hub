import { render } from "preact";
import { completeLogin, logout, startLogin, subscribeAuthState } from "./auth";
import { getStoreState, refreshNow, start, subscribeStore } from "./data/store";
import type { AppConfig } from "./model/types";
import { followTheme } from "./pwa/favicon";
import { registerServiceWorker } from "./pwa/register";
import { App } from "./ui/App";
import "./ui/style.css";

const source = { subscribe: subscribeStore, getState: getStoreState, refreshNow: () => void refreshNow() };

async function loadInstallUrl(): Promise<string | null> {
  const res = await fetch("/api/config");
  const slug = res.ok ? ((await res.json()) as Partial<AppConfig>).appSlug : null;
  return typeof slug === "string" && /^[\w-]+$/.test(slug) ? `https://github.com/apps/${slug}/installations/new` : null;
}

async function main() {
  // 失敗しても画面は出す。未ログインとして見え、ログインをやり直せる。
  if (location.pathname === "/auth/callback") await completeLogin().catch(() => {});
  start();
  followTheme();
  registerServiceWorker();
  render(
    <App
      source={source}
      auth={{ subscribe: subscribeAuthState, login: () => void startLogin(), logout }}
      loadInstallUrl={loadInstallUrl}
    />,
    document.getElementById("app")!,
  );
}

void main();

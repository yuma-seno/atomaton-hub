import { render } from "preact";
import { completeLogin, githubFetch, logout, startLogin, subscribeAuthState } from "./auth";
import { App } from "./ui/App";
import { createStubSource } from "./ui/stub";
import "./ui/style.css";

// TODO(#10 のマージ後): createStubSource を src/data の実ストア（subscribeStore / getStoreState / refreshNow）に替える。
const source = createStubSource();

async function loadUser(): Promise<string | null> {
  const res = await githubFetch("/user");
  const login = res.ok ? ((await res.json()) as { login?: unknown }).login : null;
  return typeof login === "string" ? login : null;
}

async function loadInstallUrl(): Promise<string | null> {
  const res = await fetch("/api/config");
  const slug = res.ok ? ((await res.json()) as { appSlug?: unknown }).appSlug : null;
  return typeof slug === "string" && /^[\w-]+$/.test(slug) ? `https://github.com/apps/${slug}/installations/new` : null;
}

async function main() {
  // 失敗しても画面は出す。未ログインとして見え、ログインをやり直せる。
  if (location.pathname === "/auth/callback") await completeLogin().catch(() => {});
  render(
    <App
      source={source}
      auth={{ subscribe: subscribeAuthState, login: () => void startLogin(), logout }}
      loadUser={loadUser}
      loadInstallUrl={loadInstallUrl}
    />,
    document.getElementById("app")!,
  );
}

void main();

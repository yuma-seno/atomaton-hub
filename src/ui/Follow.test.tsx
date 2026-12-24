// @vitest-environment jsdom
// ツリーのフォローと、通知のオン・オフ。
import { render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { logout } from "../auth";
import { ENDPOINT, fakePushBrowser, fakeWorker, removePushBrowser } from "../notify/fixtures/browser";
import { App, type AuthPort } from "./App";
import { demoSnapshots } from "./fixtures/demo";
import type { StoreSource, StoreState } from "./source";

const NOW = 1_800_000_000_000;
const ROOT = "acme/widgets#1";
let host: HTMLElement;

// demo に無い「alice が作った根の PR」を足す。
const snapshots = demoSnapshots(NOW).map((s) =>
  s.repo === "acme/widgets" ? { ...s, roots: [...s.roots, { ...s.roots[0], kind: "pr" as const, number: 90, state: "open" as const, author: "alice", children: [] }] } : s,
);
const state: StoreState = {
  lastError: null,
  progress: { done: 0, total: 0 },
  refreshing: false,
  fromCache: false,
  lastSyncAt: NOW,
  staleAfterMs: null,
  failed: [],
  changed: [],
  repos: Object.fromEntries(snapshots.map((s) => [s.repo, { snapshot: s, lastSuccessAt: NOW, checkedAt: NOW, contentHash: null, lastError: null }])),
};
const source: StoreSource = { subscribe: () => () => {}, getState: () => state, refreshNow: () => {} };
const auth: AuthPort = { subscribe: (l) => (l("signed-in"), () => {}), login: vi.fn(), logout: vi.fn() };
const loadUser = async () => "alice";

const mount = async () => {
  await act(() => void render(<App source={source} auth={auth} clock={() => NOW} loadUser={loadUser} />, host));
  await act(() => void host.querySelector<HTMLElement>('[aria-label="Status"] button')!.click());
};
/** 非同期の応答が画面に届くまで待つ。 */
const until = (check: () => void) =>
  vi.waitFor(async () => {
    await act(async () => {});
    check();
  });
/** 保留中の非同期処理を流し切り、画面に反映する。「出ていない」を確かめる前に使う。 */
const settle = async () => {
  await act(() => new Promise<void>((done) => setTimeout(done, 0)));
  await act(async () => {});
};
const click = (el: Element | null) => act(() => void (el as HTMLElement).click());
const followButton = (key: string) => host.querySelector<HTMLElement>(`.row[data-key="${key}"] .follow`);
const rootRow = "acme/widgets#issue1";

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  localStorage.clear();
  history.replaceState(null, "", "/");
});
afterEach(() => {
  render(null, host);
  host.remove();
  removePushBrowser();
});

describe("following a tree", () => {
  it("offers Follow only on root issues that the user opened", async () => {
    fakeWorker();
    await mount();
    await until(() => expect(followButton(rootRow)?.textContent).toBe("Follow"));
    // bob が作った根と、alice が作った子には出さない。
    expect(host.querySelector('.row[data-key="acme/widgets#issue40"]')).not.toBeNull();
    expect(followButton("acme/widgets#issue40")).toBeNull();
    expect(followButton("acme/widgets#issue2")).toBeNull();
    // 根でも PR には出さない。
    expect(host.querySelector('.row[data-key="acme/widgets#pr90"]')).not.toBeNull();
    expect(followButton("acme/widgets#pr90")).toBeNull();
  });

  it("follows and unfollows with the root key, without opening the row", async () => {
    const worker = fakeWorker();
    await mount();
    await until(() => expect(followButton(rootRow)).not.toBeNull());
    await click(followButton(rootRow));
    await until(() => expect(followButton(rootRow)!.textContent).toBe("Following"));
    expect(followButton(rootRow)!.getAttribute("aria-pressed")).toBe("true");
    await click(followButton(rootRow));
    await until(() => expect(followButton(rootRow)!.textContent).toBe("Follow"));
    expect(worker.writes()).toEqual([
      { method: "PUT", path: "/api/follows", body: { root_key: ROOT } },
      { method: "DELETE", path: "/api/follows", body: { root_key: ROOT } },
    ]);
    expect(host.querySelector(".det")).toBeNull();
  });

  it("shows a saved follow as the current state", async () => {
    fakeWorker({ follows: [ROOT] });
    await mount();
    await until(() => expect(followButton(rootRow)?.textContent).toBe("Following"));
  });

  it("shows a refused follow in a banner and keeps the button as it was", async () => {
    fakeWorker({ status: { "PUT /api/follows": 403 } });
    await mount();
    await until(() => expect(followButton(rootRow)).not.toBeNull());
    await click(followButton(rootRow));
    await until(() => expect(host.querySelector(".banners")!.textContent).toContain("403"));
    expect(followButton(rootRow)!.textContent).toBe("Follow");
  });
});

describe("the notification switch in the menu", () => {
  const openMenu = () => click(host.querySelector('button[aria-label="Menu"]'));
  const toggle = () => host.querySelector('[role="menuitemcheckbox"]');

  it("turns push on and off", async () => {
    fakePushBrowser();
    const worker = fakeWorker();
    await mount();
    await openMenu();
    await until(() => expect(toggle()?.getAttribute("aria-checked")).toBe("false"));
    expect(toggle()!.textContent).toContain("Receive notifications");
    await click(toggle());
    await until(() => expect(worker.writes().map((w) => w.method)).toEqual(["POST"]));
    await openMenu();
    await until(() => expect(toggle()!.getAttribute("aria-checked")).toBe("true"));
    await click(toggle());
    await until(() => expect(worker.writes()[1]).toEqual({ method: "DELETE", path: "/api/push/subscribe", body: { endpoint: ENDPOINT } }));
    await openMenu();
    await until(() => expect(toggle()!.getAttribute("aria-checked")).toBe("false"));
  });

  it.each([
    ["the browser has no Push", false, "BKEY"],
    ["the Worker has no VAPID key", true, null],
  ])("is not offered when %s", async (_, supported, vapidPublicKey) => {
    if (supported) fakePushBrowser();
    const worker = fakeWorker({ vapidPublicKey });
    await mount();
    await until(() => expect(followButton(rootRow)).not.toBeNull());
    await openMenu();
    // 鍵の有無は /api/config を読むまで分からない。
    if (supported) await until(() => expect(worker.sent.map((s) => s.path)).toContain("/api/config"));
    await settle();
    expect(toggle()).toBeNull();
  });
});

describe("logging out", () => {
  const logOut = async () => {
    await act(() => void render(<App source={source} auth={{ ...auth, logout }} clock={() => NOW} loadUser={loadUser} />, host));
    await click(host.querySelector('button[aria-label="Menu"]'));
    await click([...host.querySelectorAll('[role="menuitem"]')].find((el) => el.textContent === "Log out")!);
  };
  const signedIn = () => localStorage.getItem("hub.auth.v1") !== null;

  it.each([
    ["removes it", {}],
    ["cannot remove it", { "DELETE /api/push/subscribe": 500 }],
    ["asks to sign in again", { "DELETE /api/push/subscribe": 401, "POST /api/refresh": 401 }],
  ] as [string, Record<string, number>][])("drops this browser's push subscription when the Worker %s", async (_, status) => {
    const browser = fakePushBrowser({ subscribed: true });
    const worker = fakeWorker({ status });
    await logOut();
    await until(() => expect(signedIn()).toBe(false));
    // fakeWorker はトークンの無い DELETE を 401 にするので、トークンを消す前に送れたことも分かる。
    expect(worker.writes()[0]).toEqual({ method: "DELETE", path: "/api/push/subscribe", body: { endpoint: ENDPOINT } });
    expect(browser.unsubscribe).toHaveBeenCalled();
  });

  it("does not wait for a service worker that was never registered", async () => {
    fakeWorker();
    vi.stubGlobal("PushManager", class {});
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { ready: new Promise(() => {}), getRegistration: async () => undefined },
    });
    await logOut();
    await until(() => expect(signedIn()).toBe(false));
  });
});

describe("the error banner for notification settings", () => {
  const banners = () => host.querySelector(".banners")!.textContent;

  it.each(["signed-out", "reauth-required"] as const)("stays quiet while %s", async (authState) => {
    fakePushBrowser();
    const worker = fakeWorker({ status: { "GET /api/config": 500 } });
    // /api/config の失敗は、認証状態が変わった後で届ける。
    const respond = fetch;
    let release = () => {};
    const held = new Promise<void>((done) => (release = done));
    vi.stubGlobal("fetch", async (input: string, init?: RequestInit) => {
      const res = await respond(input, init);
      if (input === "/api/config") await held;
      return res;
    });
    let changeAuth: Parameters<AuthPort["subscribe"]>[0] = () => {};
    const port: AuthPort = { ...auth, subscribe: (l) => ((changeAuth = l), l("signed-in"), () => {}) };
    await act(() => void render(<App source={source} auth={port} clock={() => NOW} loadUser={loadUser} />, host));
    await until(() => expect(worker.sent.map((s) => s.path)).toContain("/api/config"));

    await act(() => changeAuth(authState));
    release();
    await settle();
    expect(banners()).not.toContain("notification settings");
  });

  it("reports a failed load while signed in", async () => {
    fakePushBrowser();
    fakeWorker({ status: { "GET /api/config": 500 } });
    await mount();
    await until(() => expect(banners()).toContain("500"));
  });
});

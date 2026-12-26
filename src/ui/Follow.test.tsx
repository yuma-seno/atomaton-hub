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
  partial: false,
  user: "alice",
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

const mount = async (path = "/") => {
  history.replaceState(null, "", path);
  await act(() => void render(<App source={source} auth={auth} clock={() => NOW} />, host));
};
const SETTINGS = "/?page=settings";
/** 設定画面の区切り。見出しで引く。 */
const section = (name: string) => [...host.querySelectorAll("section")].find((s) => s.querySelector("h2")?.textContent === name);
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
// 行のボタンは鐘の形だけなので、状態は読み上げの名前（後ろの番号は除く）で見る。
const followLabel = (key: string) => followButton(key)?.getAttribute("aria-label")?.replace(/ #\d+$/, "");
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
  it("following from the row does not close the tree", async () => {
    fakeWorker();
    await mount();
    await until(() => expect(followLabel(rootRow)).toBe("Follow"));
    const rows = () => host.querySelectorAll(".row").length;
    const before = rows();
    await click(followButton(rootRow));
    await until(() => expect(followLabel(rootRow)).toBe("Following"));
    expect(rows()).toBe(before);
  });

  it("offers Follow only on root issues that the user opened", async () => {
    fakeWorker();
    await mount();
    await until(() => expect(followLabel(rootRow)).toBe("Follow"));
    // bob が作った根と、alice が作った子には出さない。
    expect(host.querySelector('.row[data-key="acme/widgets#issue40"]')).not.toBeNull();
    expect(followButton("acme/widgets#issue40")).toBeNull();
    expect(followButton("acme/widgets#issue2")).toBeNull();
    // 根でも PR には出さない。
    expect(host.querySelector('.row[data-key="acme/widgets#pr90"]')).not.toBeNull();
    expect(followButton("acme/widgets#pr90")).toBeNull();
  });

  it("follows and unfollows with the root key", async () => {
    const worker = fakeWorker();
    await mount();
    await until(() => expect(followButton(rootRow)).not.toBeNull());
    await click(followButton(rootRow));
    await until(() => expect(followLabel(rootRow)).toBe("Following"));
    expect(followButton(rootRow)!.getAttribute("aria-pressed")).toBe("true");
    await click(followButton(rootRow));
    await until(() => expect(followLabel(rootRow)).toBe("Follow"));
    expect(worker.writes()).toEqual([
      { method: "PUT", path: "/api/follows", body: { root_key: ROOT } },
      { method: "DELETE", path: "/api/follows", body: { root_key: ROOT } },
    ]);
  });

  it("shows a saved follow as the current state", async () => {
    fakeWorker({ follows: [ROOT] });
    await mount();
    await until(() => expect(followLabel(rootRow)).toBe("Following"));
  });

  it("shows a refused follow in a banner and keeps the button as it was", async () => {
    fakeWorker({ status: { "PUT /api/follows": 403 } });
    await mount();
    await until(() => expect(followButton(rootRow)).not.toBeNull());
    await click(followButton(rootRow));
    await until(() => expect(host.querySelector(".banners")!.textContent).toContain("403"));
    expect(followLabel(rootRow)).toBe("Follow");
  });
});

describe("followed trees in settings", () => {
  const items = () => [...(section("Followed trees")?.querySelectorAll("li") ?? [])];
  const text = () => items().map((li) => li.textContent!.replace(/\s+/g, " "));

  it("lists each followed tree with its title and number, and Unfollow removes it", async () => {
    // acme/gone は手元に無いリポ。題名が分からなくても、外せるように出す。
    const worker = fakeWorker({ follows: [ROOT, "acme/gone#9"] });
    await mount(SETTINGS);
    await until(() => expect(items()).toHaveLength(2));
    expect(text().find((t) => t.includes("Root epic"))).toContain("acme/widgets #1");
    expect(text().some((t) => t.includes("acme/gone #9"))).toBe(true);
    await click(items().find((li) => li.textContent!.includes("Root epic"))!.querySelector("button"));
    await until(() => expect(items()).toHaveLength(1));
    expect(worker.writes()).toEqual([{ method: "DELETE", path: "/api/follows", body: { root_key: ROOT } }]);
  });
});

describe("the notification switch in settings", () => {
  const toggle = () => section("Notifications")?.querySelector('[role="switch"]');

  it("turns push on and off", async () => {
    fakePushBrowser();
    const worker = fakeWorker();
    await mount(SETTINGS);
    await until(() => expect(toggle()?.getAttribute("aria-checked")).toBe("false"));
    await click(toggle()!);
    await until(() => expect(toggle()!.getAttribute("aria-checked")).toBe("true"));
    expect(worker.writes().map((w) => w.method)).toEqual(["POST"]);
    await click(toggle()!);
    await until(() => expect(toggle()!.getAttribute("aria-checked")).toBe("false"));
    expect(worker.writes()[1]).toEqual({ method: "DELETE", path: "/api/push/subscribe", body: { endpoint: ENDPOINT } });
  });

  it.each([
    ["the browser has no Push", false, "BKEY"],
    ["the Worker has no VAPID key", true, null],
  ])("is not offered when %s", async (_, supported, vapidPublicKey) => {
    if (supported) fakePushBrowser();
    const worker = fakeWorker({ vapidPublicKey });
    await mount(SETTINGS);
    // 鍵の有無は /api/config を読むまで分からない。
    if (supported) await until(() => expect(worker.sent.map((s) => s.path)).toContain("/api/config"));
    await settle();
    expect(section("Notifications")).toBeDefined();
    expect(toggle()).toBeNull();
  });
});

describe("logging out", () => {
  const logOut = async () => {
    history.replaceState(null, "", SETTINGS);
    await act(() => void render(<App source={source} auth={{ ...auth, logout }} clock={() => NOW} />, host));
    await click([...section("Account")!.querySelectorAll("button")].find((el) => el.textContent === "Log out")!);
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
    await act(() => void render(<App source={source} auth={port} clock={() => NOW} />, host));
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

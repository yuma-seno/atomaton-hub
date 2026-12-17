// @vitest-environment jsdom
import { act } from "preact/test-utils";
import { render } from "preact";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthState } from "../auth";
import type { Node, RepoSnapshot } from "../model/types";
import { App, type AuthPort } from "./App";
import type { RepoEntry, StoreSource, StoreState } from "./source";
import { demoSnapshots } from "./fixtures/demo";

const NOW = 1_800_000_000_000;
let host: HTMLElement;

function source(repos: Record<string, Partial<RepoEntry> & { snapshot: RepoSnapshot | null }>, extra: Partial<StoreState> = {}): StoreSource {
  const state: StoreState = {
    discovering: false,
    rateLimitedUntil: null,
    repos: Object.fromEntries(Object.entries(repos).map(([k, v]) => [k, { lastSuccessAt: NOW - 42_000, lastError: null, excluded: false, ...v }])),
    ...extra,
  };
  return { subscribe: () => () => {}, getState: () => state, refreshNow: vi.fn() };
}

const demo = () => source(Object.fromEntries(demoSnapshots(NOW).map((s) => [s.repo, { snapshot: s }])));
const auth = (s: AuthState = "signed-in"): AuthPort => ({ subscribe: (l) => (l(s), () => {}), login: vi.fn(), logout: vi.fn() });

async function mount(src: StoreSource, a: AuthPort = auth(), openUrl: (u: string) => void = () => {}) {
  await act(() => {
    render(<App source={src} auth={a} clock={() => NOW} openUrl={openUrl} />, host);
  });
}
const key = (k: string, target: EventTarget = document.body) =>
  act(() => void target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })));
const rows = () => [...host.querySelectorAll(".queue .row")];
const text = (el: Element | null) => el?.textContent ?? "";

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  localStorage.clear();
  history.replaceState(null, "", "/");
  delete document.documentElement.dataset.theme;
});
afterEach(() => {
  render(null, host);
  host.remove();
});

describe("キュー", () => {
  it("needs が先頭で、done は出ず、どの行にも状態の語が付く", async () => {
    await mount(demo());
    const r = rows();
    expect(text(r[0].querySelector(".chip"))).toBe("needs you");
    const words = r.map((x) => text(x.querySelector(".chip")));
    expect(words).not.toContain("done");
    expect(words.indexOf("running")).toBeGreaterThan(words.lastIndexOf("stale"));
    expect(words).toContain("stale");
  });

  it("件数タイルが表示状態ごとの数を示す", async () => {
    await mount(demo());
    const tiles = [...host.querySelectorAll(".tile")].map((t) => text(t).replace(/\s+/g, " ").trim());
    expect(tiles).toContain("3 needs you");
    expect(tiles.some((t) => t.endsWith("stale"))).toBe(true);
  });

  it("番号と PR は新しいタブで開く安全なリンク", async () => {
    await mount(demo());
    const links = [...host.querySelectorAll<HTMLAnchorElement>(".queue a")];
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) {
      expect(a.target).toBe("_blank");
      expect(a.rel).toBe("noopener noreferrer");
      expect(a.href).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(issues|pull)\/\d+$/);
    }
  });
});

describe("絞り込みと hash", () => {
  it("タイルを押すと状態で絞られ hash に入る。hash から復元もできる", async () => {
    await mount(demo());
    await act(() => void (host.querySelector(".tile.s-needs") as HTMLElement).click());
    expect(location.hash).toBe("#state=needs");
    expect(new Set(rows().map((x) => text(x.querySelector(".chip"))))).toEqual(new Set(["needs you"]));

    render(null, host);
    history.replaceState(null, "", "#state=running");
    await mount(demo());
    expect(new Set(rows().map((x) => text(x.querySelector(".chip"))))).toEqual(new Set(["running"]));
  });

  it("検索で絞れる", async () => {
    await mount(demo());
    const input = host.querySelector("input[name=q]") as HTMLInputElement;
    input.value = "carol";
    await act(() => void input.dispatchEvent(new Event("input", { bubbles: true })));
    expect(rows().length).toBe(1);
    expect(location.hash).toContain("q=carol");
  });
});

describe("キーボード", () => {
  it("j/k で移動し Enter で GitHub を開く", async () => {
    const open = vi.fn();
    await mount(demo(), auth(), open);
    await key("j");
    await key("j");
    await key("k");
    expect(rows().filter((r) => r.classList.contains("selected")).length).toBe(1);
    expect(rows()[0].classList.contains("selected")).toBe(true);
    await key("Enter");
    expect(open).toHaveBeenCalledOnce();
    expect(open.mock.calls[0][0]).toMatch(/^https:\/\/github\.com\//);
  });

  it("n で needs に絞り、もう一度で解除、Esc で全解除", async () => {
    await mount(demo());
    await key("n");
    expect(location.hash).toBe("#state=needs");
    await key("n");
    expect(location.hash).toBe("");
    await key("s");
    await key("Escape");
    expect(location.hash).toBe("");
  });

  it("/ で検索欄に移り、入力中は他のキーが効かない", async () => {
    await mount(demo());
    await key("/");
    const input = host.querySelector("input[name=q]") as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    await key("n", input);
    expect(location.hash).toBe("");
  });

  it("t でテーマが切り替わり localStorage に残る", async () => {
    await mount(demo());
    await key("t");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("hub.theme")).toBe("dark");
    await key("t");
    await key("t");
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(localStorage.getItem("hub.theme")).toBeNull();
  });

  it("? でヘルプ、Esc で閉じる", async () => {
    await mount(demo());
    await key("?");
    expect(host.querySelector("[role=dialog]")).not.toBeNull();
    await key("Escape");
    expect(host.querySelector("[role=dialog]")).toBeNull();
  });
});

describe("ツリー", () => {
  const tree = () => [...host.querySelectorAll(".tree .row")];
  it("2 でツリー、done の部分木は畳まれ、h/l で開閉できる", async () => {
    await mount(demo());
    await key("2");
    expect(tree().length).toBeGreaterThan(0);
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).toBeNull();
    // #5（done）を選んで l で開く
    const keys = tree().map((r) => r.getAttribute("data-key"));
    const target = keys.indexOf("acme/widgets#issue5");
    for (let i = 0; i <= target; i++) await key("j");
    await key("l");
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).not.toBeNull();
    await key("h");
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).toBeNull();
    // 親行に done/total
    expect(text(host.querySelector('[data-key="acme/widgets#issue1"] .progress'))).toBe("1/4");
  });
});

describe("状態表示", () => {
  it("取得失敗のリポは前回のデータを残し「最終取得 X 前・取得失敗」と出す", async () => {
    const [a] = demoSnapshots(NOW);
    await mount(source({ [a.repo]: { snapshot: a, lastSuccessAt: NOW - 3 * 60_000, lastError: "boom" } }));
    expect(rows().length).toBeGreaterThan(0);
    expect(text(host.querySelector(".banner.fail"))).toContain("最終取得 3分前・取得失敗");
  });

  it("未ログインは連携ボタン、再ログインは帯が出て画面は残る", async () => {
    const a = auth("signed-out");
    await mount(demo(), a);
    await act(() => void (host.querySelector("button.primary") as HTMLElement).click());
    expect(a.login).toHaveBeenCalled();
    expect(host.querySelector(".queue")).toBeNull();

    render(null, host);
    await mount(demo(), auth("reauth-required"));
    expect(text(host.querySelector(".banner.warn"))).toContain("再ログイン");
    expect(rows().length).toBeGreaterThan(0);
  });

  it("レート制限中と、リポ 0 件の案内", async () => {
    await mount(source({}, { rateLimitedUntil: NOW + 60_000 }));
    expect(text(host.querySelector(".banner.warn"))).toContain("レート制限");
    expect(text(host.querySelector("main"))).toContain("表示できるリポジトリがありません");
  });
});

describe("設定", () => {
  it("running の閾値を縮めると stale が増える", async () => {
    await mount(demo());
    const stale = () => rows().filter((r) => text(r.querySelector(".chip")) === "stale").length;
    const before = stale();
    localStorage.setItem("hub.settings.v1", JSON.stringify({ runningHours: 0.1, openDays: 3 }));
    render(null, host);
    await mount(demo());
    expect(stale()).toBeGreaterThan(before);
  });
});

describe("安全な描画", () => {
  const evil = (s: string): Node => ({
    kind: "issue", number: 1, title: s, state: "needs", updatedAt: NOW - 1000, author: s, agent: s, agentLive: false, commenters: [], children: [
      { kind: "pr", number: 2, title: s, state: "needs", updatedAt: NOW - 1000, author: s, agent: s, agentLive: false, commenters: [], children: [] },
    ],
  });
  it("<script> や javascript: を含む入力はテキストにしかならない", async () => {
    const payload = '<script>window.__pwn=1</script><img src=x onerror="window.__pwn=1">javascript:alert(1)';
    const snap: RepoSnapshot = { version: 1, repo: "acme/x", source: "data.json", fetchedAt: NOW, roots: [evil(payload)] };
    await mount(source({ "acme/x": { snapshot: snap } }));
    await key("2");
    expect(host.querySelector("script, img, iframe, object, embed")).toBeNull();
    for (const el of host.querySelectorAll("*")) {
      for (const attr of el.getAttributeNames()) expect(attr.startsWith("on")).toBe(false);
    }
    for (const a of host.querySelectorAll("a")) expect(a.getAttribute("href")).toMatch(/^https:\/\/github\.com\//);
    expect(host.textContent).toContain("<script>window.__pwn=1</script>");
    expect((window as any).__pwn).toBeUndefined();
  });
});

describe("リポジトリの一覧と追加・変更の導線", () => {
  const INSTALL = "https://github.com/apps/atomaton-hub/installations/new";
  const mountWith = async (src: StoreSource, installUrl: string | null = INSTALL) => {
    await act(() => {
      render(<App source={src} auth={auth()} clock={() => NOW} openUrl={() => {}} loadInstallUrl={() => Promise.resolve(installUrl)} />, host);
    });
  };

  it("読めたリポジトリと取得失敗のリポジトリが区別して一覧に出る", async () => {
    const [a] = demoSnapshots(NOW);
    await mountWith(source({ "o/ok": { snapshot: a }, "o/bad": { snapshot: null, lastSuccessAt: null, lastError: "boom" } }));
    const li = (r: string) => [...host.querySelectorAll(".repo-list li")].find((x) => text(x).includes(r))!;
    expect(li("o/ok").getAttribute("data-status")).toBe("ok");
    expect(text(li("o/ok"))).toContain("読めた");
    expect(li("o/bad").getAttribute("data-status")).toBe("failed");
    expect(text(li("o/bad"))).toContain("読めなかった");
  });

  it("追加・変更のリンクは installUrl を新しいタブで開き、未設定なら出ない", async () => {
    await mountWith(demo());
    const links = [...host.querySelectorAll<HTMLAnchorElement>("a")].filter((x) => text(x) === "リポジトリを追加・変更する");
    expect(links.length).toBeGreaterThan(0);
    for (const l of links) {
      expect(l.getAttribute("href")).toBe(INSTALL);
      expect(l.target).toBe("_blank");
      expect(l.rel).toBe("noopener noreferrer");
    }
    expect(host.querySelector("header a.install-link")).not.toBeNull();
    render(null, host);
    await mountWith(demo(), null);
    expect([...host.querySelectorAll("a")].some((x) => text(x) === "リポジトリを追加・変更する")).toBe(false);
  });

  it("リポジトリが 0 件ならインストールを案内する", async () => {
    await mountWith(source({}));
    expect(text(host.querySelector("main"))).toContain("GitHub App をインストール");
    const a = [...host.querySelectorAll<HTMLAnchorElement>("main a")].find((x) => x.getAttribute("href") === INSTALL);
    expect(a).toBeTruthy();
  });
});

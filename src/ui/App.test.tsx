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
    progress: { done: 0, total: 0 },
    refreshing: false,
    fromCache: false,
    lastSyncAt: NOW - 42_000,
    failed: [],
    changed: [],
    ...extra,
    repos: Object.fromEntries(Object.entries(repos).map(([k, v]) => [k, { lastSuccessAt: NOW - 42_000, lastError: null, excluded: false, ...v }])),
  };
  return { subscribe: () => () => {}, getState: () => state, refreshNow: vi.fn() };
}

const demo = (extra: Partial<StoreState> = {}) => source(Object.fromEntries(demoSnapshots(NOW).map((s) => [s.repo, { snapshot: s }])), extra);
const auth = (s: AuthState = "signed-in"): AuthPort => ({ subscribe: (l) => (l(s), () => {}), login: vi.fn(), logout: vi.fn() });

async function mount(src: StoreSource, a: AuthPort = auth(), openUrl: (u: string) => void = () => {}) {
  await act(() => {
    render(<App source={src} auth={a} clock={() => NOW} openUrl={openUrl} />, host);
  });
}
const key = (k: string, target: EventTarget = document.body) =>
  act(() => void target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })));
const rows = (sec?: string) => [...host.querySelectorAll(`${sec ? `#sec-${sec} ` : ""}.queue .row`)];
const text = (el: Element | null) => el?.textContent ?? "";
const compact = (el: Element | null) => text(el).replace(/\s+/g, " ").trim();
const click = (el: Element | null) => act(() => void (el as HTMLElement).click());
const menuItem = async (label: string) => {
  await click(host.querySelector('button[aria-label="メニュー"]'));
  await click([...host.querySelectorAll<HTMLElement>("[role=menuitem]")].find((x) => text(x) === label) ?? null);
};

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

describe("区画とサマリー", () => {
  it("要対応・止まっているは初期展開、進行中とそのほかは初期畳み", async () => {
    await mount(demo());
    const open = (id: string) => host.querySelector(`#sec-${id} .section-head`)!.getAttribute("aria-expanded");
    expect([open("needs"), open("stale"), open("running"), open("rest")]).toEqual(["true", "true", "false", "false"]);
    expect(rows("needs").length).toBe(3);
    expect(rows("stale").length).toBeGreaterThan(0);
    expect(rows("running").length).toBe(0);
    expect(rows("rest").length).toBe(0);
  });

  it("サマリーは要対応・止まっている・進行中の 3 つだけで、語と件数が出る", async () => {
    await mount(demo());
    const tiles = [...host.querySelectorAll(".tile")].map((t) => compact(t));
    expect(tiles.length).toBe(3);
    expect(tiles[0]).toBe("3 要対応");
    expect(tiles[1]).toMatch(/^\d+ 止まっている$/);
    expect(tiles[2]).toMatch(/^\d+ 進行中$/);
    expect(text(host.querySelector("main"))).toContain("要対応");
  });

  it("進行中の見出しは畳んだままリポジトリ別の件数を出し、押すと行が出る", async () => {
    await mount(demo());
    expect(text(host.querySelector("#sec-running .hint"))).toContain("acme/api-gateway-service 1");
    await click(host.querySelector("#sec-running .section-head"));
    expect(rows("running").length).toBeGreaterThan(0);
  });

  it("サマリーを押すと畳んだ区画が開く", async () => {
    await mount(demo());
    await click(host.querySelector(".tile.s-running"));
    expect(rows("running").length).toBeGreaterThan(0);
  });

  it("要対応は待ちが長い順", async () => {
    await mount(demo());
    expect(rows("needs").map((r) => r.getAttribute("data-key"))).toEqual(["acme/widgets#2", "acme/widgets#20", "acme/api-gateway-service#9"]);
  });

  it("そのほか open・完了を開くと open と完了が並び、状態の語が付く", async () => {
    await mount(demo());
    await click(host.querySelector("#sec-rest .section-head"));
    const words = rows("rest").map((r) => text(r.querySelector(".chip")));
    expect(words).toContain("open");
    expect(words).toContain("完了");
  });

  it("状態チップ・古さ・常設のリポ一覧は画面に無い", async () => {
    await mount(demo());
    expect(host.querySelector(".chips, .repo-list, .banner.fail")).toBeNull();
    expect(compact(host)).not.toMatch(/<1h|7d\+|読めているリポジトリ/);
  });
});

describe("行", () => {
  it("2 段で、親の道筋と PR は開いたときだけ出る", async () => {
    await mount(demo());
    const r = rows("needs")[1]; // PR #20
    expect(r.querySelector(".line1 .title")).not.toBeNull();
    // リポ・番号・経過時間・エージェントの順（間隔は CSS の gap）
    expect([...r.querySelectorAll(".line2 > span, .line2 > a")].map((x) => text(x))).toEqual(["widgets", "PR #20", "2d", "engineer"]);
    expect(r.querySelector(".detail")).toBeNull();
    await click(r);
    expect(text(r.querySelector(".detail"))).toContain("#1 Root epic");
    await click(r);
    expect(r.querySelector(".detail")).toBeNull();
  });

  it("番号と PR は新しいタブで開く安全なリンク", async () => {
    await mount(demo());
    await click(rows("needs")[0]);
    const links = [...host.querySelectorAll<HTMLAnchorElement>(".queue a")];
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) {
      expect(a.target).toBe("_blank");
      expect(a.rel).toBe("noopener noreferrer");
      expect(a.href).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(issues|pull)\/\d+$/);
    }
  });

  it("changed に含まれる行にだけ印が付く", async () => {
    await mount(demo({ changed: ["acme/widgets#2"] }));
    expect(rows("needs").filter((r) => r.querySelector(".changed")).map((r) => r.getAttribute("data-key"))).toEqual(["acme/widgets#2"]);
  });
});

describe("検索とリポジトリ", () => {
  it("検索で絞れて hash に入る。hash から復元もできる", async () => {
    await mount(demo());
    const input = host.querySelector("input[name=q]") as HTMLInputElement;
    input.value = "carol";
    await act(() => void input.dispatchEvent(new Event("input", { bubbles: true })));
    expect(rows().length).toBe(1);
    expect(location.hash).toContain("q=carol");

    render(null, host);
    history.replaceState(null, "", "#repo=acme/legacy");
    await mount(demo());
    expect(rows("needs").length).toBe(0);
    expect(compact(host.querySelector(".tile.s-needs"))).toBe("0 要対応");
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

  it("l で行の詳細が開き h で閉じる", async () => {
    await mount(demo());
    await key("j");
    await key("l");
    expect(rows()[0].querySelector(".detail")).not.toBeNull();
    await key("h");
    expect(rows()[0].querySelector(".detail")).toBeNull();
  });

  it("/ で検索欄に移り、入力中は他のキーが効かない", async () => {
    await mount(demo());
    await key("/");
    const input = host.querySelector("input[name=q]") as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    await key("t", input);
    expect(document.documentElement.dataset.theme).toBeUndefined();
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

describe("ツリー（メニューから）", () => {
  const tree = () => [...host.querySelectorAll(".tree .row")];
  it("メニューでツリーに切り替わり、done の部分木は畳まれ、h/l で開閉できる", async () => {
    await mount(demo());
    await menuItem("ツリー表示");
    expect(host.querySelector("#sec-needs")).toBeNull();
    expect(tree().length).toBeGreaterThan(0);
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).toBeNull();
    const keys = tree().map((r) => r.getAttribute("data-key"));
    const target = keys.indexOf("acme/widgets#issue5");
    for (let i = 0; i <= target; i++) await key("j");
    await key("l");
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).not.toBeNull();
    await key("h");
    expect(host.querySelector('[data-key="acme/widgets#pr21"]')).toBeNull();
    expect(text(host.querySelector('[data-key="acme/widgets#issue1"] .progress'))).toBe("1/4");
    await menuItem("一覧表示に戻る");
    expect(host.querySelector("#sec-needs")).not.toBeNull();
  });
});

describe("ヘッダーと読み込み中の見せ方", () => {
  const meta = () => compact(host.querySelector("header .meta"));

  it("通常は「同期 ○分前」だけで、更新中でも前回のデータでもない", async () => {
    await mount(demo({ lastSyncAt: NOW - 3 * 60_000 }));
    expect(meta()).toBe("同期 3分前");
    expect(compact(host.querySelector("header"))).not.toMatch(/更新中|前回のデータ/);
  });

  it("refreshing 中は「更新中… done/total」", async () => {
    await mount(demo({ refreshing: true, progress: { done: 1, total: 3 } }));
    expect(meta()).toBe("更新中… 1/3");
  });

  it("fromCache 中は「前回のデータ」と明示する", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 0, total: 3 }, lastSyncAt: NOW - 10 * 60_000 }));
    expect(compact(host.querySelector("header"))).toContain("前回のデータ（10分前）");
    expect(compact(host.querySelector("header"))).toContain("更新中… 0/3");
  });

  it("キャッシュありの取得中は、空の状態や骨組みを挟まず行をそのまま出す", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 0, total: 3 } }));
    expect(rows("needs").length).toBe(3);
    expect(host.querySelector(".skeleton, .empty")).toBeNull();
    expect(text(host.querySelector("main"))).not.toContain("表示できるリポジトリがありません");
  });

  it("キャッシュなしの取得中は骨組みと「読み込み中 n/m」だけ", async () => {
    await mount(source({}, { refreshing: true, progress: { done: 1, total: 4 } }));
    expect(compact(host.querySelector(".skeleton"))).toContain("読み込み中 1/4");
    expect(host.querySelector(".tiles, .queue, .section")).toBeNull();
    expect(text(host.querySelector("main"))).not.toContain("表示できるリポジトリがありません");
  });
});

describe("取得失敗", () => {
  const failing = (n: number) => {
    const snaps = demoSnapshots(NOW);
    const repos = Object.fromEntries(snaps.map((s, i) => [s.repo, i < n ? { snapshot: s, lastSuccessAt: NOW - 3 * 60_000, lastError: "boom" } : { snapshot: s }]));
    return source(repos, { failed: snaps.slice(0, n).map((s) => s.repo) });
  };

  it("失敗が複数でもバナーは積まず、ヘッダーに「⚠ n 件失敗」を 1 つだけ出す", async () => {
    await mount(failing(2));
    const badges = [...host.querySelectorAll("header .fail-badge")];
    expect(badges.length).toBe(1);
    expect(compact(badges[0])).toBe("⚠ 2 件失敗");
    expect(host.querySelector(".banner")).toBeNull();
  });

  it("失敗リポは前回のデータを表示し「前回 ○分前」を添える。詳細は取得状況に出る", async () => {
    await mount(failing(1));
    const failedRow = rows().find((r) => r.getAttribute("data-key")!.startsWith("acme/widgets#"))!;
    expect(compact(failedRow.querySelector(".line2"))).toContain("前回 3分前");
    await menuItem("取得状況");
    const li = [...host.querySelectorAll('.repo-list li')].find((x) => text(x).includes("acme/widgets"))!;
    expect(li.getAttribute("data-status")).toBe("failed");
    expect(text(li)).toContain("前回 3分前のデータを表示中");
  });

  it("失敗が無ければ ⚠ は出ない", async () => {
    await mount(demo());
    expect(host.querySelector(".fail-badge")).toBeNull();
  });
});

describe("認証とリポジトリ 0 件", () => {
  it("未ログインは連携ボタン、再ログインは帯が出て画面は残る", async () => {
    const a = auth("signed-out");
    await mount(demo(), a);
    await click(host.querySelector("button.primary"));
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
    const stale = () => rows("stale").length;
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
    await menuItem("ツリー表示");
    expect(host.querySelector("script, img, iframe, object, embed")).toBeNull();
    for (const el of host.querySelectorAll("*")) {
      for (const attr of el.getAttributeNames()) expect(attr.startsWith("on")).toBe(false);
    }
    for (const a of host.querySelectorAll("a")) expect(a.getAttribute("href")).toMatch(/^https:\/\/github\.com\//);
    expect(host.textContent).toContain("<script>window.__pwn=1</script>");
    expect((window as any).__pwn).toBeUndefined();
  });
});

describe("リポジトリの追加・変更の導線", () => {
  const INSTALL = "https://github.com/apps/atomaton-hub/installations/new";
  const mountWith = async (src: StoreSource, installUrl: string | null = INSTALL) => {
    await act(() => {
      render(<App source={src} auth={auth()} clock={() => NOW} openUrl={() => {}} loadInstallUrl={() => Promise.resolve(installUrl)} />, host);
    });
  };

  it("追加・変更のリンクはメニューにあり、installUrl を新しいタブで開く。未設定なら出ない", async () => {
    await mountWith(demo());
    await click(host.querySelector('button[aria-label="メニュー"]'));
    const l = host.querySelector<HTMLAnchorElement>("header a.install-link")!;
    expect(l.getAttribute("href")).toBe(INSTALL);
    expect(l.target).toBe("_blank");
    expect(l.rel).toBe("noopener noreferrer");
    render(null, host);
    await mountWith(demo(), null);
    await click(host.querySelector('button[aria-label="メニュー"]'));
    expect(host.querySelector("a.install-link")).toBeNull();
  });

  it("リポジトリが 0 件ならインストールを案内する", async () => {
    await mountWith(source({}));
    expect(text(host.querySelector("main"))).toContain("GitHub App をインストール");
    const a = [...host.querySelectorAll<HTMLAnchorElement>("main a")].find((x) => x.getAttribute("href") === INSTALL);
    expect(a).toBeTruthy();
  });
});

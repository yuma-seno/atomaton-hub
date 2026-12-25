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
    partial: false,
    user: null,
    lastError: null,
    progress: { done: 0, total: 0 },
    refreshing: false,
    fromCache: false,
    lastSyncAt: NOW - 42_000,
    staleAfterMs: 90 * 60_000,
    failed: [],
    changed: [],
    ...extra,
    repos: Object.fromEntries(Object.entries(repos).map(([k, v]) => [k, { lastSuccessAt: NOW - 42_000, checkedAt: NOW - 42_000, contentHash: null, lastError: null, ...v }])),
  };
  return { subscribe: () => () => {}, getState: () => state, refreshNow: vi.fn() };
}

const demo = (extra: Partial<StoreState> = {}) => source(Object.fromEntries(demoSnapshots(NOW).map((s) => [s.repo, { snapshot: s }])), extra);
const auth = (s: AuthState = "signed-in"): AuthPort => ({ subscribe: (l) => (l(s), () => {}), login: vi.fn(), logout: vi.fn() });

/** 既定の状態フィルタは Needs you。ほとんどのテストは全体を見るので、既定では All に切り替える。 */
async function mount(src: StoreSource, a: AuthPort = auth(), openUrl: (u: string) => void = () => {}, all = true) {
  await act(() => {
    render(<App source={src} auth={a} clock={() => NOW} openUrl={openUrl} />, host);
  });
  if (all) await act(() => void host.querySelector<HTMLElement>('[aria-label="Status"] button')?.click());
}
const key = (k: string, target: EventTarget = document.body) =>
  act(() => void target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })));
const text = (el: Element | null) => el?.textContent ?? "";
const compact = (el: Element | null) => text(el).replace(/\s+/g, " ").trim();
const click = (el: Element | null) => act(() => void (el as HTMLElement).click());
const rows = () => [...host.querySelectorAll(".row")];
const rowKeys = () => rows().map((r) => r.getAttribute("data-key"));
const row = (k: string) => host.querySelector(`.row[data-key="${k}"]`);
const button = (label: string) => [...host.querySelectorAll<HTMLElement>("button")].find((b) => compact(b) === label) ?? null;
const dialog = () => host.querySelector('[role="dialog"]');
const details = (k: string) => host.querySelector(`.det[data-for="${k}"]`);
const menuItem = async (label: string) => {
  await click(host.querySelector('button[aria-label="Menu"]'));
  await click([...host.querySelectorAll<HTMLElement>("[role=menuitem]")].find((x) => text(x).startsWith(label)) ?? null);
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

describe("headline and filters", () => {
  it("the headline counts the items that need you", async () => {
    await mount(demo());
    expect(compact(host.querySelector("h1"))).toBe("3 items need your turn");
    expect(compact(host.querySelector(".hero p"))).toBe("3 in progress");
  });

  it("says so when nothing needs you, and uses the singular for one", async () => {
    const one: RepoSnapshot = { version: 1, repo: "acme/x", source: "data.json", fetchedAt: NOW, roots: [] };
    await mount(source({ "acme/x": { snapshot: one } }));
    expect(compact(host.querySelector("h1"))).toBe("Nothing needs your turn");
    render(null, host);
    const snap = demoSnapshots(NOW)[1];
    await mount(source({ [snap.repo]: { snapshot: { ...snap, roots: [snap.roots[0]] } } }));
    expect(compact(host.querySelector("h1"))).toBe("1 item needs your turn");
  });

  it("the status filter keeps matching items and their ancestors, with counts on the buttons", async () => {
    await mount(demo());
    const seg = [...host.querySelectorAll('[aria-label="Status"] button')].map((b) => compact(b));
    expect(seg).toEqual(["All 11", "Needs you 3", "In progress 3"]);
    await click(button("In progress 3"));
    expect(rowKeys()).toEqual(["acme/api-gateway-service#issue12", "acme/widgets#issue1", "acme/widgets#issue3", "acme/widgets#issue4"]);
    // #1 は条件に合わず、子の位置を示すためだけに薄く出る
    expect(rows().filter((r) => r.classList.contains("faded")).map((r) => r.getAttribute("data-key"))).toEqual(["acme/widgets#issue1"]);
    await click(button("Clear"));
    expect(rows().length).toBeGreaterThan(3);
  });

  it("search narrows the tree, writes the hash and restores from it", async () => {
    await mount(demo());
    const input = host.querySelector<HTMLInputElement>('input[name="q"]')!;
    await act(() => {
      input.value = "threshold";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(rowKeys()).toEqual(["acme/api-gateway-service#issue9"]);
    expect(location.hash).toBe("#q=threshold");
    render(null, host);
    await mount(demo());
    expect(rowKeys()).toEqual(["acme/api-gateway-service#issue9"]);
  });

  it("filters by repository", async () => {
    await mount(demo());
    await click(host.querySelector(".repo-filter input[type=checkbox]"));
    expect([...host.querySelectorAll(".rh .rn")].map((x) => text(x))).toEqual(["api-gateway-service"]);
  });
});

describe("list view", () => {
  it("is the default, with repositories as headers over a status column", async () => {
    await mount(demo());
    expect(host.querySelector(".list")).not.toBeNull();
    expect(host.querySelector(".cards")).toBeNull();
    expect([...host.querySelectorAll(".rh .rn")].map((x) => text(x))).toEqual(["api-gateway-service", "widgets", "legacy"]);
    const st = text(row("acme/widgets#issue2")!.querySelector(".st"));
    expect(st).toBe("Needs you");
    expect(row("acme/widgets#issue2")!.querySelector(".ic svg")).not.toBeNull();
  });

  it("opens only the branches that contain needs; the rest are collapsed with a summary", async () => {
    await mount(demo());
    // Repositories with needs are open; the done-only repository is not.
    expect(row("acme/legacy#issue7")).toBeNull();
    // #5 is done: its PR stays hidden and the row says what is inside.
    expect(row("acme/widgets#pr21")).toBeNull();
    expect(compact(row("acme/widgets#issue5")!.querySelector(".nt"))).toBe("1 PR");
    // #2 contains needs, so its PR is shown.
    expect(row("acme/widgets#pr20")).not.toBeNull();
  });

  it("collapsing a branch shows its summary; the chevron expands it again", async () => {
    await mount(demo());
    await click(row("acme/widgets#issue1")!.querySelector(".cv"));
    expect(row("acme/widgets#issue2")).toBeNull();
    expect(compact(row("acme/widgets#issue1")!.querySelector(".nt"))).toBe("4 children");
    expect(dialog()).toBeNull();
    await click(row("acme/widgets#issue1")!.querySelector(".cv"));
    expect(row("acme/widgets#issue2")).not.toBeNull();
    // A collapsed repository opens from its header.
    await click(host.querySelector('.rh[data-key="repo:acme/legacy"]'));
    expect(row("acme/legacy#issue7")).not.toBeNull();
  });

  it("marks changed rows only", async () => {
    await mount(demo({ changed: ["acme/widgets#2"] }));
    expect(row("acme/widgets#issue2")!.querySelector(".changed")).not.toBeNull();
    expect(host.querySelectorAll(".changed").length).toBe(1);
  });
});

describe("PR rows", () => {
  it("are folded by default; only a PR that needs you (or has a child that does) is shown", async () => {
    await mount(demo());
    expect(row("acme/widgets#pr20")).not.toBeNull();
    expect(row("acme/widgets#pr21")).toBeNull();
    expect(row("acme/widgets#pr20")!.classList.contains("pr-row")).toBe(true);
    expect(row("acme/widgets#pr20")!.querySelector(".prt")).not.toBeNull();
  });

  it("the folded count is a purple PR label on the parent row", async () => {
    await mount(demo());
    const label = row("acme/widgets#issue5")!.querySelector(".nt .prt");
    expect(compact(label)).toBe("1 PR");
  });

  it("an open parent with hidden PRs offers a label that shows them, and it can hide them again", async () => {
    await mount(demo());
    await click(row("acme/widgets#issue5")!.querySelector(".cv"));
    expect(row("acme/widgets#pr21")).toBeNull();
    await click(row("acme/widgets#issue5")!.querySelector(".prb"));
    expect(row("acme/widgets#pr21")).not.toBeNull();
    await click(row("acme/widgets#issue5")!.querySelector(".prb"));
    expect(row("acme/widgets#pr21")).toBeNull();
  });

});

describe("expand and collapse buttons", () => {
  it("Collapse all leaves only the repository headings, with their counts", async () => {
    await mount(demo());
    await click(button("Collapse all"));
    expect(rows().length).toBe(0);
    expect([...host.querySelectorAll(".rh .rn")].map(text)).toEqual(["api-gateway-service", "widgets", "legacy"]);
    expect(compact(host.querySelector('.rh[data-key="repo:acme/widgets"] .pls'))).toContain("Needs you 2");
    expect(button("Collapse all")!.getAttribute("aria-pressed")).toBe("true");
  });

  it("Expand all opens everything, PRs included", async () => {
    await mount(demo());
    await click(button("Expand all"));
    expect(row("acme/legacy#issue7")).not.toBeNull();
    expect(row("acme/widgets#pr21")).not.toBeNull();
    expect(row("acme/widgets#pr20")).not.toBeNull();
  });

  it("Expand all except PRs opens everything but keeps PRs folded, apart from those that need you", async () => {
    await mount(demo());
    await click(button("Expand all except PRs"));
    expect(row("acme/legacy#issue7")).not.toBeNull();
    expect(row("acme/widgets#issue5")).not.toBeNull();
    expect(row("acme/widgets#pr21")).toBeNull();
    expect(row("acme/widgets#pr20")).not.toBeNull();
  });

  it("the buttons are also there in card view", async () => {
    localStorage.setItem("hub.view", "card");
    await mount(demo());
    await click(button("Expand all"));
    expect(row("acme/widgets#pr21")).not.toBeNull();
  });

  it("in card view, Expand all opens a repository with nothing that needs you, PRs folded for the other button", async () => {
    localStorage.setItem("hub.view", "card");
    await mount(demo());
    expect(row("acme/legacy#issue7")).toBeNull();
    await click(button("Expand all"));
    expect(row("acme/legacy#issue7")).not.toBeNull();
    await click(button("Collapse all"));
    await click(button("Expand all except PRs"));
    expect(row("acme/legacy#issue7")).not.toBeNull();
    expect(row("acme/widgets#pr21")).toBeNull();
  });

  it("a repository heading opens and closes with its triangle", async () => {
    await mount(demo());
    const chevron = () => host.querySelector('.rh[data-key="repo:acme/legacy"] .cv');
    await click(chevron());
    expect(row("acme/legacy#issue7")).not.toBeNull();
    await click(chevron());
    expect(row("acme/legacy#issue7")).toBeNull();
  });

  it("what you opened or closed by hand survives a refresh swap", async () => {
    const snaps = demoSnapshots(NOW);
    const build = (fetchedAt: number) => source(Object.fromEntries(snaps.map((s) => [s.repo, { snapshot: { ...s, fetchedAt } }])));
    let current = build(NOW);
    const listeners = new Set<() => void>();
    const src: StoreSource = { subscribe: (l) => (listeners.add(l), () => listeners.delete(l)), getState: () => current.getState(), refreshNow: vi.fn() };
    await mount(src);
    await click(row("acme/widgets#issue5")!.querySelector(".cv"));
    await click(row("acme/widgets#issue5")!.querySelector(".prb"));
    await click(row("acme/widgets#issue1")!.querySelector(".cv"));
    current = build(NOW + 1);
    await act(() => listeners.forEach((l) => l()));
    expect(row("acme/widgets#issue2")).toBeNull();
    await click(row("acme/widgets#issue1")!.querySelector(".cv"));
    expect(row("acme/widgets#pr21")).not.toBeNull();
  });
});

describe("default status filter", () => {
  it("starts on Needs you", async () => {
    await mount(demo(), auth(), () => {}, false);
    expect(host.querySelector('[aria-label="Status"] button[aria-pressed="true"]')!.textContent).toContain("Needs you");
    expect(row("acme/widgets#issue3")).toBeNull();
    expect(row("acme/widgets#issue2")).not.toBeNull();
  });
});

describe("notification bell", () => {
  it("shows an icon, not the word", async () => {
    await mount(demo());
    const bell = host.querySelector(".bell")!;
    expect(bell.querySelector("svg")).not.toBeNull();
    expect(compact(bell)).not.toContain("Bell");
  });
});

describe("card view", () => {
  it("switching to Card works and is remembered across reloads", async () => {
    await mount(demo());
    await click(button("Card"));
    expect(host.querySelector(".cards")).not.toBeNull();
    expect(host.querySelector(".list")).toBeNull();
    expect(localStorage.getItem("hub.view")).toBe("card");
    render(null, host);
    await mount(demo());
    expect(host.querySelector(".cards")).not.toBeNull();
    expect(host.querySelector('[aria-label="View"] button[aria-pressed="true"]')!.textContent).toBe("Card");
    await click(button("List"));
    expect(localStorage.getItem("hub.view")).toBe("list");
    expect(host.querySelector(".list")).not.toBeNull();
  });

  it("one card per repository: orange when it needs you, a small grey card when nothing does", async () => {
    localStorage.setItem("hub.view", "card");
    await mount(demo());
    const cards = [...host.querySelectorAll(".card")];
    expect(cards.length).toBe(3);
    expect(cards.map((c) => c.className)).toEqual(["card u", "card u", "card calm-card"]);
    expect(compact(cards[2].querySelector(".calm"))).toBe("Nothing needs you · 1 item");
    expect(cards[2].querySelector(".row")).toBeNull();
    expect(cards[0].querySelector(".rh")!.textContent).toBe("api-gateway-serviceNeeds you 1In progress 12 items");
    // The same expansion rule applies inside a card.
    expect(cards[1].querySelector('.row[data-key="acme/widgets#pr20"]')).not.toBeNull();
    expect(cards[1].querySelector('.row[data-key="acme/widgets#pr21"]')).toBeNull();
  });
});

describe("row accordion", () => {
  it("clicking a row opens its details in place, without a dialog, and clicking again closes them", async () => {
    await mount(demo());
    await click(button("Collapse all"));
    await click(host.querySelector('.rh[data-key="repo:acme/widgets"]'));
    expect(details("acme/widgets#issue1")).toBeNull();
    await click(row("acme/widgets#issue1"));
    expect(dialog()).toBeNull();
    expect(details("acme/widgets#issue1")).not.toBeNull();
    expect(row("acme/widgets#issue1")!.getAttribute("aria-expanded")).toBe("true");
    await click(row("acme/widgets#issue1"));
    expect(details("acme/widgets#issue1")).toBeNull();
    expect(row("acme/widgets#issue2")).toBeNull();
  });

  it("shows the progress, sub-issues, pull requests and last update", async () => {
    await mount(demo());
    await click(button("Collapse all"));
    await click(host.querySelector('.rh[data-key="repo:acme/widgets"]'));
    await click(row("acme/widgets#issue1"));
    expect(text(details("acme/widgets#issue1"))).toContain("1 of 4 sub-issues done");
    expect(text(details("acme/widgets#issue1"))).toContain("Updated 6h ago");
    expect(row("acme/widgets#issue5")).not.toBeNull();
    await click(row("acme/widgets#issue5"));
    expect(row("acme/widgets#pr21")).not.toBeNull();
    await click(row("acme/widgets#issue5"));
    expect(row("acme/widgets#pr21")).toBeNull();
  });

  it("says why an item needs you, who opened it and who commented", async () => {
    await mount(demo());
    await click(row("acme/widgets#issue2"));
    const d = text(details("acme/widgets#issue2"));
    expect(d).toContain("This issue is waiting for your input. 1 item below also needs you.");
    expect(d).toContain("Opened by @alice");
  });

  it("works from a card too", async () => {
    localStorage.setItem("hub.view", "card");
    await mount(demo());
    await click(row("acme/widgets#issue2"));
    expect(details("acme/widgets#issue2")).not.toBeNull();
    expect(dialog()).toBeNull();
  });

  it("the title is a link that opens GitHub in a new tab and leaves the row as it was", async () => {
    await mount(demo());
    const title = row("acme/widgets#pr20")!.querySelector<HTMLAnchorElement>("a.t")!;
    expect(title.textContent).toBe("Fix for 2");
    expect(title.getAttribute("href")).toBe("https://github.com/acme/widgets/pull/20");
    expect(title.target).toBe("_blank");
    expect(title.rel.split(" ")).toContain("noopener");
    title.addEventListener("click", (e) => e.preventDefault()); // jsdom は遷移できない
    await click(title);
    expect(details("acme/widgets#pr20")).toBeNull();
    expect(row("acme/widgets#issue2")!.querySelector("a.t")!.getAttribute("href")).toBe("https://github.com/acme/widgets/issues/2");
  });
});

describe("row contents", () => {
  it("starts with the number, before the title", async () => {
    await mount(demo());
    expect(compact(row("acme/widgets#issue2")!.querySelector(".mn"))).toBe("#2Child waiting for a decision");
    expect(compact(row("acme/widgets#pr20")!.querySelector(".mn"))).toMatch(/^#20/);
  });

  it("names the agent only while it is working", async () => {
    await mount(demo());
    expect(text(row("acme/widgets#issue3"))).toContain("engineer working");
    expect(text(row("acme/widgets#issue4"))).not.toContain("engineer");
    expect(text(row("acme/widgets#pr20"))).not.toContain("engineer");
    await click(row("acme/widgets#issue4"));
    expect(text(details("acme/widgets#issue4"))).not.toContain("engineer");
    await click(row("acme/widgets#issue3"));
    expect(text(details("acme/widgets#issue3"))).toContain("Agent: engineer");
  });

  it("colours the date red once the last update is more than a day old", async () => {
    const H = 3_600_000;
    const at = (number: number, ageMs: number): Node => ({
      kind: "issue", number, title: `t${number}`, state: "needs", updatedAt: NOW - ageMs, author: null, agent: null, agentLive: false, commenters: [], children: [],
    });
    const snap: RepoSnapshot = { version: 1, repo: "acme/x", source: "data.json", fetchedAt: NOW, roots: [at(1, 24 * H), at(2, 24 * H + 1)] };
    await mount(source({ "acme/x": { snapshot: snap } }));
    const age = (n: number) => row(`acme/x#issue${n}`)!.querySelector(".ag")!;
    expect(age(1).classList.contains("old")).toBe(false);
    expect(age(2).classList.contains("old")).toBe(true);
    await click(row("acme/x#issue2"));
    expect(compact(details("acme/x#issue2")!.querySelector(".old"))).toBe("Updated 1d ago");
  });
});

describe("keyboard", () => {
  it("j/k move the selection, Enter opens and closes the selected row", async () => {
    await mount(demo());
    await key("j");
    expect(host.querySelector(".selected")!.getAttribute("data-key")).toBe("repo:acme/api-gateway-service");
    await key("j");
    await key("Enter");
    expect(details("acme/api-gateway-service#issue9")).not.toBeNull();
    await key("Enter");
    expect(details("acme/api-gateway-service#issue9")).toBeNull();
  });

  it("h and l collapse and expand the selected branch", async () => {
    await mount(demo());
    await click(host.querySelector('.rh[data-key="repo:acme/widgets"]'));
    expect(row("acme/widgets#issue1")).toBeNull();
    for (let i = 0; i < 4; i++) await key("j");
    expect(host.querySelector(".selected")!.getAttribute("data-key")).toBe("repo:acme/widgets");
    await key("l");
    expect(row("acme/widgets#issue1")).not.toBeNull();
    await key("h");
    expect(row("acme/widgets#issue1")).toBeNull();
  });

  it("/ focuses search and typing there does not trigger shortcuts", async () => {
    await mount(demo());
    await key("/");
    const input = host.querySelector<HTMLInputElement>('input[name="q"]')!;
    expect(document.activeElement).toBe(input);
    await key("t", input);
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it("t cycles the theme and remembers it", async () => {
    await mount(demo());
    await key("t");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("hub.theme")).toBe("dark");
    await key("t");
    expect(document.documentElement.dataset.theme).toBe("light");
    await key("t");
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(localStorage.getItem("hub.theme")).toBeNull();
  });

  it("? opens help and Esc closes it", async () => {
    await mount(demo());
    await key("?");
    expect(host.querySelector('[role="dialog"][aria-label="Keyboard shortcuts"]')).not.toBeNull();
    await key("Escape");
    expect(host.querySelector('[role="dialog"]')).toBeNull();
  });
});

describe("header and loading", () => {
  const upd = () => compact(host.querySelector("header .upd"));

  it("shows when the data was last updated", async () => {
    await mount(demo({ lastSyncAt: NOW - 3 * 60_000 }));
    expect(upd()).toBe("Last updated 3m ago");
  });

  it("names the repositories the sync has stopped checking, and only those", async () => {
    const [a, b] = demoSnapshots(NOW);
    await mount(source({ [a.repo]: { snapshot: a }, [b.repo]: { snapshot: b, checkedAt: NOW - 3 * 3_600_000 } }, { lastSyncAt: NOW - 3 * 3_600_000 }));
    expect(upd()).toBe("Last updated 3h ago");
    const warn = host.querySelector<HTMLElement>("header .stale")!;
    expect(compact(warn)).toBe("⚠ 1 not synced");
    expect(warn.getAttribute("aria-label")).toContain(b.repo);
    expect(warn.getAttribute("aria-label")).not.toContain(a.repo);
    await click(warn);
    const li = (repo: string) => [...host.querySelectorAll(".repo-list li")].find((x) => text(x).includes(repo))!;
    expect(text(li(b.repo))).toContain("Not synced: last checked 3h ago");
    expect(li(b.repo).getAttribute("data-status")).toBe("stale");
    expect(li(a.repo).getAttribute("data-status")).toBe("ok");
  });

  it("does not flag a repository the sync checked within the usual interval", async () => {
    const [a] = demoSnapshots(NOW);
    await mount(source({ [a.repo]: { snapshot: a, checkedAt: NOW - 60 * 60_000 } }));
    expect(host.querySelector("header .stale")).toBeNull();
  });

  it("waits as long as the Worker says one round over all repositories takes", async () => {
    const [a] = demoSnapshots(NOW);
    await mount(source({ [a.repo]: { snapshot: a, checkedAt: NOW - 3 * 3_600_000 } }, { staleAfterMs: 4 * 3_600_000 }));
    expect(host.querySelector("header .stale")).toBeNull();
  });

  it("shows progress while refreshing, and keeps the cached rows on screen", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toBe("Updating 3/7");
    expect(row("acme/widgets#issue2")).not.toBeNull();
    expect(host.querySelector(".skeleton, .empty")).toBeNull();
  });

  it("puts the bell between the update status and the theme button, and fetch status in the menu only", async () => {
    await mount(demo());
    expect(host.querySelector("header .fail-badge, .repo-list")).toBeNull();
    expect([...host.querySelectorAll("header button")].map((b) => b.getAttribute("aria-label") ?? b.textContent)).toEqual(["Notifications, 0 unread", "Theme: Auto", "New Issue", "Menu"]);
  });

  it("without a cache, shows only a skeleton and the progress", async () => {
    await mount(source({}, { refreshing: true, progress: { done: 1, total: 4 } }));
    expect(compact(host.querySelector(".skeleton"))).toContain("Loading 1/4");
    expect(host.querySelector(".hero, .list, .cards")).toBeNull();
  });
});

describe("fetch failures", () => {
  const failing = (n: number) => {
    const snaps = demoSnapshots(NOW);
    const repos = Object.fromEntries(snaps.map((s, i) => [s.repo, i < n ? { snapshot: s, lastSuccessAt: NOW - 3 * 60_000, lastError: "boom" } : { snapshot: s }]));
    return source(repos, { failed: snaps.slice(0, n).map((s) => s.repo) });
  };

  it("shows the previous data with its age, and details in the menu's fetch status", async () => {
    await mount(failing(1));
    expect(compact(host.querySelector('.rh[data-key="repo:acme/widgets"]'))).toContain("Showing data from 3m ago");
    expect(host.querySelector(".banner")).toBeNull();
    await menuItem("Fetch status (1 failed)");
    const li = [...host.querySelectorAll(".repo-list li")].find((x) => text(x).includes("acme/widgets"))!;
    expect(li.getAttribute("data-status")).toBe("failed");
    expect(text(li)).toContain("showing data from 3m ago");
  });

  it("the menu shows no failure count when everything was fetched", async () => {
    await mount(demo());
    await click(host.querySelector('button[aria-label="Menu"]'));
    expect([...host.querySelectorAll("[role=menuitem]")].map((x) => text(x))).toEqual(["Refresh now", "Fetch status", "Keyboard shortcuts"].concat(["Log out"]));
  });
});

describe("auth and empty states", () => {
  it("signed out shows the connect button; re-auth shows a banner and keeps the data", async () => {
    const a = auth("signed-out");
    await mount(demo(), a);
    await click(host.querySelector("button.primary"));
    expect(a.login).toHaveBeenCalled();
    expect(host.querySelector(".list")).toBeNull();

    render(null, host);
    await mount(demo(), auth("reauth-required"));
    expect(text(host.querySelector(".banner.warn"))).toContain("Sign in again");
    expect(rows().length).toBeGreaterThan(0);
  });

  it("a failed list request shows its reason, and does not pretend there is nothing installed", async () => {
    await mount(source({}, { lastError: "HTTP 502" }));
    expect(text(host.querySelector(".banner.warn"))).toContain("HTTP 502");
    expect(text(host.querySelector("main"))).not.toContain("Install the GitHub App");
  });

  it("a failed list request keeps the rows already on screen", async () => {
    await mount(demo({ lastError: "HTTP 502" }));
    expect(text(host.querySelector(".banner.warn"))).toContain("HTTP 502");
    expect(rowKeys().length).toBeGreaterThan(0);
  });

  it("says so when the filters match nothing", async () => {
    history.replaceState(null, "", "/#q=zzzz");
    await mount(demo());
    expect(text(host.querySelector(".empty"))).toBe("Nothing matches the current filters.");
  });
});

describe("English only", () => {
  const JA = /[\u3040-\u30ff\u3400-\u9fff]/;
  it("no Japanese in the rendered screens", async () => {
    await mount(demo({ failed: ["acme/widgets"] }));
    await click(row("acme/widgets#issue2"));
    expect(host.textContent).not.toMatch(JA);
    await key("Escape");
    for (const item of ["Fetch status", "Keyboard shortcuts"]) {
      await menuItem(item);
      expect(host.textContent).not.toMatch(JA);
      await key("Escape");
    }
    await click(button("Card"));
    expect(host.textContent).not.toMatch(JA);
    render(null, host);
    await mount(source({}));
    expect(host.textContent).not.toMatch(JA);
    render(null, host);
    await mount(demo(), auth("signed-out"));
    expect(host.textContent).not.toMatch(JA);
  });
});

describe("safe rendering", () => {
  const evil = (s: string): Node => ({
    kind: "issue", number: 1, title: s, state: "needs", updatedAt: NOW - 1000, author: s, agent: s, agentLive: false, commenters: [s], children: [
      { kind: "pr", number: 2, title: s, state: "needs", updatedAt: NOW - 1000, author: s, agent: s, agentLive: false, commenters: [], children: [] },
    ],
  });
  it("<script> and javascript: in input only ever become text", async () => {
    const payload = '<script>window.__pwn=1</script><img src=x onerror="window.__pwn=1">javascript:alert(1)';
    const snap: RepoSnapshot = { version: 1, repo: "acme/x", source: "data.json", fetchedAt: NOW, roots: [evil(payload)] };
    await mount(source({ "acme/x": { snapshot: snap } }));
    await click(row("acme/x#issue1"));
    expect(host.querySelector("script, img, iframe, object, embed")).toBeNull();
    for (const el of host.querySelectorAll("*")) {
      for (const attr of el.getAttributeNames()) expect(attr.startsWith("on")).toBe(false);
    }
    for (const a of host.querySelectorAll("a")) expect(a.getAttribute("href")).toMatch(/^https:\/\/github\.com\//);
    expect(host.textContent).toContain("<script>window.__pwn=1</script>");
    expect((window as any).__pwn).toBeUndefined();
  });
});

describe("adding and changing repositories", () => {
  const INSTALL = "https://github.com/apps/atomaton-hub/installations/new";
  const mountWith = async (src: StoreSource, installUrl: string | null = INSTALL) => {
    await act(() => {
      render(<App source={src} auth={auth()} clock={() => NOW} openUrl={() => {}} loadInstallUrl={() => Promise.resolve(installUrl)} />, host);
    });
  };

  it("the empty panel does not tell a new user to wait 30 minutes", async () => {
    await mountWith(source({}));
    expect(compact(host)).toContain("No repositories to show");
    expect(compact(host)).not.toContain("30 minutes");
  });

  it("the link lives in the menu and opens installUrl in a new tab; it is absent when unset", async () => {
    await mountWith(demo());
    await click(host.querySelector('button[aria-label="Menu"]'));
    const l = host.querySelector<HTMLAnchorElement>("header a.install-link")!;
    expect(l.getAttribute("href")).toBe(INSTALL);
    expect(l.target).toBe("_blank");
    expect(l.rel).toBe("noopener noreferrer");
    render(null, host);
    await mountWith(demo(), null);
    await click(host.querySelector('button[aria-label="Menu"]'));
    expect(host.querySelector("a.install-link")).toBeNull();
  });

  it("with zero repositories it points to the installation", async () => {
    await mountWith(source({}));
    expect(text(host.querySelector("main"))).toContain("Install the GitHub App");
    const a = [...host.querySelectorAll<HTMLAnchorElement>("main a")].find((x) => x.getAttribute("href") === INSTALL);
    expect(a).toBeTruthy();
  });
});

describe("New Issue", () => {
  const repos = ["acme/api-gateway-service", "acme/legacy", "acme/widgets"];
  const topButton = () => [...host.querySelectorAll<HTMLElement>("header button")].find((b) => compact(b) === "New Issue") ?? null;
  const picker = () => host.querySelector('[role="dialog"][aria-label="New Issue"]');
  const choices = () => [...picker()!.querySelectorAll<HTMLElement>("li button")];
  const repoLink = (repo: string) => host.querySelector<HTMLAnchorElement>(`a[aria-label="New Issue in ${repo}"]`);
  const expectNewTabTo = (a: HTMLAnchorElement | null, repo: string) => {
    expect(a?.getAttribute("href")).toBe(`https://github.com/${repo}/issues/new`);
    expect(a?.target).toBe("_blank");
    expect(a?.rel).toContain("noopener");
  };

  it("the top-right button opens a list of repositories; picking one opens its new-issue page and closes", async () => {
    const opened: string[] = [];
    await mount(demo(), auth(), (u) => opened.push(u));
    await click(topButton());
    expect(choices().map(compact)).toEqual(repos);
    expect(opened).toEqual([]);
    await click(choices()[2]);
    expect(opened).toEqual(["https://github.com/acme/widgets/issues/new"]);
    expect(picker()).toBeNull();
  });

  it("the picked page opens in a new tab", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    await act(() => void render(<App source={demo()} auth={auth()} clock={() => NOW} />, host));
    await click(topButton());
    await click(choices()[0]);
    expect(open).toHaveBeenCalledWith("https://github.com/acme/api-gateway-service/issues/new", "_blank", "noopener,noreferrer");
    open.mockRestore();
  });

  it("Esc closes the list without opening anything", async () => {
    const opened: string[] = [];
    await mount(demo(), auth(), (u) => opened.push(u));
    await click(topButton());
    await key("Escape");
    expect(picker()).toBeNull();
    expect(opened).toEqual([]);
  });

  it("with no repositories, shows an empty list and opens nothing", async () => {
    const opened: string[] = [];
    await mount(source({}), auth(), (u) => opened.push(u), false);
    await click(topButton());
    expect(picker()).not.toBeNull();
    expect(choices()).toEqual([]);
    expect(text(picker())).toContain("No repositories");
    expect(opened).toEqual([]);
  });

  it("each list heading links straight to the new-issue page, without opening or collapsing anything", async () => {
    await mount(demo());
    for (const repo of repos) expectNewTabTo(repoLink(repo), repo);
    const before = rowKeys();
    await click(repoLink("acme/legacy"));
    await click(repoLink("acme/widgets"));
    expect(rowKeys()).toEqual(before);
    expect(picker()).toBeNull();
    expect(dialog()).toBeNull();
  });

  it("each card header has the same link, including a card with nothing that needs you", async () => {
    localStorage.setItem("hub.view", "card");
    await mount(demo());
    for (const repo of repos) expectNewTabTo(repoLink(repo), repo);
    await click(repoLink("acme/widgets"));
    expect(picker()).toBeNull();
    expect(dialog()).toBeNull();
  });
});

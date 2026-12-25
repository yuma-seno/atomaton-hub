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

async function mount(src: StoreSource, a: AuthPort = auth(), openUrl: (u: string) => void = () => {}) {
  await act(() => {
    render(<App source={src} auth={a} clock={() => NOW} openUrl={openUrl} />, host);
  });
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
const nav = () => host.querySelector('nav[aria-label="Repositories"]');
const navItems = () => [...nav()!.querySelectorAll<HTMLElement>("button")];
const navItem = (name: string) => navItems().find((b) => compact(b).startsWith(name)) ?? null;
const cardNames = () => [...host.querySelectorAll(".card")].map((c) => c.getAttribute("aria-label"));
const head = (repo: string) => host.querySelector(`.rh[data-key="repo:${repo}"]`);
const chips = (group: string) => [...host.querySelectorAll<HTMLElement>(`[aria-label="${group}"] button`)];
// 完全一致を先に見る。前方一致だけだと「Issues」が「Issues & PRs」に当たる。
const chip = (group: string, label: string) => chips(group).find((b) => compact(b) === label) ?? chips(group).find((b) => compact(b).startsWith(label)) ?? null;
const pressed = (group: string) => chips(group).filter((b) => b.getAttribute("aria-pressed") === "true").map(compact);
const faded = () => rows().filter((r) => r.classList.contains("faded")).map((r) => r.getAttribute("data-key"));
const toggleBranch = (k: string) => click(row(k)!.querySelector(".cv"));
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

describe("repository navigation", () => {
  it("lists All first and then each repository, with how many items need you", async () => {
    await mount(demo());
    expect(compact(nav())).toContain("Repositories (3)");
    const items = navItems().map(compact);
    expect(items[0]).toMatch(/^All ?Needs you 3$/);
    expect(items[1]).toMatch(/^api-gateway-service ?Needs you 1$/);
    expect(items[2]).toMatch(/^widgets ?Needs you 2$/);
    expect(items[3]).toBe("legacy");
  });

  it("counts from all rows, whatever the filters show", async () => {
    await mount(demo());
    await click(chip("Status", "Done"));
    expect(navItem("All")!.textContent).toContain("Needs you 3");
    expect(navItem("widgets")!.textContent).toContain("Needs you 2");
  });

  it("picking a repository shows only its card, keeps the choice in the URL, and All brings the rest back", async () => {
    await mount(demo());
    expect(navItem("All")!.getAttribute("aria-current")).toBe("true");
    await click(navItem("widgets"));
    expect(cardNames()).toEqual(["acme/widgets"]);
    expect(navItem("widgets")!.getAttribute("aria-current")).toBe("true");
    expect(navItem("All")!.getAttribute("aria-current")).toBeNull();
    expect(decodeURIComponent(location.hash)).toBe("#repo=acme/widgets");
    render(null, host);
    await mount(demo());
    expect(cardNames()).toEqual(["acme/widgets"]);
    await click(navItem("All"));
    expect(cardNames()).toEqual(["acme/api-gateway-service", "acme/widgets", "acme/legacy"]);
    expect(location.hash).toBe("");
  });

  it("opens the picked card even when nothing in it needs you, without unfolding the rows inside like a filter does", async () => {
    await mount(demo());
    await click(navItem("legacy"));
    expect(row("acme/legacy#issue7")).not.toBeNull();
    await click(navItem("widgets"));
    expect(row("acme/widgets#issue5")).not.toBeNull();
    expect(row("acme/widgets#pr21")).toBeNull();
  });

  it("picking a repository with no Issues still shows its card and + Issue, unless a condition is on", async () => {
    const empty: RepoSnapshot = { version: 1, repo: "acme/empty", source: "data.json", fetchedAt: NOW, roots: [] };
    await mount(source({ "acme/empty": { snapshot: empty } }));
    await click(navItem("empty"));
    expect(cardNames()).toEqual(["acme/empty"]);
    expect(head("acme/empty")!.querySelector("a")!.getAttribute("href")).toBe("https://github.com/acme/empty/issues/new");
    await click(chip("Filters", "Hide done"));
    expect(cardNames()).toEqual([]);
  });

  it("on a narrow screen it opens from the header button, names the current choice, and closes on a pick or Esc", async () => {
    await mount(demo());
    const opener = () => host.querySelector<HTMLElement>('header button[aria-label="Repositories"]')!;
    const where = () => compact(host.querySelector("header .where"));
    expect(opener().getAttribute("aria-expanded")).toBe("false");
    expect(where()).toBe("All");
    await click(opener());
    expect(opener().getAttribute("aria-expanded")).toBe("true");
    await click(navItem("widgets"));
    expect(opener().getAttribute("aria-expanded")).toBe("false");
    expect(where()).toBe("widgets");
    await click(opener());
    await key("Escape");
    expect(opener().getAttribute("aria-expanded")).toBe("false");
    expect(where()).toBe("widgets");
  });
});

describe("repository cards", () => {
  it("one card per repository, open when something needs you and folded otherwise", async () => {
    await mount(demo());
    expect(cardNames()).toEqual(["acme/api-gateway-service", "acme/widgets", "acme/legacy"]);
    expect(row("acme/widgets#issue1")).not.toBeNull();
    expect(row("acme/legacy#issue7")).toBeNull();
  });

  it("the heading shows what needs you, what is running, and the number of rows", async () => {
    await mount(demo());
    const w = head("acme/widgets")!;
    expect(compact(w.querySelector(".pls"))).toMatch(/^Needs you 2 ?In progress 2$/);
    expect(compact(w.querySelector(".cnt"))).toBe("8 items");
    expect(compact(head("acme/legacy")!.querySelector(".cnt"))).toBe("1 item");
  });

  it.each([
    ["Status", "Needs you"],
    ["Status", "In progress"],
    ["Status", "Done"],
    ["Type", "PRs"],
    ["Filters", "Hide done"],
  ])("while filtering by %s %s, each heading counts the rows its card shows", async (group, label) => {
    await mount(demo());
    await click(chip(group, label));
    const cards = [...host.querySelectorAll(".card")];
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      const shown = card.querySelectorAll(".row");
      expect(compact(card.querySelector(".cnt"))).toBe(`${shown.length} ${shown.length === 1 ? "item" : "items"}`);
      for (const [word, state] of [["Needs you", "needs"], ["In progress", "running"]]) {
        const n = card.querySelectorAll(`.row.${state}`).length;
        const pill = [...card.querySelectorAll(".pl")].map(compact).find((t) => t.startsWith(word));
        expect(pill).toBe(n ? `${word} ${n}` : undefined);
      }
    }
  });

  it("while filtering, folding rows away lowers the heading's count, and clearing restores the totals", async () => {
    await mount(demo());
    const cnt = () => compact(head("acme/widgets")!.querySelector(".cnt"));
    await click(chip("Status", "Needs you"));
    expect(cnt()).toBe("3 items");
    await click(row("acme/widgets#issue1")!.querySelector(".cv"));
    expect(cnt()).toBe("1 item");
    await click(chip("Status", "All"));
    expect(cnt()).toBe("8 items");
  });

  it("the triangle folds and unfolds a card, also while a filter is on", async () => {
    await mount(demo());
    const chevron = () => head("acme/widgets")!.querySelector(".cv");
    await click(chevron());
    expect(row("acme/widgets#issue1")).toBeNull();
    await click(chevron());
    expect(row("acme/widgets#issue1")).not.toBeNull();
    await click(chip("Status", "Needs you"));
    await click(chevron());
    expect(row("acme/widgets#issue1")).toBeNull();
  });

  it("the heading ends with an + Issue link to GitHub", async () => {
    await mount(demo());
    for (const repo of ["acme/api-gateway-service", "acme/widgets", "acme/legacy"]) {
      const link = head(repo)!.lastElementChild!;
      expect(compact(link)).toBe("+ Issue");
      expect(link.getAttribute("href")).toBe(`https://github.com/${repo}/issues/new`);
    }
  });
});

describe("filters", () => {
  it("starts on All, with a count on each status taken from the rows", async () => {
    await mount(demo());
    expect(chips("Status").map(compact)).toEqual(["All 11", "Needs you 3", "In progress 3", "Open 2", "Done 3"]);
    expect(pressed("Status")).toEqual(["All 11"]);
    expect(chips("Type").map(compact)).toEqual(["Issues & PRs", "Issues", "PRs"]);
    expect(pressed("Type")).toEqual(["Issues & PRs"]);
    expect(chip("Filters", "Hide done")!.getAttribute("aria-pressed")).toBe("false");
  });

  it("the status filter keeps matching rows and shows their parents faded", async () => {
    await mount(demo());
    await click(chip("Status", "In progress"));
    expect(rowKeys()).toEqual(["acme/api-gateway-service#issue12", "acme/widgets#issue1", "acme/widgets#issue3", "acme/widgets#issue4"]);
    expect(faded()).toEqual(["acme/widgets#issue1"]);
    await click(button("Clear"));
    expect(faded()).toEqual([]);
  });

  it("PRs shows every PR, unfolding the parents that hid them", async () => {
    await mount(demo());
    await click(chip("Type", "PRs"));
    expect(rowKeys()).toEqual(["acme/widgets#issue1", "acme/widgets#issue2", "acme/widgets#pr20", "acme/widgets#issue5", "acme/widgets#pr21"]);
    expect(faded()).toEqual(["acme/widgets#issue1", "acme/widgets#issue2", "acme/widgets#issue5"]);
  });

  it("Issues leaves out PRs and unfolds the rest", async () => {
    await mount(demo());
    await click(chip("Type", "Issues"));
    expect(rows().filter((r) => r.classList.contains("pr-row"))).toEqual([]);
    expect(row("acme/legacy#issue7")).not.toBeNull();
  });

  it("Hide done removes finished rows, unfolds the rest, and toggles back", async () => {
    await mount(demo());
    await click(chip("Filters", "Hide done"));
    expect(row("acme/widgets#issue5")).toBeNull();
    expect(row("acme/widgets#issue4")).not.toBeNull();
    expect(row("acme/widgets#issue40")).not.toBeNull();
    expect(cardNames()).toEqual(["acme/api-gateway-service", "acme/widgets"]);
    await click(chip("Filters", "Hide done"));
    expect(cardNames()).toContain("acme/legacy");
  });

  it("Clear and Esc reset the type and Hide done too", async () => {
    await mount(demo());
    for (const reset of [() => click(button("Clear")), () => key("Escape")]) {
      await click(chip("Type", "PRs"));
      await click(chip("Filters", "Hide done"));
      await reset();
      expect(pressed("Type")).toEqual(["Issues & PRs"]);
      expect(chip("Filters", "Hide done")!.getAttribute("aria-pressed")).toBe("false");
    }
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
});

describe("tree", () => {
  it("marks each row's state with a word and an icon", async () => {
    await mount(demo());
    expect(text(row("acme/widgets#issue2")!.querySelector(".st"))).toBe("Needs you");
    expect(row("acme/widgets#issue2")!.querySelector("svg")).not.toBeNull();
  });

  it("opens only the branches that contain needs; the rest are folded with a summary", async () => {
    await mount(demo());
    expect(row("acme/widgets#pr21")).toBeNull();
    expect(compact(row("acme/widgets#issue5")!.querySelector(".nt"))).toBe("1 PR");
    expect(row("acme/widgets#pr20")).not.toBeNull();
  });

  it("a parent says how many of its sub-issues are done, open or folded", async () => {
    await mount(demo());
    expect(compact(row("acme/widgets#issue1")!.querySelector(".nt"))).toContain("1/4 done");
    await toggleBranch("acme/widgets#issue1");
    expect(row("acme/widgets#issue2")).toBeNull();
    expect(compact(row("acme/widgets#issue1")!.querySelector(".nt"))).toContain("1/4 done");
    expect(dialog()).toBeNull();
    await toggleBranch("acme/widgets#issue1");
    expect(row("acme/widgets#issue2")).not.toBeNull();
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

  it("a PR row carries its PR label after the title", async () => {
    await mount(demo());
    const pr = row("acme/widgets#pr20")!;
    const order = pr.querySelector(".t")!.compareDocumentPosition(pr.querySelector(".prt")!);
    expect(order).toBe(window.Node.DOCUMENT_POSITION_FOLLOWING);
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

describe("opening and closing", () => {
  it("what you opened or closed by hand survives a refresh swap", async () => {
    const snaps = demoSnapshots(NOW);
    const build = (fetchedAt: number) => source(Object.fromEntries(snaps.map((s) => [s.repo, { snapshot: { ...s, fetchedAt } }])));
    let current = build(NOW);
    const listeners = new Set<() => void>();
    const src: StoreSource = { subscribe: (l) => (listeners.add(l), () => listeners.delete(l)), getState: () => current.getState(), refreshNow: vi.fn() };
    await mount(src);
    await toggleBranch("acme/widgets#issue5");
    await click(row("acme/widgets#issue5")!.querySelector(".prb"));
    await toggleBranch("acme/widgets#issue1");
    current = build(NOW + 1);
    await act(() => listeners.forEach((l) => l()));
    expect(row("acme/widgets#issue2")).toBeNull();
    await toggleBranch("acme/widgets#issue1");
    expect(row("acme/widgets#pr21")).not.toBeNull();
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

describe("row accordion", () => {
  it("clicking a row opens its details in place, without a dialog, and clicking again closes them", async () => {
    await mount(demo());
    await toggleBranch("acme/widgets#issue1");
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
    await toggleBranch("acme/widgets#issue1");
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
    expect(compact(row("acme/widgets#issue2"))).toMatch(/^#2Child waiting for a decision/);
    expect(compact(row("acme/widgets#pr20"))).toMatch(/^#20Fix for 2/);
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

  it("the theme can also be changed from the menu", async () => {
    await mount(demo());
    await menuItem("Theme: Auto");
    expect(document.documentElement.dataset.theme).toBe("dark");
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

  it("while the saved list is shown, says when it was saved and that it is being checked", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toMatch(/^Saved \d{1,2}:\d{2} · checking for updates$/);
    expect(row("acme/widgets#issue2")).not.toBeNull();
    expect(host.querySelector(".skeleton, .empty")).toBeNull();
  });

  it("shows progress while refreshing", async () => {
    await mount(demo({ refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toBe("Updating 3/7");
  });

  it("keeps only the repository list, bell, New Issue and menu buttons, with fetch status in the menu only", async () => {
    await mount(demo());
    expect(host.querySelector("header .fail-badge, .repo-list")).toBeNull();
    expect([...host.querySelectorAll("header button")].map((b) => b.getAttribute("aria-label") ?? b.textContent)).toEqual(["Repositories", "Notifications, 0 unread", "New Issue", "Menu"]);
  });

  it("without a cache, shows only a skeleton and the progress", async () => {
    await mount(source({}, { refreshing: true, progress: { done: 1, total: 4 } }));
    expect(compact(host.querySelector(".skeleton"))).toContain("Loading 1/4");
    expect(nav()).toBeNull();
    expect(host.querySelector(".card")).toBeNull();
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
    expect([...host.querySelectorAll("[role=menuitem]")].map((x) => text(x))).toEqual(["Refresh now", "Fetch status", "Theme: Auto", "Keyboard shortcuts"].concat(["Log out"]));
  });
});

describe("auth and empty states", () => {
  it("signed out shows the connect button; re-auth shows a banner and keeps the data", async () => {
    const a = auth("signed-out");
    await mount(demo(), a);
    await click(host.querySelector("button.primary"));
    expect(a.login).toHaveBeenCalled();
    expect(nav()).toBeNull();
    expect(host.querySelector(".card")).toBeNull();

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
    await click(navItem("widgets"));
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
    await mount(source({}), auth(), (u) => opened.push(u));
    await click(topButton());
    expect(picker()).not.toBeNull();
    expect(choices()).toEqual([]);
    expect(text(picker())).toContain("No repositories");
    expect(opened).toEqual([]);
  });

  it("each card heading links straight to the new-issue page, without opening or collapsing anything", async () => {
    await mount(demo());
    for (const repo of repos) expectNewTabTo(repoLink(repo), repo);
    const before = rowKeys();
    await click(repoLink("acme/legacy"));
    await click(repoLink("acme/widgets"));
    expect(rowKeys()).toEqual(before);
    expect(picker()).toBeNull();
    expect(dialog()).toBeNull();
  });

});

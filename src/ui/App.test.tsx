// @vitest-environment jsdom
// ツリーの画面: タブでの区切り、木の行、検索、キー操作、ヘッダー、失敗の表示。
import { render } from "preact";
import { act } from "preact/test-utils";
import { describe, expect, it, vi } from "vitest";
import type { Node } from "../model/types";
import { App } from "./App";
import {
  NOW, auth, button, click, compact, currentTab, demo, host, key, mount, node, only, query, repoItem, repoItemLabels,
  repoLine, repoLines, row, rowKeys, rows, search, searchBox, settingsLink, sidebar, source, tab, tabLabels, useScreen,
} from "./fixtures/screen";
import { demoSnapshots } from "./fixtures/demo";
import type { StoreSource } from "./source";

useScreen();

const API = "acme/api-gateway-service";
const W = "acme/widgets";
const ACTIVE_ROWS = [
  `${API}#issue9`, `${API}#issue12`,
  `${W}#issue1`, `${W}#issue2`, `${W}#pr20`, `${W}#issue3`, `${W}#issue4`,
  `${W}#issue40`,
];
const toggle = (k: string, label: "Expand" | "Collapse") => click(button(label, row(k)!));
const more = (n: number) => button(`+ ${n} more in this tree`);

describe("tabs", () => {
  it("counts trees, not rows, and starts on Active", async () => {
    await mount();
    expect(tabLabels()).toEqual(["Active 4", "Needs you 2", "In progress 2", "Done 1", "All 5"]);
    expect(currentTab()).toEqual(["Active"]);
  });

  it("Active shows every tree that still has something to do, with its finished rows folded away", async () => {
    await mount();
    expect(rowKeys()).toEqual(ACTIVE_ROWS);
    expect(more(1)).not.toBeNull();
  });

  it("Active folds the finished PRs and Issues under one parent into one line that opens them", async () => {
    await mount(only([node("issue", 1, "open", [node("issue", 3, "done"), node("issue", 5, "needs"), node("pr", 2, "done"), node("pr", 4, "open")])]));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr4", "acme/x#issue5"]);
    await click(more(2));
    // 開いた後の並びは畳む前と同じ規則（未完了が先）。
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr4", "acme/x#pr2", "acme/x#issue5", "acme/x#issue3"]);
  });

  it("Active opens an unfinished Issue whose children are all done, showing only the folded line", async () => {
    await mount(only([node("issue", 1, "open", [node("pr", 2, "done"), node("pr", 3, "done")])]));
    expect(rowKeys()).toEqual(["acme/x#issue1"]);
    await click(more(2));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr2", "acme/x#pr3"]);
  });

  it("Active keeps a finished row that leads to an unfinished one", async () => {
    await mount(only([node("issue", 1, "open", [node("issue", 2, "done", [node("issue", 3, "open"), node("issue", 4, "done")])])]));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#issue2", "acme/x#issue3"]);
    expect(more(1)).not.toBeNull();
  });

  it("All shows the finished rows of an unfinished tree without folding", async () => {
    await mount(only([node("issue", 1, "open", [node("issue", 2, "done"), node("pr", 3, "done")])]));
    await click(tab("All"));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr3", "acme/x#issue2"]);
    expect(more(2)).toBeNull();
  });

  it("Done holds only the trees that are all done, and All holds every tree", async () => {
    await mount();
    await click(tab("Done"));
    expect(rowKeys()).toEqual(["acme/legacy#issue7"]);
    await click(tab("All"));
    expect(rowKeys()).toEqual([
      `${API}#issue9`, `${API}#issue12`,
      `${W}#issue1`, `${W}#issue2`, `${W}#pr20`, `${W}#issue3`, `${W}#issue4`, `${W}#issue5`, `${W}#pr21`,
      `${W}#issue40`, "acme/legacy#issue7",
    ]);
  });

  it("a tree that is all done starts closed and can be opened; nothing inside it is removed", async () => {
    await mount(only([node("issue", 1, "done", [node("issue", 2, "done"), node("pr", 3, "done")])]));
    expect(rowKeys()).toEqual([]);
    expect(compact(host.querySelector("main"))).toContain("No trees here.");
    await click(tab("Done"));
    expect(rowKeys()).toEqual(["acme/x#issue1"]);
    await toggle("acme/x#issue1", "Expand");
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr3", "acme/x#issue2"]);
  });

  it("Needs you opens the way to the rows that need you and folds the other branches into one line", async () => {
    await mount();
    await click(tab("Needs you"));
    expect(rowKeys()).toEqual([`${API}#issue9`, `${W}#issue1`, `${W}#issue2`, `${W}#pr20`]);
    await click(more(3));
    expect(rowKeys()).toEqual([`${API}#issue9`, `${W}#issue1`, `${W}#issue2`, `${W}#pr20`, `${W}#issue3`, `${W}#issue4`, `${W}#issue5`]);
    expect(more(3)).toBeNull();
  });

  it("In progress does the same for the rows that are running", async () => {
    await mount();
    await click(tab("In progress"));
    expect(rowKeys()).toEqual([`${API}#issue12`, `${W}#issue1`, `${W}#issue3`, `${W}#issue4`]);
    expect(more(2)).not.toBeNull();
  });

  it("a state on a PR alone puts its tree in that state's tab", async () => {
    await mount(only([node("issue", 1, "open", [node("pr", 2, "needs")])]));
    expect(tabLabels()).toContain("Needs you 1");
    await click(tab("Needs you"));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr2"]);
  });

  it("says so when a tab holds nothing", async () => {
    await mount(only([node("issue", 1, "open")]));
    await click(tab("Needs you"));
    expect(rows()).toEqual([]);
    expect(compact(host.querySelector("main"))).toContain("No trees here.");
  });
});

describe("repositories", () => {
  it("the sidebar counts the trees that need you, whatever the tab and search show", async () => {
    await mount();
    const counted = ["All 2", "api-gateway-service 1", "widgets 1", "legacy"];
    expect(repoItemLabels()).toEqual(counted);
    await click(tab("Done"));
    await search("zzzz");
    expect(repoItemLabels()).toEqual(counted);
  });

  it("picking a repository keeps the tab and counts only its trees", async () => {
    await mount();
    await click(tab("Needs you"));
    await click(repoItem("widgets"));
    expect(currentTab()).toEqual(["Needs you"]);
    expect(repoLines()).toEqual([W]);
    expect(tabLabels()).toEqual(["Active 2", "Needs you 1", "In progress 1", "Done 0", "All 2"]);
    await click(repoItem("All"));
    expect(repoLines()).toEqual([API, W]);
  });

  it("each repository is one line with its full name and a link to a new issue", async () => {
    await mount();
    expect(repoLines()).toEqual([API, W]);
    expect(compact(repoLine(W))).toContain(W);
    const link = button(`New Issue in ${W}`) as HTMLAnchorElement;
    expect(link.getAttribute("href")).toBe(`https://github.com/${W}/issues/new`);
    expect(link.target).toBe("_blank");
    expect(link.rel).toContain("noopener");
  });

  it("on a narrow screen the sidebar, Settings included, opens from the header and closes on a pick or Esc", async () => {
    await mount();
    const opener = () => host.querySelector<HTMLElement>('header button[aria-label="Repositories"]')!;
    expect(opener().getAttribute("aria-expanded")).toBe("false");
    await click(opener());
    expect(opener().getAttribute("aria-expanded")).toBe("true");
    expect(settingsLink()).toBeDefined();
    await click(repoItem("widgets"));
    expect(opener().getAttribute("aria-expanded")).toBe("false");
    await click(opener());
    await key("Escape");
    expect(opener().getAttribute("aria-expanded")).toBe("false");
  });
});

describe("In progress", () => {
  const X = (kind: "issue" | "pr", n: number) => `acme/x#${kind}${n}`;
  const inProgress = async (roots: Node[]) => {
    await mount(only(roots));
    await click(tab("In progress"));
  };
  const dimmed = () => rows().filter((r) => r.classList.contains("dimmed")).map((r) => r.getAttribute("data-key"));

  it("leaves out a parent that is only waiting for children which are not working", async () => {
    await inProgress([
      node("issue", 1, "running", [node("issue", 2, "needs")]),
      node("issue", 3, "running", [node("issue", 4, "open")]),
      node("issue", 5, "running", [node("pr", 6, "open")]),
    ]);
    expect(rowKeys()).toEqual([]);
    expect(tabLabels()).toContain("In progress 0");
  });

  it("looks below the direct children for unfinished work", async () => {
    await inProgress([node("issue", 1, "running", [node("issue", 2, "done", [node("issue", 3, "open")])])]);
    expect(rowKeys()).toEqual([]);
    expect(tabLabels()).toContain("In progress 0");
  });

  it("opens the way down to a working row, dims the waiting parents and folds the other branches", async () => {
    await inProgress([
      node("issue", 1, "running", [node("issue", 2, "running", [node("issue", 3, "running"), node("issue", 4, "open")]), node("issue", 5, "needs")]),
    ]);
    expect(rowKeys()).toEqual([X("issue", 1), X("issue", 2), X("issue", 3)]);
    expect(dimmed()).toEqual([X("issue", 1), X("issue", 2)]);
    expect(button("+ 1 more in this tree")).not.toBeNull();
    expect(tabLabels()).toContain("In progress 1");
  });

  it("shows a running Issue whose child Issues and PRs are all done", async () => {
    await inProgress([node("issue", 1, "running", [node("pr", 2, "done"), node("issue", 3, "done", [node("pr", 4, "done")])])]);
    expect(rowKeys()).toEqual([X("issue", 1)]);
    expect(dimmed()).toEqual([]);
  });

  it("shows the way to a running PR", async () => {
    await inProgress([node("issue", 1, "running", [node("pr", 2, "running")])]);
    expect(rowKeys()).toEqual([X("issue", 1), X("pr", 2)]);
    expect(dimmed()).toEqual([X("issue", 1)]);
  });

  it("picks the same trees while searching", async () => {
    await inProgress([
      node("issue", 1, "running", [node("issue", 2, "open")]),
      node("issue", 3, "running"),
    ]);
    await search("acme");
    expect(rowKeys()).toEqual([X("issue", 3)]);
    expect(tabLabels()).toContain("In progress 1");
  });
});

describe("search", () => {
  it("shows only the trees of the current tab that match, and counts them", async () => {
    await mount();
    await search("threshold");
    expect(rowKeys()).toEqual([`${API}#issue9`]);
    expect(repoLines()).toEqual([API]);
    expect(tabLabels()).toEqual(["Active 1", "Needs you 1", "In progress 0", "Done 0", "All 1"]);
    expect(currentTab()).toEqual(["Active"]);
  });

  it("opens the way to the matching row and folds the rest", async () => {
    await mount();
    await search("#21");
    expect(rowKeys()).toEqual([`${W}#issue1`, `${W}#issue5`, `${W}#pr21`]);
    expect(more(3)).not.toBeNull();
  });

  it("matches the agent and the author too, and every word has to match", async () => {
    await mount();
    await search("carol threshold");
    expect(rowKeys()).toEqual([`${API}#issue9`]);
    await search("carol readme");
    expect(rows()).toEqual([]);
    await search("atomaton threshold");
    expect(rowKeys()).toEqual([`${API}#issue9`]);
    await search("api-gateway");
    expect(rowKeys()).toEqual([`${API}#issue9`, `${API}#issue12`]);
  });

  it("tells how many matching trees are outside the tab, and Show all goes there", async () => {
    await mount();
    await search("migration");
    expect(rows()).toEqual([]);
    expect(compact(host.querySelector("main"))).toMatch(/1 matching tree(s|\(s\))? outside this view/);
    await click(button("Show all"));
    expect(currentTab()).toEqual(["All"]);
    expect(rowKeys()).toEqual(["acme/legacy#issue7"]);
    expect(compact(host.querySelector("main"))).not.toContain("outside this view");
  });
});

describe("tree rows", () => {
  it("a PR is its own row under its Issue, above the child Issues, with the PR tag before the title", async () => {
    await mount(only([node("issue", 1, "open", [node("issue", 2, "needs"), node("pr", 3, "open")])]));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr3", "acme/x#issue2"]);
    const pr = row("acme/x#pr3")!;
    const tag = pr.querySelector(".prt")!;
    expect(compact(tag)).toBe("PR");
    expect(tag.compareDocumentPosition(pr.querySelector(".t")!)).toBe(window.Node.DOCUMENT_POSITION_FOLLOWING);
    expect(row("acme/x#issue2")!.querySelector(".prt")).toBeNull();
  });

  it.each([
    ["needs", "Needs you"],
    ["running", "In progress"],
    ["open", "Open"],
    ["done", "Done"],
  ] as const)("shows a %s PR and Issue with their own state, not their children's", async (state, word) => {
    const other = state === "open" ? "needs" : "open";
    await mount(only([node("issue", 1, other, [node("issue", 2, state, [node("issue", 4, other)]), node("pr", 3, state)])]));
    await click(tab("All"));
    for (const k of ["acme/x#issue2", "acme/x#pr3"]) expect(row(k)!.querySelector(`[aria-label="${word}"]`)).not.toBeNull();
  });

  it("says Needs you with the state icon, not with a written tag", async () => {
    await mount();
    expect(compact(row(`${W}#issue2`))).not.toContain("Needs you");
    expect(row(`${W}#issue2`)!.querySelector('[aria-label="Needs you"]')).not.toBeNull();
  });

  // 画面では 1〜2 行で切るので、全文はホバーで読めるようにする。
  it("keeps the whole title readable on the title link", async () => {
    const title = "開閉状態を保存し、読み込み直しても同じ枝が開いたままになるようにする".repeat(3);
    await mount(only([node("issue", 1, "open", [], { title })]));
    expect(row("acme/x#issue1")!.querySelector("a.t")!.getAttribute("title")).toBe(title);
  });

  it("starts with the title, followed by the number", async () => {
    await mount();
    expect(compact(row(`${W}#issue2`))).toMatch(/^Child waiting for a decision ?#2/);
  });

  it("the title is a link to GitHub in a new tab", async () => {
    await mount();
    const title = row(`${W}#pr20`)!.querySelector<HTMLAnchorElement>("a.t")!;
    expect(title.textContent).toBe("Fix for 2");
    expect(title.getAttribute("href")).toBe("https://github.com/acme/widgets/pull/20");
    expect(title.target).toBe("_blank");
    expect(title.rel.split(" ")).toContain("noopener");
  });

  it("a parent counts its child Issues only, open or closed", async () => {
    await mount();
    expect(compact(row(`${W}#issue1`))).toContain("1/4");
    expect(compact(row(`${W}#issue2`))).not.toMatch(/\d\/\d/);
    await toggle(`${W}#issue1`, "Collapse");
    expect(row(`${W}#issue2`)).toBeNull();
    expect(compact(row(`${W}#issue1`))).toContain("1/4");
    await toggle(`${W}#issue1`, "Expand");
    expect(row(`${W}#issue2`)).not.toBeNull();
  });

  it("names the agent only while it is working", async () => {
    await mount();
    expect(compact(row(`${W}#issue3`))).toContain("engineer");
    expect(compact(row(`${W}#issue3`))).not.toContain("working");
    expect(compact(row(`${W}#issue4`))).not.toContain("engineer");
  });

  it("colours the age once an unfinished row is more than a day old", async () => {
    const H = 3_600_000;
    const at = (number: number, state: Node["state"], age: number) => node("issue", number, state, [], { updatedAt: NOW - age });
    await mount(only([at(1, "needs", 24 * H), at(2, "needs", 24 * H + 1), node("issue", 3, "open", [at(4, "done", 48 * H)])]));
    await click(tab("All"));
    const old = (n: number) => row(`acme/x#issue${n}`)!.querySelector(".ag")!.classList.contains("old");
    expect([old(1), old(2), old(4)]).toEqual([false, true, false]);
  });

  it("marks changed rows only", async () => {
    await mount(demo({ changed: [`${W}#2`] }));
    expect(row(`${W}#issue2`)!.querySelector(".changed")).not.toBeNull();
    expect(host.querySelectorAll(".changed").length).toBe(1);
  });

  it("what you opened or closed by hand survives a refresh swap", async () => {
    const snaps = demoSnapshots(NOW);
    const build = (fetchedAt: number) => source(Object.fromEntries(snaps.map((s) => [s.repo, { snapshot: { ...s, fetchedAt } }])));
    let current = build(NOW);
    const listeners = new Set<() => void>();
    const src: StoreSource = { subscribe: (l) => (listeners.add(l), () => listeners.delete(l)), getState: () => current.getState(), refreshNow: vi.fn() };
    history.replaceState(null, "", "/?view=all");
    await mount(src);
    await toggle(`${W}#issue5`, "Collapse");
    current = build(NOW + 1);
    await act(() => listeners.forEach((l) => l()));
    expect(row(`${W}#issue5`)).not.toBeNull();
    expect(row(`${W}#pr21`)).toBeNull();
  });
});

describe("keyboard", () => {
  const selected = () => host.querySelector(".selected")?.getAttribute("data-key");

  it("j/k move over the rows and Enter opens the selected one on GitHub", async () => {
    const opened: string[] = [];
    await mount(demo(), auth(), (u) => opened.push(u));
    await key("j");
    expect(selected()).toBe(`${API}#issue9`);
    await key("j");
    await key("k");
    await key("j");
    await key("Enter");
    expect(opened).toEqual(["https://github.com/acme/api-gateway-service/issues/12"]);
  });

  it("h and l collapse and expand the selected branch", async () => {
    await mount();
    for (let i = 0; i < 3; i++) await key("j");
    expect(selected()).toBe(`${W}#issue1`);
    await key("h");
    expect(row(`${W}#issue2`)).toBeNull();
    await key("l");
    expect(row(`${W}#issue2`)).not.toBeNull();
  });

  it("/ focuses the search box in the header, and typing there does not trigger shortcuts", async () => {
    await mount();
    await key("/");
    expect(document.activeElement).toBe(searchBox());
    await key("t", searchBox());
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it("Esc clears the search and leaves the tab and the repository", async () => {
    history.replaceState(null, "", "/?repo=acme/widgets&view=needs&q=decision");
    await mount();
    await key("Escape", searchBox());
    expect(searchBox().value).toBe("");
    expect(query()).toBe("?repo=acme/widgets&view=needs");
  });

  it("t cycles the theme and remembers it", async () => {
    await mount();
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
    await mount();
    await key("?");
    expect(host.querySelector('[role="dialog"][aria-label="Keyboard shortcuts"]')).not.toBeNull();
    await key("Escape");
    expect(host.querySelector('[role="dialog"]')).toBeNull();
  });
});

describe("header and loading", () => {
  it("has the search box, and on the right only the bell and New issue", async () => {
    await mount();
    const header = host.querySelector("header")!;
    expect([...header.querySelectorAll("button, a")].map((b) => b.getAttribute("aria-label") ?? compact(b))).toEqual(["Repositories", "Notifications, 0 unread", "New issue"]);
    expect(searchBox()).not.toBeNull();
    expect(compact(header)).not.toMatch(/updated|ago|Saved|Updating/i);
  });

  it("shows the saved list while it is being checked, without a skeleton", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 3, total: 7 } }));
    expect(row(`${W}#issue2`)).not.toBeNull();
    expect(host.querySelector(".skeleton")).toBeNull();
  });

  it("without a cache, shows only a skeleton and the progress", async () => {
    await mount(source({}, { refreshing: true, progress: { done: 1, total: 4 } }));
    expect(compact(host.querySelector(".skeleton"))).toContain("Loading 1/4");
    expect(sidebar()).toBeNull();
    expect(rows()).toEqual([]);
  });
});

describe("fetch failures", () => {
  const [a, b] = demoSnapshots(NOW);

  it("a repository that failed keeps its rows and says on its line how old they are", async () => {
    await mount(source({ [a.repo]: { snapshot: a, lastSuccessAt: NOW - 3 * 60_000, lastError: "boom" }, [b.repo]: { snapshot: b } }, { failed: [a.repo] }));
    expect(compact(repoLine(a.repo))).toContain("Showing data from 3m ago");
    expect(compact(repoLine(b.repo))).not.toContain("Showing data");
    expect(row(`${a.repo}#issue2`)).not.toBeNull();
    expect(host.querySelector(".banner")).toBeNull();
  });

  it("names the repositories the sync has stopped checking, and only those", async () => {
    await mount(source({ [a.repo]: { snapshot: a }, [b.repo]: { snapshot: b, checkedAt: NOW - 3 * 3_600_000 } }));
    expect(compact(repoLine(b.repo))).toContain("Not synced: last checked 3h ago");
    expect(compact(repoLine(a.repo))).not.toContain("Not synced");
  });

  it("waits as long as the Worker says one round over all repositories takes", async () => {
    await mount(source({ [a.repo]: { snapshot: a, checkedAt: NOW - 3 * 3_600_000 } }, { staleAfterMs: 4 * 3_600_000 }));
    expect(compact(host.querySelector("main"))).not.toContain("Not synced");
  });
});

describe("auth and empty states", () => {
  it("signed out shows the connect button; re-auth shows a banner and keeps the data", async () => {
    const a = auth("signed-out");
    await mount(demo(), a);
    await click(host.querySelector("button.primary"));
    expect(a.login).toHaveBeenCalled();
    expect(sidebar()).toBeNull();
    expect(rows()).toEqual([]);

    await act(() => void render(null, host));
    await mount(demo(), auth("reauth-required"));
    expect(compact(host.querySelector(".banner.warn"))).toContain("Sign in again");
    expect(rows().length).toBeGreaterThan(0);
  });

  it("a failed list request shows its reason, and does not pretend there is nothing installed", async () => {
    await mount(source({}, { lastError: "HTTP 502" }));
    expect(compact(host.querySelector(".banner.warn"))).toContain("HTTP 502");
    expect(compact(host.querySelector("main"))).not.toContain("Install the GitHub App");
  });

  it("a failed list request keeps the rows already on screen", async () => {
    await mount(demo({ lastError: "HTTP 502" }));
    expect(compact(host.querySelector(".banner.warn"))).toContain("HTTP 502");
    expect(rows().length).toBeGreaterThan(0);
  });

  it("with zero repositories it points to the installation", async () => {
    const INSTALL = "https://github.com/apps/atomaton-hub/installations/new";
    await mount(source({}), auth(), () => {}, INSTALL);
    expect(compact(host)).toContain("No repositories to show");
    expect(compact(host)).not.toContain("30 minutes");
    expect(host.querySelector("main a")!.getAttribute("href")).toBe(INSTALL);
  });
});

describe("English only", () => {
  const JA = /[\u3040-\u30ff\u3400-\u9fff]/;
  it("no Japanese in the rendered screens", async () => {
    await mount(demo({ failed: [W] }));
    expect(host.textContent).not.toMatch(JA);
    await click(tab("Needs you"));
    expect(host.textContent).not.toMatch(JA);
    await click(settingsLink());
    expect(host.textContent).not.toMatch(JA);
    for (const [src, a] of [[source({}), auth()], [demo(), auth("signed-out")]] as const) {
      await act(() => void render(null, host));
      await mount(src, a);
      expect(host.textContent).not.toMatch(JA);
    }
  });
});

describe("safe rendering", () => {
  it("<script> and javascript: in input only ever become text", async () => {
    const payload = '<script>window.__pwn=1</script><img src=x onerror="window.__pwn=1">javascript:alert(1)';
    const evil = { title: payload, author: payload, agent: payload, agentLive: true, commenters: [payload] };
    await mount(only([node("issue", 1, "needs", [node("pr", 2, "needs", [], evil)], evil)]));
    expect(host.querySelector("script, img, iframe, object, embed")).toBeNull();
    for (const el of host.querySelectorAll("*")) {
      for (const attr of el.getAttributeNames()) expect(attr.startsWith("on")).toBe(false);
    }
    for (const a of host.querySelectorAll("a")) expect([location.origin, "https://github.com"]).toContain(new URL(a.href).origin);
    expect(host.textContent).toContain("<script>window.__pwn=1</script>");
    expect((window as any).__pwn).toBeUndefined();
  });
});

describe("New issue", () => {
  const repos = [API, "acme/legacy", W];
  const topButton = () => button("New issue", host.querySelector("header")!);
  const picker = () => host.querySelector('[role="dialog"][aria-label="New Issue"]');
  const choices = () => [...picker()!.querySelectorAll<HTMLElement>("li button")];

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

  it("with no repositories, shows an empty list", async () => {
    await mount(source({}));
    await click(topButton());
    expect(choices()).toEqual([]);
    expect(compact(picker())).toContain("No repositories");
  });
});

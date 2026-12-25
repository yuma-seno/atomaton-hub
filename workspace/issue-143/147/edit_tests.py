import re
p='src/ui/App.test.tsx'
s=open(p).read()

def block(name):
    i=s.index(f'describe("{name}"')
    j=s.index('\n});\n',i)+len('\n});\n')
    return i,j
def replace_block(name,new):
    global s
    i,j=block(name); s=s[:i]+new+s[j:]
def drop_block(name):
    global s
    i,j=block(name); s=s[:i]+s[j:].lstrip('\n')
def sub(a,b,count=1):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b) if count==0 else s.replace(a,b,count)
def drop_it(title):
    global s
    i=s.index(f'  it("{title}"')
    j=s.index('\n  });\n',i)+len('\n  });\n')
    s=s[:i]+s[j:].lstrip('\n')

# helpers
sub('const dialog = () =>', '''const nav = () => host.querySelector('nav[aria-label="Repositories"]');
const navItems = () => [...nav()!.querySelectorAll<HTMLElement>("button")];
const navItem = (name: string) => navItems().find((b) => compact(b).startsWith(name)) ?? null;
const cardNames = () => [...host.querySelectorAll(".card")].map((c) => c.getAttribute("aria-label"));
const head = (repo: string) => host.querySelector(`.rh[data-key="repo:${repo}"]`);
const chips = (group: string) => [...host.querySelectorAll<HTMLElement>(`[aria-label="${group}"] button`)];
const chip = (group: string, label: string) => chips(group).find((b) => compact(b).startsWith(label)) ?? null;
const pressed = (group: string) => chips(group).filter((b) => b.getAttribute("aria-pressed") === "true").map(compact);
const faded = () => rows().filter((r) => r.classList.contains("faded")).map((r) => r.getAttribute("data-key"));
const toggleBranch = (k: string) => click(row(k)!.querySelector(".cv"));
const dialog = () =>''')

new_top='''describe("repository navigation", () => {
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
    await click(chip("Status", "Needs you"));
    expect(compact(head("acme/widgets")!.querySelector(".cnt"))).toBe("8 items");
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
    for (const repo of cardNames()) {
      const link = head(repo!)!.lastElementChild!;
      expect(compact(link)).toBe("+ Issue");
      expect(link.getAttribute("href")).toBe(`https://github.com/${repo}/issues/new`);
    }
  });
});

describe("filters", () => {
  it("starts on All, with a count on each status taken from the rows", async () => {
    await mount(demo(), auth(), () => {}, false);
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
'''
replace_block("headline and filters", new_top)

replace_block("list view", '''describe("tree", () => {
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
''')

# PR rows: label sits after the title
sub('  it("the folded count is a purple PR label on the parent row"','''  it("a PR row carries its PR label after the title", async () => {
    await mount(demo());
    expect(row("acme/widgets#pr20")!.querySelector(".t ~ .prt")).not.toBeNull();
  });

  it("the folded count is a purple PR label on the parent row"''')

replace_block("expand and collapse buttons", '''describe("opening and closing", () => {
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
''')
drop_block("default status filter")
drop_block("card view")

sub('''    await click(button("Collapse all"));
    await click(host.querySelector('.rh[data-key="repo:acme/widgets"]'));
    expect(details''','''    await toggleBranch("acme/widgets#issue1");
    expect(details''')
sub('''    await click(button("Collapse all"));
    await click(host.querySelector('.rh[data-key="repo:acme/widgets"]'));
''','''    await toggleBranch("acme/widgets#issue1");
''')
drop_it("works from a card too")
sub('''    expect(compact(row("acme/widgets#issue2")!.querySelector(".mn"))).toBe("#2Child waiting for a decision");
    expect(compact(row("acme/widgets#pr20")!.querySelector(".mn"))).toMatch(/^#20/);''','''    expect(compact(row("acme/widgets#issue2"))).toMatch(/^#2Child waiting for a decision/);
    expect(compact(row("acme/widgets#pr20"))).toMatch(/^#20Fix for 2/);''')

# header
sub('''  it("shows progress while refreshing, and keeps the cached rows on screen", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toBe("Updating 3/7");
    expect(row("acme/widgets#issue2")).not.toBeNull();''','''  it("while the saved list is shown, says when it was saved and that it is being checked", async () => {
    await mount(demo({ fromCache: true, refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toMatch(/^Saved \\d{1,2}:\\d{2} · checking for updates$/);
    expect(row("acme/widgets#issue2")).not.toBeNull();''')
sub('''    expect(host.querySelector(".skeleton, .empty")).toBeNull();
  });
''','''    expect(host.querySelector(".skeleton, .empty")).toBeNull();
  });

  it("shows progress while refreshing", async () => {
    await mount(demo({ refreshing: true, progress: { done: 3, total: 7 } }));
    expect(upd()).toBe("Updating 3/7");
  });
''')
sub('puts the bell between the update status and the theme button, and fetch status in the menu only','keeps only the repository list, bell, New Issue and menu buttons, with fetch status in the menu only')
sub('["Notifications, 0 unread", "Theme: Auto", "New Issue", "Menu"]','["Repositories", "Notifications, 0 unread", "New Issue", "Menu"]')
sub('expect(host.querySelector(".hero, .list, .cards")).toBeNull();','expect(host.querySelector(".side, .cards")).toBeNull();')
sub('["Refresh now", "Fetch status", "Keyboard shortcuts"]','["Refresh now", "Fetch status", "Theme: Auto", "Keyboard shortcuts"]')
sub('expect(host.querySelector(".list")).toBeNull();','expect(host.querySelector(".side, .cards")).toBeNull();')
sub('''    await click(button("Card"));
    expect(host.textContent).not.toMatch(JA);
''','''    await click(navItem("widgets"));
    expect(host.textContent).not.toMatch(JA);
''')
sub('''  it("? opens help''','''  it("the theme can also be changed from the menu", async () => {
    await mount(demo());
    await menuItem("Theme: Auto");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("? opens help''')
sub('each list heading links straight','each card heading links straight')
drop_it("each card header has the same link, including a card with nothing that needs you")
open(p,'w').write(s)

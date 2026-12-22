import re
def sub(p, old, new, n=1):
    s = open(p).read()
    assert s.count(old) == n, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
def cut(p, start, end, new):
    s = open(p).read()
    a = s.index(start); b = s.index(end)
    open(p,'w').write(s[:a]+new+s[b:])

A='src/ui/App.test.tsx'
sub(A, 'const dialog = () => host.querySelector(\'.dlg[role="dialog"]\');\n', 'const dialog = () => host.querySelector(\'[role="dialog"]\');\nconst details = (k: string) => host.querySelector(`.det[data-for="${k}"]`);\n')
sub(A, '"2 stalled · 2 in progress");\n  });\n\n  it("says so', '"3 in progress");\n  });\n\n  it("says so')
sub(A, '["All 11", "Needs you 3", "Stalled 2", "In progress 2"]', '["All 11", "Needs you 3", "In progress 3"]')
sub(A, '''    await click(button("Stalled 2"));
    expect(rowKeys()).toEqual(["acme/widgets#issue1", "acme/widgets#issue4", "acme/widgets#issue40"]);
''', '''    await click(button("In progress 3"));
    expect(rowKeys()).toEqual(["acme/api-gateway-service#issue12", "acme/widgets#issue1", "acme/widgets#issue3", "acme/widgets#issue4"]);
''')
cut(A, '  it("are folded in the dialog\'s child tree too', 'describe("expand and collapse buttons"', '''});

''')
cut(A, 'describe("issue dialog"', 'describe("keyboard"', '''describe("row accordion", () => {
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

''')
sub(A, '''  it("j/k move the selection, Enter opens the dialog and Esc closes it", async () => {''', '''  it("j/k move the selection, Enter opens and closes the selected row", async () => {''')
sub(A, '''    expect(text(dialog()!.querySelector("h2"))).toBe("Threshold design: what is stale?");
    await key("Escape");
    expect(dialog()).toBeNull();
''', '''    expect(details("acme/api-gateway-service#issue9")).not.toBeNull();
    await key("Enter");
    expect(details("acme/api-gateway-service#issue9")).toBeNull();
''')
sub(A, '["Refresh now", "Fetch status", "Settings", "Keyboard shortcuts"]', '["Refresh now", "Fetch status", "Keyboard shortcuts"]')
cut(A, 'describe("settings"', 'describe("English only"', '')
sub(A, '["Fetch status", "Settings", "Keyboard shortcuts"]', '["Fetch status", "Keyboard shortcuts"]')

N='src/ui/Notifications.test.tsx'
sub(N, '''    await mountBell(fakeStore([ev(1), ev(2, { kind: "stale" })]));''', '''    await mountBell(fakeStore([ev(1), ev(2)]));''')
sub(N, '"Unread. Stalled 2m ago acme/x#2 Title 2"', '"Unread. Needs your turn 2m ago acme/x#2 Title 2"')
sub(N, 'opens the issue dialog for a row whose item is in the data, else its GitHub URL', 'opens the GitHub URL of a row, whether or not its item is in the data')
sub(N, '''    expect(host.querySelector('.dlg[role="dialog"]')).not.toBeNull();
    expect(document.title)''', '''    expect(openUrl).toHaveBeenCalledWith(`https://github.com/${snap.repo}/issues/${node.number}`);
    expect(host.querySelector('[role="dialog"]')).toBeNull();
    expect(document.title)''')
sub(N, '''    await act(() => void document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    await click(bell());
    await click(host.querySelector('.nr[data-id="acme/x#999999''', '''    await click(bell());
    await click(host.querySelector('.nr[data-id="acme/x#999999''')

S='src/notify/store.test.ts'
cut(S, '  it("raises stale when', '  it("raises nothing when the state is unchanged"', '''  it("raises nothing for an item that only gets older", () => {
    ingest({ "o/r": snap([node(1, "running", 0)], 1 * H) }, { "o/r": snap([node(1, "running", 0)], 100 * 24 * H) });
    expect(n.notifications.getEvents()).toEqual([]);
  });

''')

D='src/model/derive.test.ts'
sub(D, '''  DEFAULT_STALE_THRESHOLDS, aggregateState, buildQueue, buildTrees, changedNodeKeys, countByDisplayState, displayState, nodeUrl,''', '''  aggregateState, buildQueue, buildTrees, changedNodeKeys, countByState, isOutdated, nodeUrl,''')
cut(D, 'describe("displayState"', 'describe("nodeUrl"', '''describe("isOutdated", () => {
  it("is true strictly after one day without an update", () => {
    expect(isOutdated(node(1, "open", 24 * H), NOW)).toBe(false);
    expect(isOutdated(node(1, "open", 24 * H + 1), NOW)).toBe(true);
  });
});

''')
sub(D, 'buildQueue([a, b], NOW)', 'buildQueue([a, b])')
sub(D, '${r.node.number}:${r.display}`);', '${r.node.number}:${r.node.state}`);')
sub(D, '"orders needs, stale, running, open"', '"orders needs, running, open"')
sub(D, '["needs", "needs", "stale", "stale", "running", "running", "open", "open", "open"]', '["needs", "needs", "running", "running", "running", "open", "open", "open", "open"]')
# a#1 open, b#10 running 3h: age no longer changes the rank
sub(D, '"puts the longest-waiting needs and stale first"', '"puts the longest-waiting needs first"')
sub(D, '''    expect(order.slice(0, 4)).toEqual(["acme/a#3:needs", "acme/a#2:needs", "acme/a#1:stale", "acme/b#10:stale"]);''', '''    expect(order.slice(0, 2)).toEqual(["acme/a#3:needs", "acme/a#2:needs"]);''')
sub(D, '''    expect(order.slice(4, 6)).toEqual(["acme/a#5:running", "acme/a#4:running"]);''', '''    expect(order.slice(2, 5)).toEqual(["acme/a#5:running", "acme/a#4:running", "acme/b#10:running"]);''')
sub(D, '''  ], NOW);

  it("orders repos''', '''  ]);

  it("orders repos''')
sub(D, 'carries aggregate and display state per entry', 'carries the aggregate state per entry')
sub(D, 'expect(t.display).toBe("open");', 'expect(t.node.state).toBe("open");')
sub(D, 'describe("countByDisplayState", () => {\n  it("counts every node by display state"', 'describe("countByState", () => {\n  it("counts every node by its state, however old"')
sub(D, 'countByDisplayState([', 'countByState([')
sub(D, '''    ], NOW);
    expect(counts).toEqual({ needs: 1, stale: 1, running: 1, open: 0, done: 1 });''', '''    ]);
    expect(counts).toEqual({ needs: 1, running: 1, open: 1, done: 1 });''')
sub(D, 'buildQueue(s, NOW)', 'buildQueue(s)')

F='src/ui/filter.test.ts'
sub(F, '"needs、stale、running、open の順で、done は出ない"', '"needs、running、open の順で、done は出ない"')
sub(F, 'buildQueue(snaps, NOW);\n    const order = rows.map((r) => r.display);\n    const rank = { needs: 0, stale: 1, running: 2, open: 3 } as const;', 'buildQueue(snaps);\n    const order = rows.map((r) => r.node.state);\n    const rank = { needs: 0, running: 1, open: 2 } as const;')
sub(F, 'buildQueue(snaps, NOW).find', 'buildQueue(snaps).find')
sub(F, 'buildTrees(snaps, NOW)', 'buildTrees(snaps)')
sub(F, 'filterGroups(groups, EMPTY_FILTER, "stale")', 'filterGroups(groups, EMPTY_FILTER, "running")')
sub(F, '["repo:acme/widgets", "acme/widgets#issue1", "acme/widgets#issue4", "acme/widgets#issue40"]', '["repo:acme/api-gateway-service", "acme/api-gateway-service#issue12", "repo:acme/widgets", "acme/widgets#issue1", "acme/widgets#issue3", "acme/widgets#issue4"]')

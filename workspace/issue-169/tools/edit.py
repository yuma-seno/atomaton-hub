def sub(p, old, new):
    s = open(p).read()
    assert old in s, (p, old)
    open(p, 'w').write(s.replace(old, new, 1))

sub('src/model/types.ts', '  commenters: string[];\n', '  commenters: string[];\n  /** login → アイコンの URL。作成者とコメントした人の分。この項目を持たない保存値がある。 */\n  avatars?: Record<string, string>;\n')

sub('src/model/normalize.test.ts', '  it("reads a repository with nothing in it"', '''  it("keeps the avatar URL of the author and of each commenter, by login", () => {
    const doc = JSON.parse(json);
    const url = (n: number) => `https://avatars.githubusercontent.com/u/${n}?v=4`;
    doc.issues[0].author = { login: "alice", avatarUrl: url(1) };
    doc.issues[0].commenters = [{ login: "bob", avatarUrl: url(2) }, { login: "dan" }];
    expect(snapshotOf(JSON.stringify(doc)).roots[0].avatars).toEqual({ alice: url(1), bob: url(2) });
  });

  it("reads a repository with nothing in it"''')

p = 'src/ui/App.test.tsx'
sub(p, '`${W}#issue4`, `${W}#issue5`, `${W}#pr21`,\n  `${W}#issue40`', '`${W}#issue4`,\n  `${W}#issue40`')
sub(p, 'it("Active shows every tree that still has something to do, with all of its rows, done ones included", async () => {', 'it("Active shows every tree that still has something to do, with its finished rows folded away", async () => {')
sub(p, '''    expect(row(`${W}#issue5`)!.classList.contains("done")).toBe(true);
    expect(row(`${W}#pr21`)!.classList.contains("done")).toBe(true);
    expect(row(`${W}#issue1`)!.classList.contains("done")).toBe(false);
  });
''', '''    expect(more(1)).not.toBeNull();
  });

  it("Active folds the finished PRs and Issues under one parent into one line that opens them", async () => {
    await mount(only([node("issue", 1, "open", [node("issue", 3, "done"), node("issue", 5, "needs"), node("pr", 2, "done"), node("pr", 4, "open")])]));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr4", "acme/x#issue5"]);
    await click(more(2));
    expect(rowKeys()).toEqual(["acme/x#issue1", "acme/x#pr2", "acme/x#pr4", "acme/x#issue3", "acme/x#issue5"]);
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
''')
# 完了した行そのものを見るテストは、畳まない All で見る。
sub(p, 'node("pr", 3, state)])]));\n    for', 'node("pr", 3, state)])]));\n    await click(tab("All"));\n    for')
sub(p, 'node("issue", 3, "open", [at(4, "done", 48 * H)])]));\n', 'node("issue", 3, "open", [at(4, "done", 48 * H)])]));\n    await click(tab("All"));\n')
sub(p, '    await mount(src);\n    await toggle(`${W}#issue5`, "Collapse");', '    history.replaceState(null, "", "/?view=all");\n    await mount(src);\n    await toggle(`${W}#issue5`, "Collapse");')

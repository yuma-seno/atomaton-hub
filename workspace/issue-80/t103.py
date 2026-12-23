import re
def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) == count, (p, old, s.count(old))
    open(p, 'w').write(s.replace(old, new))

p='src/data/store.test.ts'
sub(p, "  error?: string | null;\n}", "  error?: string | null;\n  checkedAt?: number;\n}")
sub(p, "checked_at: Date.now(), last_error", "checked_at: h.checkedAt ?? CHECKED_AT, last_error")
sub(p, "/** 一覧・本文の応答を丸ごと", "/** Worker が GitHub を確認した時刻。ブラウザの現在時刻（1_000_000 から）とは別の値にする。 */\nconst CHECKED_AT = 700_000;\n/** 一覧・本文の応答を丸ごと")
sub(p, "expect(repo().lastSuccessAt).toBe(1_120_000);", "expect(repo().lastSuccessAt).toBe(CHECKED_AT);")
sub(p, "expect(repo().lastSuccessAt).toBe(1_000_000);", "expect(repo().lastSuccessAt).toBe(CHECKED_AT);")
sub(p, 'describe("リポジトリごとの失敗"', '''describe("表示する時刻は Worker が GitHub を確認した時刻", () => {
  it("全体の時刻は、最も古い checked_at。ブラウザが読んだ時刻ではない", async () => {
    vi.setSystemTime(100_000_000);
    held = {
      "o/a": { hash: "a1", body: data(), checkedAt: 99_000_000 },
      "o/b": { hash: "b1", body: data(), checkedAt: 2_000_000 },
    };
    await started();
    await nextPoll();
    expect(state().lastSyncAt).toBe(2_000_000);
    expect(repo("o/a").lastSuccessAt).toBe(99_000_000);
    expect(repo("o/b").lastSuccessAt).toBe(2_000_000);
    expect(repo("o/b").checkedAt).toBe(2_000_000);
  });

  it("読み込み直した直後も、保存した checked_at を使う", async () => {
    oneRepo();
    await started();
    await reload();
    expect(state().lastSyncAt).toBe(CHECKED_AT);
    expect(repo().checkedAt).toBe(CHECKED_AT);
  });
});

describe("リポジトリごとの失敗"''')

p='src/ui/App.test.tsx'
sub(p, "[k, { lastSuccessAt: NOW - 42_000, contentHash", "[k, { lastSuccessAt: NOW - 42_000, checkedAt: NOW - 42_000, contentHash")
sub(p, '  it("shows progress while refreshing', '''  it("names the repositories the sync has stopped checking, and only those", async () => {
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

  it("shows progress while refreshing''')

sub('src/ui/Notifications.test.tsx', "lastSuccessAt: NOW - 42_000, contentHash", "lastSuccessAt: NOW - 42_000, checkedAt: NOW - 42_000, contentHash")

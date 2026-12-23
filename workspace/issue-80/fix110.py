def sub(p, old, new):
    s = open(p).read()
    assert s.count(old) == 1, (p, old)
    open(p, "w").write(s.replace(old, new))
p = "src/notify/fixtures/browser.ts"
sub(p, '/** ログイン済みにして', '// Worker がトークンを求めるパス。/api/config は無くても読める。\nconst NEEDS_TOKEN = ["/api/push/subscribe", "/api/follows"];\n\n/** ログイン済みにして')
sub(p, "    const status = o.status?.", '    if (NEEDS_TOKEN.includes(path) && new Headers(init.headers).get("authorization") !== "Bearer ghu_test") return new Response("{}", { status: 401 });\n    const status = o.status?.')
p = "src/ui/Follow.test.tsx"
sub(p, '''const state: StoreState = {''', '''// demo に無い「alice が作った根の PR」を足す。
const snapshots = demoSnapshots(NOW).map((s) =>
  s.repo === "acme/widgets" ? { ...s, roots: [...s.roots, { ...s.roots[0], kind: "pr" as const, number: 90, state: "open" as const, author: "alice", children: [] }] } : s,
);
const state: StoreState = {''')
sub(p, "Object.fromEntries(demoSnapshots(NOW).map(", "Object.fromEntries(snapshots.map(")
sub(p, '''    expect(followButton("acme/widgets#issue2")).toBeNull();
''', '''    expect(followButton("acme/widgets#issue2")).toBeNull();
    // 根でも PR には出さない。
    expect(host.querySelector('.row[data-key="acme/widgets#pr90"]')).not.toBeNull();
    expect(followButton("acme/widgets#pr90")).toBeNull();
''')
sub(p, '''const click = (el''', '''/** 保留中の非同期処理を流し切り、画面に反映する。「出ていない」を確かめる前に使う。 */
const settle = async () => {
  await act(() => new Promise<void>((done) => setTimeout(done, 0)));
  await act(async () => {});
};
const click = (el''')
sub(p, "    fakeWorker({ vapidPublicKey });\n", "    const worker = fakeWorker({ vapidPublicKey });\n")
sub(p, '''    await openMenu();
    expect(toggle()).toBeNull();
''', '''    await openMenu();
    // 鍵の有無は /api/config を読むまで分からない。
    if (supported) await until(() => expect(worker.sent.map((s) => s.path)).toContain("/api/config"));
    await settle();
    expect(toggle()).toBeNull();
''')

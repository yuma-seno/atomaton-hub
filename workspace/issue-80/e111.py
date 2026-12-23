def edit(p, old, new):
    s = open(p, encoding="utf-8").read()
    assert s.count(old) == 1, old
    open(p, "w", encoding="utf-8").write(s.replace(old, new))
i = "worker/index.ts"
edit(i, "// worker/ に console 呼び出しを足さないこと（テストが監視している）。",
        "// worker/ の console に出すのは通知の失敗件数だけ（notify.ts。テストが監視している）。")
edit(i, "    await sync(env);\n", "    await sync(env);\n    await notifyAfterSync(env);\n")
edit(i, 'import { GitHubError } from "./github";\n', 'import { GitHubError } from "./github";\nimport { notifyAfterSync } from "./notify";\n')
edit("README.md", "と、30 分ごとの同期（Cron）を扱う", "と、30 分ごとの同期と Push 通知（Cron）を扱う")

t = "worker/notify.test.ts"
edit(t, 'import { notifyAfterSync } from "./notify";\n', 'import worker from "./index";\nimport { notifyAfterSync } from "./notify";\n')
edit(t, '''  if (login === undefined) return new Response(null, { status: 404 });''', '''  if (pathname === "/app/installations") return Response.json([{ id: 1 }]);
  if (pathname === "/installation/repositories") return Response.json({ repositories: [{ id: 10, full_name: "o/a" }] });
  if (pathname === "/repositories/10/contents/data.json" && dashboard !== null) return new Response(dashboard);
  if (login === undefined) return new Response(null, { status: 404 });''')
edit(t, '''let privateKey: string;''', '''/** 次の sync が取り込む data.json。 */
let dashboard: string | null;

let privateKey: string;''')
edit(t, '''  githubDown = false;
''', '''  githubDown = false;
  dashboard = null;
''')
edit(t, '["repos", "push_subscriptions",', '["repos", "sync_state", "push_subscriptions",')
edit(t, '''/** 同期が o/a の data.json を置き換えた状態にする。 */
async function synced(...issues: Issue[]) {
  const data = JSON.stringify({ schemaVersion: 2, issues: issues.map(issueJson), unlinkedPrs: [] });
''', '''const dataJson = (...issues: Issue[]) => JSON.stringify({ schemaVersion: 2, issues: issues.map(issueJson), unlinkedPrs: [] });

/** 同期が o/a の data.json を置き換えた状態にする。 */
async function synced(...issues: Issue[]) {
  const data = dataJson(...issues);
''')
edit(t, '''// ---------------------------------------------------------------- 人間コメント
''', '''describe("cron", () => {
  it("その回の同期で取り込んだ「手が必要」を送る", async () => {
    await subscribe("alice");
    dashboard = dataJson({ number: 1, state: "needs" });
    const handler: ExportedHandler<typeof env & { GITHUB_APP_SLUG: string; GITHUB_CLIENT_SECRET: string }> = worker;

    await handler.scheduled!(
      { scheduledTime: NOW, cron: "*/30 * * * *", noRetry: () => {} },
      { ...env, GITHUB_APP_SLUG: "my-app", GITHUB_CLIENT_SECRET: "s3cret" },
      { waitUntil: () => {}, passThroughOnException: () => {} } as unknown as ExecutionContext,
    );

    expect(sent()).toEqual([["alice", "needs:o/a#1"]]);
  });
});

// ---------------------------------------------------------------- 人間コメント
''')

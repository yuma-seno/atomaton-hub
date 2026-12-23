p='worker/sync.test.ts'
s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
rep('''    const file = repos.find((r) => url.pathname === `/repos/${r.name}/contents/data.json`);
    if (!file ||''','''    const file = this.target(url);
    if (!file || !repos.includes(file) ||''')
rep('''  it("2 回目は If-None-Match 付きで、304 なら checked_at だけ進める", async () => {''','''  // GET /repositories/{repo_id} は REST の参照ページに無い形なので、URL そのものを固定する。
  it("data.json は repo_id で読み、full_name を URL に入れない", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);

    expect(contentsRequest(sent).url.href).toBe(
      "https://api.github.com/repositories/1000/contents/data.json?ref=atomaton-dashboard",
    );
  });

  it("改名のあと同じ名前で別のリポジトリが作られても、その内容を元の行に入れない", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    const [a] = github.installations.get(1)!;
    Object.assign(a, { name: "o/moved", data: '{"repo":"a-2"}', etag: '"a-2"' });
    github.installations.get(1)!.push({ id: 2000, name: "o/a", data: '{"repo":"b"}', etag: '"b-1"' });

    // 次の発見より前なので、行の full_name は "o/a" のまま。
    await cron(NOW + 10 * MINUTE);

    expect(await rows()).toMatchObject([{ repo_id: 1000, full_name: "o/a", data: '{"repo":"a-2"}' }]);
  });

  it("2 回目は If-None-Match 付きで、304 なら checked_at だけ進める", async () => {''')
open(p,'w').write(s)

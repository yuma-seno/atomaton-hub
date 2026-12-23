p='worker/sync.test.ts'
s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)

rep('''  /** data.json の取得だけ（要求順の repo 名）。 */
  reads(): string[] {
    return this.sent.flatMap((s) => /^\\/repos\\/(.+)\\/contents\\/data\\.json$/.exec(s.url.pathname)?.[1] ?? []);
  }
''','''  /** data.json の取得ならその宛先の repo。GitHub と同じく、名前でも id でも引ける。 */
  target(url: URL): FakeRepo | undefined {
    const [, name, id] = /^\\/(?:repos\\/(.+)|repositories\\/(\\d+))\\/contents\\/data\\.json$/.exec(url.pathname) ?? [];
    return [...this.installations.values()].flat().find((r) => r.name === name || r.id === Number(id));
  }

  /** data.json の取得だけ（要求順の repo 名）。 */
  reads(): string[] {
    return this.sent.flatMap((s) => this.target(s.url)?.name ?? []);
  }
''')
rep('''      const repo = /^\\/repos\\/(.+)\\/contents\\//.exec(s.url.pathname)?.[1];
''','''      const repo = github.target(s.url)?.name;
''')
rep('''      s.url.pathname === "/repos/o/a/contents/data.json"
''','''      github.target(s.url)?.name === "o/a"
''')
open(p,'w').write(s)

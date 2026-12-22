def rd(p): return open(p).read()
def wr(p,s): open(p,'w').write(s)
def cut(s,a,b,new):
    i=s.index(a); j=s.index(b) if b else len(s)
    return s[:i]+new+s[j:]
def sub(s,o,n):
    assert o in s,o
    return s.replace(o,n)

p='src/data/store.test.ts'; s=rd(p)
s=sub(s,'const snap = (repo: string) => JSON.stringify({ version: 1, repo, source: "data.json", fetchedAt: 1, roots: [] });\n',
'''/** 中身の無いダッシュボード。repo は取りに行ったパスから決まる。 */
const snap = (_repo: string) => '<html><body><p class="lede">No issues yet.</p></body></html>';
const emptySnapshot = { version: 1, repo: "o/a", source: "index.html", fetchedAt: 1, roots: [] };
''')
s=sub(s,'snapshot: JSON.parse(snap("o/a"))','snapshot: emptySnapshot')
s=sub(s,'contents/data.json','contents/index.html')
s=cut(s,'  it("data.json を raw・no-store で読み','  it("ETag を If-None-Match',
'''  it("index.html を raw・no-store で読み、snapshot にする。data.json は読まない", async () => {
    oneRepo();
    routes["/repos/o/a/contents/index.html"] = () => text(INDEX);
    start();
    await flush();
    const [path, init] = calls("/repos/o/a/contents/index.html")[0];
    expect(path).toContain("ref=atomaton-dashboard");
    expect((init as RequestInit).cache).toBe("no-store");
    expect(new Headers((init as RequestInit).headers).get("accept")).toBe("application/vnd.github.raw+json");
    const r = getStoreState().repos["o/a"];
    expect(r.snapshot?.repo).toBe("o/a");
    expect(r.lastSuccessAt).toBe(1_000_000);
    expect(calls("/repos/o/a/contents/data.json")).toHaveLength(0);
  });

  it("ダッシュボードとして読めなければ取得失敗にする", async () => {
    oneRepo();
    routes["/repos/o/a/contents/index.html"] = () => text("<html></html>");
    start();
    await flush();
    expect(getStoreState().repos["o/a"].lastError).toBeTruthy();
    expect(getStoreState().repos["o/a"].excluded).toBe(false);
  });

  it("index.html が 404 のリポは対象外として記録し、次の周期では取りに行かない", async () => {
    oneRepo();
    start();
    await flush();
    expect(getStoreState().repos["o/a"].excluded).toBe(true);
    const n = fetchMock.mock.calls.length;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock.mock.calls.length).toBe(n);
  });

''')
a=s.index('    const withNodes = ('); b=s.index('    let body = withNodes("open", false);')
s=s[:a]+'''    const withNodes = (state: string, extra: boolean) => {
      const row = (n: number, rowState: string) =>
        `<section class="tree"><div class="row root" data-kind="issue" data-num="${n}" data-state="${rowState}" data-updated="1"><span class="ttl">t</span></div></section>`;
      return `<html><body>${row(1, state)}${extra ? row(2, "open") : ""}</body></html>`;
    };
'''+s[b:]
wr(p,s)

p='src/model/normalize.test.ts'; s=rd(p)
s=sub(s,'import json from "./fixtures/data.json?raw";\n','')
s=sub(s,'import { parseDataJson, parseIndexHtml }','import { parseIndexHtml }')
s=cut(s,'\ndescribe("parseDataJson"',None,'')
wr(p,s)

for p in ['src/notify/store.test.ts','src/model/derive.test.ts','src/model/types.test.ts','src/ui/App.test.tsx']:
    wr(p, sub(rd(p),'source: "data.json"','source: "index.html"'))

p='worker/index.test.ts'; s=rd(p)
s=sub(s,'const env: Env = {\n','const env: Env = {\n  DB: {} as D1Database,\n')
wr(p,s)

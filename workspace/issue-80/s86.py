p='src/data/store.ts'; s=open(p).read()
i=s.index('type Source = "data.json"'); j=s.index('/** 全部取り終えたら true')
s=s[:i]+'''async function fetchRepo(repo: string) {
  const path = `/repos/${repo.split("/").map(encodeURIComponent).join("/")}/contents/index.html?ref=${BRANCH}`;
  const headers: Record<string, string> = { ...RAW };
  const etag = work[repo]?.snapshot ? etags.get(repo) : undefined;
  if (etag) headers["if-none-match"] = etag;
  const res = await api(path, { headers });
  if (res.status === 304) {
    patchRepo(repo, { lastSuccessAt: Date.now(), lastError: null });
    return;
  }
  if (res.status === 404) {
    etags.delete(repo);
    patchRepo(repo, { excluded: true, lastError: null });
    return;
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const parsed = parseIndexHtml(await res.text(), { repo, fetchedAt: Date.now() });
  if (!parsed.ok) throw new Error(`index.html: ${parsed.reason}`);
  const next = res.headers.get("etag");
  if (next) etags.set(repo, next);
  else etags.delete(repo);
  patchRepo(repo, { snapshot: parsed.snapshot, lastSuccessAt: Date.now(), lastError: null });
}

'''+s[j:]
s=s.replace('class NotFound extends Error {}\n','')
open(p,'w').write(s)
p='src/data/README.md'; s=open(p).read().replace('data.json / index.html の取得','index.html の取得'); open(p,'w').write(s)

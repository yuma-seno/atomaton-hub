def sub(p, old, new):
    s = open(p).read()
    assert old in s, (p, old)
    open(p, 'w').write(s.replace(old, new, 1))

p='src/model/types.ts'
sub(p, '  /** login → アイコンの URL。作成者とコメントした人の分。この項目を持たない保存値がある。 */\n  avatars?: Record<string, string>;\n', '  /** login → アイコンの URL。作成者とコメントした人の分。 */\n  avatars: Record<string, string>;\n')
sub('src/ui/fixtures/demo.ts', 'commenters: [], children: [], ...extra', 'commenters: [], avatars: {}, children: [], ...extra')
sub('src/ui/fixtures/screen.tsx', 'commenters: [], children, ...extra', 'commenters: [], avatars: {}, children, ...extra')

p='src/model/normalize.ts'
sub(p, '''  return {
    kind,
    number: number as number,''', '''  const people = [...(author === undefined || author === null ? [] : [author]), ...commenters];
  return {
    kind,
    number: number as number,''')
sub(p, '''    commenters: commenters.map(login),
''', '''    commenters: commenters.map(login),
    avatars: Object.fromEntries(people.flatMap((p) => (isRecord(p) && typeof p.avatarUrl === "string" ? [[login(p), p.avatarUrl]] : []))),
''')

sub('src/data/cache.ts', 'const VERSION = 2;', 'const VERSION = 3;')
p='src/data/store.test.ts'
sub(p, '    version: 2,\n    login: "me",', '    version: 3,\n    login: "me",')
sub(p, 'JSON.stringify({ ...cached, version: 1 })', 'JSON.stringify({ ...cached, version: 2 })')
sub(p, '  it("repos は本文が揃った時に', '''  // 版 2 の保存値には avatars が無い。hash が同じでも読み直さないと、アイコンが出ないままになる。
  it("版 2 の保存値は使わず、本文を読み直して avatars を持つ", async () => {
    oneRepo();
    const doc = JSON.parse(held["o/a"].body);
    doc.issues[0].author = { login: "alice", avatarUrl: "https://avatars.githubusercontent.com/u/1" };
    held["o/a"].body = JSON.stringify(doc);
    await withCache({ ...cached, version: 2, repos: { "o/a": { ...cached.repos["o/a"], contentHash: "h1" } } });
    await started();
    expect(repo().snapshot!.roots[0].avatars).toEqual({ alice: "https://avatars.githubusercontent.com/u/1" });
  });

  it("repos は本文が揃った時に''')

p='src/ui/tree.ts'
sub(p, '''    : view === "needs" || view === "running"
      ? (n) => n.state === view
      : null;''', '''    : view === "needs" || view === "running"
      ? (n) => n.state === view
      : view === "active"
        ? (n) => n.state !== "done"
        : null;
  // Active は、子が全部 done でも親を開いて「+ N more」を出す。検索や状態のタブは当たりがある枝だけ畳む。
  const finishedFolds = !q && view === "active";''')
sub(p, '    // 探していないときは、全部 done のツリーの根だけ閉じる。\n    const byDefault = focus ? onPath : !(parentKey === null && e.aggregate === "done");', '    // 探していないときは、全部 done のツリーの根だけ閉じる。\n    const byDefault = finishedFolds || (focus ? onPath : !(parentKey === null && e.aggregate === "done"));')
sub(p, 'const shown = onPath && !folding', 'const shown = (finishedFolds || onPath) && !folding')

p='src/ui/Rows.tsx'
sub(p, '/** 状態の形。', '''/** img-src の CSP が許すのはこのホストだけ。ほかは壊れた画像になるので描かない。 */
function avatarSrc(url: string | undefined): string | null {
  try {
    const u = new URL(url ?? "");
    if (u.protocol !== "https:" || u.host !== "avatars.githubusercontent.com") return null;
    u.searchParams.set("s", "40");
    return u.href;
  } catch {
    return null;
  }
}

/** data.json の bot は [bot] が付かないことがある。GitHub App のアイコンは /in/ の下にある。 */
function profileUrl(login: string, avatar: string | null): string {
  const name = login.replace(/\\[bot\\]$/, "");
  const app = name !== login || (avatar !== null && new URL(avatar).pathname.startsWith("/in/"));
  return `https://github.com/${app ? "apps/" : ""}${encodeURIComponent(name)}`;
}

/** 名前の吹き出しが画面の右にはみ出すと横スクロールが出るので、出すときに左へ寄せる。 */
function keepInView(e: { currentTarget: HTMLElement }) {
  const tip = e.currentTarget.querySelector<HTMLElement>(".nm")!;
  tip.style.marginLeft = "";
  const over = tip.getBoundingClientRect().right + 4 - document.documentElement.clientWidth;
  if (over > 0) tip.style.marginLeft = `${-over}px`;
}

/** 作成者、コメントした人の順。1 人 1 回。 */
function People({ node }: { node: Node }) {
  const logins = [...new Set([...(node.author === null ? [] : [node.author]), ...node.commenters])];
  if (!logins.length) return null;
  return (
    <span class="people">
      {logins.map((login) => {
        const author = login === node.author;
        const label = `${login} (${author ? "author" : "commenter"})`;
        const src = avatarSrc(node.avatars[login]);
        return (
          <a key={login} class={author ? "who author" : "who"} href={profileUrl(login, src)} aria-label={label} target="_blank" rel="noopener noreferrer" onPointerEnter={keepInView} onFocus={keepInView}>
            {src ? <img src={src} alt="" width="18" height="18" loading="lazy" /> : <i aria-hidden="true">{login.slice(0, 1).toUpperCase()}</i>}
            <span class="nm">{label}</span>
          </a>
        );
      })}
    </span>
  );
}

/** 状態の形。''')
sub(p, '''          {shortAge(now - n.updatedAt)}
        </span>
''', '''          {shortAge(now - n.updatedAt)}
        </span>
        <People node={n} />
''')

sub('src/ui/style.css', '.changed { color', '''.people { display: inline-flex; align-items: center; gap: 3px; }
.who { display: inline-flex; position: relative; border-radius: 50%; }
.who img, .who i { width: 18px; height: 18px; border-radius: 50%; }
.who i { display: flex; align-items: center; justify-content: center; background: var(--ln); color: var(--tx2); font: normal 700 10px/1 inherit; }
.who i { font-size: 10px; font-style: normal; font-weight: 700; }
/* 作成者は輪で囲み、コメントした人との間を空ける。 */
.who.author { box-shadow: 0 0 0 1.5px var(--ac); }
.who.author:not(:last-child) { margin-right: 4px; }
.who .nm { display: none; position: absolute; left: 0; bottom: calc(100% + 4px); z-index: 3; padding: 2px 8px; border-radius: 4px; background: var(--tx); color: var(--bg); font-size: 12px; white-space: nowrap; }
.who:hover .nm, .who:focus-visible .nm { display: block; }
.changed { color''')
s=open('src/ui/style.css').read().replace('.who i { display: flex; align-items: center; justify-content: center; background: var(--ln); color: var(--tx2); font: normal 700 10px/1 inherit; }\n.who i { font-size: 10px; font-style: normal; font-weight: 700; }','.who i { display: flex; align-items: center; justify-content: center; background: var(--ln); color: var(--tx2); font-size: 10px; font-style: normal; font-weight: 700; }')
open('src/ui/style.css','w').write(s)

sub('src/ui/README.md', '出すツリーの中の行は消さない。初めに閉じるのは全部 done のツリーの根だけ。Needs you・In progress・検索の間は当たった行までの経路を開き、同じ親のほかの枝を「+ N more in this tree」にまとめる。', '初めに閉じるのは全部 done のツリーの根だけ。Active では同じ親の下の done の行（下に done でない行があるものは残す）を、Needs you・In progress・検索の間は当たらない枝を「+ N more in this tree」にまとめる。Needs you・In progress・検索では当たった行までの経路を開く。All と Done は行をまとめない。行には作成者とコメントした人のアイコンを出す（コメントした人は data.json に載る直近の分だけ）。')

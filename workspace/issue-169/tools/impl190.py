def edit(p, pairs):
    s = open(p).read()
    for a, b in pairs:
        assert s.count(a) == 1, a
        s = s.replace(a, b)
    open(p, 'w').write(s)

# Rows.tsx
p = 'src/ui/Rows.tsx'
s = open(p).read()
a = s.index('/** 作成者、コメントした人の順。')
b = s.index('/** 状態の形。')
people = '''function Person({ login, node }: { login: string; node: Node }) {
  const author = login === node.author;
  const label = `${login} (${author ? "author" : "commenter"})`;
  const src = avatarSrc(node.avatars?.[login]);
  return (
    <a class={author ? "who author" : "who"} href={profileUrl(login, src)} aria-label={label} target="_blank" rel="noopener noreferrer" onPointerEnter={keepInView} onFocus={keepInView}>
      {src ? <img src={src} alt="" width="18" height="18" loading="lazy" /> : <i aria-hidden="true">{login.slice(0, 1).toUpperCase()}</i>}
      <span class="nm">{label}</span>
    </a>
  );
}

/** 列に入らない人。「+N」で一覧を開く。 */
function Rest({ logins, node }: { logins: string[]; node: Node }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    // ボタンの focusout は使わない。Safari はクリックしたボタンにフォーカスを移さない。
    const leave = (e: Event) => {
      if (!box.current!.contains(e.target as globalThis.Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // App の Esc まで届くと、検索と行の選択も消える。
      e.stopPropagation();
      box.current!.querySelector("button")!.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", leave);
    document.addEventListener("focusin", leave);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", leave);
      document.removeEventListener("focusin", leave);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <span class="rest" ref={box}>
      <button type="button" aria-label={`${logins.length} more people`} aria-expanded={open} onClick={() => setOpen(!open)}>
        +{logins.length}
      </button>
      {open ? (
        <span class="list">
          {logins.map((login) => <Person key={login} login={login} node={node} />)}
        </span>
      ) : null}
    </span>
  );
}

/** 作成者、コメントした人の順。1 人 1 回。列の幅に入るのは 6 人までで、超える行は 4 人と「+N」にする。 */
function People({ node }: { node: Node }) {
  const logins = [...new Set([...(node.author === null ? [] : [node.author]), ...node.commenters])];
  const shown = logins.length > 6 ? 4 : logins.length;
  return (
    <>
      {logins.slice(0, shown).map((login) => <Person key={login} login={login} node={node} />)}
      {shown < logins.length ? <Rest logins={logins.slice(shown)} node={node} /> : null}
    </>
  );
}

'''
open(p, 'w').write(s[:a] + people + s[b:])
edit(p, [
    ('import type { ComponentChildren } from "preact";\n', 'import type { ComponentChildren } from "preact";\nimport { useEffect, useRef, useState } from "preact/hooks";\n'),
    ('(e.target as Element).closest("a, button")', '(e.target as Element).closest("a, button, .rest")'),
    ('''href={nodeUrl(repo, n)}>{n.title}</ExtLink>
        </span>
        {/* 値が無くても枠は残す。どの行でも同じ横位置に出すため。 */}''', '''href={nodeUrl(repo, n)}>{n.title}</ExtLink>
          {props.changed.has(changedKey(repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
        </span>
        {/* 値が無くても枠は残す。どの行でも同じ横位置に出すため。 */}'''),
    ('''          <span class="flags">
            {props.changed.has(changedKey(repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
            {n.state === "needs" ? <span class="tag">{STATE_WORD.needs}</span> : null}
          </span>
''', '''          <span class="agent">{n.agentLive && n.agent ? n.agent : ""}</span>
'''),
    ('''          <span class="agent">{n.agentLive && n.agent ? `${n.agent} working` : ""}</span>
''', ''),
])

p = 'src/ui/style.css'
s = open(p).read()
a = s.index('.tree { padding: 4px 0;')
b = s.index('.more { min-height: 28px; }')
rows = '''.tree { padding: 2px 0; border-bottom: 1px solid var(--ln); }
.row, .more { display: flex; align-items: stretch; }
.row { min-height: 34px; }
.row.needs { background: var(--ndbg); }
.row.toggles { cursor: pointer; }
.row.toggles:hover { background: var(--hover); box-shadow: inset 0 0 0 1px var(--guide); }
.row.needs.toggles:hover { background: var(--ndbg); }
.row.selected { box-shadow: inset 3px 0 0 var(--ac); }
.row.selected.toggles:hover { box-shadow: inset 3px 0 0 var(--ac), inset 0 0 0 1px var(--guide); }

/* 罫線。葉の行は、開閉の列まで横線を伸ばす。 */
.g { flex: 0 0 24px; position: relative; }
.g.v::before, .g.tee::before, .g.end::before { content: ""; position: absolute; left: 11px; top: 0; bottom: 0; border-left: 1.5px solid var(--guide); }
.g.end::before { bottom: auto; height: 17px; }
.g.tee::after, .g.end::after { content: ""; position: absolute; left: 11px; right: -2px; top: 17px; border-top: 1.5px solid var(--guide); }
.g.tee + .cv:empty, .g.end + .cv:empty { position: relative; }
.g.tee + span.cv::before, .g.end + span.cv::before { content: ""; position: absolute; left: 0; right: 3px; top: 17px; border-top: 1.5px solid var(--guide); }
.cv { flex: 0 0 22px; height: 34px; display: flex; align-items: center; justify-content: center; color: var(--tx2); font-size: 9px; }
/* 行は 2 段になることがある。開いた根元の罫線を、子の行まで途切れさせない。 */
button.cv { height: auto; align-self: stretch; position: relative; align-items: flex-start; padding-top: 10px; }
button.cv[aria-expanded="true"]::after { content: ""; position: absolute; left: 11px; top: 26px; bottom: 0; border-left: 1.5px solid var(--guide); }
button.cv::before { content: "▶"; }
button.cv[aria-expanded="true"]::before { content: "▼"; }
.ic { flex: 0 0 18px; display: flex; align-items: center; color: var(--tx2); }
.ic svg { width: 16px; height: 16px; }
.needs > .ic { color: var(--nd); }
.running > .ic { color: var(--ac); }
.done > .ic { color: var(--ok); }

/* 1 行: 左に題名、右に固定の列。題名の長さ、階層の深さ、値の有無で列の位置が変わらない。 */
.rb { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 0 8px; border-bottom: 1px solid color-mix(in srgb, var(--ln) 65%, transparent); }
.tree > .row:last-child .rb { border-bottom: 0; }
.head { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; }
.head > :not(.t) { flex: none; }
.t { min-width: 0; overflow-wrap: anywhere; }
.t:hover { text-decoration: underline; }
.head .t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.row.root .t { font-weight: 700; font-size: 15px; }
.row.done .t, .row.dimmed .t { color: var(--tx2); }
.row.done .t { font-weight: 400; }
.changed { color: var(--ac); font-size: 10px; }
.prt { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 700; line-height: 18px; padding: 0 7px; border-radius: 9px; border: 1px solid var(--ln); color: var(--pr); white-space: nowrap; }
.prt svg { width: 11px; height: 11px; }
/* 列は #番号、エージェント、子の進み具合、経過、人、フォローの順。 */
.meta { flex: none; display: grid; grid-template-columns: 40px 72px 62px 30px 104px 18px; align-items: center; column-gap: 8px; }
.meta > * { min-width: 0; }
.num, .ag, .progress, .agent { font-size: 12px; white-space: nowrap; }
.num, .ag, .progress { color: var(--tx2); }
.num, .ag { text-align: right; }
.ag.old { color: var(--old); }
.agent { color: var(--ac); overflow: hidden; text-overflow: ellipsis; }
.progress { display: flex; align-items: center; gap: 6px; }
.progress i { width: 32px; height: 5px; border-radius: 3px; background: var(--ln); overflow: hidden; }
.progress b { display: block; height: 100%; background: var(--ok); }
.follow { display: inline-flex; color: var(--tx2); padding: 2px; }
.follow[aria-pressed="true"] { color: var(--ac); }
.follow svg { width: 13px; height: 13px; }

/* 人は重ねて並べる。作成者は先頭で輪で囲み、次の人と重ねない。 */
.people { display: flex; align-items: center; padding-left: 2px; }
.people > .who + .who { margin-left: -5px; }
.people > .who.author + .who { margin-left: 0; }
.who { display: inline-flex; position: relative; border-radius: 50%; }
.who img, .who i { width: 18px; height: 18px; border-radius: 50%; }
.who i { display: flex; align-items: center; justify-content: center; background: var(--ln); color: var(--tx2); font-size: 10px; font-style: normal; font-weight: 700; }
.who:not(.author) img, .who:not(.author) i { box-shadow: 0 0 0 1.5px var(--bg); }
.who.author { box-shadow: 0 0 0 1.5px var(--ac); }
.who.author:not(:last-child) { margin-right: 4px; }
.who:hover, .who:focus-visible { z-index: 4; }
.who .nm { display: none; position: absolute; left: 0; bottom: calc(100% + 4px); z-index: 3; padding: 2px 8px; border-radius: 4px; background: var(--tx); color: var(--bg); font-size: 12px; white-space: nowrap; }
.who:hover .nm, .who:focus-visible .nm { display: block; }
/* 「+N」の一覧は右端をそろえて左へ開くので、画面の右にはみ出さない。 */
.rest { display: inline-flex; position: relative; cursor: default; }
.rest > button { width: 20px; height: 18px; font-size: 11px; font-weight: 700; color: var(--tx2); }
.list { position: absolute; right: 0; top: calc(100% + 4px); z-index: 5; display: grid; gap: 2px; padding: 6px; background: var(--bg); border: 1px solid var(--guide); border-radius: 8px; box-shadow: 0 4px 16px rgba(0, 0, 0, .2); }
.list .who { align-items: center; gap: 8px; padding: 2px 4px; border-radius: 4px; }
.list .who:hover { background: var(--hover); }
.list .who .nm { display: block; position: static; padding: 0; background: none; color: var(--tx); }

@container (max-width: 640px) {
  .rb { flex-direction: column; align-items: stretch; gap: 2px; padding: 6px 4px 6px 6px; }
  .head { flex: none; align-items: flex-start; }
  .head .t { white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-height: 20px; }
  .ic { align-items: flex-start; padding-top: 8px; }
  .cv { height: 32px; }
  button.cv { padding-top: 11px; }
  .g.end::before { height: 16px; }
  .g.tee::after, .g.end::after, .g.tee + span.cv::before, .g.end + span.cv::before { top: 16px; }
  /* 2 段目: #番号とエージェントは左、残りは右の固定の列。 */
  .meta { grid-template-columns: auto minmax(0, 1fr) 46px 28px 82px 18px; column-gap: 6px; min-height: 20px; }
  .num { text-align: left; }
  .progress { gap: 4px; }
  .progress i { width: 18px; }
  .people > .who + .who:not(.author + .who) { margin-left: -8px; }
}
'''
open(p, 'w').write(s[:a] + rows + s[b:])

edit('src/ui/README.md', [(
 '- 行は 2 段。', '- 行は 1 行で、左に題名（収まらなければ末尾を「…」）、右に固定の列。'
)] if False else [])
s = open('src/ui/README.md').read()
a = s.index('- 行は 2 段。')
b = s.index('\n', a)
s = s[:a] + '- 行は 1 行。左が状態の形・PR の印・題名（収まらなければ末尾を「…」にし、全文は title 属性）・更新の印、右が固定の列で #番号・作業中のエージェント（`agentLive` のときだけ）・子 Issue の進み具合・経過・人・フォロー（根のみ）。値が無くても列を残すので、題名の長さや階層で位置が変わらない。本体の幅が 640px 以下では、題名（2 行まで）の下の段に同じ項目を置き、#番号とエージェントだけ左に寄せる。Needs you は状態の形と行の地色で示す。人が 6 人を超える行は 4 人と「+N」にし、押すと残りの一覧が開く。PR は子 Issue より上に 1 行ずつ並べる。題名のリンクが GitHub を新しいタブで開く。配下のある行は、リンクとボタン以外のクリックでも開閉する。更新から 1 日を超えた経過は赤（`derive.isOutdated`）。' + s[b:]
open('src/ui/README.md', 'w').write(s)

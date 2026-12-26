def sub(p, old, new):
    s=open(p).read(); assert s.count(old)==1, (p,old[:50]); open(p,'w').write(s.replace(old,new))
R='src/ui/Rows.tsx'
s=open(R).read()
a=s.index('  return (\n    <div class={`row ${n.state}')
b=s.index('export function More(')
s=s[:a]+'''  // 三角のほか、行の余白でも開閉する。リンクやボタンは自分の動作を持ち、文字を選んだドラッグの終わりは開閉ではない。
  const toggleFromRow = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button") || getSelection()?.isCollapsed === false) return;
    props.onToggle(line);
  };
  return (
    <div
      class={`row ${n.state}${root ? " root" : ""}${line.hasChildren ? " toggles" : ""}${line.dimmed ? " dimmed" : ""}${props.selected ? " selected" : ""}`}
      data-key={line.key}
      onClick={line.hasChildren ? toggleFromRow : undefined}
    >
      <Guides guides={line.guides} />
      {line.hasChildren ? (
        <button
          type="button"
          class="cv"
          aria-label={line.expanded ? "Collapse" : "Expand"}
          aria-expanded={line.expanded}
          onClick={() => props.onToggle(line)}
        />
      ) : (
        <span class="cv" />
      )}
      <span class="ic">
        <StateIcon state={n.state} />
      </span>
      <span class="rb">
        <span class="head">
          {n.kind === "pr" ? <PrTag /> : null}
          <ExtLink class="t" title={n.title} href={nodeUrl(repo, n)}>{n.title}</ExtLink>
        </span>
        {/* 値が無くても枠は残す。どの行でも同じ横位置に出すため。 */}
        <span class="meta">
          <span class="num">#{n.number}</span>
          <span class="flags">
            {props.changed.has(changedKey(repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
            {n.state === "needs" ? <span class="tag">{STATE_WORD.needs}</span> : null}
          </span>
          <span class="progress" title={entry.progress.total ? "Child issues done" : undefined}>
            {entry.progress.total ? (
              <>
                <i aria-hidden="true">
                  <b style={{ width: `${(entry.progress.done / entry.progress.total) * 100}%` }} />
                </i>
                {entry.progress.done}/{entry.progress.total}
              </>
            ) : null}
          </span>
          <span class="agent">{n.agentLive && n.agent ? `${n.agent} working` : ""}</span>
          <span class={`ag${n.state !== "done" && isOutdated(n, now) ? " old" : ""}`}>{shortAge(now - n.updatedAt)}</span>
          <span class="people">
            <People node={n} />
          </span>
          <span class="bell-slot">
            {follows && root && n.kind === "issue" && follows.author === n.author ? <FollowButton follows={follows} rootKey={rootKey(repo, n)} number={n.number} /> : null}
          </span>
        </span>
      </span>
    </div>
  );
}

'''+s[b:]
open(R,'w').write(s)
sub(R,'''  if (!logins.length) return null;
  return (
    <span class="people">
''','''  return (
    <>
''')
sub(R,'''      })}
    </span>
  );
}''','''      })}
    </>
  );
}''')
sub(R,'リンク先は repo/kind/number から作った URL だけ。','リンク先はここで URL を組み立てたものだけ。')

C='src/ui/style.css'
sub(C,'.row:hover { background: var(--hover); }\n','')
sub(C,'.row.selected { box-shadow: inset 3px 0 0 var(--ac); }\n','''.row.toggles { cursor: pointer; }
.row.toggles:hover { background: var(--hover); box-shadow: inset 0 0 0 1px var(--guide); }
.row.needs.toggles:hover { background: var(--ndbg); }
.row.selected { box-shadow: inset 3px 0 0 var(--ac); }
.row.selected.toggles:hover { box-shadow: inset 3px 0 0 var(--ac), inset 0 0 0 1px var(--guide); }
''')
sub(C,'button.cv::before { content: "▶"; }\n','''/* 開閉のある行は 2 行ぶんの高さを持つ。開いた根元の罫線を、子の行まで途切れさせない。 */
button.cv { height: auto; align-self: stretch; position: relative; align-items: flex-start; padding-top: 9px; }
button.cv[aria-expanded="true"]::after { content: ""; position: absolute; left: 11px; top: 25px; bottom: 0; border-left: 1.5px solid var(--guide); }
button.cv::before { content: "▶"; }
''')
sub(C,'.rb { flex: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; min-width: 0; padding: 5px 8px; }\n','''.rb { flex: 1; min-width: 0; padding: 5px 8px; }
.head { display: flex; align-items: flex-start; gap: 8px; }
/* 2 行目は右端から数えた固定の枠。題名の長さ、階層の深さ、値の有無で位置が変わらない。左端の枠だけが縮む。 */
.meta { display: grid; grid-template-columns: minmax(0, 48px) 84px 84px 116px 32px 112px 18px; grid-template-areas: "num flags progress agent age people bell"; justify-content: end; align-items: center; column-gap: 8px; min-height: 22px; }
.meta > * { min-width: 0; }
.meta .num { grid-area: num; text-align: right; }
.flags { grid-area: flags; display: flex; align-items: center; gap: 4px; }
.meta .progress { grid-area: progress; }
.agent { grid-area: agent; color: var(--tx2); font-size: 12px; text-align: right; overflow-wrap: anywhere; }
.meta .ag { grid-area: age; text-align: right; }
.meta .people { grid-area: people; }
.bell-slot { grid-area: bell; display: flex; }
/* 1 行に並ばない幅では 2 段にする。考え方は同じで、右端の枠から位置が決まる。 */
@container (max-width: 700px) {
  .meta { grid-template-columns: minmax(0, 116px) 40px 88px 18px; grid-template-areas: "flags num progress progress" "agent age people bell"; column-gap: 6px; }
}
''')
sub(C,'.people { display: inline-flex; align-items: center; gap: 3px; }','/* 人が多いときは枠の中で折り返す。省かず、ほかの枠もずらさない。 */\n.people { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 3px; padding-left: 2px; }')
sub(C,'.wrap { max-width: 900px; }','.wrap { max-width: 900px; container-type: inline-size; }')
sub(C,'.g.tee::after, .g.end::after { left: 7px; }','.g.tee::after, .g.end::after { left: 7px; }\n  button.cv[aria-expanded="true"]::after { left: 8px; }')

M='src/ui/README.md'
s=open(M).read()
a=s.index('- 行は、状態の形'); b=s.index('- `screenUrl.ts`')
s=s[:a]+'''- 行は 2 段。1 段目は状態の形・PR の印・題名、2 段目は #番号・Needs you・子 Issue の進み具合・作業中のエージェント（`agentLive` のときだけ）・経過・人・フォロー（根のみ）。2 段目は右端から数えた固定の枠に置き、値が無くても枠を空けるので、題名の長さや階層で位置が変わらない（本体の幅が狭いと 2 段目はさらに 2 段になる）。PR は子 Issue より上に 1 行ずつ並べる。題名のリンクが GitHub を新しいタブで開く。配下のある行は、リンクとボタン以外のクリックでも開閉する。更新から 1 日を超えた経過は赤（`derive.isOutdated`）。
'''+s[b:]
s=s.replace('リンク先は `derive.nodeUrl` / `derive.newIssueUrl` が作った URL だけ。','リンク先は `derive.nodeUrl` / `derive.newIssueUrl` が作った URL、`Rows.tsx` が login から作る人（bot は App）のページ、GitHub App のインストール先だけ。')
open(M,'w').write(s)

T='src/ui/App.test.tsx'
sub(T,'''  it("clicking a row adds nothing and removes nothing", async () => {
    await mount();
    await click(row(`${W}#issue1`));
    expect(rowKeys()).toEqual(ACTIVE_ROWS);
    expect(compact(host.querySelector("main"))).not.toContain("Opened by");
  });

''','')

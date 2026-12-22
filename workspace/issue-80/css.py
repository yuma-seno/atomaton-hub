def sub(p, old, new, n=1):
    s = open(p).read()
    assert s.count(old) == n, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
C='src/ui/style.css'
s=open(C).read()
s=s.replace('--st:','--old:').replace('var(--st)','var(--old)')
a=s.index('.ov { position: fixed'); b=s.index('.x { width: 30px')
s=s[:a]+s[b:]
a=s.index('.db { padding'); b=s.index('.act { margin: 0')
s=s[:a]+s[b:]
lines=s.split('\n')
lines=[l for l in lines if not l.startswith(('.stale > .ic','  .ov {','  .dlg {','.row.stale .st'))]
open(C,'w').write('\n'.join(lines))
sub(C, ', .dlg:focus-visible {', ' {')
sub(C, '.pl.s {', '.pl.warn {')
sub(C, ', .row.stale .st {', ' {')
sub(C, '.row.root .t {', '.t { color: inherit; text-decoration: none; }\n.t:hover { text-decoration: underline; }\n.row.root .t {')
sub(C, '.row.needs .ag { color: var(--nd); font-weight: 600; }', '.row.needs .ag { color: var(--nd); font-weight: 600; }\n.row .ag.old, .act .old { color: var(--old); font-weight: 600; }')
sub(C, '.act { margin: 0; padding-left: 18px; color: var(--tx); }', '.det { display: grid; gap: 6px; padding: 4px 10px 10px 38px; font-size: 13px; overflow-wrap: anywhere; }\n.act { margin: 0; padding-left: 18px; color: var(--tx); }')

def rm_line(p, start):
    s=open(p).read().split('\n')
    keep=[l for l in s if not l.startswith(start)]
    assert len(keep)==len(s)-1,(p,start)
    open(p,'w').write('\n'.join(keep))
U='src/ui/README.md'
sub(U, 'needs / stalled があれば', 'needs があれば')
rm_line(U, '- 行（`Rows.tsx`')
sub(U, '- 設定・取得状況・ヘルプ', '- 行（`Rows.tsx` の `Row`）を押すと、その場で詳細（`Details`）と配下の行が開閉する（アコーディオン）。番号は行の先頭。題名のリンクだけが GitHub を新しいタブで開く。更新から 1 日を超えた日付は赤（`derive.isOutdated`）。エージェント名は作業中（`agentLive`）のときだけ出す。\n- 取得状況・ヘルプ')
sub(U, 'In progress / Open / Done）はここだけ', 'In progress / Open / Done）はここだけ') if False else None
sub(U, '（Needs you / Stalled / In progress / Open / Done）', '（Needs you / In progress / Open / Done）')
sub('src/model/README.md', '集約状態・stale・優先順', '集約状態・更新の古さ・優先順')

p='src/ui/style.css'; s=open(p).read()
def cut(a,b,new=""):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
# 旧い一括ボタン
cut('.tools {','/* 行: 状態アイコン')
# 旧いカード表示
i=s.index('.cards { display: grid; grid-template-columns: repeat(2')
j=s.index('.calm {',i); j=s.index('\n',j)+1
a=s.rfind('/*',0,i)
if s[a:i].count('\n')<=1: i=a
s=s[:i]+s[j:]
i=s.index('@media (max-width: 600px) {'); j=s.index('/* 通知ベルとパネル */')
s=s[:i]+'''@media (max-width: 600px) {
  .top { padding: 8px 12px; gap: 8px; flex-wrap: wrap; }
  .top b, .top .new-issue { display: none; }
  .burger, .where { display: inline-block; }
  .where { font-size: 15px; min-width: 0; overflow-wrap: anywhere; }
  .upd { order: 1; flex-basis: 100%; white-space: normal; font-size: 12px; }
  .upd i { width: 36px; margin-left: 6px; }
  .btn { padding: 4px 8px; }
  .body { display: block; }
  .side { display: none; position: fixed; inset: 0 auto 0 0; z-index: 31; width: min(270px, 80vw); overflow: auto; }
  .side.open { display: block; }
  .scrim { display: block; position: fixed; inset: 0; z-index: 30; background: rgba(0, 0, 0, .3); }
  .fl { padding: 10px 10px 12px; gap: 8px 12px; }
  .q { flex: 1 1 100%; max-width: none; }
  .cards { padding: 0 10px 40px; gap: 14px; }
  .card { padding: 10px 8px; }
  /* 1 行目は三角・名前・+ Issue、2 行目は件数（名前の頭にそろえる） */
  .rh { display: grid; grid-template-columns: 14px minmax(0, 1fr) auto; grid-template-areas: "cv rn ni" ". meta meta"; gap: 6px 10px; }
  .rh .cv { grid-area: cv; }
  .rn { grid-area: rn; }
  .ni { grid-area: ni; }
  .meta { grid-area: meta; }
  .cnt { margin-left: 0; }
  /* 2 行目（状態・補足・経過）は題名の頭にそろえ、経過は右端に置く */
  .row { grid-template-columns: 20px auto minmax(0, 1fr); grid-template-areas: "ic lead mn" ". . rt"; row-gap: 2px; align-items: start; padding: 6px 8px; }
  .row .rt { justify-content: flex-start; flex-wrap: wrap; gap: 4px 8px; }
  .row .ag { margin-left: auto; }
  .row .mn { align-items: flex-start; }
  .row .mn .prt { margin-left: auto; }
  .row .lead { align-items: flex-start; padding-top: 1px; grid-row: 1 / 3; }
  .lead .g { width: 10px; margin-left: 4px; }
  .det { padding-left: 36px; }
}

'''+s[j:]
open(p,'w').write(s)

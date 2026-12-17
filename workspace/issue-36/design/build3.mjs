// 第 3 弾: 装飾を落とした共通スタイル + ツリー表示。node build3.mjs
import fs from "node:fs";
const D = "/tmp/atomaton-workspace/design";
fs.mkdirSync(`${D}/out3`, { recursive: true });
fs.mkdirSync("/tmp/render", { recursive: true });

const WORD = { needs: "要対応", stale: "止まっている", running: "進行中", open: "open", done: "完了" };
const PRI = ["needs", "stale", "running", "open", "done"];
const I = (n, t, s, age, x = {}) => ({ kind: "issue", n, t, s, age, ...x });
const P = (n, t, s, age, x = {}) => ({ kind: "pr", n, t, s, age, ...x });
const REPOS = [
  { name: "atomaton-hub", fresh: true, items: [
    I(34, "ダッシュボードの作り直し", "needs", "2日", { why: "UI 案の選択待ち", kids: [
      I(35, "データ層：前回の内容を保持", "running", "12分", { agent: "engineer", kids: [P(41, "データ層の実装", "running", "10分")] }),
      I(36, "UI 案を見た目で比べる", "needs", "2日", { agent: "designer" }),
      I(37, "UI の実装（案が決まるまで保留）", "open", "2日"),
    ] }),
    I(31, "ヘッダーのダーク対応", "done", "2日前", { kids: [P(33, "ダーク対応のスタイル", "done", "2日前")] }),
  ] },
  { name: "atomaton-api", fresh: true, items: [
    I(112, "認証トークン期限切れ時の挙動", "needs", "5日", { why: "方針の質問に回答待ち", kids: [
      I(113, "リフレッシュ処理の追加", "open", "5日"),
      P(120, "期限切れ時の再発行", "needs", "1日"),
    ] }),
    I(118, "ページネーションの上限", "running", "41分", { agent: "engineer", kids: [P(121, "上限を 100 件に", "running", "30分")] }),
    I(119, "レート制限ヘッダー", "running", "1時間", { agent: "engineer" }),
    I(109, "CORS 設定の修正", "done", "昨日", { kids: [P(110, "許可オリジンの追加", "done", "昨日")] }),
  ] },
  { name: "mobile-app", fresh: true, items: [
    I(77, "通知の許可ダイアログ", "stale", "14日", { why: "エージェントが止まっている", kids: [I(78, "許可文言の見直し", "open", "14日")] }),
    I(81, "オフライン時の表示", "running", "3時間", { agent: "engineer", kids: [P(84, "キャッシュ表示の追加", "running", "2時間")] }),
  ] },
  { name: "docs-site", fresh: false, items: [
    I(21, "料金ページの文言", "needs", "6時間", { why: "文言の確認待ち" }),
    I(24, "多言語対応の下調べ", "open", "4日", { kids: [I(25, "対応言語の洗い出し", "open", "4日"), P(26, "調査メモ", "open", "3日")] }),
  ] },
  { name: "billing-service", fresh: false, items: [
    I(58, "返金処理", "needs", "1日", { why: "レビュー待ち", kids: [P(59, "返金 API の追加", "needs", "1日")] }),
    I(60, "請求書 PDF のレイアウト", "open", "3日"),
  ] },
  { name: "infra", fresh: false, fold: true, items: [
    I(9, "Terraform state の移行", "stale", "9日", { why: "9日間動きなし", kids: [I(10, "plan の差分確認", "stale", "9日")] }),
    I(11, "監視アラートの整理", "open", "6日"),
  ] },
  { name: "design-system", fresh: false, items: [I(14, "ダーク配色の見直し", "running", "25分", { agent: "designer" })] },
];
const walk = (items, f, depth = 0) => items.forEach((i) => { f(i, depth); walk(i.kids || [], f, depth + 1); });
const FLAT = [];
REPOS.forEach((r, ri) => walk(r.items, (i) => FLAT.push({ ...i, repo: r.name, ri, kids: undefined, top: !!r.items.includes(i) })));
const ISS = FLAT.filter((i) => i.kind === "issue");
const cnt = (s) => (s === "all" ? ISS.length : ISS.filter((i) => i.s === s).length);
const rank = (i) => PRI.indexOf(i.s);

const CSS = `
:root{--bg:#fff;--tx:#1f2328;--mu:#656d76;--ln:#d8dee4;--hv:#f6f8fa;--ac:#0969da;--ov:rgba(31,35,40,.4);
--needs:#cf222e;--stale:#9a6700;--running:#0969da;--open:#656d76;--done:#1a7f37}
:root[data-theme=dark]{--bg:#0d1117;--tx:#e6edf3;--mu:#8b949e;--ln:#30363d;--hv:#161b22;--ac:#58a6ff;--ov:rgba(1,4,9,.7);
--needs:#ff7b72;--stale:#d29922;--running:#58a6ff;--open:#8b949e;--done:#3fb950}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--tx);font:14px/1.5 -apple-system,"Segoe UI","Hiragino Sans","Yu Gothic UI",Meiryo,"Noto Sans JP",sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh}
.mw{max-width:1040px;margin:0 auto;padding:0 20px}
.top{border-bottom:1px solid var(--ln)}.hd{display:flex;align-items:center;gap:16px;height:44px}
.hd b{font-size:15px}.hd .st{margin-left:auto;color:var(--mu);font-size:13px}.hd .lk{color:var(--mu);font-size:13px}
.bar{display:flex;align-items:center;gap:20px;border-bottom:1px solid var(--ln)}
.tabs{display:flex;gap:2px}.tabs span{padding:9px 10px;color:var(--mu);border-bottom:2px solid transparent;margin-bottom:-1px;font-size:14px;white-space:nowrap}.tabs span.on{color:var(--tx);font-weight:700;border-color:var(--tx)}
.ctl{margin-left:auto;display:flex;gap:8px}.ctl span{border:1px solid var(--ln);border-radius:4px;padding:2px 10px;font-size:13px;color:var(--mu);line-height:22px;white-space:nowrap}
.flt{display:flex;gap:18px;padding:9px 0;font-size:13px;color:var(--mu);border-bottom:1px solid var(--ln)}
.flt span.on{color:var(--tx);font-weight:700;text-decoration:underline;text-underline-offset:5px}.flt b{font-weight:400;margin-left:4px;font-variant-numeric:tabular-nums}.flt .r{margin-left:auto;color:var(--ac)}
main{padding-top:4px;padding-bottom:40px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none;background:var(--c)}
.needs{--c:var(--needs)}.stale{--c:var(--stale)}.running{--c:var(--running)}.done{--c:var(--done)}
.open .dot,.dot.open{background:transparent;box-shadow:inset 0 0 0 1.5px var(--open)}
.mu{color:var(--mu)}.ref{color:var(--mu);font-variant-numeric:tabular-nums;font-size:13px}
.age{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}.needs>.age,.age.needs{color:var(--needs)}.stale>.age,.age.stale{color:var(--stale)}
.pr{font-size:11px;color:var(--mu);border:1px solid var(--ln);border-radius:3px;padding:0 4px;line-height:16px}
h2.sh{font-size:13px;font-weight:700;padding:16px 0 6px;display:flex;gap:8px;align-items:center}h2.sh span{font-weight:400;color:var(--mu)}
/* 行 */
.row{display:grid;grid-template-columns:12px 150px 44px 1fr 90px 56px;gap:10px;align-items:center;padding:7px 4px;border-bottom:1px solid var(--ln)}
.row:hover{background:var(--hv)}.row .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* ツリー */
.tr{display:flex;align-items:center;gap:8px;padding:5px 4px;border-bottom:1px solid var(--ln);min-height:34px}
.tr:hover,.tr.sel{background:var(--hv)}
.g{display:inline-block;width:18px;align-self:stretch;border-left:1px solid var(--ln);margin-left:4px;flex:none}
.cv{width:14px;height:14px;flex:none;position:relative;color:var(--mu)}
.cv::before{content:"";position:absolute;left:3px;top:3px;width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(-45deg)}
.cv.o::before{transform:rotate(45deg);top:2px}.cv.n::before{display:none}
.tr .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tr .t.rp{font-weight:700}
.tr .rl,.tr .ag{color:var(--mu);font-size:12px;white-space:nowrap}.tr .age{width:48px;flex:none}
.tr .fr{color:var(--mu);font-size:12px;white-space:nowrap;width:76px;text-align:right}
/* カード・ボード・表 */
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding-top:14px}
.bx{border:1px solid var(--ln);border-radius:4px}.bx h3{font-size:14px;padding:8px 12px;border-bottom:1px solid var(--ln);display:flex;justify-content:space-between}.bx h3 span{font-weight:400;color:var(--mu);font-size:12px}
.bx .li{display:flex;gap:8px;align-items:baseline;padding:6px 12px;border-bottom:1px solid var(--ln)}.bx .li:last-child{border:0}.bx .li .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bx .li .dot{align-self:center}
.board{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;padding-top:14px;align-items:start}
.board h3{font-size:13px;display:flex;justify-content:space-between;padding-bottom:6px;border-bottom:2px solid var(--tx)}.board h3 span{font-weight:400;color:var(--mu)}
.bc{padding:8px 0;border-bottom:1px solid var(--ln)}.bc .t{font-weight:700;line-height:1.4}.bc .m{display:flex;justify-content:space-between;color:var(--mu);font-size:12px;margin-top:2px}
table{width:100%;border-collapse:collapse;margin-top:6px}th,td{padding:8px 8px;border-bottom:1px solid var(--ln);text-align:center;font-variant-numeric:tabular-nums}th{font-size:12px;color:var(--mu);font-weight:400;border-bottom:1px solid var(--tx)}th:first-child,td:first-child{text-align:left}td:first-child{font-weight:700}td.z{color:var(--ln)}
.sec{margin-top:18px}.sec>.h{display:flex;gap:10px;align-items:baseline;padding:6px 4px;border-bottom:2px solid var(--tx)}.sec>.h b{font-size:14px}.sec>.h span{color:var(--mu);font-size:12px}
/* ダイアログ */
.ov{position:fixed;inset:0;background:var(--ov);display:flex;align-items:center;justify-content:center;padding:28px;z-index:9}
.dlg{background:var(--bg);width:700px;max-height:100%;border:1px solid var(--ln);border-radius:6px;box-shadow:0 8px 28px rgba(0,0,0,.25);display:flex;flex-direction:column;overflow:hidden}
.dh{display:flex;gap:16px;padding:14px 18px;border-bottom:1px solid var(--ln);align-items:flex-start}.dh .tt{flex:1;min-width:0}.dh h2{font-size:17px;line-height:1.4;margin-top:2px}
.btn{border:1px solid var(--ln);border-radius:4px;padding:2px 10px;font-size:13px;line-height:22px;white-space:nowrap;background:var(--bg)}.acts{display:flex;gap:6px;flex:none}
.db{padding:6px 18px 14px;overflow:hidden}.db h4{font-size:12px;font-weight:400;color:var(--mu);padding:12px 0 4px}
.kv{display:grid;grid-template-columns:5em 1fr;gap:2px 12px;padding:6px 0}.kv dt{color:var(--mu)}.kv dd{margin:0}
.cm{padding:5px 0;border-bottom:1px solid var(--ln)}.cm small{color:var(--mu);margin-right:8px}
.back{pointer-events:none}
@media (max-width:640px){
.mw{padding:0 12px}.hd .lk,.hd .st small{display:none}.bar{flex-direction:column;align-items:stretch;gap:0}.tabs{overflow-x:auto}.tabs span{padding:9px 7px;font-size:13px}.ctl{margin:8px 0}.ctl span{flex:1}.flt{overflow-x:auto;gap:14px}.flt span{white-space:nowrap}
.row{grid-template-columns:12px 1fr 52px;grid-template-areas:"d r a" ". t t"}.row .dot{grid-area:d}.row .rp{grid-area:r}.row .n,.row .ag,.row .sw{display:none}.row .t{grid-area:t;white-space:normal}.row .age{grid-area:a}
.tr .rl,.tr .ag{display:none}.tr .t{white-space:normal}.tr{align-items:flex-start;padding:7px 4px}.tr .dot{margin-top:7px}.tr .cv{margin-top:3px}.tr .fr{display:none}
.grid{grid-template-columns:1fr}.board{display:flex;overflow-x:auto;gap:12px}.board>section{flex:0 0 74%}
th,td{padding:7px 3px;font-size:12px}
.ov{padding:0;align-items:flex-end}.dlg{width:100%;height:calc(100% - 40px);border-radius:8px 8px 0 0;border-width:1px 0 0}.dh h2{font-size:15px}.db{flex:1}.btn .lb{display:none}
}
`;

const dot = (s) => `<i class="dot ${s}"></i>`;
const TABS = ["集約", "カード", "一覧", "ボード", "表", "リポ別", "ツリー"];
const shell = (view, on, body, dialog = "") => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${view}</title><style>/*FONTFACE*/${CSS}</style></head><body><div class="${dialog ? "back" : ""}">
<div class="top"><div class="mw hd"><b>atomaton hub</b><span class="st">更新中 3/7 <small>· 前回（3分前）の内容を表示中</small></span><span class="lk">再取得</span><span class="lk">テーマ</span><span class="lk">メニュー</span></div></div>
<div class="mw"><div class="bar"><div class="tabs">${TABS.map((t) => `<span class="${t === view ? "on" : ""}">${t}</span>`).join("")}</div><div class="ctl"><span>検索</span><span>リポジトリ ▾</span></div></div>
<div class="flt">${[["すべて", "all"], ["要対応", "needs"], ["止まっている", "stale"], ["進行中", "running"], ["open", "open"], ["完了", "done"]].map(([l, k]) => `<span class="${k === on ? "on" : ""}">${l}<b>${cnt(k)}</b></span>`).join("")}${on !== "all" ? `<span class="r">解除</span>` : ""}</div>
<main>${body}</main></div></div>${dialog}</body></html>`;

const rows = (l) => l.map((i) => `<div class="row ${i.s}">${dot(i.s)}<span class="rp mu">${i.repo}</span><span class="n ref">#${i.n}</span><span class="t">${i.t}</span><span class="ag mu">${i.agent || ""}</span><span class="age">${i.age}</span></div>`).join("");

// 集約
const sections = (s, note) => { const l = ISS.filter((i) => i.s === s); return `<div class="sec"><div class="h"><b>${WORD[s]} ${l.length}</b><span>${note}</span></div>${l.map((i) => `<div class="row ${i.s}">${dot(i.s)}<span class="rp mu">${i.repo}</span><span class="n ref">#${i.n}</span><span class="t">${i.t}${i.why ? `<span class="mu"> — ${i.why}</span>` : ""}</span><span class="ag"></span><span class="age">${i.age}</span></div>`).join("")}</div>`; };
const V = {};
V["集約"] = [shell("集約", "all", sections("needs", "待ちが長い順") + sections("stale", "動きがない期間が長い順") + `<div class="sec"><div class="h"><b>進行中 ${cnt("running")}</b><span>畳んでいます</span></div></div><div class="sec"><div class="h"><b>open ${cnt("open")} · 完了 ${cnt("done")}</b><span>畳んでいます</span></div></div>`)];
V["カード"] = [shell("カード", "all", `<div class="grid">${REPOS.map((r) => `<section class="bx"><h3>${r.name}<span>${r.fresh ? "取得済み" : "前回の内容"}</span></h3>${ISS.filter((i) => i.repo === r.name).sort((a, b) => rank(a) - rank(b)).slice(0, 4).map((i) => `<div class="li ${i.s}">${dot(i.s)}<span class="t">${i.t}</span><span class="age">${i.age}</span></div>`).join("")}</section>`).join("")}</div>`)];
V["一覧"] = [shell("一覧", "all", ISS.slice().sort((a, b) => rank(a) - rank(b)).map((i) => `<div class="row ${i.s}">${dot(i.s)}<span class="rp mu">${i.repo}</span><span class="n ref">#${i.n}</span><span class="t">${i.t}</span><span class="sw mu">${WORD[i.s]}</span><span class="age">${i.age}</span></div>`).join(""))];
V["ボード"] = [shell("ボード", "all", `<div class="board">${PRI.map((s) => `<section class="${s}"><h3>${WORD[s]}<span>${cnt(s)}</span></h3>${ISS.filter((i) => i.s === s).map((i) => `<div class="bc"><div class="t">${i.t}</div><div class="m"><span>${i.repo} #${i.n}</span><span class="age ${i.s}">${i.age}</span></div></div>`).join("")}</section>`).join("")}</div>`)];
V["表"] = [shell("表", "all", `<table><thead><tr><th>リポジトリ</th>${PRI.map((s) => `<th>${WORD[s]}</th>`).join("")}</tr></thead><tbody>${REPOS.map((r) => `<tr><td>${r.name}</td>${PRI.map((s) => { const n = ISS.filter((i) => i.repo === r.name && i.s === s).length; return n ? `<td style="color:var(--${s})">${n}</td>` : `<td class="z">–</td>`; }).join("")}</tr>`).join("")}</tbody></table>`)];
V["リポ別"] = [shell("リポ別", "needs", REPOS.map((r) => { const l = ISS.filter((i) => i.repo === r.name && i.s === "needs"); return l.length ? `<div class="sec"><div class="h"><b>${r.name}</b><span>要対応 ${l.length} / 全 ${ISS.filter((i) => i.repo === r.name).length} 件 · ${r.fresh ? "取得済み" : "前回の内容"}</span></div>${rows(l.map((i) => ({ ...i, agent: "" })))}</div>` : ""; }).join(""))];

// ツリー
const roll = (n) => { const c = {}; let pr = 0, is = 0; walk(n.kids || n.items || [], (i) => { c[i.s] = (c[i.s] || 0) + 1; i.kind === "pr" ? pr++ : is++; }); return { c, pr, is }; };
const rtxt = (r, repo) => { const a = PRI.filter((s) => r.c[s] && (repo || s === "needs" || s === "stale")).map((s) => `${WORD[s]} ${r.c[s]}`); return a.join(" · "); };
const guides = (d) => `<span class="g"></span>`.repeat(d);
const node = (i, d, sel) => {
  const k = i.kids || [];
  const kidsOpen = !(i.collapsed) && k.length;
  const cv = k.length ? `<span class="cv ${kidsOpen ? "o" : ""}"></span>` : `<span class="cv n"></span>`;
  const r = roll(i);
  const info = !kidsOpen && k.length ? [r.is ? `子 ${r.is}` : "", r.pr ? `PR ${r.pr}` : ""].filter(Boolean).join(" · ") : (i.agent || i.why || "");
  const self = `<div class="tr ${i.s} ${sel ? "sel" : ""}">${guides(d)}${cv}${dot(i.s)}${i.kind === "pr" ? `<span class="pr">PR</span>` : ""}<span class="ref">#${i.n}</span><span class="t">${i.t}</span><span class="rl">${info}</span><span class="age">${i.age}</span></div>`;
  return self + (kidsOpen ? k.map((c) => node(c, d + 1, false)).join("") : "");
};
// 一部だけ畳む
REPOS[0].items[1].collapsed = true; REPOS[1].items[3].collapsed = true; REPOS[3].items[1].collapsed = true;
const repoRow = (r) => { const ro = roll(r); const open = !r.fold; return `<div class="tr" style="background:var(--hv)"><span class="cv ${open ? "o" : ""}"></span><span class="t rp">${r.name}</span><span class="rl">${rtxt(ro, true)}</span><span class="fr">${r.fresh ? "取得済み" : "前回の内容"}</span></div>` + (open ? r.items.map((i) => node(i, 1, i.n === 34)).join("") : ""); };
const treeBody = `${REPOS.map(repoRow).join("")}`;
V["ツリー"] = [shell("ツリー", "all", treeBody)];

// ダイアログ（ツリーの上）
const mini = (i, d) => `<div class="tr ${i.s}" style="min-height:30px">${guides(d)}${dot(i.s)}${i.kind === "pr" ? `<span class="pr">PR</span>` : ""}<span class="ref">#${i.n}</span><span class="t">${i.t}</span><span class="age">${i.age}</span></div>` + (i.kids || []).map((c) => mini(c, d + 1)).join("");
const n34 = REPOS[0].items[0];
const dlg = `<div class="ov"><div class="dlg" role="dialog" aria-label="Issue の詳細"><div class="dh"><div class="tt"><span class="ref">atomaton-hub #34</span><h2>ダッシュボードの作り直し：前回の内容を保持して即表示、並びを安定させ、認知負荷を下げる</h2></div><div class="acts"><span class="btn">新しいタブで開く ↗</span><span class="btn" title="閉じる (Esc)">×</span></div></div>
<div class="db"><dl class="kv"><dt>状態</dt><dd>${dot("needs")} 要対応 — UI 案の選択待ち</dd><dt>待ち</dt><dd>2日</dd><dt>担当</dt><dd>designer</dd></dl>
<h4>子 Issue と PR</h4>${n34.kids.map((c) => mini(c, 0)).join("")}
<h4>最近のやり取り</h4><div class="cm"><small>designer 10:30</small>現状の画面は目的に合っていません。</div><div class="cm"><small>atomaton 10:32</small>#35 を engineer に依頼しました。</div><div class="cm"><small>yuma-seno 10:33</small>実際に見える UI 案を作ってほしい。</div></div></div></div>`;
V["ダイアログ"] = [shell("ツリー", "all", treeBody, dlg)];

const font = (w) => `@font-face{font-family:"Noto Sans JP";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/tmp/fnt/node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-${w}-normal.woff2`).toString("base64")}) format("woff2")}`;
const FF = font(400) + font(700);
const KEY = { 集約: "agg", カード: "card", 一覧: "list", ボード: "board", 表: "table", リポ別: "repo", ツリー: "tree", ダイアログ: "tree-dialog" };
for (const [k, [h]] of Object.entries(V)) {
  fs.writeFileSync(`${D}/out3/${KEY[k]}.html`, h.replace("/*FONTFACE*/", ""));
  for (const t of ["light", "dark"]) fs.writeFileSync(`/tmp/render/${KEY[k]}-${t}.html`, h.replace("/*FONTFACE*/", FF).replace("<html ", `<html data-theme="${t}" `));
}
console.log(Object.values(KEY).join(" "));

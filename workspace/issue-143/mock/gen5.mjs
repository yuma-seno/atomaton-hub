// v5 mockups for issue #143 stage 2. Counts are computed from the rows, not typed in.
import { readFileSync, writeFileSync } from "node:fs";
const f400 = readFileSync("/tmp/fontwork/nsjp400.woff2").toString("base64");
const f700 = readFileSync("/tmp/fontwork/nsjp700.woff2").toString("base64");
const css = `
@font-face { font-family: "NSJP"; font-weight: 400; src: url("data:font/woff2;base64,${f400}") format("woff2"); }
@font-face { font-family: "NSJP"; font-weight: 700; src: url("data:font/woff2;base64,${f700}") format("woff2"); }
* { margin:0; padding:0; box-sizing:border-box; }
:root { --bg:#f7f7f5; --sf:#fff; --ln:#e4e4df; --tx:#1f1f1d; --tx2:#5c5c57; --nd:#b4410a; --ndbg:#fcefe6; --ac:#1d5fd1; --ok:#3d7a4a; --pr:#6b3fc4; --prbg:#efe9fb; }
body { font-family:"NSJP", sans-serif; background:var(--bg); color:var(--tx); font-size:14px; }
.top { height:52px; display:flex; align-items:center; gap:12px; padding:0 18px; background:var(--sf); border-bottom:1px solid var(--ln); position:relative; z-index:4; }
.top .name { font-weight:700; font-size:16px; }
.top .sp { flex:1; }
.upd { font-size:12.5px; color:var(--tx2); white-space:nowrap; }
.btn { border:1px solid var(--ln); border-radius:6px; padding:4px 10px; background:var(--sf); color:var(--tx); font-size:13px; display:inline-flex; align-items:center; gap:6px; white-space:nowrap; }
.bell { position:relative; padding:5px 8px; }
.bell svg { width:16px; height:16px; display:block; }
.badge { position:absolute; top:-6px; right:-6px; min-width:18px; height:18px; padding:0 5px; border-radius:9px; background:var(--nd); color:var(--bg); font-size:11px; font-weight:700; line-height:18px; text-align:center; }
.shell { display:flex; flex:1; min-height:0; }
.side { width:232px; flex:none; background:var(--sf); border-right:1px solid var(--ln); padding:14px 10px; }
.side h3 { font-size:12px; color:var(--tx2); font-weight:700; padding:0 8px 8px; }
.repo-item { display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; font-size:14px; }
.repo-item.on { background:var(--bg); font-weight:700; }
.repo-item .n { margin-left:auto; font-size:12px; color:var(--tx2); white-space:nowrap; }
.pl { font-size:12px; padding:1px 9px; border-radius:10px; border:1px solid var(--ln); color:var(--tx2); background:var(--bg); white-space:nowrap; }
.pl.n { color:var(--nd); background:var(--ndbg); border-color:var(--nd); font-weight:600; }
.main { flex:1; min-width:0; padding:18px 20px; overflow:hidden; }
.filters { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; padding:0 0 12px; }
.fg { font-size:12px; color:var(--tx2); margin-right:2px; }
.fc { font-size:12.5px; padding:4px 11px; border-radius:999px; border:1px solid var(--ln); background:var(--sf); color:var(--tx2); white-space:nowrap; }
.fc.on { background:var(--tx); color:#fff; border-color:var(--tx); }
.fsep { width:1px; height:18px; background:var(--ln); margin:0 4px; }
.repo-card { background:var(--sf); border:1px solid var(--ln); border-radius:12px; padding:10px 10px 12px; margin-bottom:16px; }
.rh { display:flex; align-items:center; gap:8px 12px; flex-wrap:wrap; padding:4px 6px 10px; }
.rh .tg { color:var(--tx2); font-size:12px; width:14px; text-align:center; }
.rn { font-size:17px; font-weight:700; letter-spacing:-.01em; }
.cnt { margin-left:auto; font-size:12px; color:var(--tx2); white-space:nowrap; }
.addb { font-size:12.5px; font-weight:700; color:var(--tx); border:1px solid var(--tx); border-radius:6px; padding:3px 9px; white-space:nowrap; background:var(--sf); }
.row { display:grid; grid-template-columns:20px minmax(0,1fr) auto; gap:0 8px; align-items:center; min-height:36px; padding:4px 10px; border-radius:8px; }
.row.needs { background:var(--ndbg); }
.row.done .t { color:var(--tx2); font-weight:400; }
.ic { display:flex; align-items:center; justify-content:center; }
.ic svg { width:18px; height:18px; }
.needs .ic { color:var(--nd); } .running .ic { color:var(--ac); } .open .ic { color:var(--tx2); } .done .ic { color:var(--ok); }
.mn { display:flex; align-items:stretch; min-width:0; }
.g { display:inline-block; width:18px; align-self:stretch; border-left:1.5px solid var(--ln); margin-left:6px; }
.cv { width:14px; display:inline-flex; align-items:center; justify-content:center; color:var(--tx2); font-size:11px; margin-right:4px; align-self:center; }
.ref { font-size:12.5px; color:var(--tx2); margin-right:6px; align-self:center; white-space:nowrap; }
.t { font-size:15px; font-weight:600; color:var(--tx); line-height:1.4; align-self:center; min-width:0; }
.row.child .t { font-size:14px; font-weight:400; }
.prt { display:inline-flex; align-items:center; font-size:11px; font-weight:700; color:var(--pr); background:var(--prbg); border-radius:5px; padding:1px 6px; margin-left:6px; align-self:center; white-space:nowrap; }
.rt { display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--tx2); white-space:nowrap; }
.st { display:none; }
.needs .st { display:inline-block; color:var(--nd); background:var(--sf); border:1.5px solid var(--nd); border-radius:6px; padding:0 7px; font-size:12px; font-weight:700; line-height:20px; }
.ag { width:40px; text-align:right; }
.needs .ag { color:var(--nd); font-weight:700; }
.dd { position:absolute; top:52px; right:70px; width:360px; background:var(--sf); border:1px solid var(--ln); border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.12); z-index:5; overflow:hidden; }
.dd .hd { padding:12px 14px; font-weight:700; border-bottom:1px solid var(--ln); }
.dd .it { padding:11px 14px; border-bottom:1px solid var(--ln); }
.dd .it:last-child { border-bottom:none; }
.dd .it .a { font-size:14px; font-weight:700; }
.dd .it .b { font-size:12.5px; color:var(--tx2); margin-top:3px; }
.drawer { position:absolute; left:0; top:0; bottom:0; width:270px; background:var(--sf); border-right:1px solid var(--ln); box-shadow:4px 0 20px rgba(0,0,0,.14); padding:14px 10px; z-index:6; }
.scrim { position:absolute; left:270px; right:0; top:0; bottom:0; background:rgba(20,20,18,.28); z-index:5; }
.ph-top { height:52px; display:flex; align-items:center; gap:10px; padding:0 12px; background:var(--sf); border-bottom:1px solid var(--ln); position:relative; z-index:4; }
.ph-top .sp { flex:1; }
.ph-main { padding:12px 10px; overflow:hidden; }
.phone .fc { font-size:12px; padding:3px 9px; }
.phone .filters { flex-wrap:wrap; }
.phone .row { grid-template-columns:20px minmax(0,1fr); row-gap:2px; }
.phone .ic { grid-row:1 / span 2; align-self:start; margin-top:6px; }
.phone .mn { grid-column:2; display:flex; }
.phone .ref { width:44px; margin-right:0; }
.phone .t { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:block; flex:1; }
.phone .prt { margin-left:6px; }
.phone .rt { grid-column:2; font-size:12px; padding-left:calc(var(--lv) * 24px + 62px); min-width:0; gap:0; }
.phone .rl { flex:1; min-width:0; display:flex; align-items:center; gap:8px; overflow:hidden; }
.phone .ag { flex:none; width:40px; text-align:right; }
.collapsed .rowwrap { display:none; }
.phone .rh { flex-wrap:nowrap; }
.phone .rn { min-width:0; flex:0 1 auto; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.phone .tg, .phone .pl, .phone .cnt, .phone .addb { flex:none; }
.phone .cnt { margin-left:0; }
.phone .addb { margin-left:auto; }
.phone .rn { overflow:visible; text-overflow:clip; min-width:auto; flex:none; }
.phone .rh2 { display:flex; align-items:center; gap:6px; padding:0 6px 10px 32px; font-size:12px; }
.phone .slot { min-width:84px; display:inline-flex; }
.phone .rh2 .cnt { margin-left:0; }
`;
const G = {
  needs: `<svg viewBox="0 0 16 16"><rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="currentColor"/><path d="M8 4.6v4.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.6" r="1" fill="#ffffff"/></svg>`,
  running: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 8V4.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  open: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
  done: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.6 8.2l1.7 1.7 3.2-3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
const LABEL = { needs: "要対応", running: "動作中", open: "未着手", done: "完了" };
const BELL = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8a4 4 0 0 0-4 4v2.6L2.6 11v1h10.8v-1L12 8.4V5.8a4 4 0 0 0-4-4Zm-1.6 11.4a1.7 1.7 0 0 0 3.2 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const bell = (n) => `<span class="btn bell" aria-label="通知 ${n} 件">${BELL}${n ? `<span class="badge">${n}</span>` : ""}</span>`;

const trees = {
  "atomaton-hub": [
    { n: 143, level: 0, state: "needs", title: "画面を IDE として作り直す", age: "2m", kids: true, open: true, note: "子 1/3 完了" },
    { n: 144, level: 1, state: "done", title: "要件とメンタルモデル", age: "1d" },
    { n: 145, level: 1, state: "needs", title: "デザイン画像（段2）", age: "5m", note: "案の選択待ち" },
    { n: 146, level: 1, state: "open", title: "実装（段3）", age: "—" },
    { n: 142, level: 0, state: "running", title: "画面を開いたとき、一覧がすぐ出ない", age: "14m", agent: "engineer" },
    { n: 139, level: 0, state: "needs", title: "通知の文面を直す", age: "3h", note: "CI 赤 · テスト 2 件", pr: true },
    { n: 137, level: 0, state: "done", title: "README の起動手順を直す", age: "2d", pr: true },
  ],
  "awesome-atomaton": [
    { n: 58, level: 0, state: "running", title: "例の並びを増やす", age: "40m", agent: "engineer" },
    { n: 55, level: 0, state: "done", title: "ライセンス表記", age: "5d", pr: true },
  ],
  "sandbox-app": [
    { n: 4, level: 0, state: "open", title: "試作の画面", age: "3d", kids: true, open: true },
    { n: 3, level: 1, state: "done", title: "最初の一覧", age: "4d" },
    { n: 2, level: 0, state: "open", title: "初期の構成", age: "9d" },
  ],
};
const collapsedRepos = new Set(["awesome-atomaton", "sandbox-app"]); // shown folded in the mockups
const all = Object.values(trees).flat();
const cnt = (s) => all.filter((r) => r.state === s).length;
const total = all.length;

const row = (r, phone) => {
  const cv = r.kids ? `<span class="cv">${r.open ? "▾" : "▸"}</span>` : `<span class="cv"></span>`;
  const gs = '<i class="g"></i>'.repeat(r.level);
  const rl = `${r.state === "needs" ? `<span class="st">要対応</span>` : ""}${r.agent ? `<span>${r.agent} 作業中</span>` : ""}${r.note ? `<span>${r.note}</span>` : ""}`;
  const rt = phone
    ? `<span class="rt" style="--lv:${r.level}"><span class="rl">${rl}</span><span class="ag">${r.age}</span></span>`
    : `<span class="rt"><span class="st">要対応</span>${r.agent ? `<span>${r.agent} 作業中</span>` : ""}${r.note ? `<span>${r.note}</span>` : ""}<span class="ag">${r.age}</span></span>`;
  return `<div class="row ${r.state}${r.level === 0 ? " root" : " child"}"><span class="ic">${G[r.state]}</span><span class="mn">${gs}${cv}<span class="ref">#${r.n}</span><span class="t">${r.title}</span>${r.pr ? `<span class="prt">PR</span>` : ""}</span>${rt}</div>`;
};

const repoCardOld = (name, phone, folded) => {
  const rows = trees[name];
  const nd = rows.filter((r) => r.state === "needs").length;
  const rn = rows.filter((r) => r.state === "running").length;
  const pills = [nd ? `<span class="pl n">要対応 ${nd}</span>` : "", rn ? `<span class="pl">動作中 ${rn}</span>` : ""].join("");
  return `<section class="repo-card ${folded ? "collapsed" : ""}"><div class="rh"><span class="tg">${folded ? "▸" : "▾"}</span><span class="rn">${name}</span>${pills}<span class="cnt">${rows.length} 件</span><a class="addb">＋ Issue</a></div><div class="rowwrap">${rows.map((r) => row(r, phone)).join("")}</div></section>`;
};

const filterBar = (phone, active = "all") => {
  const st = [["all", `すべて ${total}`], ["needs", `要対応 ${cnt("needs")}`], ["running", `動作中 ${cnt("running")}`], ["open", `未着手 ${cnt("open")}`], ["done", `完了 ${cnt("done")}`]];
  const kind = [["ki", "Issue・PR"], ["i", "Issue"], ["p", "PR"]];
  return `<div class="filters"><span class="fg">状態</span>${st.map(([k, l]) => `<span class="fc ${k === active ? "on" : ""}">${l}</span>`).join("")}${phone ? "" : `<span class="fsep"></span><span class="fg">種類</span>${kind.map(([k, l], i) => `<span class="fc ${i === 0 ? "on" : ""}">${l}</span>`).join("")}<span class="fsep"></span><span class="fc">完了を隠す</span>`}</div>${phone ? `<div class="filters"><span class="fg">種類</span>${kind.map(([k, l], i) => `<span class="fc ${i === 0 ? "on" : ""}">${l}</span>`).join("")}<span class="fc">完了を隠す</span></div>` : ""}`;
};

const counts = (name) => ({ nd: trees[name].filter((r) => r.state === "needs").length, rn: trees[name].filter((r) => r.state === "running").length });
const repoCard = (name, phone, folded) => {
  if (!phone) return repoCardOld(name, phone, folded);
  const rows = trees[name];
  const nd = rows.filter((r) => r.state === "needs").length;
  const rn = rows.filter((r) => r.state === "running").length;
  const slot = (x) => `<span class="slot">${x}</span>`;
  const head = `<div class="rh"><span class="tg">${folded ? "▸" : "▾"}</span><span class="rn">${name}</span><a class="addb">＋ Issue</a></div><div class="rh2">${slot(nd ? `<span class="pl n">要対応 ${nd}</span>` : "")}${slot(rn ? `<span class="pl">動作中 ${rn}</span>` : "")}<span class="cnt">${rows.length} 件</span></div>`;
  return `<section class="repo-card ${folded ? "collapsed" : ""}">${head}<div class="rowwrap">${rows.map((r) => row(r, phone)).join("")}</div></section>`;
};
const repoList = (sel) => Object.keys(trees).map((k) => {
  const c = counts(k);
  return `<div class="repo-item ${sel === k ? "on" : ""}"><span>${k}</span><span class="n">${c.nd ? `<span class="pl n">要対応 ${c.nd}</span>` : ""}</span></div>`;
}).join("");
const side = (sel) => `<aside class="side"><h3>リポジトリ（${Object.keys(trees).length}）</h3><div class="repo-item ${sel === "all" ? "on" : ""}"><span>すべて</span><span class="n">要対応 ${cnt("needs")}</span></div>${repoList(sel)}</aside>`;
const header = `<header class="top"><span class="name">hub</span><span class="upd">保存済み 12:04 · 最新を確認中</span><span class="sp"></span>${bell(cnt("needs"))}<span class="btn">New Issue</span><span class="btn">⋯</span></header>`;
const dropdown = `<div class="dd"><div class="hd">通知 · ${cnt("needs")}</div>
  <div class="it"><div class="a">#142 保存の形式を変えてよいか</div><div class="b">engineer が判断を待っています · 2 分前</div></div>
  <div class="it"><div class="a">PR #151 一覧の読み込み経路</div><div class="b">reviewer 通過 · 承認の番 · 18 分前</div></div>
  <div class="it"><div class="a">PR #149 段1 の要件を取り込む</div><div class="b">CI 緑 · merge の番 · 1 時間前</div></div></div>`;
const doc = (w, h, body, cls = "") => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>${css}html,body{width:${w}px;height:${h}px;overflow:hidden}</style></head><body class="${cls}">${body}</body></html>`;
const pcMain = (main, sel) => main;
const allPC = `${filterBar(false)}${Object.keys(trees).map((k) => repoCard(k, false, collapsedRepos.has(k))).join("")}`;
const pcFrame = (main, sel, extra = "") => `<div style="height:900px;display:flex;flex-direction:column;position:relative">${header}${extra}<div class="shell">${side(sel)}<div class="main">${main}</div></div></div>`;
const phHead = `<div class="ph-top"><span class="btn">☰</span><span class="name">すべて</span><span class="sp"></span>${bell(cnt("needs"))}<span class="btn">⋯</span></div>`;
const allPhone = `${filterBar(true)}${Object.keys(trees).map((k) => repoCard(k, true, k !== "atomaton-hub")).join("")}`;
const outs = {
  "v5-pc-all.html": doc(1440, 900, pcFrame(allPC, "all")),
  "v5-pc-repo.html": doc(1440, 900, pcFrame(`${filterBar(false, "needs")}${repoCard("atomaton-hub", false, false)}`, "atomaton-hub")),
  "v5-pc-bell.html": doc(1440, 900, pcFrame(allPC, "all", dropdown)),
  "v5-phone-all.html": doc(360, 844, `<div style="height:844px;display:flex;flex-direction:column">${phHead}<div class="ph-main phone">${allPhone}</div></div>`, "phone"),
  "v5-phone-drawer.html": doc(360, 844, `<div style="height:844px;position:relative;display:flex;flex-direction:column">${phHead}<div class="ph-main phone">${allPhone}</div><div class="scrim"></div><div class="drawer"><h3 style="font-size:12px;color:var(--tx2);padding:0 8px 8px">リポジトリ（3）</h3><div class="repo-item"><span>すべて</span><span class="n">要対応 ${cnt("needs")}</span></div>${repoList("atomaton-hub")}</div></div>`, "phone"),
};
for (const [n, h] of Object.entries(outs)) writeFileSync(`/tmp/mock/${n}`, h);
console.log("wrote", Object.keys(outs).length, "needs", cnt("needs"), "running", cnt("running"), "open", cnt("open"), "done", cnt("done"), "total", total);

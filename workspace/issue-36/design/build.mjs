// 使い方: node build.mjs  → out/ に案の HTML、render/ に撮影用（フォント埋め込み・テーマ固定）を書く
import fs from "node:fs";
const D = "/tmp/atomaton-workspace/design";
fs.mkdirSync(`${D}/out`, { recursive: true });
fs.mkdirSync(`/tmp/render`, { recursive: true });

const REPOS = ["atomaton-hub", "atomaton-api", "mobile-app", "docs-site", "billing-service", "infra", "design-system"];
const WORD = { needs: "要対応", stale: "止まっている", running: "進行中", open: "open", done: "完了" };
const ICON = { needs: "●", stale: "▲", running: "◆", open: "○", done: "✓" };
const I = (r, n, t, s, age, extra = {}) => ({ r, n, t, s, age, ...extra });
const ISSUES = [
  I(1, 112, "認証トークン期限切れ時の挙動", "needs", "5日", { why: "方針の質問に回答待ち", w: 120 }),
  I(0, 34, "ダッシュボードの作り直し", "needs", "2日", { why: "UI 案の選択待ち", w: 48 }),
  I(4, 58, "返金処理の PR", "needs", "1日", { why: "レビュー待ち", w: 24, pr: true }),
  I(3, 21, "料金ページの文言", "needs", "6時間", { why: "文言の確認待ち", w: 6 }),
  I(2, 77, "通知の許可ダイアログ", "stale", "14日", { why: "エージェントが止まっている" }),
  I(5, 9, "Terraform state の移行", "stale", "9日", { why: "9日間動きなし" }),
  I(0, 35, "データ層：前回の内容を保持", "running", "12分", { agent: "engineer" }),
  I(6, 14, "ダーク配色の見直し", "running", "25分", { agent: "designer" }),
  I(1, 118, "ページネーションの上限", "running", "41分", { agent: "engineer" }),
  I(1, 119, "レート制限ヘッダー", "running", "1時間", { agent: "engineer" }),
  I(2, 81, "オフライン時の表示", "running", "3時間", { agent: "engineer" }),
  I(4, 60, "請求書 PDF のレイアウト", "open", "3日"),
  I(3, 24, "多言語対応の下調べ", "open", "4日"),
  I(5, 11, "監視アラートの整理", "open", "6日"),
  I(1, 109, "CORS 設定の修正", "done", "昨日"),
  I(0, 31, "ヘッダーのダーク対応", "done", "2日前"),
];
const by = (s) => ISSUES.filter((i) => i.s === s);
const cnt = (s) => by(s).length;
const ref = (i) => `${REPOS[i.r]} #${i.n}`;

const CSS = `
:root{--bg:#f4f6f8;--sf:#fff;--sf2:#f0f2f5;--tx:#1b1f24;--mu:#566170;--ln:#dfe3e8;
--needs:#c62828;--needs-bg:#fdeceb;--stale:#a85a00;--stale-bg:#fff1dc;--running:#1565c0;--running-bg:#e6f0fc;--open:#566170;--open-bg:#eceff3;--done:#2e7d32;--done-bg:#e7f4e8;--ac:#1565c0}
:root[data-theme=dark]{--bg:#0e1115;--sf:#171b21;--sf2:#1e242c;--tx:#e8ebef;--mu:#9aa5b3;--ln:#2a313a;
--needs:#ff8a80;--needs-bg:#3b1c1d;--stale:#ffb74d;--stale-bg:#392a12;--running:#7db9f5;--running-bg:#14263b;--open:#9aa5b3;--open-bg:#232a33;--done:#86cd8a;--done-bg:#17291a;--ac:#7db9f5}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#0e1115;--sf:#171b21;--sf2:#1e242c;--tx:#e8ebef;--mu:#9aa5b3;--ln:#2a313a;
--needs:#ff8a80;--needs-bg:#3b1c1d;--stale:#ffb74d;--stale-bg:#392a12;--running:#7db9f5;--running-bg:#14263b;--open:#9aa5b3;--open-bg:#232a33;--done:#86cd8a;--done-bg:#17291a;--ac:#7db9f5}}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--tx);font:15px/1.55 "Noto Sans JP",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.wrap{max-width:var(--mw,780px);margin:0 auto;padding:0 16px 40px}
header{position:sticky;top:0;background:var(--sf);border-bottom:1px solid var(--ln);z-index:2}
.hd{max-width:var(--mw,780px);margin:0 auto;display:flex;align-items:center;gap:12px;padding:10px 16px}
.brand{font-weight:700;letter-spacing:.01em}
.upd{margin-left:auto;display:flex;align-items:baseline;gap:8px;font-size:13px;color:var(--mu)}
.upd b{color:var(--tx);font-weight:500}
.upd .sp{display:inline-block;width:10px;height:10px;border:2px solid var(--ac);border-right-color:transparent;border-radius:50%;align-self:center}
.ic{display:flex;gap:4px}.ic span{width:32px;height:32px;display:grid;place-items:center;border-radius:8px;color:var(--mu);font-size:16px}
.ic span:hover{background:var(--sf2)}
.bar{height:3px;background:var(--ln)}.bar i{display:block;height:100%;background:var(--ac);width:43%}
.pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:2px 9px;border-radius:99px;white-space:nowrap}
.pill.needs{color:var(--needs);background:var(--needs-bg)}.pill.stale{color:var(--stale);background:var(--stale-bg)}
.pill.running{color:var(--running);background:var(--running-bg)}.pill.open{color:var(--open);background:var(--open-bg)}.pill.done{color:var(--done);background:var(--done-bg)}
.mu{color:var(--mu)}.ref{font-size:12px;color:var(--mu);font-variant-numeric:tabular-nums}
.note{font-size:12px;color:var(--mu);margin-top:18px;text-align:center}
@media (max-width:640px){.hd{padding:9px 12px;gap:8px}.upd small{display:none}.wrap{padding:0 12px 32px}}
`;

const header = (mw) => `<header><div class="hd" style="--mw:${mw}px"><div class="brand">atomaton hub</div>
<div class="upd"><span class="sp"></span><b>更新中… 3/7</b><small>前回（3分前）の内容を表示中</small></div>
<div class="ic"><span title="再取得">⟳</span><span title="テーマ">☾</span><span title="メニュー：取得状況・設定">⋯</span></div></div><div class="bar"><i></i></div></header>`;

const page = (title, mw, css, body) => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>/*FONTFACE*/${CSS}:root{--mw:${mw}px}${css}</style></head><body>${header(mw)}${body}</body></html>`;

// ---------- 案 A：要対応を最上段に集約 ----------
const aRow = (i) => `<li class="arow ${i.s}"><div class="m"><div class="t">${i.t}</div><div class="ref">${ref(i)}${i.pr ? " · PR" : ""} · ${i.why}</div></div><div class="age">${i.age}<small>${i.s === "stale" ? "動きなし" : "待ち"}</small></div></li>`;
const repoCounts = (list) => {
  const m = {};
  list.forEach((i) => (m[REPOS[i.r]] = (m[REPOS[i.r]] || 0) + 1));
  return Object.entries(m).map(([k, v]) => `<span class="chip">${k} <b>${v}</b></span>`).join("");
};
const A = page("案A 要対応を最上段に集約", 780, `
.hero{padding:26px 0 14px}.hero h1{font-size:24px;line-height:1.35}.hero h1 em{font-style:normal;color:var(--needs)}
.hero p{color:var(--mu);font-size:14px;margin-top:4px}
.sum{display:flex;gap:8px;margin:14px 0 6px;flex-wrap:wrap}
.sum a{text-decoration:none;white-space:nowrap;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:10px;border:1px solid var(--ln);background:var(--sf);font-weight:700;font-size:14px}
.sum a b{font-size:20px;font-variant-numeric:tabular-nums}.sum .needs{color:var(--needs)}.sum .stale{color:var(--stale)}.sum .running{color:var(--running)}
.sec{margin-top:20px}.sec h2{font-size:14px;display:flex;gap:8px;align-items:center;margin-bottom:8px}
ul{list-style:none;padding:0;display:grid;gap:8px}
.arow{display:flex;justify-content:space-between;gap:14px;align-items:center;background:var(--sf);border:1px solid var(--ln);border-left:5px solid var(--c);border-radius:10px;padding:12px 16px}
.arow.needs{--c:var(--needs)}.arow.stale{--c:var(--stale)}
.arow .t{font-weight:700;font-size:16px}.age{font-weight:700;font-size:18px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--c)}.age small{display:block;font-size:11px;font-weight:400;color:var(--mu)}
.fold{margin-top:12px;background:var(--sf);border:1px solid var(--ln);border-radius:10px;padding:12px 16px}
.fold .h{display:flex;gap:8px;align-items:center;font-weight:700;font-size:14px}.fold .h span:first-child{color:var(--mu);font-size:11px}.fold .h .mu{margin-left:auto;font-weight:400;font-size:12px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.chip{font-size:12px;background:var(--sf2);border-radius:6px;padding:2px 8px;color:var(--mu)}.chip b{color:var(--tx)}
@media (max-width:640px){.hero h1{font-size:20px}.arow{padding:11px 12px}.arow .t{font-size:15px}.sum a{padding:7px 8px;gap:5px;flex:1;justify-content:center;font-size:13px}.fold .h .mu{display:none}}
`, `<main class="wrap">
<div class="hero"><h1>あなたが動くべきものが <em>4 件</em> あります</h1><p>止まっているものが 2 件。ほかは自動で進んでいます。</p></div>
<nav class="sum"><a class="needs" href="#n">要対応 <b>4</b></a><a class="stale" href="#s">止まっている <b>2</b></a><a class="running" href="#r">進行中 <b>5</b></a></nav>
<section class="sec" id="n"><h2><span class="pill needs">● 要対応</span><span class="mu">待ちが長い順</span></h2><ul>${by("needs").sort((a, b) => b.w - a.w).map(aRow).join("")}</ul></section>
<section class="sec" id="s"><h2><span class="pill stale">▲ 止まっている</span><span class="mu">動きがない期間が長い順</span></h2><ul>${by("stale").map(aRow).join("")}</ul></section>
<div class="fold"><div class="h"><span>▶</span>進行中 ${cnt("running")}<span class="mu">開くと一覧</span></div><div class="chips">${repoCounts(by("running"))}</div></div>
<div class="fold"><div class="h"><span>▶</span>そのほか open ${cnt("open")} ・ 完了 ${cnt("done")}<span class="mu">開くと一覧</span></div><div class="chips">${repoCounts([...by("open"), ...by("done")])}</div></div>
<p class="note">並びは、更新を始めた時点の待ち時間で固定。更新が 1 周終わったら 1 回だけ差し替えます。</p>
</main>`);

// ---------- 案 B：リポジトリ別カード ----------
const PRI = ["needs", "stale", "running", "open", "done"];
const bCard = (name, idx) => {
  const list = ISSUES.filter((i) => REPOS[i.r] === name).sort((a, b) => PRI.indexOf(a.s) - PRI.indexOf(b.s));
  const worst = list[0].s;
  const badges = PRI.filter((s) => list.some((i) => i.s === s)).map((s) => `<span class="pill ${s}">${ICON[s]} ${WORD[s]} ${list.filter((i) => i.s === s).length}</span>`).join("");
  const fresh = idx < 3;
  const rows = list.slice(0, 3).map((i) => `<li><span class="d ${i.s}" title="${WORD[i.s]}">${ICON[i.s]}</span><span class="tt">${i.t}</span><span class="ref">#${i.n} · ${i.age}</span></li>`).join("");
  const more = list.length > 3 ? `<div class="more">ほか ${list.length - 3} 件</div>` : "";
  return `<article class="card ${worst}"><div class="ch"><b>${name}</b></div><div class="bd">${badges}</div><ul>${rows}</ul>${more}<div class="cf ${fresh ? "ok" : ""}">${fresh ? "✓ 新しい内容を取得済み" : "⟳ 更新待ち（前回の内容）"}</div></article>`;
};
const B = page("案B リポジトリ別カード", 1040, `
.top{display:flex;gap:18px;align-items:center;flex-wrap:wrap;padding:20px 0 14px}.top h1{font-size:18px}
.top .s{display:flex;gap:8px;flex-wrap:wrap}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.card{background:var(--sf);border:1px solid var(--ln);border-top:4px solid var(--ln);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.card.needs{border-top-color:var(--needs)}.card.stale{border-top-color:var(--stale)}.card.running{border-top-color:var(--running)}
.ch b{font-size:16px}.bd{display:flex;gap:6px;flex-wrap:wrap}
ul{list-style:none;padding:0;display:grid;gap:6px}li{display:grid;grid-template-columns:16px 1fr auto;gap:6px;align-items:baseline;font-size:14px}
.d{font-size:11px}.d.needs{color:var(--needs)}.d.stale{color:var(--stale)}.d.running{color:var(--running)}.d.open{color:var(--open)}.d.done{color:var(--done)}
.tt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.more{font-size:12px;color:var(--mu)}
.cf{margin-top:auto;padding-top:8px;border-top:1px dashed var(--ln);font-size:12px;color:var(--mu)}.cf.ok{color:var(--done)}
@media (max-width:640px){.grid{grid-template-columns:1fr}}
`, `<main class="wrap"><div class="top"><h1>全 7 リポジトリ</h1><div class="s"><span class="pill needs">● 要対応 4</span><span class="pill stale">▲ 止まっている 2</span><span class="pill running">◆ 進行中 5</span></div></div>
<div class="grid">${REPOS.map(bCard).join("")}</div>
<p class="note">カードの順番は固定（登録順）。注意が必要なカードは上の色の帯で示し、位置は動かしません。</p></main>`);

// ---------- 案 C：1 行 1 件 + 絞り込み ----------
const cRow = (i) => `<li class="r ${i.s}"><span class="pill ${i.s}">${ICON[i.s]} ${WORD[i.s]}</span><span class="rp">${REPOS[i.r]}</span><span class="n">#${i.n}</span><span class="tt">${i.t}${i.pr ? ' <em>PR</em>' : ""}</span><span class="ag">${i.agent || ""}</span><span class="age">${i.age}</span></li>`;
const cSorted = [...by("needs").sort((a, b) => b.w - a.w), ...by("stale"), ...by("running"), ...by("open"), ...by("done")];
const C = page("案C コンパクト一覧＋絞り込み", 980, `
.tb{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:16px 0 10px}
.fs{display:flex;gap:8px}.f{border:1px solid var(--ln);background:var(--sf);border-radius:99px;padding:4px 12px;font-size:13px;font-weight:500;white-space:nowrap}.f b{font-variant-numeric:tabular-nums;margin-left:4px}
.f.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.in{margin-left:auto;display:flex;gap:8px}.in span{border:1px solid var(--ln);background:var(--sf);border-radius:8px;padding:4px 12px;font-size:13px;color:var(--mu)}
ul{list-style:none;padding:0;background:var(--sf);border:1px solid var(--ln);border-radius:12px;overflow:hidden}
.r{display:grid;grid-template-columns:116px 140px 46px 1fr 74px 56px;gap:10px;align-items:center;padding:9px 14px;border-bottom:1px solid var(--ln);font-size:14px}
.r:last-child{border-bottom:0}.r.done,.r.open{color:var(--mu)}
.rp,.n,.ag{font-size:12px;color:var(--mu)}.tt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tt em{font-style:normal;font-size:11px;border:1px solid var(--ln);border-radius:4px;padding:0 4px;color:var(--mu)}
.age{text-align:right;font-variant-numeric:tabular-nums;font-weight:700;font-size:13px}.r.needs .age{color:var(--needs)}.r.stale .age{color:var(--stale)}
.r.needs{box-shadow:inset 4px 0 0 var(--needs)}.r.stale{box-shadow:inset 4px 0 0 var(--stale)}
@media (max-width:640px){.in{margin-left:0;width:100%}.in span{flex:1}.fs{width:100%;overflow-x:auto}.tb{gap:8px}
.r{grid-template-columns:auto 1fr auto;grid-template-areas:"p rp age" "t t t";gap:2px 8px;padding:10px 12px}
.r .pill{grid-area:p;justify-self:start}.r .rp{grid-area:rp}.r .n,.r .ag{display:none}.r .tt{grid-area:t;white-space:normal;font-size:15px}.r .age{grid-area:age}}
`, `<main class="wrap"><div class="tb"><div class="fs"><span class="f on">すべて<b>16</b></span><span class="f">要対応<b>4</b></span><span class="f">止まっている<b>2</b></span><span class="f">進行中<b>5</b></span><span class="f">open<b>3</b></span><span class="f">完了<b>2</b></span></div>
<div class="in"><span>🔍 検索</span><span>リポジトリ ▾</span></div></div>
<ul>${cSorted.map(cRow).join("")}</ul>
<p class="note">並びは「状態 → 待ち時間」で固定。絞り込みは表示を減らすだけで、行を入れ替えません。</p></main>`);

// ---------- 書き出し ----------
const files = { a: A, b: B, c: C };
const font = (w) => `@font-face{font-family:"Noto Sans JP";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/tmp/fnt/node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-${w}-normal.woff2`).toString("base64")}) format("woff2")}`;
const FF = font(400) + font(700);
for (const [k, h] of Object.entries(files)) {
  fs.writeFileSync(`${D}/out/${k}.html`, h.replace("/*FONTFACE*/", ""));
  for (const t of ["light", "dark"]) fs.writeFileSync(`/tmp/render/${k}-${t}.html`, h.replace("/*FONTFACE*/", FF).replace("<html ", `<html data-theme="${t}" `));
}
console.log("ok");

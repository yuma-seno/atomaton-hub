// 第 2 弾: 切り替え式の表示 D ボード / E 表 / F リポ別 + Issue ダイアログ。node build2.mjs
import fs from "node:fs";
const D = "/tmp/atomaton-workspace/design";
fs.mkdirSync(`${D}/out`, { recursive: true });
fs.mkdirSync("/tmp/render", { recursive: true });

const REPOS = ["atomaton-hub", "atomaton-api", "mobile-app", "docs-site", "billing-service", "infra", "design-system"];
const WORD = { needs: "要対応", stale: "止まっている", running: "進行中", open: "open", done: "完了" };
const ICON = { needs: "●", stale: "▲", running: "◆", open: "○", done: "✓" };
const PRI = ["needs", "stale", "running", "open", "done"];
const I = (r, n, t, s, age, h, x = {}) => ({ r, n, t, s, age, h, ...x });
const ISSUES = [
  I(1, 112, "認証トークン期限切れ時の挙動", "needs", "5日", 120, { why: "方針の質問に回答待ち" }),
  I(0, 34, "ダッシュボードの作り直し", "needs", "2日", 48, { why: "UI 案の選択待ち" }),
  I(4, 58, "返金処理の PR", "needs", "1日", 24, { why: "レビュー待ち", pr: true }),
  I(3, 21, "料金ページの文言", "needs", "6時間", 6, { why: "文言の確認待ち" }),
  I(2, 77, "通知の許可ダイアログ", "stale", "14日", 336, { why: "エージェントが止まっている" }),
  I(5, 9, "Terraform state の移行", "stale", "9日", 216, { why: "9日間動きなし" }),
  I(0, 35, "データ層：前回の内容を保持", "running", "12分", 0.2, { agent: "engineer" }),
  I(6, 14, "ダーク配色の見直し", "running", "25分", 0.4, { agent: "designer" }),
  I(1, 118, "ページネーションの上限", "running", "41分", 0.7, { agent: "engineer" }),
  I(1, 119, "レート制限ヘッダー", "running", "1時間", 1, { agent: "engineer" }),
  I(2, 81, "オフライン時の表示", "running", "3時間", 3, { agent: "engineer" }),
  I(4, 60, "請求書 PDF のレイアウト", "open", "3日", 72),
  I(3, 24, "多言語対応の下調べ", "open", "4日", 96),
  I(5, 11, "監視アラートの整理", "open", "6日", 144),
  I(1, 109, "CORS 設定の修正", "done", "昨日", 24),
  I(0, 31, "ヘッダーのダーク対応", "done", "2日前", 48),
];
const by = (s, l = ISSUES) => l.filter((i) => i.s === s);
const sortWait = (l) => [...l].sort((a, b) => b.h - a.h);
const NOW34 = ISSUES[1];

const CSS = `
:root{--bg:#f4f6f8;--sf:#fff;--sf2:#f0f2f5;--tx:#1b1f24;--mu:#566170;--ln:#dfe3e8;--ov:rgba(20,26,34,.45);--sh:0 12px 40px rgba(0,0,0,.22);
--needs:#c62828;--needs-bg:#fdeceb;--stale:#a85a00;--stale-bg:#fff1dc;--running:#1565c0;--running-bg:#e6f0fc;--open:#566170;--open-bg:#eceff3;--done:#2e7d32;--done-bg:#e7f4e8;--ac:#1565c0}
:root[data-theme=dark]{--bg:#0e1115;--sf:#171b21;--sf2:#1e242c;--tx:#e8ebef;--mu:#9aa5b3;--ln:#2a313a;--ov:rgba(0,0,0,.62);--sh:0 12px 40px rgba(0,0,0,.6);
--needs:#ff8a80;--needs-bg:#3b1c1d;--stale:#ffb74d;--stale-bg:#392a12;--running:#7db9f5;--running-bg:#14263b;--open:#9aa5b3;--open-bg:#232a33;--done:#86cd8a;--done-bg:#17291a;--ac:#7db9f5}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--tx);font:15px/1.55 "Noto Sans JP",system-ui,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh}
.mw{max-width:1120px;margin:0 auto;padding:0 16px}
header{position:sticky;top:0;background:var(--sf);border-bottom:1px solid var(--ln);z-index:2}
.hd{display:flex;align-items:center;gap:12px;padding-top:10px;padding-bottom:10px}
.brand{font-weight:700}
.upd{margin-left:auto;display:flex;align-items:baseline;gap:8px;font-size:13px;color:var(--mu)}.upd b{color:var(--tx);font-weight:500}
.upd .sp{display:inline-block;width:10px;height:10px;border:2px solid var(--ac);border-right-color:transparent;border-radius:50%;align-self:center}
.ic{display:flex;gap:4px}.ic span{width:32px;height:32px;display:grid;place-items:center;border-radius:8px;color:var(--mu);font-size:16px}
.bar{height:3px;background:var(--ln)}.bar i{display:block;height:100%;background:var(--ac);width:43%}
.pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:2px 9px;border-radius:99px;white-space:nowrap}
.pill.needs{color:var(--needs);background:var(--needs-bg)}.pill.stale{color:var(--stale);background:var(--stale-bg)}.pill.running{color:var(--running);background:var(--running-bg)}.pill.open{color:var(--open);background:var(--open-bg)}.pill.done{color:var(--done);background:var(--done-bg)}
.mu{color:var(--mu)}.ref{font-size:12px;color:var(--mu);font-variant-numeric:tabular-nums}
.tools{padding-top:14px;display:grid;gap:10px}.tools>*{min-width:0}
.row1{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.seg{display:flex;background:var(--sf2);border:1px solid var(--ln);border-radius:10px;padding:3px;gap:2px}
.seg span{padding:4px 11px;border-radius:7px;font-size:13px;font-weight:500;color:var(--mu);white-space:nowrap}.seg span.on{background:var(--sf);color:var(--tx);font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.18)}
.seg i{font-style:normal;margin-right:4px}
.in{margin-left:auto;display:flex;gap:8px}.in span{border:1px solid var(--ln);background:var(--sf);border-radius:8px;padding:4px 12px;font-size:13px;color:var(--mu)}
.fs{display:flex;gap:8px}.f{border:1px solid var(--ln);background:var(--sf);border-radius:99px;padding:3px 12px;font-size:13px;font-weight:500;white-space:nowrap}.f b{margin-left:4px;font-variant-numeric:tabular-nums}.f.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.clr{font-size:12px;color:var(--ac);align-self:center;margin-left:4px;white-space:nowrap}
.main{padding-top:14px;padding-bottom:36px}
.note{font-size:12px;color:var(--mu);margin-top:16px;text-align:center}
.card{background:var(--sf);border:1px solid var(--ln);border-radius:12px}
.age{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.needs .age,.age.needs{color:var(--needs)}.stale .age,.age.stale{color:var(--stale)}
/* ダイアログ */
.ov{position:fixed;inset:0;background:var(--ov);z-index:10;display:flex}
.ov.modal{align-items:center;justify-content:center;padding:28px}
.ov.drawer{justify-content:flex-end}
.dlg{background:var(--sf);color:var(--tx);display:flex;flex-direction:column;box-shadow:var(--sh);overflow:hidden}
.modal .dlg{width:720px;max-height:100%;border-radius:16px;border:1px solid var(--ln)}
.drawer .dlg{width:540px;height:100%;border-left:1px solid var(--ln)}
.dh{display:flex;gap:12px;align-items:flex-start;padding:16px 18px 12px;border-bottom:1px solid var(--ln)}
.dh .tt{flex:1;min-width:0}.dh h2{font-size:18px;line-height:1.4;margin-top:4px}
.acts{display:flex;gap:6px;align-items:center;flex:none}
.btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--ln);background:var(--sf);color:var(--tx);border-radius:8px;padding:5px 11px;font-size:13px;font-weight:500;white-space:nowrap}
.btn.x{width:34px;height:32px;justify-content:center;padding:0;font-size:16px}
.db{flex:1;align-content:start;padding:14px 18px;overflow:hidden;display:grid;gap:14px}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.meta div{background:var(--sf2);border-radius:8px;padding:7px 10px;font-size:13px;font-weight:700}.meta small{display:block;font-weight:400;color:var(--mu);font-size:11px}
.db h3{font-size:12px;color:var(--mu);font-weight:700;margin-bottom:4px;letter-spacing:.03em}
.ask{border:1px solid var(--needs);background:var(--needs-bg);border-radius:10px;padding:10px 12px;font-size:14px}
.ask b{color:var(--needs)}
.cm{display:grid;gap:8px}.cm div{border-left:3px solid var(--ln);padding:2px 0 2px 10px;font-size:14px}.cm small{color:var(--mu);font-size:12px;display:block}
.dfoot{display:flex;gap:8px;padding:12px 18px;border-top:1px solid var(--ln);background:var(--sf2);align-items:center}
.dfoot .mu{font-size:12px;margin-left:auto}
.back{pointer-events:none}
@media (max-width:640px){
.hd{padding-top:9px;padding-bottom:9px;gap:8px}.upd small{display:none}.mw{padding:0 12px}
.seg{overflow-x:auto}.in{margin-left:0;width:100%}.in span{flex:1}.row1{flex-wrap:nowrap;flex-direction:column;align-items:stretch}.fs{overflow-x:auto}
.ov.modal,.ov.drawer{padding:0;align-items:flex-end;justify-content:stretch}
.modal .dlg,.drawer .dlg{width:100%;height:calc(100% - 44px);max-height:none;border-radius:16px 16px 0 0;border:0}
.meta{grid-template-columns:1fr 1fr}.acts .btn .lb{display:none}.acts .btn:not(.x){width:34px;height:32px;justify-content:center;padding:0}.db{flex:1}
.dh h2{font-size:16px}.dfoot .mu{display:none}
}
`;

const VIEWS = [["集約", "◎"], ["カード", "▦"], ["一覧", "☰"], ["ボード", "▥"], ["表", "▤"], ["リポ別", "❏"]];
const chips = (on) => {
  const c = [["すべて", 16, "all"], ["要対応", 4, "needs"], ["止まっている", 2, "stale"], ["進行中", 5, "running"], ["open", 3, "open"], ["完了", 2, "done"]];
  return c.map(([l, n, k]) => `<span class="f ${on === k ? "on" : ""}">${l}<b>${n}</b></span>`).join("");
};
const shell = (title, view, on, extra, css, body, dialog = "") => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>/*FONTFACE*/${CSS}${css}</style></head><body><div class="${dialog ? "back" : ""}">
<header><div class="mw hd"><div class="brand">atomaton hub</div><div class="upd"><span class="sp"></span><b>更新中… 3/7</b><small>前回（3分前）の内容を表示中</small></div><div class="ic"><span>⟳</span><span>☾</span><span>⋯</span></div></div><div class="bar"><i></i></div></header>
<div class="mw tools"><div class="row1"><div class="seg">${VIEWS.map(([n, i]) => `<span class="${n === view ? "on" : ""}"><i>${i}</i>${n}</span>`).join("")}</div><div class="in"><span>🔍 検索</span><span>リポジトリ ▾</span></div></div>
<div class="row1"><div class="fs">${chips(on)}</div>${extra || ""}</div></div>
<main class="mw main">${body}</main></div>${dialog}</body></html>`;

// ---- D ボード ----
const dCard = (i) => `<div class="bc ${i.s}"><div class="bt">${i.t}</div><div class="ref">${REPOS[i.r]} #${i.n}${i.pr ? " · PR" : ""}</div><div class="bf"><span class="mu">${i.why || (i.agent ? "担当 " + i.agent : "")}</span><span class="age">${i.age}</span></div></div>`;
const D_ = shell("案D ボード", "ボード", "all", "", `
.board{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;align-items:start}
.col{background:var(--sf2);border-radius:12px;padding:8px;display:grid;gap:8px;align-content:start}
.col h2{font-size:13px;display:flex;justify-content:space-between;align-items:center;padding:2px 4px}
.col.done,.col.open{opacity:.9}
.bc{background:var(--sf);border:1px solid var(--ln);border-left:4px solid var(--c,var(--ln));border-radius:9px;padding:9px 10px;display:grid;gap:3px}
.bc.needs{--c:var(--needs)}.bc.stale{--c:var(--stale)}.bc.running{--c:var(--running)}
.bt{font-weight:700;font-size:14px;line-height:1.4}.bf{display:flex;justify-content:space-between;gap:6px;font-size:12px;align-items:baseline}
.bf .age{font-size:13px}
@media (max-width:640px){.board{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:78%;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -12px;padding:0 12px}.col{scroll-snap-align:start}}
`, `<div class="board">${PRI.map((s) => {
  const l = s === "needs" || s === "stale" ? sortWait(by(s)) : by(s);
  return `<section class="col ${s}"><h2><span class="pill ${s}">${ICON[s]} ${WORD[s]}</span><b>${l.length}</b></h2>${l.map(dCard).join("")}</section>`;
}).join("")}</div><p class="note">列は状態で固定。更新が 1 周終わったときだけ、カードが列の中で入れ替わります。</p>`);

// ---- E 表（リポジトリ × 状態） ----
const cell = (r, s) => {
  const n = ISSUES.filter((i) => i.r === r && i.s === s).length;
  const sel = r === 1 && s === "needs";
  return `<td><span class="cn ${n ? s : "z"} ${sel ? "sel" : ""}">${n || "–"}</span></td>`;
};
const oldest = (r) => {
  const l = sortWait(ISSUES.filter((i) => i.r === r && (i.s === "needs" || i.s === "stale")));
  return l[0] ? `<span class="age ${l[0].s}">${l[0].age}</span>` : `<span class="mu">–</span>`;
};
const sel = ISSUES.filter((i) => i.r === 1 && i.s === "needs");
const E_ = shell("案E 表", "表", "all", "", `
table{width:100%;border-collapse:separate;border-spacing:0;background:var(--sf);border:1px solid var(--ln);border-radius:12px;overflow:hidden}
th,td{padding:10px 12px;text-align:center;border-bottom:1px solid var(--ln);font-size:14px}
th{font-size:12px;color:var(--mu);font-weight:700;background:var(--sf2)}th:first-child,td:first-child{text-align:left}
tr:last-child td{border-bottom:0}td:first-child{font-weight:700}
.cn{display:inline-grid;place-items:center;min-width:34px;height:28px;border-radius:8px;font-weight:700;font-variant-numeric:tabular-nums;padding:0 6px}
.cn.needs{background:var(--needs-bg);color:var(--needs)}.cn.stale{background:var(--stale-bg);color:var(--stale)}.cn.running{background:var(--running-bg);color:var(--running)}.cn.open{background:var(--open-bg);color:var(--open)}.cn.done{background:var(--done-bg);color:var(--done)}.cn.z{color:var(--ln);font-weight:400}
.cn.sel{outline:2px solid var(--tx);outline-offset:2px}
.pv{margin-top:14px;padding:12px 16px}.pv h2{font-size:14px;display:flex;gap:8px;align-items:center;margin-bottom:6px}
.pv .r{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid var(--ln)}.pv .r b{font-size:14px}
@media (max-width:640px){th,td{padding:8px 4px;font-size:12px}th:first-child,td:first-child{font-size:12px}.cn{min-width:26px;height:24px}.hide{display:none}}
`, `<table><thead><tr><th>リポジトリ</th>${PRI.map((s) => `<th>${WORD[s]}</th>`).join("")}<th>最長の待ち</th></tr></thead><tbody>
${REPOS.map((n, r) => `<tr><td>${n}</td>${PRI.map((s) => cell(r, s)).join("")}<td>${oldest(r)}</td></tr>`).join("")}</tbody></table>
<div class="card pv"><h2><span class="pill needs">● 要対応</span><span>atomaton-api</span><span class="mu">（選んだセル・1 件）</span></h2>${sel.map((i) => `<div class="r"><b>${i.t}</b><span><span class="ref">#${i.n} · ${i.why} ·</span> <span class="age needs">${i.age}</span></span></div>`).join("")}</div>
<p class="note">行はリポジトリの登録順で固定。数字を押すと、下にその区画の一覧が出ます。</p>`);

// ---- F リポ別（絞り込み：要対応） ----
const fSec = (n, r) => {
  const l = ISSUES.filter((i) => i.r === r && i.s === "needs");
  if (!l.length) return "";
  return `<section class="card fs2"><div class="fh"><b>${n}</b><span class="mu">全 ${ISSUES.filter((i) => i.r === r).length} 件のうち 要対応 ${l.length}</span><span class="fr ${r < 3 ? "ok" : ""}">${r < 3 ? "✓ 取得済み" : "⟳ 前回の内容"}</span></div>${l.map((i) => `<div class="fl"><span class="pill ${i.s}">${ICON[i.s]} ${WORD[i.s]}</span><span class="ft">${i.t}${i.pr ? " <em>PR</em>" : ""}</span><span class="ref">#${i.n}</span><span class="age needs">${i.age}</span></div>`).join("")}</section>`;
};
const F_ = shell("案F リポ別", "リポ別", "needs", `<span class="clr">絞り込みを解除</span>`, `
.fs2{margin-bottom:10px;overflow:hidden}.fh{display:flex;gap:10px;align-items:baseline;padding:10px 14px;background:var(--sf2);border-bottom:1px solid var(--ln)}
.fh b{font-size:15px}.fh .mu{font-size:12px}.fr{margin-left:auto;font-size:12px;color:var(--mu)}.fr.ok{color:var(--done)}
.fl{display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;padding:9px 14px;border-bottom:1px solid var(--ln);font-size:14px}.fl:last-child{border-bottom:0}
.ft{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ft em{font-style:normal;font-size:11px;border:1px solid var(--ln);border-radius:4px;padding:0 4px;color:var(--mu)}
.emp{text-align:center;color:var(--mu);font-size:13px;padding:6px}
@media (max-width:640px){.fl{grid-template-columns:auto 1fr auto;grid-template-areas:"p r a" "t t t"}.fl .pill{grid-area:p}.fl .ref{grid-area:r}.fl .age{grid-area:a}.fl .ft{grid-area:t;white-space:normal;font-size:15px}.fh .mu{display:none}}
`, `${REPOS.map(fSec).join("")}<p class="emp">要対応のないリポジトリ（design-system・infra・mobile-app）は、絞り込み中は出しません。</p><p class="note">リポジトリの順は登録順で固定。絞り込みは行を隠すだけで、並べ替えません。</p>`);

// ---- Issue ダイアログ ----
const dlg = (kind) => `<div class="ov ${kind}"><div class="dlg" role="dialog" aria-label="Issue の詳細">
<div class="dh"><div class="tt"><span class="ref">${REPOS[NOW34.r]} #${NOW34.n}</span> <span class="pill needs">● 要対応</span><h2>ダッシュボードの作り直し：前回の内容を保持して即表示、並びを安定させ、認知負荷を下げる</h2></div>
<div class="acts"><span class="btn"><span>↗</span><span class="lb">新しいタブで開く</span></span><span class="btn x" title="閉じる (Esc)">✕</span></div></div>
<div class="db"><div class="meta"><div><small>状態</small>要対応</div><div><small>待ち</small>2日</div><div><small>担当</small>designer</div><div><small>子 / PR</small>1 / 0</div></div>
<div class="ask"><b>あなたの番です：</b>UI 案（A〜F）から 1 つ選んでください。選ぶまで実装には進みません。</div>
<div><h3>最近のやり取り</h3><div class="cm"><div><small>designer · 10:30</small>現状の画面は目的に合っていません。作り直しの案は下のとおりです。</div><div><small>atomaton · 10:32</small>子 Issue #35（データ層）を engineer に依頼しました。</div><div><small>yuma-seno · 10:33</small>文字の案だと分からないので、実際に見える UI 案を作ってほしい。</div></div></div></div>
<div class="dfoot"><span class="btn">GitHub でコメントする ↗</span><span class="mu">Esc または外側のクリックで閉じる</span></div></div></div>`;

const pages = {
  d: D_, e: E_, f: F_,
  "dlg-modal": shell("ダイアログ（中央）", "ボード", "all", "", D_.match(/<style>[\s\S]*?<\/style>/)[0].slice(0, 0) + `
.board{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}.col{background:var(--sf2);border-radius:12px;padding:8px;display:grid;gap:8px;align-content:start}
.bc{background:var(--sf);border:1px solid var(--ln);border-left:4px solid var(--c,var(--ln));border-radius:9px;padding:9px 10px}.bc.needs{--c:var(--needs)}.bc.stale{--c:var(--stale)}.bc.running{--c:var(--running)}.bt{font-weight:700;font-size:14px}.bf{display:flex;justify-content:space-between;font-size:12px}.col h2{font-size:13px;display:flex;justify-content:space-between}
@media (max-width:640px){.board{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:78%;overflow:hidden}}`, `<div class="board">${PRI.map((s) => `<section class="col"><h2><span class="pill ${s}">${ICON[s]} ${WORD[s]}</span></h2>${(s === "needs" || s === "stale" ? sortWait(by(s)) : by(s)).map(dCard).join("")}</section>`).join("")}</div>`, dlg("modal")),
};
pages["dlg-drawer"] = pages["dlg-modal"].replace('class="ov modal"', 'class="ov drawer"');

const fs2 = (w) => `@font-face{font-family:"Noto Sans JP";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/tmp/fnt/node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-${w}-normal.woff2`).toString("base64")}) format("woff2")}`;
const FF = fs2(400) + fs2(700);
for (const [k, h] of Object.entries(pages)) {
  fs.writeFileSync(`${D}/out/${k}.html`, h.replace("/*FONTFACE*/", ""));
  for (const t of ["light", "dark"]) fs.writeFileSync(`/tmp/render/${k}-${t}.html`, h.replace("/*FONTFACE*/", FF).replace("<html ", `<html data-theme="${t}" `));
}
console.log("ok");

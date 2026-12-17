// 第 4 弾: ユースケースから作り直した 1 画面（ツリー統合）。node build4.mjs
import fs from "node:fs";
const D = "/tmp/atomaton-workspace/design";
fs.mkdirSync(`${D}/out5`, { recursive: true });
fs.mkdirSync("/tmp/render", { recursive: true });

const WORD = { needs: "要対応", stale: "停止中", running: "進行中", open: "未着手", done: "完了" };
const I = (n, t, s, age, x = {}) => ({ kind: "issue", n, t, s, age, ...x });
const P = (n, t, s, age, x = {}) => ({ kind: "pr", n, t, s, age, ...x });
// 並びは「取得時点の優先度」で決めた固定順（更新中は動かさない）
const REPOS = [
  { name: "atomaton-hub", items: [
    I(34, "ダッシュボードの作り直し", "needs", "2日", { why: "UI 案の選択待ち", open: true, kids: [
      I(36, "UI 案を見た目で比べる", "needs", "2日", { who: "designer" }),
      I(35, "データ層：前回の内容を保持", "running", "12分", { who: "engineer", open: true, kids: [P(41, "データ層の実装", "running", "10分")] }),
      I(37, "UI の実装", "open", "2日", { why: "案が決まるまで保留" }),
    ] }),
    I(31, "ヘッダーのダーク対応", "done", "2日前", { kids: [P(33, "ダーク対応のスタイル", "done", "2日前")] }),
  ] },
  { name: "atomaton-api", items: [
    I(112, "認証トークン期限切れ時の挙動", "needs", "5日", { why: "方針の質問に回答待ち", open: true, kids: [
      P(120, "期限切れ時の再発行", "needs", "1日", { why: "レビュー待ち" }),
      I(113, "リフレッシュ処理の追加", "open", "5日"),
    ] }),
    I(118, "ページネーションの上限", "running", "41分", { who: "engineer", kids: [P(121, "上限を 100 件に", "running", "30分")] }),
    I(119, "レート制限ヘッダー", "running", "1時間", { who: "engineer" }),
    I(109, "CORS 設定の修正", "done", "昨日", { kids: [P(110, "許可オリジンの追加", "done", "昨日")] }),
  ] },
  { name: "billing-service", items: [
    I(58, "返金処理", "needs", "1日", { why: "PR のレビュー待ち", open: true, kids: [P(59, "返金 API の追加", "needs", "1日", { why: "レビュー待ち" })] }),
    I(60, "請求書 PDF のレイアウト", "open", "3日"),
  ] },
  { name: "docs-site", items: [
    I(21, "料金ページの文言", "needs", "6時間", { why: "文言の確認待ち" }),
    I(24, "多言語対応の下調べ", "open", "4日", { kids: [I(25, "対応言語の洗い出し", "open", "4日"), P(26, "調査メモ", "open", "3日")] }),
  ] },
  { name: "mobile-app", items: [
    I(77, "通知の許可ダイアログ", "stale", "14日", { why: "エージェントが止まっている", kids: [I(78, "許可文言の見直し", "open", "14日")] }),
    I(81, "オフライン時の表示", "running", "3時間", { who: "engineer", kids: [P(84, "キャッシュ表示の追加", "running", "2時間")] }),
  ] },
  { name: "infra", items: [
    I(14, "ステージングの証明書更新", "running", "2時間", { who: "engineer" }),
    I(12, "ログ保持期間の見直し", "done", "3日前"),
  ] },
  { name: "design-tokens", items: [I(9, "色トークンの整理", "open", "6日")] },
];

const ICON = {
  needs: `<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor"/><rect x="7.2" y="4.5" width="1.6" height="4.6" fill="var(--bg)"/><rect x="7.2" y="10.4" width="1.6" height="1.6" fill="var(--bg)"/></svg>`,
  stale: `<svg viewBox="0 0 16 16"><path d="M8 2 15 14H1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="7.2" y="6.5" width="1.6" height="4" fill="currentColor"/></svg>`,
  running: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 8V4.5" stroke="currentColor" stroke-width="1.8"/></svg>`,
  open: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
  done: `<svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
};
const all = (i) => [i, ...(i.kids || []).flatMap(all)];
const roll = (items) => { const a = items.flatMap(all); const c = (s) => a.filter((x) => x.s === s).length; return { needs: c("needs"), stale: c("stale"), running: c("running"), n: a.length }; };

const row = (i, d) => {
  const k = i.kids || [];
  const open = k.length && i.open;
  const cv = k.length ? `<span class="cv ${open ? "o" : ""}"></span>` : `<span class="cv e"></span>`;
  const r = k.length && !open ? roll(k) : null;
  const note = r ? [k.some((x) => x.kind === "issue") ? `子 ${k.filter((x) => x.kind === "issue").length}` : "", `PR ${all(i).filter((x) => x.kind === "pr").length}`].filter((x) => x && x !== "PR 0").join(" · ") : i.why || (i.who ? `${i.who} が作業中` : "");
  const guides = Array.from({ length: d }, () => `<i class="g"></i>`).join("");
  const here = [i, ...(open ? k : [])];
  return `<div class="row ${i.s} ${i.sel ? "sel" : ""}"><span class="st">${ICON[i.s]}${WORD[i.s]}</span><span class="mn">${guides}${cv}${i.kind === "pr" ? `<b class="pr">PR</b>` : ""}<span class="ref">#${i.n}</span><span class="t">${i.t}</span></span><span class="nt">${note}</span><span class="ag">${i.age}</span></div>` + (open ? k.map((c) => row(c, d + 1)).join("") : "");
};
const repo = (r, i) => {
  const c = roll(r.items);
  const chips = [c.needs ? `<em class="n">要対応 ${c.needs}</em>` : "", c.stale ? `<em class="n">停止中 ${c.stale}</em>` : "", c.running ? `<em>進行中 ${c.running}</em>` : ""].join("");
  const open = c.needs + c.stale > 0;
  return `<section class="repo"><div class="rh"><span class="cv ${open ? "o" : ""}"></span><span class="rn">${r.name}</span>${chips}<span class="cnt">${c.n} 件</span></div>${open ? r.items.map((x) => row(x, 0)).join("") : ""}</section>`;
};

const repoCard = (r) => {
  const c = roll(r.items);
  const urgent = c.needs + c.stale > 0;
  const chips = [c.needs ? `<em class="n">要対応 ${c.needs}</em>` : "", c.stale ? `<em class="n">停止中 ${c.stale}</em>` : "", c.running ? `<em>進行中 ${c.running}</em>` : ""].join("");
  const shown = urgent ? r.items : r.items.slice(0, 0);
  const body = urgent ? r.items.map((x) => row(x, 0)).join("") : `<div class="calm">要対応なし · ${c.n} 件</div>`;
  return `<section class="card ${urgent ? "u" : ""}"><div class="rh"><span class="rn">${r.name}</span>${chips}<span class="cnt">${c.n} 件</span></div>${body}</section>`;
};
const total = roll(REPOS.flatMap((r) => r.items));
const css = `
:root{--bg:#fff;--bg2:#f6f6f4;--tx:#1c1c1a;--tx2:#5c5c57;--ln:#dcdcd6;--ac:#1d5fd1;--nd:#b4410a;--ndbg:#fdf0e6;--st:#8a1f1f;}
[data-theme=dark]{--bg:#17181a;--bg2:#202225;--tx:#ececea;--tx2:#a2a29c;--ln:#35373b;--ac:#7fb0ff;--nd:#ff9a5c;--ndbg:#2c2119;--st:#ff8a8a;}
*{box-sizing:border-box;margin:0}
body{font:14px/1.5 "Noto Sans JP",sans-serif;background:var(--bg);color:var(--tx);width:100%}
.top{display:flex;align-items:center;gap:16px;padding:10px 20px;border-bottom:1px solid var(--ln)}
.top b{font-size:15px}.top .sp{flex:1}
.upd{color:var(--tx2);font-size:13px}.upd i{display:inline-block;width:80px;height:4px;background:var(--ln);vertical-align:middle;margin:0 6px;position:relative}.upd i:after{content:"";position:absolute;inset:0 auto 0 0;width:43%;background:var(--ac)}
.menu{border:1px solid var(--ln);border-radius:6px;padding:4px 10px;color:var(--tx);background:var(--bg)}
.hero{padding:20px 20px 12px}
.hero h1{font-size:24px;line-height:1.3;font-weight:700}.hero h1 span{color:var(--nd)}
.hero p{color:var(--tx2);margin-top:2px}
.fl{display:flex;flex-wrap:wrap;gap:8px;padding:0 20px 12px;border-bottom:1px solid var(--ln);align-items:center}
.seg{display:flex;border:1px solid var(--ln);border-radius:6px;overflow:hidden}
.seg span{padding:5px 12px;border-right:1px solid var(--ln);color:var(--tx2)}.seg span:last-child{border:0}
.seg .on{background:var(--tx);color:var(--bg);font-weight:700}
.sel2,.q{border:1px solid var(--ln);border-radius:6px;padding:5px 12px;color:var(--tx2)}.q{min-width:200px}
.rh{display:flex;gap:10px;align-items:center;padding:8px 20px;background:var(--bg2);border-bottom:1px solid var(--ln);border-top:1px solid var(--ln);margin-top:-1px}
.rn{font-weight:700}.rh em{font-style:normal;font-size:12px;color:var(--tx2)}.rh em.n{color:var(--nd);font-weight:700}.cnt{margin-left:auto;color:var(--tx2);font-size:12px}
.row{display:grid;grid-template-columns:84px 1fr 190px 52px;align-items:center;gap:8px;padding:0 20px;min-height:40px;border-bottom:1px solid var(--ln)}
.st{display:flex;gap:5px;align-items:center;font-size:12px;font-weight:700;color:var(--tx2)}.st svg{width:14px;height:14px;flex:none}
.row.needs .st{color:var(--nd)}.row.needs{background:var(--ndbg);box-shadow:inset 3px 0 0 var(--nd)}.row.stale .st{color:var(--st)}.row.stale{box-shadow:inset 3px 0 0 var(--st)}
.row.done{color:var(--tx2)}
.mn{display:flex;align-items:center;gap:6px;min-width:0}.t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row.needs .t{font-weight:700}.ref{color:var(--tx2);font-size:12px;flex:none}
.g{display:inline-block;width:18px;height:40px;border-left:1px solid var(--ln);margin-left:6px;flex:none}
.pr{font-size:10px;border:1px solid var(--ln);border-radius:3px;padding:0 4px;color:var(--tx2)}
.nt{color:var(--tx2);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row.needs .nt{color:var(--tx)}
.ag{text-align:right;color:var(--tx2);font-size:12px}
.cv{width:12px;height:12px;flex:none;position:relative}.cv.o:before,.cv:not(.o):before{content:"";position:absolute;left:2px;top:3px;border:4px solid transparent;border-left:6px solid var(--tx2)}
.cv.o:before{border-left-color:transparent;border-top:6px solid var(--tx2);left:1px;top:4px}
.rh .cv:not(.o):before{top:2px}
.cv.e:before{display:none}
.ov{position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;justify-content:center;padding:48px 16px}
.dlg{background:var(--bg);width:100%;max-width:680px;height:max-content;border-radius:10px;border:1px solid var(--ln);overflow:hidden}
.dh{display:flex;gap:12px;padding:14px 16px;border-bottom:1px solid var(--ln);align-items:flex-start}.dh h2{font-size:17px;line-height:1.4;flex:1}
.btn{border:1px solid var(--ln);border-radius:6px;padding:4px 10px;font-size:13px;white-space:nowrap;background:var(--bg)}.x{width:30px;text-align:center;padding:4px 0}
.db{padding:14px 16px}.db h4{font-size:12px;color:var(--tx2);margin:14px 0 4px}.db h4:first-child{margin-top:0}
.cm{border-left:2px solid var(--ln);padding:2px 10px;margin:6px 0;color:var(--tx)}.cm small{color:var(--tx2);display:block}
.ask{background:var(--ndbg);border-left:3px solid var(--nd);padding:8px 12px;margin-bottom:8px}.ask b{color:var(--nd)}
.db .row{padding:0 4px;grid-template-columns:84px 1fr 52px;min-height:34px}.db .row .nt{display:none}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;padding:16px 20px;align-items:start}
.card{border:1px solid var(--ln);border-radius:8px;overflow:hidden;background:var(--bg)}.card.u{border-color:var(--nd)}
.card .rh{border-top:0;margin:0;padding:10px 14px}.card .row{grid-template-columns:1fr 40px;grid-template-areas:"mn ag" "st st";padding:5px 14px;gap:0 8px}
.card .row .mn{grid-area:mn}.card .row .ag{grid-area:ag}.card .row .st{grid-area:st;padding-left:0;font-size:11px}.card .row .nt{display:none}
.card .row:last-child{border-bottom:0}.card .g{height:auto;align-self:stretch;min-height:36px}
.calm{padding:12px 14px;color:var(--tx2);font-size:13px}
@media(max-width:600px){.cards{grid-template-columns:1fr;padding:12px 14px}
 .top{padding:10px 14px}.top .hide{display:none}.hero,.fl{padding-left:14px;padding-right:14px}.hero h1{font-size:22px}
 .seg{width:100%}.seg span{flex:1;text-align:center;padding:7px 2px}.q{flex:1;min-width:0}
 .rh,.row{padding-left:14px;padding-right:14px}
 .row{grid-template-columns:1fr 44px;grid-template-areas:"mn ag" "st nt";padding-top:6px;padding-bottom:6px;gap:0 8px}
 .mn{grid-area:mn}.ag{grid-area:ag}.st{grid-area:st;grid-column:1/-1;display:flex}.nt{display:none}
 .row .st:after{content:attr(data-n)}.g{height:auto;align-self:stretch;min-height:26px}
 .ov{padding:0;align-items:flex-end}.dlg{max-width:none;border-radius:12px 12px 0 0}
}`;

let MODE = "list";
const page = (dlg = "") => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>/*FONTFACE*/${css}</style></head><body><div style="position:relative;min-height:100vh">
<div class="top"><b>atomaton hub</b><span class="sp"></span><span class="upd">更新中 3/7<i></i></span><span class="menu">メニュー ▾</span></div>
<div class="hero"><h1>あなたの番が <span>${total.needs + total.stale} 件</span>あります</h1><p>要対応 ${total.needs} 件 · 停止中 ${total.stale} 件 · 進行中 ${total.running} 件 · 最終更新 2分前（前回の内容を表示中）</p></div>
<div class="fl"><div class="seg"><span class="on">あなたの番 ${total.needs + total.stale}</span><span>進行中 ${total.running}</span><span>すべて ${total.n}</span></div><div class="seg"><span class="${MODE==="list"?"on":""}">リスト</span><span class="${MODE==="card"?"on":""}">カード</span></div><span class="sel2">リポジトリ：すべて ▾</span><span class="q">検索（題名・番号）</span></div>
${MODE==="card"?`<div class="cards">${REPOS.map(repoCard).join("")}</div>`:REPOS.map(repo).join("")}
${dlg}</div></body></html>`;

const n34 = REPOS[0].items[0];
const sub = (i, d) => `<div class="row ${i.s}"><span class="st">${ICON[i.s]}${WORD[i.s]}</span><span class="mn">${Array.from({ length: d }, () => `<i class="g" style="height:34px"></i>`).join("")}${i.kind === "pr" ? `<b class="pr">PR</b>` : ""}<span class="ref">#${i.n}</span><span class="t">${i.t}</span></span><span class="ag">${i.age}</span></div>` + (i.kids || []).map((c) => sub(c, d + 1)).join("");
const dlg = `<div class="ov"><div class="dlg" role="dialog" aria-label="Issue の詳細"><div class="dh"><div style="flex:1"><div class="ref">atomaton-hub #34</div><h2>ダッシュボードの作り直し</h2></div><span class="btn">新しいタブで開く ↗</span><span class="btn x">✕</span></div>
<div class="db"><div class="ask"><b>あなたの番：</b>UI 案の選択待ち（2日）</div><h4>子 Issue と PR</h4>${n34.kids.map((c) => sub(c, 0)).join("")}<h4>最近のやり取り</h4><div class="cm"><small>designer 10:30</small>現状の画面は目的に合っていません。</div><div class="cm"><small>atomaton 10:32</small>#35 を engineer に依頼しました。</div></div></div></div>`;

const font = (w) => `@font-face{font-family:"Noto Sans JP";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/tmp/fnt/node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-${w}-normal.woff2`).toString("base64")}) format("woff2")}`;
const FF = font(400) + font(700);
const out = {};
out.home = page(); MODE = "card"; out.card = page(); MODE = "list";
for (const [k, h] of Object.entries(out)) {
  fs.writeFileSync(`${D}/out5/${k}.html`, h);
  for (const t of ["light", "dark"]) fs.writeFileSync(`/tmp/render/${k}-${t}.html`, h.replace("/*FONTFACE*/", FF).replace("<html ", `<html data-theme="${t}" `));
}
console.log("ok");

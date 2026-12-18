// 第 6 弾: 「行の羅列」をやめ、近接・余白・面でまとまりを作る。English UI。 node build6.mjs
import fs from "node:fs";
const D = "/tmp/atomaton-workspace/design";
fs.mkdirSync(`${D}/out7`, { recursive: true });
fs.mkdirSync(`${D}/png7`, { recursive: true });
fs.mkdirSync("/tmp/render", { recursive: true });

const I = (n, t, s, age, x = {}) => ({ kind: "issue", n, t, s, age, ...x });
const P = (n, t, s, age, x = {}) => ({ kind: "pr", n, t, s, age, ...x });
const REPOS = [
  { name: "atomaton-hub", items: [
    I(34, "Rebuild the dashboard", "needs", "2d", { open: true, kids: [
      I(36, "Compare UI proposals visually", "needs", "2d", { who: "designer" }),
      I(35, "Data layer: keep the previous content", "running", "12m", { who: "engineer", open: true, kids: [P(41, "Data layer implementation", "running", "10m")] }),
      I(37, "Implement the UI", "open", "2d", { why: "On hold until a design is chosen" }),
    ] }),
    I(31, "Dark mode for the header", "done", "2d", { kids: [P(33, "Dark theme styles", "done", "2d")] }),
  ] },
  { name: "atomaton-api", items: [
    I(112, "Behaviour when the auth token expires", "needs", "5d", { open: true, kids: [
      P(120, "Reissue on expiry", "needs", "1d"),
      I(113, "Add refresh handling", "open", "5d"),
    ] }),
    I(118, "Pagination limit", "running", "41m", { who: "engineer", kids: [P(121, "Cap at 100 items", "running", "30m")] }),
    I(119, "Rate-limit headers", "running", "1h", { who: "engineer" }),
    I(109, "Fix CORS configuration", "done", "1d", { kids: [P(110, "Add allowed origins", "done", "1d")] }),
  ] },
  { name: "billing-service", items: [
    I(58, "Refund processing", "needs", "1d", { open: true, kids: [P(59, "Add refund API", "needs", "1d")] }),
    I(60, "Invoice PDF layout", "open", "3d"),
  ] },
  { name: "docs-site", items: [
    I(21, "Pricing page wording", "needs", "6h"),
    I(24, "Research multi-language support", "open", "4d", { kids: [I(25, "List target languages", "open", "4d"), P(26, "Research notes", "open", "3d")] }),
  ] },
  { name: "mobile-app", items: [
    I(77, "Notification permission dialog", "stale", "14d", { open: true, kids: [I(78, "Review the permission wording", "open", "14d")] }),
    I(81, "Offline display", "running", "3h", { who: "engineer", kids: [P(84, "Add cached rendering", "running", "2h")] }),
  ] },
  { name: "infra", items: [I(14, "Renew the staging certificate", "running", "2h", { who: "engineer" }), I(12, "Review log retention", "done", "3d")] },
  { name: "design-tokens", items: [I(9, "Tidy up colour tokens", "open", "6d")] },
];

const LABEL = { needs: "Needs you", stale: "Stalled", running: "In progress", open: "Not started", done: "Done" };
const ICON = {
  needs: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><rect x="7.2" y="3.6" width="1.6" height="5.2" rx=".8" fill="var(--sf)"/><circle cx="8" cy="11.2" r="1" fill="var(--sf)"/></svg>`,
  stale: `<svg viewBox="0 0 16 16"><path d="M8 1.8 15 14H1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><rect x="7.2" y="6.2" width="1.6" height="4" rx=".8" fill="currentColor"/></svg>`,
  running: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.8a6.2 6.2 0 0 1 0 12.4Z" fill="currentColor"/></svg>`,
  open: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  done: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.8 8.3 7 10.5l4.2-4.6" fill="none" stroke="var(--sf)" stroke-width="1.6"/></svg>`,
  pr: `<svg viewBox="0 0 16 16"><circle cx="4.5" cy="3.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4.5" cy="12.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="11.5" cy="12.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 5.2v5.6M11.5 10.8V6.5c0-1-.7-1.7-1.7-1.7H8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
};
let EXP = "default";
const all = (i) => [i, ...(i.kids || []).flatMap(all)];
const count = (items, f) => items.flatMap(all).filter(f).length;
const needsIn = (i) => all(i).some((x) => x.s === "needs" || x.s === "stale");

// 1 件。右側は「あなたの番」だけ強調し、それ以外は静かに。
const item = (i, root) => {
  const k = i.kids || [];
  const open = k.length && (EXP === "all" ? true : EXP === "none" ? false : (i.open || false));
  const cv = k.length ? `<span class="cv ${open ? "o" : ""}"></span>` : `<span class="cv e"></span>`;
  const summ = k.length && !open ? `<span class="sum">${[k.some((x) => x.kind === "issue") ? `${k.filter((x) => x.kind === "issue").length} sub-issue${k.filter((x) => x.kind === "issue").length > 1 ? "s" : ""}` : "", ""].filter(Boolean).join(" · ")}${count([i], (x) => x.kind === "pr" && x !== i) ? `<span class="prt" style="margin-left:6px">${ICON.pr}${count([i], (x) => x.kind === "pr" && x !== i)} PR</span>` : ""}</span>` : "";
  const chip = i.s === "needs" ? `<span class="chip need">${ICON.needs}Needs you</span>` : i.s === "stale" ? `<span class="chip stale">${ICON.stale}Stalled</span>` : "";
  const sub = i.s === "needs" || i.s === "stale" ? "" : i.why || (i.who ? `${i.who}` : "");
  const row = `<div class="it ${i.s} ${root ? "root" : ""} ${i.kind === "pr" ? "pr-row" : ""}" data-s="${i.s}"><span class="ic">${ICON[i.s]}</span>${cv}<span class="body"><span class="t">${i.kind === "pr" ? `<span class="prt">${ICON.pr}PR</span>` : ""}${i.t}</span><span class="ref">#${i.n}</span>${summ}</span><span class="rt">${sub ? `<span class="who">${sub}</span>` : ""}${chip}<span class="ag">${i.age}</span></span></div>`;
  const kids = open ? `<div class="kids">${k.map((c) => item(c, false)).join("")}</div>` : "";
  return `<div class="nd">${row}${kids}</div>`;
};
const group = (i) => `<div class="group ${needsIn(i) ? "hot" : ""} ${i.s === "done" ? "dn" : ""}">${item(i, true)}</div>`;

const pill = (c, s, w) => (c ? `<span class="pl ${s}">${c} ${w}</span>` : "");
const repoHead = (r, calm, expanded) => {
  const a = r.items.flatMap(all);
  const c = (s) => a.filter((x) => x.s === s).length;
  return `<header class="rhead"><span class="cv ${expanded ? "o" : ""}" style="margin-right:-4px"></span><h2>${r.name}</h2><span class="pls">${pill(c("needs"), "need", "needs you")}${pill(c("stale"), "stale", "stalled")}${pill(c("running"), "run", "in progress")}${calm ? `<span class="pl calm">Nothing needs you · ${a.length} item${a.length > 1 ? "s" : ""}</span>` : ""}</span></header>`;
};
const repo = (r) => {
  const hot = r.items.some(needsIn);
  const open = EXP === "all" || (EXP === "default" && hot);
  return `<section class="repo ${hot ? "hot" : "quiet"} ${open ? "" : "shut"}">${repoHead(r, !hot && !open, open)}${open ? r.items.map(group).join("") : ""}</section>`;
};

const allItems = REPOS.flatMap((r) => r.items).flatMap(all);
const nNeeds = allItems.filter((x) => x.s === "needs").length;
const nStale = allItems.filter((x) => x.s === "stale").length;
const nRun = allItems.filter((x) => x.s === "running").length;
const events = [
  { k: "needs", t: "Reissue on expiry", r: "atomaton-api #120", a: "12 min ago", u: true },
  { k: "needs", t: "Pricing page wording", r: "docs-site #21", a: "2 h ago", u: true },
  { k: "stale", t: "Notification permission dialog", r: "mobile-app #77", a: "3 h ago", u: true },
  { k: "needs", t: "Refund processing", r: "billing-service #58", a: "Yesterday", u: false },
  { k: "needs", t: "Rebuild the dashboard", r: "atomaton-hub #34", a: "Yesterday", u: false },
];
const unread = events.filter((e) => e.u).length;

const css = `
:root{--bg:#f4f4f1;--sf:#fff;--sf2:#f8f8f6;--tx:#1d1d1b;--tx2:#63635d;--tx3:#8c8c85;--ln:#e3e3dd;--ln2:#ecece7;--ac:#1d5fd1;--nd:#b4410a;--ndbg:#fdeee0;--nds:#f3c9a8;--st:#a12626;--ok:#3d7a4a;--pr:#6b3fc4;--prbg:#efe9fb;}
[data-theme=dark]{--bg:#111214;--sf:#1a1c1f;--sf2:#202327;--tx:#ececea;--tx2:#a8a8a2;--tx3:#7d7d78;--ln:#2e3136;--ln2:#26292d;--ac:#7fb0ff;--nd:#ff9a5c;--ndbg:#33231a;--nds:#6a4028;--st:#ff8f8f;--ok:#7bc98a;--pr:#b99cff;--prbg:#2a2140;}
*{box-sizing:border-box;margin:0}
body{font:14px/1.5 "Inter",sans-serif;background:var(--bg);color:var(--tx);-webkit-font-smoothing:antialiased}
svg{display:block}
.top{background:var(--sf);border-bottom:1px solid var(--ln)}
.top>div{max-width:920px;margin:0 auto;display:flex;align-items:center;gap:14px;padding:10px 24px}
.top b{font-size:15px;letter-spacing:-.01em}.sp{flex:1}
.upd{color:var(--tx2);font-size:12.5px;display:flex;align-items:center;gap:8px}.upd i{width:72px;height:4px;border-radius:2px;background:var(--ln);position:relative;overflow:hidden}.upd i:after{content:"";position:absolute;inset:0 auto 0 0;width:43%;background:var(--ac)}
.ib{position:relative;width:34px;height:34px;border:1px solid var(--ln);border-radius:8px;display:grid;place-items:center;background:var(--sf);color:var(--tx)}
.ib svg{width:17px;height:17px}.badge{position:absolute;top:-8px;right:-8px;min-width:16px;height:16px;border-radius:9px;background:var(--nd);color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;padding:0 5px;border:2px solid var(--sf);box-sizing:content-box;line-height:1}
.mbtn{border:1px solid var(--ln);border-radius:8px;padding:0 12px;height:34px;display:flex;align-items:center;background:var(--sf)}
.wrap{max-width:920px;margin:0 auto;padding:0 24px 56px}
.hero{padding:32px 0 18px}.hero h1{font-size:28px;line-height:1.25;letter-spacing:-.02em;font-weight:700}.hero h1 span{color:var(--nd)}
.hero p{color:var(--tx2);margin-top:6px}
.fl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding-bottom:20px}
.seg{display:flex;background:var(--sf);border:1px solid var(--ln);border-radius:8px;padding:2px}
.seg span{padding:5px 12px;border-radius:6px;color:var(--tx2);white-space:nowrap}.seg .on{background:var(--tx);color:var(--bg);font-weight:600}
.seg em{font-style:normal;opacity:.7;margin-left:4px}
.dd,.q{border:1px solid var(--ln);background:var(--sf);border-radius:8px;padding:6px 12px;color:var(--tx2)}.q{flex:0 0 auto;width:220px;white-space:nowrap}
.gapx{flex:1}
.tools{display:flex;justify-content:flex-end;gap:6px;margin:-6px 0 10px}.tb{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--tx2);padding:4px 10px;border-radius:7px;border:1px solid transparent}.tb svg{width:14px;height:14px}.tb.on{background:var(--sf);border-color:var(--ln);color:var(--tx)}
/* repo = 見出し + 面の群 */
.repo{margin-top:36px}.repo:first-of-type{margin-top:0}
.rhead{display:flex;align-items:center;gap:12px;padding:0 4px 10px}
.rhead h2{font-size:17px;font-weight:700;letter-spacing:-.01em}
.pls{display:flex;gap:6px;flex-wrap:wrap}
.pl{font-size:12px;padding:1px 9px;border-radius:10px;background:var(--sf2);border:1px solid var(--ln);color:var(--tx2);white-space:nowrap}
.pl.need{background:var(--ndbg);border-color:var(--nds);color:var(--nd);font-weight:600}.pl.stale{color:var(--st);border-color:var(--st);background:transparent;font-weight:600}.pl.calm{border:0;background:none;padding:0;color:var(--tx3)}
.repo.shut{margin-top:14px}.repo.quiet{margin-top:20px}.repo.quiet .rhead{padding:0 4px}.repo.quiet h2{font-size:15px;color:var(--tx2);font-weight:600}
.group{background:var(--sf);border:1px solid var(--ln);border-radius:12px;padding:6px;margin-bottom:12px}
.group.hot{border-color:var(--nds)}
.group.dn{background:transparent;border-style:dashed}.group.dn .t{color:var(--tx2);font-weight:400}
/* 1 件 */
.it{display:grid;grid-template-columns:20px 14px minmax(0,1fr) auto;align-items:center;gap:0 8px;min-height:40px;padding:6px 10px;border-radius:8px}
.it.needs{background:var(--ndbg)}
.ic{width:18px;height:18px;color:var(--tx3)}.ic svg{width:18px;height:18px}
.needs>.ic{color:var(--nd)}.stale>.ic{color:var(--st)}.running>.ic{color:var(--ac)}.done>.ic{color:var(--ok)}
.body{display:flex;align-items:baseline;gap:8px;min-width:0}
.t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.root .t{font-size:15px;font-weight:600}.needs .t{font-weight:600}
.prt{display:inline-flex;align-items:center;gap:3px;flex:none;font-size:11px;font-weight:700;letter-spacing:.02em;color:var(--pr);background:var(--prbg);border-radius:5px;padding:1px 6px 1px 4px}.prt svg{width:12px;height:12px}
.it.pr-row{box-shadow:inset 3px 0 0 var(--pr);border-radius:4px 8px 8px 4px}
.ref{color:var(--tx3);font-size:12.5px;flex:none}.sum{font-size:12.5px;color:var(--tx3);flex:none;display:inline-flex;align-items:center}
.rt{display:flex;align-items:center;gap:10px;justify-content:flex-end}
.who{font-size:12.5px;color:var(--tx3);white-space:nowrap}.ag{font-size:12.5px;color:var(--tx3);width:30px;text-align:right}
.chip{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;border-radius:6px;padding:2px 8px;white-space:nowrap}.chip svg{width:13px;height:13px}
.chip.need{color:var(--nd);background:var(--sf);border:1.5px solid var(--nd);padding:0 7px}.chip.stale{color:var(--st);border:1.5px solid var(--st);padding:0 7px}

.cv{width:14px;height:14px;position:relative}
.cv:before{content:"";position:absolute;left:3px;top:3px;border:4px solid transparent;border-left:6px solid var(--tx3)}
.cv.o:before{border-left-color:transparent;border-top:6px solid var(--tx3);left:2px;top:5px}.cv.e:before{display:none}
/* 子は 1 段下げ、細い縦線で親につなぐ */
.kids{margin:0 0 4px 18px;padding-left:12px;border-left:1.5px solid var(--ln)}
.kids .it{min-height:34px;padding-top:3px;padding-bottom:3px}.kids .t{font-size:14px}
.needs .rt .ag{color:var(--nd);font-weight:600}
/* cards */
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
.cards .repo{margin:0;background:var(--sf);border:1px solid var(--ln);border-radius:14px;padding:16px 12px 6px}.cards .repo.hot{border-color:var(--nds)}
.cards .rhead{flex-wrap:wrap;gap:6px 10px;padding:0 6px 12px}
.cards .group{background:var(--sf2);border:0;padding:4px}.cards .group.dn{background:transparent;border:1px dashed var(--ln)}
.cards .repo.quiet{padding:14px 16px}.cards .repo.quiet .rhead{padding:0}
.cards .it{grid-template-columns:18px 12px minmax(0,1fr);grid-template-areas:"ic cv body" ". . rt";row-gap:2px}
.cards .ic{grid-area:ic}.cards .cv{grid-area:cv}.cards .body{grid-area:body}.cards .rt{grid-area:rt;justify-content:flex-start}
.cards .it.needs{background:var(--ndbg)}.cards .kids{margin-left:12px}
.cards .who{display:none}
/* notification panel */
.anchor{position:relative}
.pn{position:absolute;right:0;top:44px;width:380px;background:var(--sf);border:1px solid var(--ln);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.18);z-index:5;overflow:hidden}
.pn .ph{display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid var(--ln)}.pn .ph b{flex:1;font-size:15px}.pn .ph a{color:var(--ac);font-size:13px;font-weight:600}
.pn .gh{padding:8px 16px 4px;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--tx3);font-weight:700;background:var(--sf2)}
.ev{display:grid;grid-template-columns:18px 1fr auto;gap:2px 10px;padding:10px 16px;border-bottom:1px solid var(--ln2);align-items:start;position:relative}
.ev .ic{margin-top:2px}.ev.u:before{content:"";position:absolute;left:5px;top:19px;width:6px;height:6px;border-radius:3px;background:var(--ac)}
.ev .et{font-weight:600}.ev:not(.u) .et{font-weight:400;color:var(--tx2)}.ev small{display:block;color:var(--tx3);font-size:12.5px;font-weight:400}.ev .ea{font-size:12px;color:var(--tx3);white-space:nowrap}
.ev b.k{font-size:12px;display:block;margin-top:1px}
/* dialog */
.ov{position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;justify-content:center;padding:56px 16px;z-index:9}
.dlg{background:var(--bg);width:100%;max-width:680px;height:max-content;border-radius:14px;border:1px solid var(--ln);overflow:hidden}
.dh{display:flex;gap:12px;padding:16px 18px;background:var(--sf);border-bottom:1px solid var(--ln);align-items:flex-start}.dh h2{font-size:18px;line-height:1.35;letter-spacing:-.01em}.dh .ref{display:block;margin-bottom:2px}
.btn{border:1px solid var(--ln);border-radius:8px;padding:5px 11px;font-size:13px;white-space:nowrap;background:var(--sf)}.x{width:32px;text-align:center;padding:5px 0}
.db{padding:16px 18px 18px}.db h4{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--tx3);margin:20px 0 8px 4px}
.ask{background:var(--ndbg);border:1px solid var(--nds);border-radius:10px;padding:10px 14px}.ask b{color:var(--nd)}
.cm{background:var(--sf);border:1px solid var(--ln);border-radius:10px;padding:10px 14px;margin-bottom:8px}.cm small{display:block;color:var(--tx3);font-size:12px}
@media(max-width:640px){
 .top>div{padding:10px 14px;gap:10px}.upd i{display:none}.wrap{padding:0 14px 40px}
 .hero{padding-top:22px}.hero h1{font-size:24px}
 .seg{width:100%}.seg span{flex:1;text-align:center;padding:7px 2px}.q{max-width:none;flex:1 0 100%}
 .cards{grid-template-columns:1fr}
 .it{grid-template-columns:18px 12px minmax(0,1fr);grid-template-areas:"ic cv body" ". . rt";row-gap:3px;padding:8px 8px}
 .ic{grid-area:ic}.cv{grid-area:cv}.body{grid-area:body;flex-wrap:wrap;gap:0 8px}.rt{grid-area:rt;justify-content:flex-start}
 .t{white-space:normal;display:inline}.who{display:none}
 .kids{margin-left:12px;padding-left:8px}
 .pn{position:fixed;left:10px;right:10px;width:auto;top:56px}
 .ov{padding:0;align-items:flex-end}.dlg{max-width:none;border-radius:16px 16px 0 0}
}`;

const bell = `<svg viewBox="0 0 20 20"><path d="M10 2.5a5 5 0 0 0-5 5v3.2L3.5 13.5h13L15 10.7V7.5a5 5 0 0 0-5-5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 16a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const panel = `<div class="pn" role="dialog" aria-label="Notifications"><div class="ph"><b>Notifications</b><a>Mark all as read</a></div><div class="gh">New · ${unread}</div>${events.filter((e) => e.u).map(ev).join("")}<div class="gh">Earlier</div>${events.filter((e) => !e.u).map(ev).join("")}</div>`;
function ev(e) {
  return `<div class="ev ${e.u ? "u" : ""}"><span class="ic ${e.k}" style="color:${e.k === "needs" ? "var(--nd)" : "var(--st)"}">${ICON[e.k]}</span><div><div class="et">${e.t}</div><small>${e.r} · ${e.k === "needs" ? "now needs you" : "stalled"}</small></div><span class="ea">${e.a}</span></div>`;
}

const page = ({ mode = "list", dlg = "", pn = "", exp = "default" } = {}) => { EXP = exp; return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>/*FONTFACE*/${css}</style></head><body><div style="position:relative;min-height:100vh">
<div class="top"><div><b>atomaton hub</b><span class="sp"></span><span class="upd">Updating 3/7<i></i></span><span class="anchor"><span class="ib" aria-label="Notifications, ${unread} unread">${bell}<span class="badge">${unread}</span></span>${pn}</span><span class="mbtn">Menu ▾</span></div></div>
<div class="wrap"><div class="hero"><h1><span>${nNeeds + nStale} items</span> need your turn</h1><p>${nNeeds} need a decision · ${nStale} stalled · ${nRun} in progress · Last updated 2 min ago (showing the previous content)</p></div>
<div class="fl"><div class="seg"><span class="on">Needs you<em>${nNeeds + nStale}</em></span><span>In progress<em>${nRun}</em></span><span>All<em>${allItems.length}</em></span></div><span class="gapx"></span><div class="seg"><span class="${mode === "list" ? "on" : ""}">List</span><span class="${mode === "card" ? "on" : ""}">Card</span></div><span class="dd">Repository: All ▾</span><span class="q">Search…</span></div>
<div class="tools"><span class="tb ${EXP === "none" ? "on" : ""}"><svg viewBox="0 0 16 16"><path d="M3 5.5 8 10l5-4.5M3 11.5h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Collapse all</span><span class="tb ${EXP === "all" ? "on" : ""}"><svg viewBox="0 0 16 16"><path d="M3 10.5 8 6l5 4.5M3 3.5h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Expand all</span></div>
${mode === "card" ? `<div class="cards">${REPOS.map(repo).join("")}</div>` : REPOS.map(repo).join("")}
</div>${dlg}</div></body></html>`; };

const n34 = REPOS[0].items[0];
const dlg = `<div class="ov"><div class="dlg" role="dialog" aria-label="Issue details"><div class="dh"><div style="flex:1"><span class="ref">atomaton-hub #34</span><h2>Rebuild the dashboard</h2></div><span class="btn">Open in new tab ↗</span><span class="btn x">✕</span></div>
<div class="db"><div class="ask"><b>Needs you:</b> waiting for a design choice (2 days)</div><h4>Sub-issues and PRs</h4><div class="group hot" style="margin:0">${n34.kids.map((c) => item({ ...c, open: true }, true)).join("")}</div><h4>Recent activity</h4><div class="cm"><small>designer · 10:30</small>The current screen does not fit its purpose.</div><div class="cm"><small>atomaton · 10:32</small>Asked engineer to take #35.</div></div></div></div>`;

const font = (w) => `@font-face{font-family:"Inter";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/tmp/fnt/node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`).toString("base64")}) format("woff2")}`;
const FF = [400, 600, 700].map(font).join("");
const out = { list: page(), card: page({ mode: "card" }), panel: page({ pn: panel }), dialog: page({ dlg }), none: page({ exp: "none" }), all: page({ exp: "all" }) };
for (const [k, h] of Object.entries(out)) {
  fs.writeFileSync(`${D}/out7/${k}.html`, h);
  for (const t of ["light", "dark"]) fs.writeFileSync(`/tmp/render/${k}6-${t}.html`, h.replace("/*FONTFACE*/", FF).replace("<html ", `<html data-theme="${t}" `));
}
console.log("ok");

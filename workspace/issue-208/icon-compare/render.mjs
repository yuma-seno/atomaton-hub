import fs from "node:fs";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";

const OUT_DIR = "/tmp/atomaton-workspace/icon-compare";

// Analytical centroid offset relative to circle center cx:
// Area(A) = 935*pi, Area(S\A) = 1224 - (1296*acos(19/36) - 19*sqrt(935))
// Int_{S\A} u dA = 36*935 - (2/3)*935*sqrt(935)
const areaA = 935 * Math.PI;
const areaSA = 1224 - (1296 * Math.acos(19 / 36) - 19 * Math.sqrt(935));
const intSA = 36 * 935 - (2 / 3) * 935 * Math.sqrt(935);
const uC = intSA / (areaA + areaSA); // ~4.260

console.log("Analytical uC =", uC.toFixed(4));

// Scale used by current 512x512 PNG: glyph bbox width ~230.53px / 72 SVG units = 3.202
const pngGlyphScale = 230.53 / 72; // relative to 512 canvas

const candidates = [
  {
    id: "bbox-center",
    label: "A. 外接矩形中央 (cx=48.00)",
    sub: "PNG 現行と同じ / SVG を +0.75 右へ",
    cx: 48.0,
    note: "SVG: 外接 0.00 / 重心 +4.44%<br/>PNG(45%): 外接 0.00px / 重心 +2.67%"
  },
  {
    id: "upstream",
    label: "B. 上流一致 (cx=47.25)",
    sub: "SVG 現行と同じ (atomaton#1450 承認済)",
    cx: 47.25,
    note: "SVG: 外接 -0.78% / 重心 +3.66%<br/>PNG(45%): 外接 -2.40px / 重心 +2.19%"
  },
  {
    id: "optical-mid",
    label: "C. 中間案 (cx=45.75)",
    sub: "外接枠の偏りと重心の中間",
    cx: 45.75,
    note: "SVG: 外接 -2.34% / 重心 +2.09%<br/>PNG(45%): 外接 -7.20px / 重心 +1.26%"
  },
  {
    id: "centroid-center",
    label: "D. 面積重心中央 (cx=43.74)",
    sub: "インク重み付きの重心をど真ん中へ",
    cx: 48.0 - uC,
    note: "SVG: 外接 -4.44% / 重心 0.00%<br/>PNG(45%): 外接 -13.63px / 重心 0.00%"
  }
];

function svgGlyph(cx, ink, withGuides = false, scale = 1, canvasSize = 96) {
  const stemX = cx + 27.5;
  const gx = cx - 36;
  const gw = 72;
  const gy = 12;
  const gh = 72;
  const centX = cx + uC;
  const t = (v) => (canvasSize / 2) + (v - 48) * scale;
  const sCx = t(cx);
  const sCy = t(48);
  const sR = 27.5 * scale;
  const sStemX = t(stemX);
  const sY1 = t(12);
  const sY2 = t(84);
  const sSw = 17 * scale;

  const guides = withGuides ? `
    <line x1="${canvasSize / 2}" y1="0" x2="${canvasSize / 2}" y2="${canvasSize}" stroke="#38BDF8" stroke-width="1" stroke-dasharray="4 3" opacity="0.9"/>
    <line x1="0" y1="${canvasSize / 2}" x2="${canvasSize}" y2="${canvasSize / 2}" stroke="#38BDF8" stroke-width="1" stroke-dasharray="4 3" opacity="0.9"/>
    <circle cx="${canvasSize / 2}" cy="${canvasSize / 2}" r="${canvasSize * 0.4}" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
    <rect x="${t(gx)}" y="${t(gy)}" width="${gw * scale}" height="${gh * scale}" fill="none" stroke="#FBBF24" stroke-width="1.2" opacity="0.95"/>
    <line x1="${t(cx)}" y1="${t(gy) - 8}" x2="${t(cx)}" y2="${t(gy + gh) + 8}" stroke="#FBBF24" stroke-width="1" opacity="0.7"/>
    <circle cx="${t(centX)}" cy="${canvasSize / 2}" r="4" fill="#F43F5E" stroke="#15191F" stroke-width="1.2"/>
  ` : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvasSize} ${canvasSize}" width="${canvasSize}" height="${canvasSize}">
    <g fill="none" stroke="${ink}" stroke-width="${sSw}" stroke-linecap="round">
      <circle cx="${sCx}" cy="${sCy}" r="${sR}"/>
      <path d="M${sStemX} ${sY1} V${sY2}" stroke-linecap="butt"/>
    </g>
    ${guides}
  </svg>`;
}

// Also embed current actual PNG as base64 to compare directly!
const cur512B64 = fs.readFileSync("public/icon-512.png").toString("base64");
const cur192B64 = fs.readFileSync("public/icon-192.png").toString("base64");
const cur180B64 = fs.readFileSync("public/apple-touch-icon.png").toString("base64");
const curFavLightB64 = fs.readFileSync("public/favicon-light.svg").toString("base64");
const curFavDarkB64 = fs.readFileSync("public/favicon-dark.svg").toString("base64");

// 1. Current files measured overlay
const htmlCurrent = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1120px;
    background: #0F172A;
    color: #F1F5F9;
    font-family: "Noto Sans CJK JP", "Hiragino Sans", system-ui, sans-serif;
    padding: 28px;
  }
  h1 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
  .lead { font-size: 13px; color: #94A3B8; margin-bottom: 20px; }
  .row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-bottom: 20px; }
  .card {
    background: #1E293B;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .frame {
    position: relative;
    width: 176px;
    height: 176px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #475569;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .frame.light { background: #F7F7F5; }
  .frame.dark { background: #15191F; }
  .frame img { width: 100%; height: 100%; display: block; }
  .overlay { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .name { font-size: 12px; font-weight: 700; color: #F8FAFC; text-align: center; margin-bottom: 4px; }
  .stat { font-size: 11px; color: #CBD5E1; line-height: 1.5; text-align: center; }
  .legend {
    display: flex; gap: 20px; font-size: 12px; color: #CBD5E1;
    background: #1E293B; border: 1px solid #334155; border-radius: 10px; padding: 10px 16px;
  }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; vertical-align: -1px; }
  .sq { display: inline-block; width: 10px; height: 10px; border: 2px solid #FBBF24; margin-right: 6px; vertical-align: -1px; }
  .ln { display: inline-block; width: 14px; border-top: 2px dashed #38BDF8; margin-right: 6px; vertical-align: 3px; }
  .ln2 { display: inline-block; width: 14px; border-top: 2px dashed #94A3B8; margin-right: 6px; vertical-align: 3px; }
</style>
</head>
<body>
  <h1>現行アイコン 5 点の実測オーバーレイ（ガイド付き）</h1>
  <div class="lead">PNG 3 枚は絵柄がキャンバスの 45%（全辺余白 27.5%）で、外接矩形は中央（ずれ 0.00px）。画素重心は右へ +2.67% 寄っています。SVG 2 点は上流と同一で外接矩形 -0.78%、面積重心 +3.66% です。</div>
  <div class="row">
    <div class="card">
      <div class="frame light">
        <img src="data:image/svg+xml;base64,${curFavLightB64}" />
        <svg class="overlay" viewBox="0 0 96 96">
          <line x1="48" y1="0" x2="48" y2="96" stroke="#0284C7" stroke-width="0.9" stroke-dasharray="3 2"/>
          <line x1="0" y1="48" x2="96" y2="48" stroke="#0284C7" stroke-width="0.9" stroke-dasharray="3 2"/>
          <rect x="11.25" y="12" width="72" height="72" fill="none" stroke="#D97706" stroke-width="0.9"/>
          <line x1="47.25" y1="8" x2="47.25" y2="88" stroke="#D97706" stroke-width="0.8"/>
          <circle cx="51.51" cy="48" r="2.2" fill="#E11D48" stroke="#FFF" stroke-width="0.7"/>
        </svg>
      </div>
      <div class="name">favicon-light.svg</div>
      <div class="stat">viewBox: 96×96<br/>外接中心: x=47.25 (-0.78%)<br/>面積重心: x=51.51 (+3.66%)</div>
    </div>
    <div class="card">
      <div class="frame dark">
        <img src="data:image/svg+xml;base64,${curFavDarkB64}" />
        <svg class="overlay" viewBox="0 0 96 96">
          <line x1="48" y1="0" x2="48" y2="96" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2"/>
          <line x1="0" y1="48" x2="96" y2="48" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2"/>
          <rect x="11.25" y="12" width="72" height="72" fill="none" stroke="#FBBF24" stroke-width="0.9"/>
          <line x1="47.25" y1="8" x2="47.25" y2="88" stroke="#FBBF24" stroke-width="0.8"/>
          <circle cx="51.51" cy="48" r="2.2" fill="#F43F5E" stroke="#15191F" stroke-width="0.7"/>
        </svg>
      </div>
      <div class="name">favicon-dark.svg</div>
      <div class="stat">viewBox: 96×96<br/>外接中心: x=47.25 (-0.78%)<br/>面積重心: x=51.51 (+3.66%)</div>
    </div>
    <div class="card">
      <div class="frame dark">
        <img src="data:image/png;base64,${cur180B64}" />
        <svg class="overlay" viewBox="0 0 180 180">
          <line x1="90" y1="0" x2="90" y2="180" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="0" y1="90" x2="180" y2="90" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <circle cx="90" cy="90" r="72" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
          <rect x="49.5" y="49.5" width="81" height="81" fill="none" stroke="#FBBF24" stroke-width="1.2"/>
          <circle cx="94.834" cy="89.998" r="3.6" fill="#F43F5E" stroke="#15191F" stroke-width="1"/>
        </svg>
      </div>
      <div class="name">apple-touch-icon.png</div>
      <div class="stat">180×180 (mask r=31.8%)<br/>外接中心: 90.00 (0.00%)<br/>画素重心: 94.83 (+2.69%)</div>
    </div>
    <div class="card">
      <div class="frame dark">
        <img src="data:image/png;base64,${cur192B64}" />
        <svg class="overlay" viewBox="0 0 192 192">
          <line x1="96" y1="0" x2="96" y2="192" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="0" y1="96" x2="192" y2="96" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <circle cx="96" cy="96" r="76.8" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
          <rect x="52.8" y="52.8" width="86.4" height="86.4" fill="none" stroke="#FBBF24" stroke-width="1.2"/>
          <circle cx="101.144" cy="95.995" r="3.8" fill="#F43F5E" stroke="#15191F" stroke-width="1"/>
        </svg>
      </div>
      <div class="name">icon-192.png</div>
      <div class="stat">192×192 (mask r=32.0%)<br/>外接中心: 96.00 (0.00%)<br/>画素重心: 101.14 (+2.68%)</div>
    </div>
    <div class="card">
      <div class="frame dark">
        <img src="data:image/png;base64,${cur512B64}" />
        <svg class="overlay" viewBox="0 0 512 512">
          <line x1="256" y1="0" x2="256" y2="512" stroke="#38BDF8" stroke-width="3" stroke-dasharray="10 8"/>
          <line x1="0" y1="256" x2="512" y2="256" stroke="#38BDF8" stroke-width="3" stroke-dasharray="10 8"/>
          <circle cx="256" cy="256" r="204.8" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="8 8" opacity="0.6"/>
          <rect x="140.8" y="140.8" width="230.4" height="230.4" fill="none" stroke="#FBBF24" stroke-width="3"/>
          <circle cx="269.649" cy="255.996" r="10" fill="#F43F5E" stroke="#15191F" stroke-width="2.5"/>
        </svg>
      </div>
      <div class="name">icon-512.png</div>
      <div class="stat">512×512 (mask r=31.9%)<br/>外接中心: 256.00 (0.00%)<br/>画素重心: 269.65 (+2.67%)</div>
    </div>
  </div>
  <div class="legend">
    <span><span class="ln"></span>キャンバス中央線</span>
    <span><span class="sq"></span>外接矩形（実測 45% 枠）と中心線</span>
    <span><span class="dot" style="background:#F43F5E;"></span>重心（見た目・インク重み付き中心）</span>
    <span><span class="ln2"></span>maskable 安全領域（半径 40%）</span>
  </div>
</body>
</html>`;

// 2. 4-option comparison (guides + clean rounded + small favicon tabs)
const htmlCompare = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1120px;
    background: #0F172A;
    color: #F1F5F9;
    font-family: "Noto Sans CJK JP", "Hiragino Sans", system-ui, sans-serif;
    padding: 28px;
  }
  h1 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
  .lead { font-size: 13px; color: #94A3B8; margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .col {
    background: #1E293B;
    border: 1px solid #334155;
    border-radius: 14px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .title { font-size: 14px; font-weight: 700; text-align: center; }
  .sub { font-size: 11px; color: #94A3B8; text-align: center; min-height: 30px; }
  .tile {
    width: 180px; height: 180px;
    background: #15191F;
    border: 1px solid #334155;
    overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .tile.ios {
    width: 128px; height: 128px;
    border-radius: 28px;
    border: 1px solid #475569;
  }
  .tile.circle {
    width: 100px; height: 100px;
    border-radius: 50%;
    border: 1px solid #475569;
  }
  .clean-row { display: flex; gap: 12px; align-items: center; justify-content: center; }
  .fav-row { display: flex; gap: 14px; align-items: center; justify-content: center; width: 100%; padding-top: 6px; border-top: 1px solid #334155; }
  .tab {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 10px; border-radius: 8px; font-size: 11px;
  }
  .tab.light { background: #F7F7F5; color: #15191F; }
  .tab.dark { background: #15191F; color: #F7F7F5; border: 1px solid #334155; }
  .caption { font-size: 10px; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.04em; }
  .note { font-size: 11px; color: #CBD5E1; text-align: center; }
</style>
</head>
<body>
  <h1>中心揃え 4 案の比較（同じ PNG スケール 230.5/512 と favicon 表示）</h1>
  <div class="lead">上段はガイド付き（青破線: 中央 / 黄枠: 外接矩形 / 赤点: 面積重心）、中段はガイドなし（iOS 風角丸 / Android 風円形）、下段はブラウザタブ風（ライト・ダーク、24px）です。</div>
  <div class="grid">
    ${candidates.map(c => `
      <div class="col">
        <div>
          <div class="title">${c.label}</div>
          <div class="sub">${c.sub}</div>
        </div>
        <div class="caption">ガイド付き（512px 相当）</div>
        <div class="tile">${svgGlyph(c.cx, "#F7F7F5", true, pngGlyphScale * (180/512), 180)}</div>
        <div class="caption">ガイドなし（角丸 / 円形マスク）</div>
        <div class="clean-row">
          <div class="tile ios">${svgGlyph(c.cx, "#F7F7F5", false, pngGlyphScale * (128/512), 128)}</div>
          <div class="tile circle">${svgGlyph(c.cx, "#F7F7F5", false, pngGlyphScale * (100/512), 100)}</div>
        </div>
        <div class="fav-row">
          <div class="tab light">${svgGlyph(c.cx, "#15191F", false, 1, 96).replace('width="96" height="96"', 'width="24" height="24"')}<span>hub</span></div>
          <div class="tab dark">${svgGlyph(c.cx, "#F7F7F5", false, 1, 96).replace('width="96" height="96"', 'width="24" height="24"')}<span>hub</span></div>
        </div>
        <div class="note">${c.note}</div>
      </div>
    `).join("")}
  </div>
</body>
</html>`;

fs.writeFileSync(`${OUT_DIR}/current.html`, htmlCurrent);
fs.writeFileSync(`${OUT_DIR}/compare.html`, htmlCompare);

const chrome = "/usr/bin/chromium";
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox",
  "--hide-scrollbars", "--window-size=1120,430",
  `--screenshot=${OUT_DIR}/current-measured.png`,
  `file://${OUT_DIR}/current.html`
]);
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox",
  "--hide-scrollbars", "--window-size=1120,650",
  `--screenshot=${OUT_DIR}/compare-options.png`,
  `file://${OUT_DIR}/compare.html`
]);

console.log("Rendered successfully!");

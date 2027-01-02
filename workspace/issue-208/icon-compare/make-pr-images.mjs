import fs from "node:fs";
import { execFileSync } from "node:child_process";

const BEFORE = "/tmp/atomaton-workspace/icons-before";
const AFTER = "public";
const OUT = "/tmp/atomaton-workspace/icon-compare";

const b64 = (path, mime) => `data:${mime};base64,${fs.readFileSync(path).toString("base64")}`;

const svgBeforeLight = b64(`${BEFORE}/favicon-light.svg`, "image/svg+xml");
const svgAfterLight = b64(`${AFTER}/favicon-light.svg`, "image/svg+xml");
const svgBeforeDark = b64(`${BEFORE}/favicon-dark.svg`, "image/svg+xml");
const svgAfterDark = b64(`${AFTER}/favicon-dark.svg`, "image/svg+xml");

const pngBefore180 = b64(`${BEFORE}/apple-touch-icon.png`, "image/png");
const pngAfter180 = b64(`${AFTER}/apple-touch-icon.png`, "image/png");
const pngBefore192 = b64(`${BEFORE}/icon-192.png`, "image/png");
const pngAfter192 = b64(`${AFTER}/icon-192.png`, "image/png");
const pngBefore512 = b64(`${BEFORE}/icon-512.png`, "image/png");
const pngAfter512 = b64(`${AFTER}/icon-512.png`, "image/png");

// Helper: overlay guides in SVG viewBox coordinates
function svgGuideOverlay(bboxX1, bboxX2, bboxY1, bboxY2, centX, centY, size = 96, maskable = false) {
  const c = size / 2;
  const rMask = size * 0.4;
  return `<svg class="guide" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    ${maskable ? `<circle cx="${c}" cy="${c}" r="${rMask}" fill="none" stroke="#16a34a" stroke-width="${size * 0.01}" stroke-dasharray="${size * 0.03} ${size * 0.02}"/>` : ""}
    <line x1="${c}" y1="0" x2="${c}" y2="${size}" stroke="#06b6d4" stroke-width="${size * 0.008}" stroke-dasharray="${size * 0.025} ${size * 0.02}"/>
    <line x1="0" y1="${c}" x2="${size}" y2="${c}" stroke="#06b6d4" stroke-width="${size * 0.008}" stroke-dasharray="${size * 0.025} ${size * 0.02}"/>
    <rect x="${bboxX1}" y="${bboxY1}" width="${bboxX2 - bboxX1}" height="${bboxY2 - bboxY1}" fill="none" stroke="#f59e0b" stroke-width="${size * 0.01}"/>
    <line x1="${(bboxX1 + bboxX2) / 2}" y1="${bboxY1 - size * 0.04}" x2="${(bboxX1 + bboxX2) / 2}" y2="${bboxY2 + size * 0.04}" stroke="#f59e0b" stroke-width="${size * 0.007}"/>
    <circle cx="${centX}" cy="${centY}" r="${size * 0.022}" fill="#ec4899" stroke="#ffffff" stroke-width="${size * 0.007}"/>
  </svg>`;
}

const commonCss = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Noto Sans CJK JP", "Noto Sans Mono CJK JP", sans-serif;
    background: #f4f5f7;
    color: #181c24;
    padding: 28px 32px;
  }
  h1 { font-size: 20px; font-weight: 700; margin-bottom: 6px; letter-spacing: -0.01em; }
  .subtitle { font-size: 13px; color: #525b6c; margin-bottom: 20px; }
  .legend { display: flex; gap: 18px; font-size: 12px; color: #394150; margin-bottom: 18px; flex-wrap: wrap; align-items: center; }
  .leg { display: flex; align-items: center; gap: 6px; }
  .swatch { display: inline-block; width: 16px; height: 0; border-top: 2.5px dashed; }
  .swatch.box { width: 12px; height: 12px; border: 2px solid #f59e0b; border-top-style: solid; background: transparent; }
  .swatch.dot { width: 10px; height: 10px; border-radius: 50%; background: #ec4899; border: 1.5px solid #fff; box-shadow: 0 0 0 1px #ec4899; }
  .section {
    background: #fff;
    border: 1px solid #dfe3ea;
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 16px;
  }
  .section-title { font-size: 14px; font-weight: 700; margin-bottom: 14px; color: #181c24; display: flex; justify-content: space-between; align-items: baseline; }
  .section-note { font-size: 12px; font-weight: 400; color: #616b7d; }
  .row { display: grid; gap: 16px; }
  .row-svg { grid-template-columns: repeat(4, 1fr); }
  .row-png { grid-template-columns: repeat(6, 1fr); }
  .card { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .badge {
    font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
  }
  .badge.before { background: #e8ecf2; color: #475166; }
  .badge.after { background: #dbeafe; color: #1d4ed8; }
  .frame {
    position: relative;
    width: 144px;
    height: 144px;
    border: 1px solid #cfd6e2;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .frame.light { background: #ffffff; }
  .frame.dark { background: #15191F; }
  .frame img { width: 100%; height: 100%; display: block; image-rendering: auto; }
  .frame svg.guide { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .cap { font-size: 11px; text-align: center; line-height: 1.45; color: #3d4656; font-variant-numeric: tabular-nums; }
  .cap strong { color: #181c24; font-size: 12px; }
  .pair-wrap { display: flex; flex-direction: column; align-items: center; border: 1px solid #edf0f5; border-radius: 10px; padding: 12px 10px; background: #fafbfd; }
  .pair-title { font-size: 12px; font-weight: 700; margin-bottom: 10px; color: #181c24; }
  .pair { display: flex; gap: 14px; align-items: flex-start; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .arrow { font-size: 18px; color: #64748b; align-self: center; margin-top: 44px; }
`;

const guidesHtml = `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>${commonCss}</style></head>
<body>
  <h1>アイコン中央位置の修正前後（ガイド付き比較）</h1>
  <div class="subtitle">採用方針: C案（中間案 cx=45.75 / 縦棒 x=73.25）— SVG 2点と PNG 3枚を同一座標・配色（#15191F / #F7F7F5）に統一</div>
  <div class="legend">
    <div class="leg"><span class="swatch" style="border-color:#06b6d4"></span>キャンバス中心（48, 48 / S/2）</div>
    <div class="leg"><span class="swatch box"></span>外接矩形と中心線</div>
    <div class="leg"><span class="swatch dot"></span>インク重み付き重心</div>
    <div class="leg"><span class="swatch" style="border-color:#16a34a"></span>maskable 安全領域（半径 40%）</div>
  </div>

  <div class="section">
    <div class="section-title">
      <span>SVG 2点（viewBox 0 0 96 96）</span>
      <span class="section-note">外接矩形中心: 47.25 → 45.75（-1.50）／ 面積重心: 51.51 → 50.01（キャンバス中心から +2.01）</span>
    </div>
    <div class="grid-2">
      <div class="pair-wrap">
        <div class="pair-title">public/favicon-light.svg（#15191F）</div>
        <div class="pair">
          <div class="card">
            <span class="badge before">修正前</span>
            <div class="frame light">
              <img src="${svgBeforeLight}" alt="" />
              ${svgGuideOverlay(11.25, 83.25, 12, 84, 51.51, 48, 96, false)}
            </div>
            <div class="cap">cx=47.25 / 縦棒 74.75<br/>外接中心 47.25 (-0.78%)<br/>重心 51.51 (+3.66%)</div>
          </div>
          <div class="arrow">→</div>
          <div class="card">
            <span class="badge after">修正後</span>
            <div class="frame light">
              <img src="${svgAfterLight}" alt="" />
              ${svgGuideOverlay(9.75, 81.75, 12, 84, 50.01, 48, 96, false)}
            </div>
            <div class="cap">cx=45.75 / 縦棒 73.25<br/>外接中心 45.75 (-2.34%)<br/>重心 50.01 (+2.09%)</div>
          </div>
        </div>
      </div>

      <div class="pair-wrap">
        <div class="pair-title">public/favicon-dark.svg（#F7F7F5）</div>
        <div class="pair">
          <div class="card">
            <span class="badge before">修正前</span>
            <div class="frame dark">
              <img src="${svgBeforeDark}" alt="" />
              ${svgGuideOverlay(11.25, 83.25, 12, 84, 51.51, 48, 96, false)}
            </div>
            <div class="cap">cx=47.25 / 縦棒 74.75<br/>外接中心 47.25 (-0.78%)<br/>重心 51.51 (+3.66%)</div>
          </div>
          <div class="arrow">→</div>
          <div class="card">
            <span class="badge after">修正後</span>
            <div class="frame dark">
              <img src="${svgAfterDark}" alt="" />
              ${svgGuideOverlay(9.75, 81.75, 12, 84, 50.01, 48, 96, false)}
            </div>
            <div class="cap">cx=45.75 / 縦棒 73.25<br/>外接中心 45.75 (-2.34%)<br/>重心 50.01 (+2.09%)</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="section" style="margin-bottom:0">
    <div class="section-title">
      <span>PNG 3枚（絵柄サイズ 45%、不透明 RGB colorType: 2）</span>
      <span class="section-note">画素重心ずれ: +2.67〜2.69% → +1.26% ／ maskable 最大半径: 30.84%（40% 未満）</span>
    </div>
    <div class="grid-3">
      <div class="pair-wrap">
        <div class="pair-title">public/icon-512.png（512×512）</div>
        <div class="pair">
          <div class="card">
            <span class="badge before">修正前</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngBefore512}" alt="" />
              ${svgGuideOverlay(140.8, 371.2, 140.8, 371.2, 269.648, 255.996, 512, true)}
            </div>
            <div class="cap">外接 256.00 (0.00px)<br/>重心 269.65 (+2.67%)</div>
          </div>
          <div class="card">
            <span class="badge after">修正後</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngAfter512}" alt="" />
              ${svgGuideOverlay(133.6, 364.0, 140.8, 371.2, 262.429, 256.0, 512, true)}
            </div>
            <div class="cap">外接 248.80 (-7.20px)<br/>重心 262.43 (+1.26%)</div>
          </div>
        </div>
      </div>

      <div class="pair-wrap">
        <div class="pair-title">public/icon-192.png（192×192）</div>
        <div class="pair">
          <div class="card">
            <span class="badge before">修正前</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngBefore192}" alt="" />
              ${svgGuideOverlay(52.8, 139.2, 52.8, 139.2, 101.144, 95.995, 192, true)}
            </div>
            <div class="cap">外接 96.00 (0.00px)<br/>重心 101.14 (+2.68%)</div>
          </div>
          <div class="card">
            <span class="badge after">修正後</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngAfter192}" alt="" />
              ${svgGuideOverlay(50.1, 136.5, 52.8, 139.2, 98.411, 96.0, 192, true)}
            </div>
            <div class="cap">外接 93.30 (-2.70px)<br/>重心 98.41 (+1.26%)</div>
          </div>
        </div>
      </div>

      <div class="pair-wrap">
        <div class="pair-title">public/apple-touch-icon.png（180×180）</div>
        <div class="pair">
          <div class="card">
            <span class="badge before">修正前</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngBefore180}" alt="" />
              ${svgGuideOverlay(49.5, 130.5, 49.5, 130.5, 94.834, 89.998, 180, false)}
            </div>
            <div class="cap">外接 90.00 (0.00px)<br/>重心 94.83 (+2.69%)</div>
          </div>
          <div class="card">
            <span class="badge after">修正後</span>
            <div class="frame dark" style="width:140px;height:140px">
              <img src="${pngAfter180}" alt="" />
              ${svgGuideOverlay(46.97, 127.97, 49.5, 130.5, 92.26, 90.0, 180, false)}
            </div>
            <div class="cap">外接 87.47 (-2.53px)<br/>重心 92.26 (+1.26%)</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

const previewsCss = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Noto Sans CJK JP", "Noto Sans Mono CJK JP", sans-serif;
    background: #f4f5f7;
    color: #181c24;
    padding: 28px 32px;
  }
  h1 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
  .subtitle { font-size: 13px; color: #525b6c; margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .panel {
    background: #fff;
    border: 1px solid #dfe3ea;
    border-radius: 12px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .panel-title { font-size: 14px; font-weight: 700; color: #181c24; }
  .panel-sub { font-size: 12px; color: #616b7d; margin-top: 2px; }
  .pair { display: flex; gap: 22px; justify-content: center; align-items: center; padding: 10px 0; }
  .item { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .badge { font-size: 11px; font-weight: 700; padding: 2px 9px; border-radius: 999px; }
  .badge.before { background: #e8ecf2; color: #475166; }
  .badge.after { background: #dbeafe; color: #1d4ed8; }
  .squircle {
    width: 112px; height: 112px; border-radius: 25px; overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.14);
  }
  .circle {
    width: 112px; height: 112px; border-radius: 50%; overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.14);
  }
  .squircle img, .circle img { width: 100%; height: 100%; display: block; }
  .tab-stack { display: flex; flex-direction: column; gap: 10px; width: 100%; }
  .tab-group { display: flex; flex-direction: column; gap: 6px; }
  .tab-bar {
    display: flex; gap: 10px; padding: 10px 12px 0; border-radius: 10px 10px 0 0;
  }
  .tab-bar.light-bar { background: #dee2e6; }
  .tab-bar.dark-bar { background: #1e2024; }
  .tab {
    display: flex; align-items: center; gap: 8px; padding: 8px 14px;
    border-radius: 8px 8px 0 0; font-size: 12px; min-width: 145px;
  }
  .tab.light { background: #ffffff; color: #202124; }
  .tab.dark { background: #32363c; color: #f1f3f4; }
  .tab img.i24 { width: 24px; height: 24px; display: block; }
  .tab img.i16 { width: 16px; height: 16px; display: block; }
  .lbl { font-size: 11px; color: #5c6577; text-align: center; }
  .row-lbl { font-size: 11px; font-weight: 700; color: #525b6c; margin-top: 4px; }
  .compare-tabs { display: flex; flex-direction: column; gap: 8px; }
  .meta { font-size: 11px; color: #647084; text-align: center; line-height: 1.45; border-top: 1px solid #edf0f5; padding-top: 10px; }
`;

const previewsHtml = `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>${previewsCss}</style></head>
<body>
  <h1>実表示プレビュー（ガイドなし・修正前後比較）</h1>
  <div class="subtitle">修正前（PNG: cx=48.00 / SVG: cx=47.25）→ 修正後（すべて C案 cx=45.75）</div>

  <div class="grid">
    <div class="panel">
      <div>
        <div class="panel-title">角丸アイコン（ホーム画面風）</div>
        <div class="panel-sub">apple-touch-icon.png / border-radius: 22%</div>
      </div>
      <div class="pair">
        <div class="item">
          <span class="badge before">修正前</span>
          <div class="squircle"><img src="${pngBefore180}" alt="" /></div>
          <span class="lbl">180×180（112px 表示）</span>
        </div>
        <div class="item">
          <span class="badge after">修正後</span>
          <div class="squircle"><img src="${pngAfter180}" alt="" /></div>
          <span class="lbl">-2.53px 左移動</span>
        </div>
      </div>
      <div class="meta">背景 #15191F / 前景 #F7F7F5 / 不透明 RGB</div>
    </div>

    <div class="panel">
      <div>
        <div class="panel-title">円形マスク（Android maskable 風）</div>
        <div class="panel-sub">icon-512.png / border-radius: 50%</div>
      </div>
      <div class="pair">
        <div class="item">
          <span class="badge before">修正前</span>
          <div class="circle"><img src="${pngBefore512}" alt="" /></div>
          <span class="lbl">最大半径 31.82%</span>
        </div>
        <div class="item">
          <span class="badge after">修正後</span>
          <div class="circle"><img src="${pngAfter512}" alt="" /></div>
          <span class="lbl">最大半径 30.84%（&lt;40%）</span>
        </div>
      </div>
      <div class="meta">絵柄サイズ 45% 維持・安全領域内に十分収まる</div>
    </div>

    <div class="panel">
      <div>
        <div class="panel-title">ブラウザタブ風（24px / 16px）</div>
        <div class="panel-sub">favicon-light.svg / favicon-dark.svg</div>
      </div>
      <div class="compare-tabs">
        <div class="tab-bar light-bar">
          <div class="tab light"><img class="i24" src="${svgBeforeLight}" alt="" /><span>修正前 (24)</span></div>
          <div class="tab light"><img class="i24" src="${svgAfterLight}" alt="" /><span>修正後 (24)</span></div>
        </div>
        <div class="tab-bar light-bar" style="padding-top:6px">
          <div class="tab light"><img class="i16" src="${svgBeforeLight}" alt="" /><span>修正前 (16)</span></div>
          <div class="tab light"><img class="i16" src="${svgAfterLight}" alt="" /><span>修正後 (16)</span></div>
        </div>
        <div class="tab-bar dark-bar">
          <div class="tab dark"><img class="i24" src="${svgBeforeDark}" alt="" /><span>修正前 (24)</span></div>
          <div class="tab dark"><img class="i24" src="${svgAfterDark}" alt="" /><span>修正後 (24)</span></div>
        </div>
        <div class="tab-bar dark-bar" style="padding-top:6px">
          <div class="tab dark"><img class="i16" src="${svgBeforeDark}" alt="" /><span>修正前 (16)</span></div>
          <div class="tab dark"><img class="i16" src="${svgAfterDark}" alt="" /><span>修正後 (16)</span></div>
        </div>
      </div>
      <div class="meta">cx=47.25 → 45.75（左へ 1.50/96 移動）</div>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync(`${OUT}/before-after-guides.html`, guidesHtml);
fs.writeFileSync(`${OUT}/before-after-previews.html`, previewsHtml);

const chrome = "/usr/bin/chromium";
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox",
  "--hide-scrollbars", "--window-size=1200,740",
  `--screenshot=${OUT}/before-after-guides.png`,
  `file://${OUT}/before-after-guides.html`,
]);
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox",
  "--hide-scrollbars", "--window-size=1200,470",
  `--screenshot=${OUT}/before-after-previews.png`,
  `file://${OUT}/before-after-previews.html`,
]);

console.log("Generated:", `${OUT}/before-after-guides.png`, `${OUT}/before-after-previews.png`);

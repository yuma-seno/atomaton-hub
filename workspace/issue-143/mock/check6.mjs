import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(pathToFileURL("/tmp/mock/v5-phone-all.html").href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const r = await page.evaluate(() => {
  const btns = [...document.querySelectorAll(".repo-card .addb")];
  const pos = btns.map((b) => { const r = b.getBoundingClientRect(); const card = b.closest(".repo-card").getBoundingClientRect(); const head = b.closest(".rh").getBoundingClientRect(); return { repo: b.closest(".repo-card").querySelector(".rn").textContent, right: Math.round(r.right * 10) / 10, top: Math.round(r.top * 10) / 10, rightInCard: Math.round((card.right - r.right) * 10) / 10, sameRowAsHead: r.top >= head.top - 1 && r.bottom <= head.bottom + 1 }; });
  const names = [...document.querySelectorAll(".repo-card .rn")].map((n) => ({ t: n.textContent, truncated: n.scrollWidth > n.clientWidth + 1 }));
  const rhWrap = [...document.querySelectorAll(".repo-card .rh")].map((h) => Math.round(h.getBoundingClientRect().height));
  const overflowCards = [...document.querySelectorAll(".repo-card")].filter((c) => c.scrollWidth > c.clientWidth + 1).length;
  return { pos, names, rhHeights: rhWrap, overflowCards, rightSet: [...new Set(pos.map((p) => p.right))], topSet: [...new Set(pos.map((p) => p.top))] };
});
console.log(JSON.stringify(r));
await browser.close();

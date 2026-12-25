// DOM measurement for phone titles: lines per title, and how many characters are visible per line.
import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [name, w, h] of [["v3-pc-all",1440,900],["v3-pc-repo",1440,900],["v3-pc-bell",1440,900],["v3-phone-all",390,844],["v3-phone-drawer",390,844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(pathToFileURL(`/tmp/mock/${name}.html`).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const lh = (el) => parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.4;
    const titles = [...document.querySelectorAll(".row .t")];
    const info = titles.map((el) => {
      const lines = Math.round(el.getBoundingClientRect().height / lh(el));
      const full = el.textContent; const box = el.clientWidth;
      // largest prefix that fits the box with ellipsis-free measurement
      const probe = document.createElement("span");
      probe.style.cssText = getComputedStyle(el).cssText; probe.style.position = "absolute"; probe.style.whiteSpace = "nowrap"; probe.style.overflow = "visible"; probe.style.width = "auto";
      document.body.appendChild(probe);
      let lo = 0, hi = full.length;
      while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); probe.textContent = full.slice(0, mid); if (probe.getBoundingClientRect().width <= box) lo = mid; else hi = mid - 1; }
      probe.remove();
      return { t: full.slice(0, 14), lines, visibleChars: lo, of: full.length };
    });
    const rowH = [...document.querySelectorAll(".row")].map((e) => Math.round(e.getBoundingClientRect().height));
    const menuCounts = [...document.querySelectorAll(".side .repo-item .n, .drawer .repo-item .n")].map((e) => e.textContent.trim());
    return { info, rowH, menuCounts, heading: [...document.querySelectorAll(".side h3, .drawer h3")].map((e) => e.textContent) };
  });
  console.log(name, JSON.stringify(r));
  await page.close();
}
await browser.close();

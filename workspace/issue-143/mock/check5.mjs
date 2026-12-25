// DOM checks for v5: title lines, second-line alignment with title, age column alignment, filter and header fit.
import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const name of ["v5-pc-all", "v5-pc-repo", "v5-pc-bell", "v5-phone-all", "v5-phone-drawer"]) {
  const [w, h] = name.startsWith("v5-phone") ? [390, 844] : [1440, 900];
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(pathToFileURL(`/tmp/mock/${name}.html`).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const out = {};
    const vis = (el) => el.getBoundingClientRect().width > 0 && el.closest(".rowwrap") ? !el.closest(".collapsed") : true;
    const rows = [...document.querySelectorAll(".row")].filter((row) => !row.closest(".collapsed"));
    const lh = (el) => parseFloat(getComputedStyle(el).lineHeight) || 21;
    out.titleLines = rows.map((row) => Math.round(row.querySelector(".t").getBoundingClientRect().height / lh(row.querySelector(".t")))).filter((n) => n !== 1).length;
    out.rowsShown = rows.length;
    // second line vs title start (phone only)
    const align = rows.map((row) => {
      const t = row.querySelector(".t").getBoundingClientRect().left;
      const rt = row.querySelector(".rt");
      if (!rt) return null;
      const pad = parseFloat(getComputedStyle(rt).paddingLeft);
      return Math.round((rt.getBoundingClientRect().left + pad - t) * 10) / 10;
    }).filter((x) => x !== null);
    out.secondLineOffsets = [...new Set(align)];
    // age column right edges
    const ages = rows.map((row) => Math.round(row.querySelector(".ag").getBoundingClientRect().right));
    out.ageRightEdges = [...new Set(ages)];
    // the header row of each shown card must stay inside the card
    out.headerOverflow = [...document.querySelectorAll(".repo-card:not(.collapsed) .rh, .repo-card.collapsed .rh")].filter((h) => h.scrollWidth > h.clientWidth + 1).length;
    // filter chips clipped by overflow hidden
    out.filterClipped = [...document.querySelectorAll(".filters")].filter((f) => f.scrollWidth > f.clientWidth + 1).length;
    out.filterRight = [...document.querySelectorAll(".filters .fc")].filter((c) => c.getBoundingClientRect().right > innerWidth + 1).map((c) => c.textContent);
    out.stillOpenFolds = document.querySelectorAll(".collapsed").length;
    return out;
  });
  console.log(name, JSON.stringify(r));
  await page.close();
}
await browser.close();

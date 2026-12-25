import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 360, height: 844 } });
await page.goto(pathToFileURL("/tmp/mock/v5-phone-all.html").href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const r = await page.evaluate(() => {
  const cards = [...document.querySelectorAll(".repo-card")];
  const info = cards.map((c) => {
    const rn = c.querySelector(".rn"), addb = c.querySelector(".addb"), slots = [...c.querySelectorAll(".rh2 .slot")], cnt = c.querySelector(".rh2 .cnt");
    const r0 = rn.getBoundingClientRect(), a = addb.getBoundingClientRect(), cr = c.getBoundingClientRect();
    return {
      name: rn.textContent,
      nameClipped: rn.scrollWidth > rn.clientWidth + 1,
      nameFullyShown: rn.scrollWidth <= rn.clientWidth + 1 && r0.right <= a.left + 0.5,
      addbRight: Math.round(a.right * 10) / 10,
      addbRightInCard: Math.round((cr.right - a.right) * 10) / 10,
      addbInHeadRow: a.top >= rn.parentElement.getBoundingClientRect().top - 0.5 && a.bottom <= rn.parentElement.getBoundingClientRect().bottom + 0.5,
      nameLeft: Math.round(r0.left * 10) / 10,
      slotLeft: Math.round(slots[0].getBoundingClientRect().left * 10) / 10,
      cntLeft: Math.round(cnt.getBoundingClientRect().left * 10) / 10,
      cntText: cnt.textContent,
      slotTexts: slots.map((s) => s.textContent),
      cardOverflow: c.scrollWidth > c.clientWidth + 1
    };
  });
  return { info, addbRights: [...new Set(info.map((i) => i.addbRight))], cntLefts: [...new Set(info.map((i) => i.cntLeft))], nameLefts: [...new Set(info.map((i) => i.nameLeft))], slotLefts: [...new Set(info.map((i) => i.slotLeft))], pageWidth: document.documentElement.scrollWidth };
});
console.log(JSON.stringify(r));
await browser.close();

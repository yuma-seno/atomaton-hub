import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const url = "file:///tmp/atomaton-workspace/147/shot/index.html";
for (const [name, w, h, hash, act] of [["pc",1440,900,""],["pc-prs",1440,900,"","PRs"],["ph",360,760,""],["ph-prs",360,760,"","PRs"],["ph-nav",360,760,"","nav"],["ph-cache",360,500,"?cache"],["pc-dark",1440,900,"","dark"]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: act === "dark" ? "dark" : "light" });
  await page.goto(url + hash);
  if (act === "PRs") await page.click('[aria-label="Type"] button:text-is("PRs")');
  if (act === "nav") await page.click('header button[aria-label="Repositories"]');
  if (act === "PRs") await page.mouse.move(0, 0);
  await page.screenshot({ path: name + ".png", fullPage: true });
  const over = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width && (r.right > innerWidth + 1 || (s.overflow !== "visible" && e.scrollWidth > e.clientWidth + 1)); }).map((e) => e.className + ":" + e.textContent.slice(0, 30)));
  console.log(name, document_w(await page.evaluate(() => document.documentElement.scrollWidth)), JSON.stringify(over.slice(0, 6)));
  await page.close();
}
function document_w(x) { return "scrollWidth=" + x; }
await browser.close();

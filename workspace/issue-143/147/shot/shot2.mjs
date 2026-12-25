import { chromium } from "/tmp/mock/pw/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [name, w, clicks, scheme] of [["bell",360,['header .bell'],"light"],["menu",360,['button[aria-label="Menu"]'],"light"],["dark-prs",1440,['[aria-label="Type"] button:text-is("PRs")'],"dark"]]) {
  const page = await browser.newPage({ viewport: { width: w, height: 600 }, colorScheme: scheme });
  await page.goto("file:///tmp/atomaton-workspace/147/shot/index.html");
  for (const c of clicks) await page.click(c);
  await page.mouse.move(0, 0);
  await page.screenshot({ path: name + ".png" });
  await page.close();
}
await browser.close();

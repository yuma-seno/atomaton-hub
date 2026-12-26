// cp to /tmp/ui-fonts (npm i @fontsource/noto-sans-jp playwright-core there); node shot.mjs <dir> <outdir> <jobs.json>
import { chromium } from "playwright-core";
import fs from "node:fs"; import path from "node:path";
const [dir, out, jobsFile] = process.argv.slice(2);
const F = "/tmp/ui-fonts/node_modules/@fontsource/noto-sans-jp";
const css = ["400.css","500.css","700.css"].map(f=>fs.readFileSync(`${F}/${f}`,"utf8").replaceAll("./files/","/__f/")).join("\n");
const b = await chromium.launch({ channel: "chrome", args: ["--no-sandbox"] });
for (const j of JSON.parse(fs.readFileSync(jobsFile))) {
  const p = await b.newPage({ viewport: { width: j.w, height: j.h }, colorScheme: j.dark ? "dark" : "light", deviceScaleFactor: j.scale ?? 1 });
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.route("http://app/**", r => {
    const u = new URL(r.request().url()).pathname;
    if (u.startsWith("/__f/")) return r.fulfill({ path: `${F}/files/${u.slice(5)}`, contentType: "font/woff2" });
    if (u === "/__fonts.css") return r.fulfill({ body: css, contentType: "text/css" });
    r.fulfill({ path: path.join(dir, "index.html"), contentType: "text/html; charset=utf-8" });
  });
  await p.goto("http://app/" + (j.url ?? ""));
  await p.addStyleTag({ url: "/__fonts.css" });
  await p.addStyleTag({ content: "body,button,input,select{font-family:'Noto Sans JP',system-ui,sans-serif}" });
  for (const s of j.click ?? []) await p.click(s);
  if (j.hover) await p.hover(j.hover);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(out, j.name), fullPage: !!j.full });
  if (errs.length) console.log(j.name, errs);
  await p.close();
}
await b.close();

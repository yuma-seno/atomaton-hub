import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { chromium } from "playwright-core";
const root="/tmp/shotdist", out="/tmp/shots"; fs.mkdirSync(out,{recursive:true});
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const srv=http.createServer((q,r)=>{let p=q.url.split("?")[0]; if(p==="/")p="/shot-entry.html"; try{const b=fs.readFileSync(path.join(root,p)); r.writeHead(200,{"content-type":types[path.extname(p)]||"application/octet-stream"}); r.end(b);}catch{r.writeHead(404);r.end();}}).listen(0);
const port=srv.address().port;
const b=await chromium.launch({channel:"chrome",args:["--no-sandbox"]});
async function page(theme,w,h=900){const c=await b.newContext({viewport:{width:w,height:h},colorScheme:theme});const p=await c.newPage();await p.goto(`http://localhost:${port}/`);await p.waitForSelector(".row,.rh");return p;}
const click=(p,t)=>p.getByRole("button",{name:t,exact:true}).click();
for(const [theme,w,tag] of [["light",1000,"light"],["dark",1000,"dark"],["light",390,"mobile"]]){
  let p=await page(theme,w); await click(p,"All 11").catch(()=>p.locator('[aria-label="Status"] button').first().click());
  await p.screenshot({path:`${out}/list-${tag}.png`,fullPage:true});
  if(tag==="light"){
    await click(p,"Collapse all"); await p.screenshot({path:`${out}/collapsed-${tag}.png`,fullPage:true});
    await click(p,"Expand all"); await p.screenshot({path:`${out}/expanded-${tag}.png`,fullPage:true});
    await click(p,"Expand all except PRs"); await p.screenshot({path:`${out}/nopr-${tag}.png`,fullPage:true});
    await p.getByRole("button",{name:"Card",exact:true}).click(); await p.screenshot({path:`${out}/card-${tag}.png`,fullPage:true});
    await p.getByRole("button",{name:"List",exact:true}).click();
    await p.locator('[aria-label^="Notifications"]').click(); await p.screenshot({path:`${out}/bell-${tag}.png`});
    await p.keyboard.press("Escape");
    await p.locator('.row[data-key="acme/widgets#issue1"]').click(); await p.screenshot({path:`${out}/dialog-${tag}.png`});
  }
  if(tag!=="light"){ await p.getByRole("button",{name:"Card",exact:true}).click(); await p.screenshot({path:`${out}/card-${tag}.png`,fullPage:true}); }
  await p.context().close();
}
await b.close(); srv.close();

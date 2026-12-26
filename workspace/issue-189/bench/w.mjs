import { unstable_dev } from "/home/runner/work/atomaton-hub/atomaton-hub/node_modules/wrangler/wrangler-dist/cli.js";
import http from "node:http";
import zlib from "node:zlib";
const w = await unstable_dev("/tmp/atomaton-workspace/bench/index.js", { config: "/tmp/atomaton-workspace/bench/wrangler.json", experimental: { disableExperimentalWarning: true } });
await new Promise((done) => http.get({ host: w.address, port: w.port, headers: { "accept-encoding": "gzip" } }, (res) => {
  const c = []; res.on("data", (d) => c.push(d)); res.on("end", () => { console.log(res.headers["content-encoding"], zlib.gunzipSync(Buffer.concat(c)).toString()); done(); });
}));
await w.stop();
process.exit(0);

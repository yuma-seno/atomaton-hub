import { readFileSync } from "node:fs";
import { getPlatformProxy } from "wrangler";
import { expect, it, vi } from "vitest";
import { authorize } from "./access";
import { runAndNotify } from "./notify";
import { sync, syncRepos } from "./sync";
import { FakeGitHub } from "./fixtures/github";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
vi.mock("./webpush", () => ({ sendWebPush: async () => ({ status: 201 }) }));

let log: [string, number, number][] = [];
function counting(real: any): any {
  const note = (sql: string, r: any) => log.push([sql.slice(0, 90), r.meta?.rows_read ?? 0, r.meta?.rows_written ?? 0]);
  const wrap = (s: any, sql: string): any => ({
    real: s, sql,
    bind: (...v: unknown[]) => wrap(s.bind(...v), sql),
    run: async () => { const r = await s.run(); note(sql, r); return r; },
    all: async () => { const r = await s.all(); note(sql, r); return r; },
    first: async () => { const r = await s.all(); note(sql, r); return r.results[0] ?? null; },
  });
  return {
    prepare: (sql: string) => wrap(real.prepare(sql), sql),
    batch: async (ss: any[]) => { const rs = await real.batch(ss.map((s) => s.real)); rs.forEach((r: any, i: number) => note(ss[i].sql, r)); return rs; },
  };
}
const dump = (title: string) => {
  console.info(title, "total read", log.reduce((a, b) => a + b[1], 0), "written", log.reduce((a, b) => a + b[2], 0));
  for (const [s, r, w] of log) console.info(`  ${r}\t${w}\t${s}`);
  log = [];
};

it("measure", async () => {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  const raw = proxy.env.DB;
  for (const p of Object.keys(MIGRATIONS).sort())
    for (const st of MIGRATIONS[p].replace(/--.*$/gm, "").split(";").map((s) => s.trim()).filter(Boolean)) await raw.prepare(st).run();
  const DB = counting(raw);
  const github = new FakeGitHub();
  github.install(1, "yuma-seno/atomaton", "yuma-seno/atomaton-hub");
  const a = readFileSync("/tmp/ref-atomaton.l8yA/data.json", "utf8");
  github.repo("yuma-seno/atomaton").data = a;
  github.repo("yuma-seno/atomaton-hub").data = readFileSync("/tmp/ref-atomaton-hub.ZOHy/data.json", "utf8");
  const gh = github.fetch;
  vi.stubGlobal("fetch", async (i: any, init?: any) => String(i.url ?? i).includes("/collaborators/") ? Response.json({ permission: "admin" }) : gh(i, init));
  const pair = (await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["sign", "verify"])) as CryptoKeyPair;
  const key = `-----BEGIN PRIVATE KEY-----\n${Buffer.from((await crypto.subtle.exportKey("pkcs8", pair.privateKey)) as ArrayBuffer).toString("base64")}\n-----END PRIVATE KEY-----\n`;
  const env = { DB, GITHUB_CLIENT_ID: "cid", HUB_GITHUB_APP_PRIVATE_KEY: key, VAPID_PUBLIC_KEY: "p", VAPID_PRIVATE_KEY: "q", VAPID_SUBJECT: "mailto:a@b.c" };
  await raw.prepare("INSERT INTO push_subscriptions VALUES ('yuma-seno','https://push.example/1','a','b','x')").run();
  const cron = () => runAndNotify(env, (b) => sync(env, b));
  await cron(); log = [];
  await cron(); log = [];
  console.info(await raw.prepare("SELECT (SELECT count(*) FROM follows) f, (SELECT count(*) FROM notify_seen) s, (SELECT count(*) FROM notify_queue) q").first());
  await cron(); dump("cron, nothing changed");
  const hook = () => runAndNotify(env, (b) => syncRepos(env, 1, [{ id: 1000, full_name: "yuma-seno/atomaton" }], b));
  await hook(); dump("webhook, unchanged");
  const repo = github.repo("yuma-seno/atomaton");
  repo.data = a.replace(/"generatedAt":\s*"[^"]*"/, '"generatedAt": "2030-01-01T00:00:00Z"'); repo.etag = '"2"';
  await hook(); dump("webhook, atomaton changed");
  log = [];
  vi.stubGlobal("fetch", async () => Response.json({ installations: [{ id: 1 }], repositories: [{ id: 1000 }, { id: 1001 }] }));
  const v = await authorize(DB, "tok"); log = [];
  const v2 = await authorize(DB, "tok"); await v2.list(); await v2.staleAfterMs(); dump("GET /api/snapshots");
  await (await authorize(DB, "tok")).data("yuma-seno/atomaton"); dump("GET /api/snapshots/repo");
  await DB.prepare("SELECT root_key FROM follows WHERE login = ? ORDER BY root_key").bind("yuma-seno").all(); dump("GET /api/follows");
  expect(v).toBeTruthy();
  await proxy.dispose();
}, 120_000);

// 1 回の処理の rows_read / rows_written を測る。worker/zz_measure.test.ts にコピーして実行し、消す。
// データは /tmp/atomaton-195-data/*.json（公開の atomaton-dashboard ブランチの data.json）。
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import { FakeGitHub } from "./fixtures/github";
import worker from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });

it("measure", async () => {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  const db = proxy.env.DB;
  for (const path of Object.keys(MIGRATIONS).sort())
    for (const s of MIGRATIONS[path].replace(/--.*$/gm, "").split(";").map((s) => s.trim()).filter(Boolean))
      await db.prepare(s).run();
  const pair = (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const der = new Uint8Array((await crypto.subtle.exportKey("pkcs8", pair.privateKey)) as ArrayBuffer);

  let read = 0;
  let written = 0;
  const count = (r: any) => ((read += r.meta?.rows_read ?? 0), (written += r.meta?.rows_written ?? 0), r);
  const wrap = (s: any): any => ({
    raw: s,
    bind: (...v: unknown[]) => wrap(s.bind(...v)),
    all: async () => count(await s.all()),
    run: async () => count(await s.run()),
    first: () => s.first(),
  });
  const counting = {
    prepare: (q: string) => wrap(db.prepare(q)),
    batch: async (l: any[]) => (await db.batch(l.map((x) => x.raw))).map(count),
  };

  const github = new FakeGitHub();
  github.install(1, "o/atomaton", "o/atomaton-hub");
  const files = ["atomaton", "atomaton-hub"].map((n) => readFileSync(`/tmp/atomaton-195-data/${n}.json`, "utf8"));
  github.repo("o/atomaton").data = files[0];
  github.repo("o/atomaton-hub").data = files[1];
  vi.stubGlobal("fetch", github.fetch);
  const env: any = {
    DB: counting,
    GITHUB_CLIENT_ID: "cid",
    GITHUB_APP_SLUG: "a",
    GITHUB_CLIENT_SECRET: "s",
    HUB_GITHUB_APP_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${btoa(String.fromCharCode(...der))}\n-----END PRIVATE KEY-----\n`,
    GITHUB_WEBHOOK_SECRET: "w",
  };
  const pending: Promise<unknown>[] = [];
  const ctx: any = { waitUntil: (p: Promise<unknown>) => pending.push(p), passThroughOnException: () => {} };
  const measure = async (label: string, f: () => Promise<unknown>) => {
    read = written = 0;
    await f();
    await Promise.all(pending);
    process.stdout.write(`MEASURE ${label}: read=${read} written=${written}\n`);
  };
  const push = async () => {
    const body = JSON.stringify({
      ref: "refs/heads/atomaton-dashboard",
      repository: { id: github.repo("o/atomaton").id, full_name: "o/atomaton" },
      installation: { id: 1 },
    });
    const signature = `sha256=${createHmac("sha256", "w").update(body).digest("hex")}`;
    await (worker.fetch as any)(
      new Request("https://h.example.com/api/webhook", {
        method: "POST",
        headers: { "x-github-event": "push", "x-hub-signature-256": signature },
        body,
      }),
      env,
      ctx,
    );
  };
  const cron = () => (worker as any).scheduled({ scheduledTime: Date.now() }, env, ctx);

  await measure("first cron", cron);
  await measure("cron unchanged", cron);
  await measure("push same", push);
  const data = JSON.parse(files[0]);
  data.issues[5].title += "x";
  data.issues.reverse();
  Object.assign(github.repo("o/atomaton"), { data: JSON.stringify(data), etag: '"2"' });
  await measure("push changed, same roots", push);
  data.issues.push({ ...data.issues[0], number: 999999, author: { login: "yuma-seno" } });
  Object.assign(github.repo("o/atomaton"), { data: JSON.stringify(data), etag: '"3"' });
  await measure("push new root", push);
  await proxy.dispose();
}, 60_000);

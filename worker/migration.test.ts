// 配置をまたぐ行。0005 までの D1 に保存された行が、後のマイグレーションを当てた後の同期でも扱える。
import { getPlatformProxy } from "wrangler";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { FakeGitHub } from "./fixtures/github";
import { sync } from "./sync";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });

let db: D1Database;
let dispose: () => Promise<void>;

async function migrate(applies: (number: number) => boolean) {
  for (const path of Object.keys(MIGRATIONS).sort()) {
    if (!applies(Number(/(\d+)_[^/]*$/.exec(path)![1]))) continue;
    const sql = MIGRATIONS[path].replace(/--.*$/gm, "");
    for (const statement of sql.split(";").map((s) => s.trim()).filter(Boolean)) await db.prepare(statement).run();
  }
}

beforeAll(async () => {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  db = proxy.env.DB;
  dispose = proxy.dispose;
}, 60_000);

afterAll(async () => {
  vi.unstubAllGlobals();
  await dispose?.();
});

it("前に保存した行は、data.json が 304 のままでも、改名後の名前で根の作成者をフォローにする", async () => {
  const data = JSON.stringify({ issues: [{ number: 1, author: { login: "alice" } }] });
  await migrate((n) => n <= 5);
  await db
    .prepare("INSERT INTO repos (installation_id, repo_id, full_name, etag, data) VALUES (1, 1000, 'o/old', ?, ?)")
    .bind('"o/new-1"', data)
    .run();
  await migrate((n) => n > 5);

  const github = new FakeGitHub();
  github.install(1, "o/new");
  vi.stubGlobal("fetch", github.fetch);
  const { privateKey } = (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const der = new Uint8Array((await crypto.subtle.exportKey("pkcs8", privateKey)) as ArrayBuffer);
  const pem = `-----BEGIN PRIVATE KEY-----\n${btoa(String.fromCharCode(...der))}\n-----END PRIVATE KEY-----\n`;

  await sync({ DB: db, GITHUB_CLIENT_ID: "cid", HUB_GITHUB_APP_PRIVATE_KEY: pem });

  expect((await db.prepare("SELECT login, root_key FROM follows").all()).results).toEqual([
    { login: "alice", root_key: "o/new#1" },
  ]);
});

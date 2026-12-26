// 配置をまたぐ行。0005 までの D1 に保存された行が、後のマイグレーションを当てた後の同期でも扱える。
import { getPlatformProxy } from "wrangler";
import { afterEach, expect, it, vi } from "vitest";
import { largeDataJson } from "./fixtures/data";
import { FakeGitHub } from "./fixtures/github";
import { sync } from "./sync";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });

let db: D1Database;
let dispose: (() => Promise<void>) | undefined;

async function migrate(applies: (number: number) => boolean) {
  for (const path of Object.keys(MIGRATIONS).sort()) {
    if (!applies(Number(/(\d+)_[^/]*$/.exec(path)![1]))) continue;
    const sql = MIGRATIONS[path].replace(/--.*$/gm, "");
    for (const statement of sql.split(";").map((s) => s.trim()).filter(Boolean)) await db.prepare(statement).run();
  }
}

/** 0005 までの D1 に data を保存してから、後のマイグレーションを当てる。 */
async function upgradeWith(data: string, seed: () => Promise<unknown> = async () => {}) {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  db = proxy.env.DB;
  dispose = proxy.dispose;
  await migrate((n) => n <= 5);
  await db
    .prepare("INSERT INTO repos (installation_id, repo_id, full_name, etag, data) VALUES (1, 1000, 'o/old', ?, ?)")
    .bind('"o/new-1"', data)
    .run();
  await seed();
  await migrate((n) => n > 5);
}

afterEach(async () => {
  vi.unstubAllGlobals();
  await dispose?.();
});

it("行の上限に近い data を持つ行は、マイグレーションの後も D1 の行に入る大きさに収まる", async () => {
  await upgradeWith(largeDataJson(1_850_000));

  const stored = await db
    .prepare(
      "SELECT length(CAST(data AS BLOB)) + coalesce(length(CAST(root_issues AS BLOB)), 0) AS bytes FROM repos",
    )
    .first<{ bytes: number }>();

  // D1 の上限は 2,000,000 バイト。手元の workerd は D1 と上限が違いうるので、大きさで確かめる。
  expect(stored!.bytes).toBeLessThanOrEqual(1_900_000);
});

it("前に保存した行は、data.json が 304 のままでも、改名後の名前で根の作成者をフォローにする", async () => {
  await upgradeWith(JSON.stringify({ issues: [{ number: 1, author: { login: "alice" } }] }));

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

it("移行前の「通知した」記録は、リポジトリごとの 1 行に引き継ぐ", async () => {
  await upgradeWith("{}", () =>
    db.batch(
      [
        ["o/old#1", 1, null],
        ["o/old#12", 0, "2026-01-01T00:00:00Z"],
        ["o/older#3", 1, null],
      ].map((row) =>
        db.prepare("INSERT INTO notify_seen (issue_key, needs_you, last_human_comment_at) VALUES (?, ?, ?)").bind(...row),
      ),
    ),
  );

  const { results } = await db.prepare("SELECT repo_id, content_hash, seen FROM notify_state").all<{ seen: string }>();

  expect(results.map((r) => ({ ...r, seen: JSON.parse(r.seen) }))).toEqual([
    { repo_id: 1000, content_hash: null, seen: { "1": [1, null], "12": [0, "2026-01-01T00:00:00Z"] } },
  ]);
});

// 合図の接続を、ビルドした Worker を workerd（Miniflare）で動かして外から確かめる。偽物は GitHub だけ。
// 接続は実際のポートに張る（dispatchFetch の WebSocket には、Worker からの close が届かない）。
import { createHmac } from "node:crypto";
import { build } from "esbuild";
import { convertV4MiniflareOptions, Miniflare } from "miniflare";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { FakeGitHub } from "./fixtures/github";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const ORIGIN = "https://hub.example.com";
const SECRET = "webhook-s3cret";
/** 利用者のトークンごとの、見える installation。 */
const USERS: Record<string, number> = { ghu_alice: 1, ghu_bob: 2 };

let mf: Miniflare;
let listening: URL;
const github = new FakeGitHub();

function answer(input: { url: string; method: string; headers: Iterable<[string, string]> }) {
  const url = new URL(input.url);
  const headers = new Headers([...input.headers]);
  if (url.pathname.startsWith("/user/installations")) {
    const installation = USERS[headers.get("authorization")?.replace("Bearer ", "") ?? ""];
    if (installation === undefined) return new Response(null, { status: 401 });
    return url.pathname === "/user/installations"
      ? Response.json({ installations: [{ id: installation }] })
      : Response.json({ repositories: github.installations.get(installation)!.map(({ id }) => ({ id })) });
  }
  return github.fetch(input.url, { method: input.method, headers });
}

beforeAll(async () => {
  github.install(1, "o/a");
  github.install(2, "o/b");
  const pair = await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  );
  const pkcs8 = Buffer.from(await crypto.subtle.exportKey("pkcs8", pair.privateKey)).toString("base64");
  const bundle = await build({ entryPoints: ["worker/index.ts"], bundle: true, format: "esm", write: false });
  mf = new Miniflare(convertV4MiniflareOptions({
    modules: true,
    script: bundle.outputFiles[0].text,
    compatibilityDate: "2025-01-01",
    d1Databases: ["DB"],
    durableObjects: { SIGNALS: { className: "Signals", useSQLite: true } },
    bindings: {
      GITHUB_CLIENT_ID: "client",
      GITHUB_WEBHOOK_SECRET: SECRET,
      HUB_GITHUB_APP_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${pkcs8}\n-----END PRIVATE KEY-----`,
    },
    outboundService: (request) => answer(request as never) as never,
  }));
  listening = await mf.ready;
  const db = await mf.getD1Database("DB");
  for (const path of Object.keys(MIGRATIONS).sort()) {
    const sql = MIGRATIONS[path].replace(/--.*$/gm, "");
    for (const statement of sql.split(";").map((s) => s.trim()).filter(Boolean)) await db.prepare(statement).run();
  }
}, 30_000);

afterAll(() => mf.dispose());

const upgrade = (token: string, origin: string | null = ORIGIN) =>
  mf.dispatchFetch(`${ORIGIN}/api/signals`, {
    headers: { upgrade: "websocket", "sec-websocket-protocol": `hub.v1, ${token}`, ...(origin && { origin }) },
  });

/** 画面と同じ接続をして、届いた文と閉じられた番号をためる。 */
async function screen(token: string) {
  const url = new URL("/api/signals", listening);
  url.protocol = "ws:";
  // Node の WebSocket は、ブラウザと違い Origin を自分で付けない。
  const socket = new WebSocket(url, { protocols: ["hub.v1", token], headers: { origin: listening.origin } } as never);
  const received: string[] = [];
  socket.addEventListener("message", (e) => received.push(e.data as string));
  const closed = new Promise<number>((resolve) => socket.addEventListener("close", (e) => resolve(e.code)));
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve);
    socket.addEventListener("error", reject);
  });
  return { socket, received, closed };
}

/** 相手に何も送られていないことを、待たずに確かめる。ping を送ると、先に送られた文は pong より前に届く。 */
async function expectAfterPing({ socket, received }: Awaited<ReturnType<typeof screen>>, expected: string[]) {
  socket.send("ping");
  await expect.poll(() => received.at(-1)).toBe("pong");
  expect(received).toEqual(expected);
}

let version = 0;

/** GitHub の data.json を書き換えて、push の知らせを送る。 */
async function push(name: string, installation: number) {
  const repo = github.repo(name);
  version++;
  repo.data = `{"v":${version}}`;
  repo.etag = `"${name}-v${version}"`;
  const body = JSON.stringify({
    ref: "refs/heads/atomaton-dashboard",
    repository: { id: repo.id, full_name: name },
    installation: { id: installation },
  });
  const signature = `sha256=${createHmac("sha256", SECRET).update(body).digest("hex")}`;
  await mf.dispatchFetch(`${ORIGIN}/api/webhook`, {
    method: "POST",
    headers: { "x-github-event": "push", "x-hub-signature-256": signature },
    body,
  });
}

describe("合図の接続", () => {
  it("変化は、そのリポジトリが見える利用者にだけ、中身を載せずに届く", async () => {
    const alice = await screen("ghu_alice");
    const bob = await screen("ghu_bob");

    await push("o/a", 1);
    await expect.poll(() => alice.received).toEqual(["changed"]);
    await expectAfterPing(bob, ["pong"]);

    await push("o/b", 2);
    await expect.poll(() => bob.received).toEqual(["pong", "changed"]);
    await expectAfterPing(alice, ["changed", "pong"]);
    alice.socket.close();
    bob.socket.close();
  });

  it("閲覧の確認が期限切れの接続には合図せず、閉じる", async () => {
    const alice = await screen("ghu_alice");
    const db = await mf.getD1Database("DB");
    await db.prepare("UPDATE access_cache SET expires_at = 0").run();

    await push("o/a", 1);

    expect(await alice.closed).toBe(4001);
    expect(alice.received).toEqual([]);
    // ローカルの workerd は切断の往復を終えても TCP を約 10 秒閉じず、Node の close はその後に来る。
  }, 20_000);

  it("生存確認に応える", async () => {
    const alice = await screen("ghu_alice");
    alice.socket.send("ping");
    await expect.poll(() => alice.received).toEqual(["pong"]);
    alice.socket.close();
  });

  it.each([
    ["他のオリジン", "ghu_alice", "https://evil.example.com", 403],
    ["Origin が無い", "ghu_alice", null, 403],
    ["GitHub が拒むトークン", "ghu_mallory", ORIGIN, 401],
  ])("%sの接続は拒む", async (_label, token, origin, status) => {
    expect((await upgrade(token, origin)).status).toBe(status);
  });
});

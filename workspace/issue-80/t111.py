p = "worker/notify.test.ts"
s = open(p, encoding="utf-8").read()
def sub(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)

sub("D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、送信（Push サービスとの通信）だけを偽物にする。",
    "D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、外部との通信（GitHub と Push の送信）だけを偽物にする。")

sub('''let db: D1Database;
let dispose''', '''// ---------------------------------------------------------------- 偽の GitHub

/** o/a を見られなくなった login と、その応答（404、または権限 "none"）。ほかの login は見られる。 */
let lost: Map<string, 404 | "none">;
/** 権限の問い合わせが失敗する状態。 */
let githubDown: boolean;

async function fakeGitHub(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const { pathname } = new URL(new Request(input, init).url);
  if (/^\\/app\\/installations\\/1\\/access_tokens$/.test(pathname)) return Response.json({ token: "ghs_1" }, { status: 201 });
  const login = /^\\/(?:repos\\/o\\/a|repositories\\/10)\\/collaborators\\/([^/]+)\\/permission$/.exec(pathname)?.[1];
  if (login === undefined) return new Response(null, { status: 404 });
  if (githubDown) return new Response(null, { status: 502 });
  const answer = lost.get(login);
  return answer === 404 ? new Response(null, { status: 404 }) : Response.json({ permission: answer ?? "read" });
}

let privateKey: string;
let db: D1Database;
let dispose''')

sub('''      await db.prepare(statement).run();
    }
  }
}, 60_000);''', '''      await db.prepare(statement).run();
    }
  }
  const pair = (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const der = new Uint8Array((await crypto.subtle.exportKey("pkcs8", pair.privateKey)) as ArrayBuffer);
  privateKey = `-----BEGIN PRIVATE KEY-----\\n${btoa(String.fromCharCode(...der))}\\n-----END PRIVATE KEY-----\\n`;
}, 60_000);''')

sub('''  env = { DB: db, VAPID_PUBLIC_KEY: "pub", VAPID_PRIVATE_KEY: "priv", VAPID_SUBJECT: "mailto:push@example.com" };
''', '''  lost = new Map();
  githubDown = false;
  vi.stubGlobal("fetch", fakeGitHub);
  env = {
    DB: db,
    GITHUB_CLIENT_ID: "cid",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
    VAPID_PUBLIC_KEY: "pub",
    VAPID_PRIVATE_KEY: "priv",
    VAPID_SUBJECT: "mailto:push@example.com",
  };
''')
sub('''  vi.restoreAllMocks();
  await''', '''  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  await''')

sub('''  it("自分のコメントでは送らない", async () => {''', '''  it("通知した後に、より新しい他人のコメントが付いたら、もう一度送る", async () => {
    await followed({ number: 1 });
    await synced({ number: 1, lastHumanComment: { login: "bob", at: later } });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    vi.setSystemTime(NOW + 60 * MINUTE);
    await synced({ number: 1, lastHumanComment: { login: "bob", at: at(NOW + 40 * MINUTE) } });
    await notifyAfterSync(env);

    expect(sent()).toEqual([
      ["alice", "comment:o/a#1"],
      ["alice", "comment:o/a#1"],
    ]);
  });

  it("自分のコメントでは送らない", async () => {''')

sub('''// ---------------------------------------------------------------- 鍵が無い''', '''// ---------------------------------------------------------------- 閲覧権限

// 購読もフォローも、権限を失った後に行が残る。題名は private リポジトリの内容なので、送る前に確かめる。
describe("repo を見られなくなった人", () => {
  it.each([404, "none"] as const)("作成者でも「手が必要」を送らない（GitHub の応答が %s）", async (answer) => {
    await subscribe("alice");
    await subscribe("bob");
    lost.set("alice", answer);
    await synced({ number: 1, state: "needs", author: "alice" }, { number: 2, state: "needs", author: "bob" });

    await notifyAfterSync(env);

    expect(sent()).toEqual([["bob", "needs:o/a#2"]]);
  });

  it("フォローしていてもコメントを送らない", async () => {
    await subscribe("alice");
    await subscribe("carol");
    await follow("alice", "o/a#1");
    await follow("carol", "o/a#1");
    await synced({ number: 1 });
    await notifyAfterSync(env);

    lost.set("alice", 404);
    vi.setSystemTime(NOW + 30 * MINUTE);
    await synced({ number: 1, lastHumanComment: { login: "bob", at: at(NOW + 10 * MINUTE) } });
    await notifyAfterSync(env);

    expect(sent()).toEqual([["carol", "comment:o/a#1"]]);
  });

  it("権限を確かめられないときは送らず、cron も止めない", async () => {
    await subscribe("alice");
    await synced({ number: 1, state: "needs" });
    await notifyAfterSync(env);
    expect(send).toHaveBeenCalledTimes(1);

    githubDown = true;
    await synced({ number: 1, state: "needs" }, { number: 2, state: "needs" });

    await expect(notifyAfterSync(env)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------- 鍵が無い''')
open(p, "w", encoding="utf-8").write(s)

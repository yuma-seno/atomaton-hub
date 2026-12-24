// Cron の同期。D1 は本物（wrangler のローカル D1 + 本番と同じ migrations/）、GitHub だけを偽物にする。
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformProxy } from "wrangler";
import worker, { type Env } from "./index";

const MIGRATIONS = import.meta.glob<string>("../migrations/*.sql", { query: "?raw", import: "default", eager: true });
const NOW = Date.UTC(2026, 11, 22, 12, 0, 0);
const MINUTE = 60_000;
const CYCLE = 30 * MINUTE;

// ---------------------------------------------------------------- 偽の GitHub

interface FakeRepo {
  id: number;
  name: string;
  /** null は dashboard ブランチ（data.json）が無い。 */
  data: string | null;
  etag: string;
  private?: boolean;
}

interface Sent {
  method: string;
  url: URL;
  headers: Headers;
  body: string;
}

class FakeGitHub {
  installations = new Map<number, FakeRepo[]>();
  sent: Sent[] = [];
  pageSize = 100;
  /** Response を返せば、その要求はそれで応える。 */
  fail: (request: Sent) => Response | null = () => null;

  install(installationId: number, ...names: string[]) {
    this.installations.set(
      installationId,
      names.map((name, i) => ({ id: installationId * 1000 + i, name, data: `{"repo":"${name}"}`, etag: `"${name}-1"` })),
    );
  }

  repo(name: string): FakeRepo {
    return [...this.installations.values()].flat().find((r) => r.name === name)!;
  }

  /** data.json の取得ならその宛先の repo。GitHub と同じく、名前でも id でも引ける。 */
  target(url: URL): FakeRepo | undefined {
    const [, name, id] = /^\/(?:repos\/(.+)|repositories\/(\d+))\/contents\/data\.json$/.exec(url.pathname) ?? [];
    return [...this.installations.values()].flat().find((r) => r.name === name || r.id === Number(id));
  }

  /** data.json の取得だけ（要求順の repo 名）。 */
  reads(): string[] {
    return this.sent.flatMap((s) => this.target(s.url)?.name ?? []);
  }

  readonly fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const request = new Request(input, init);
    const sent: Sent = {
      method: request.method,
      url: new URL(request.url),
      headers: request.headers,
      body: await request.text(),
    };
    this.sent.push(sent);
    return this.fail(sent) ?? this.answer(sent);
  };

  private answer({ method, url, headers }: Sent): Response {
    if (url.origin !== "https://api.github.com") return new Response(null, { status: 404 });
    const bearer = (headers.get("authorization") ?? "").replace(/^Bearer /i, "");
    if (url.pathname === "/app/installations") {
      return this.page(url, [...this.installations.keys()].map((id) => ({ id })), (items) => items);
    }
    const tokenFor = /^\/app\/installations\/(\d+)\/access_tokens$/.exec(url.pathname);
    if (tokenFor && method === "POST") return Response.json({ token: `ghs_${tokenFor[1]}` }, { status: 201 });

    const repos = this.installations.get(Number(/^ghs_(\d+)$/.exec(bearer)?.[1]));
    if (!repos) return new Response(null, { status: 401 });
    if (url.pathname === "/installation/repositories") {
      const listed = repos.map((r) => ({ id: r.id, full_name: r.name, private: r.private ?? false }));
      return this.page(url, listed, (items) => ({ total_count: listed.length, repositories: items }));
    }
    const file = this.target(url);
    if (!file || !repos.includes(file) || file.data === null || url.searchParams.get("ref") !== "atomaton-dashboard") {
      return new Response(null, { status: 404 });
    }
    if (headers.get("if-none-match") === file.etag) return new Response(null, { status: 304 });
    return new Response(file.data, { headers: { etag: file.etag } });
  }

  private page<T>(url: URL, items: T[], wrap: (items: T[]) => unknown): Response {
    const page = Number(url.searchParams.get("page") ?? 1);
    const next = new URL(url);
    next.searchParams.set("page", String(page + 1));
    const headers: Record<string, string> =
      page * this.pageSize < items.length ? { link: `<${next.href}>; rel="next"` } : {};
    return Response.json(wrap(items.slice((page - 1) * this.pageSize, page * this.pageSize)), { headers });
  }
}

// ---------------------------------------------------------------- 土台

let db: D1Database;
let dispose: () => Promise<void>;
let github: FakeGitHub;
let privateKey: string;
let publicKey: CryptoKey;
let env: Env;
let consoleSpies: ReturnType<typeof vi.spyOn>[];

const RS256 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };

beforeAll(async () => {
  const proxy = await getPlatformProxy<{ DB: D1Database }>({ persist: false });
  db = proxy.env.DB;
  dispose = proxy.dispose;

  for (const path of Object.keys(MIGRATIONS).sort()) {
    const sql = MIGRATIONS[path].replace(/--.*$/gm, "");
    for (const statement of sql.split(";").map((s) => s.trim()).filter(Boolean)) {
      await db.prepare(statement).run();
    }
  }
  // data 列への書き込みは、同じ値でも数える。
  await db.prepare("CREATE TABLE data_writes (repo_id INTEGER)").run();
  await db
    .prepare("CREATE TRIGGER count_data AFTER UPDATE OF data ON repos BEGIN INSERT INTO data_writes VALUES (new.repo_id); END")
    .run();

  const pair = (await crypto.subtle.generateKey(
    { ...RS256, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  publicKey = pair.publicKey;
  const der = new Uint8Array((await crypto.subtle.exportKey("pkcs8", pair.privateKey)) as ArrayBuffer);
  const lines = btoa(String.fromCharCode(...der)).match(/.{1,64}/g)!;
  privateKey = `-----BEGIN PRIVATE KEY-----\n${lines.join("\n")}\n-----END PRIVATE KEY-----\n`;
}, 60_000);

afterAll(async () => {
  await dispose?.();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  github = new FakeGitHub();
  vi.stubGlobal("fetch", github.fetch);
  consoleSpies = (["log", "info", "warn", "error", "debug"] as const).map((m) =>
    vi.spyOn(console, m).mockImplementation(() => {}),
  );
  env = {
    DB: db,
    GITHUB_CLIENT_ID: "cid",
    GITHUB_APP_SLUG: "my-app",
    GITHUB_CLIENT_SECRET: "s3cret-value",
    HUB_GITHUB_APP_PRIVATE_KEY: privateKey,
  };
});

afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  await db.batch(["repos", "sync_state", "data_writes"].map((t) => db.prepare(`DELETE FROM ${t}`)));
});

/** その時刻に Cron を 1 回起こし、この回に GitHub へ送ったものを返す。 */
async function cron(at: number): Promise<Sent[]> {
  vi.setSystemTime(at);
  const from = github.sent.length;
  const pending: Promise<unknown>[] = [];
  const handler: ExportedHandler<Env> = worker;
  await handler.scheduled!(
    { scheduledTime: at, cron: "*/30 * * * *", noRetry: () => {} },
    env,
    { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => {} } as ExecutionContext,
  );
  await Promise.all(pending);
  return github.sent.slice(from);
}

interface Row {
  repo_id: number;
  installation_id: number;
  full_name: string;
  etag: string | null;
  content_hash: string | null;
  data: string | null;
  changed_at: number | null;
  checked_at: number | null;
  last_error: string | null;
  excluded: number;
}

const rows = async () => (await db.prepare("SELECT * FROM repos ORDER BY full_name").all<Row>()).results;
const row = async (name: string) => (await rows()).find((r) => r.full_name === name)!;
const names = async () => (await rows()).map((r) => r.full_name);
const dataWrites = async () =>
  (await db.prepare("SELECT COUNT(*) AS n FROM data_writes").first<{ n: number }>())!.n;
const contentsRequest = (sent: Sent[]) => sent.find((s) => s.url.pathname.endsWith("/contents/data.json"))!;

const decode = (part: string) => Uint8Array.from(atob(part.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

// ---------------------------------------------------------------- 認証

describe("GitHub App の認証", () => {
  it("Client ID を iss にした RS256 の JWT で installations を列挙する", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);

    const list = sent.find((s) => s.url.pathname === "/app/installations")!;
    const [header, claims, signature] = list.headers.get("authorization")!.replace("Bearer ", "").split(".");
    const json = (part: string) => JSON.parse(new TextDecoder().decode(decode(part)));
    expect(json(header)).toEqual({ alg: "RS256", typ: "JWT" });
    const { iss, iat, exp } = json(claims);
    expect(iss).toBe("cid");
    expect(iat).toBeLessThanOrEqual(NOW / 1000 - 30);
    expect(exp).toBeGreaterThan(NOW / 1000);
    expect(exp - NOW / 1000).toBeLessThanOrEqual(600);
    const signed = new TextEncoder().encode(`${header}.${claims}`);
    expect(await crypto.subtle.verify(RS256, publicKey, decode(signature), signed)).toBe(true);
  });

  it("installation token は contents: read だけで発行し、D1 に残さない", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);

    const issued = sent.find((s) => s.url.pathname === "/app/installations/1/access_tokens")!;
    expect(JSON.parse(issued.body)).toEqual({ permissions: { contents: "read" } });
    const state = (await db.prepare("SELECT * FROM sync_state").all()).results;
    expect(JSON.stringify([state, await rows()])).not.toContain("ghs_");
  });

  it("GitHub が求める User-Agent を全要求に付ける", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);
    expect(sent.length).toBeGreaterThan(0);
    for (const s of sent) expect(s.headers.get("user-agent")).toBeTruthy();
  });

  it("秘密鍵が未設定なら何も送らずに終わる", async () => {
    env.HUB_GITHUB_APP_PRIVATE_KEY = undefined;
    github.install(1, "o/a");
    expect(await cron(NOW)).toEqual([]);
    expect(await rows()).toEqual([]);
  });
});

// ---------------------------------------------------------------- 取得

describe("data.json の取得", () => {
  it("初回の Cron で発見から保存まで行う。読むのは data.json だけ", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);

    expect(await row("o/a")).toMatchObject({
      repo_id: 1000,
      installation_id: 1,
      etag: '"o/a-1"',
      data: '{"repo":"o/a"}',
      changed_at: NOW,
      checked_at: NOW,
      last_error: null,
      excluded: 0,
    });
    expect((await row("o/a")).content_hash).toBeTruthy();
    expect(sent.filter((s) => s.url.pathname.includes("index.html"))).toEqual([]);
    expect(contentsRequest(sent).headers.get("accept")).toBe("application/vnd.github.raw+json");
    expect(contentsRequest(sent).headers.get("if-none-match")).toBeNull();
  });

  // GET /repositories/{repo_id} は REST の参照ページに無い形なので、URL そのものを固定する。
  it("data.json は repo_id で読み、full_name を URL に入れない", async () => {
    github.install(1, "o/a");
    const sent = await cron(NOW);

    expect(contentsRequest(sent).url.href).toBe(
      "https://api.github.com/repositories/1000/contents/data.json?ref=atomaton-dashboard",
    );
  });

  it("改名のあと同じ名前で別のリポジトリが作られても、その内容を元の行に入れない", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    const [a] = github.installations.get(1)!;
    Object.assign(a, { name: "o/moved", data: '{"repo":"a-2"}', etag: '"a-2"' });
    github.installations.get(1)!.push({ id: 2000, name: "o/a", data: '{"repo":"b"}', etag: '"b-1"' });

    // 次の発見より前なので、行の full_name は "o/a" のまま。
    await cron(NOW + 10 * MINUTE);

    expect(await rows()).toMatchObject([{ repo_id: 1000, full_name: "o/a", data: '{"repo":"a-2"}' }]);
  });

  it("2 回目は If-None-Match 付きで、304 なら checked_at だけ進める", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    const before = await row("o/a");
    const writes = await dataWrites();

    const sent = await cron(NOW + CYCLE);

    expect(contentsRequest(sent).headers.get("if-none-match")).toBe('"o/a-1"');
    expect(await row("o/a")).toEqual({ ...before, checked_at: NOW + CYCLE });
    expect(await dataWrites()).toBe(writes);
  });

  it("200 でも内容が同じなら data を書かない", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    const writes = await dataWrites();
    github.repo("o/a").etag = '"o/a-2"';

    await cron(NOW + CYCLE);

    expect(await dataWrites()).toBe(writes);
    expect(await row("o/a")).toMatchObject({ etag: '"o/a-2"', changed_at: NOW, checked_at: NOW + CYCLE });
  });

  it("内容が変われば data と changed_at を更新する", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    Object.assign(github.repo("o/a"), { data: '{"repo":"new"}', etag: '"o/a-2"' });

    await cron(NOW + CYCLE);

    expect(await row("o/a")).toMatchObject({ data: '{"repo":"new"}', etag: '"o/a-2"', changed_at: NOW + CYCLE });
  });

  it("失敗しても前回の data を残して last_error に記録し、次に成功すれば消す", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    github.fail = (s) => (s.url.pathname.endsWith("data.json") ? new Response("oops", { status: 500 }) : null);

    await cron(NOW + CYCLE);
    expect(await row("o/a")).toMatchObject({ data: '{"repo":"o/a"}', checked_at: NOW + CYCLE });
    expect((await row("o/a")).last_error).toContain("500");

    github.fail = () => null;
    await cron(NOW + 2 * CYCLE);
    expect((await row("o/a")).last_error).toBeNull();
  });

  it("D1 の行に入らない大きさなら、前回の data を残して last_error に記録する", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    // 文字数では 2,000,000 未満だが、UTF-8 では超える。
    Object.assign(github.repo("o/a"), { data: "あ".repeat(700_000), etag: '"big"' });

    await cron(NOW + CYCLE);

    expect(await row("o/a")).toMatchObject({ data: '{"repo":"o/a"}', checked_at: NOW + CYCLE });
    expect((await row("o/a")).last_error).toBeTruthy();
  });

  it("data.json が無い（404）リポは excluded にし、現れたら戻す", async () => {
    github.install(1, "o/a");
    github.repo("o/a").data = null;
    await cron(NOW);
    expect(await row("o/a")).toMatchObject({ excluded: 1, data: null, last_error: null });

    github.repo("o/a").data = '{"repo":"came"}';
    await cron(NOW + CYCLE);
    expect(await row("o/a")).toMatchObject({ excluded: 0, data: '{"repo":"came"}' });
  });

  it("レート制限を受けた installation は解除まで読まず、他は読む", async () => {
    github.install(1, "o/a", "o/b");
    github.install(2, "p/a");
    const reset = (NOW + 2 * 60 * MINUTE) / 1000;
    github.fail = (s) =>
      github.target(s.url)?.name === "o/a"
        ? new Response(null, { status: 403, headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": String(reset) } })
        : null;
    await cron(NOW);
    github.fail = () => null;

    let from = github.reads().length;
    await cron(NOW + CYCLE);
    expect(github.reads().slice(from)).toEqual(["p/a"]);

    from = github.reads().length;
    await cron(reset * 1000 + CYCLE);
    expect(github.reads().slice(from).sort()).toEqual(["o/a", "o/b", "p/a"]);
  });
});

// ---------------------------------------------------------------- 1 回の上限

describe("Cron 1 回の上限", () => {
  const many = Array.from({ length: 60 }, (_, i) => `o/r${String(i).padStart(2, "0")}`);

  it("外部への要求は Workers 無料プランの 50 以内で、残りは次の回に回る", async () => {
    github.install(1, ...many);
    const seen = new Set<string>();
    for (let run = 0; run < 6; run++) {
      const from = github.reads().length;
      const sent = await cron(NOW + run * CYCLE);
      expect(sent.length).toBeLessThanOrEqual(50);
      const read = github.reads().slice(from);
      expect(read.length).toBeGreaterThan(0);
      if (run === 0) expect(read.length).toBeLessThan(many.length);
      read.forEach((n) => seen.add(n));
    }
    expect([...seen].sort()).toEqual(many);
  });

  it("checked_at が古いものから読む", async () => {
    github.install(1, ...many);
    await cron(NOW);
    await db.prepare("UPDATE repos SET checked_at = ?").bind(NOW).run();
    await db.prepare("UPDATE repos SET checked_at = ? WHERE full_name = 'o/r59'").bind(NOW - 2).run();
    await db.prepare("UPDATE repos SET checked_at = ? WHERE full_name = 'o/r58'").bind(NOW - 1).run();

    const from = github.reads().length;
    await cron(NOW + CYCLE);

    expect(github.reads().slice(from, from + 2)).toEqual(["o/r59", "o/r58"]);
  });

  it("installation が多くても 50 以内で、何回かで全部を発見する", async () => {
    // 発見は 1 回に 8 件まで。3 回目は発見と取得がどちらも上限になる。これより増やしても
    // 同じ回の繰り返しになり、遅い CI で時間切れになる。
    for (let id = 1; id <= 24; id++) github.install(id, `u${id}/a`);
    for (let run = 0; run < 3; run++) expect((await cron(NOW + run * CYCLE)).length).toBeLessThanOrEqual(50);
    expect(await rows()).toHaveLength(24);
    expect((await rows()).filter((r) => r.data === null)).toEqual([]);
  });

  it("D1 の問い合わせも、発見と取得がどちらも上限になる回で 50 以内", async () => {
    for (let id = 1; id <= 8; id++) github.install(id, `u${id}/a`, `u${id}/b`, `u${id}/c`);
    let queries = 0;
    env.DB = {
      prepare: (sql: string) => (queries++, db.prepare(sql)),
      batch: db.batch.bind(db),
    } as D1Database;

    await cron(NOW);

    expect((await rows()).filter((r) => r.data !== null)).toHaveLength(20);
    expect(queries).toBeLessThanOrEqual(50);
  });
});

// ---------------------------------------------------------------- 発見

describe("発見", () => {
  it("installations とリポジトリの全ページをたどる", async () => {
    github.pageSize = 1;
    github.install(1, "o/a", "o/b");
    github.install(2, "p/a");
    await cron(NOW);
    expect(await names()).toEqual(["o/a", "o/b", "p/a"]);
  });

  it("全ページ成功したら、消えたリポジトリの行を削除し、改名は追随する", async () => {
    github.install(1, "o/a", "o/b");
    await cron(NOW);
    const [a] = github.installations.get(1)!;
    github.installations.set(1, [{ ...a, name: "o/renamed" }]);

    await cron(NOW + CYCLE);

    expect(await names()).toEqual(["o/renamed"]);
  });

  it("アンインストールされた installation の行を削除する", async () => {
    github.install(1, "o/a");
    github.install(2, "p/a");
    await cron(NOW);
    github.installations.delete(2);

    await cron(NOW + CYCLE);

    expect(await names()).toEqual(["o/a"]);
    const state = (await db.prepare("SELECT installation_id FROM sync_state").all()).results;
    expect(state).toEqual([{ installation_id: 1 }]);
  });

  it.each([
    ["リポジトリ一覧", "/installation/repositories"],
    ["installations", "/app/installations"],
  ])("%s の 2 ページ目が失敗したら行を消さない", async (_label, path) => {
    github.pageSize = 1;
    github.install(1, "o/a", "o/b");
    github.install(2, "p/a");
    await cron(NOW);
    github.fail = (s) =>
      s.url.pathname === path && s.url.searchParams.get("page") === "2" ? new Response(null, { status: 502 }) : null;

    await cron(NOW + CYCLE);

    expect(await names()).toEqual(["o/a", "o/b", "p/a"]);
  });

  it("発見に失敗し続ける installation が 8 件あっても、残りは発見される", async () => {
    for (let id = 1; id <= 10; id++) github.install(id, `u${id}/a`);
    // 停止された installation は token を発行できない。
    github.fail = (s) =>
      /^\/app\/installations\/[1-8]\/access_tokens$/.test(s.url.pathname) ? new Response(null, { status: 403 }) : null;

    await cron(NOW);
    await cron(NOW + CYCLE);

    expect(await names()).toEqual(["u10/a", "u9/a"]);
  });

  it("要求数に収まらない大きな installation があっても、行を消さず、他の発見と取得は進む", async () => {
    github.pageSize = 1;
    github.install(1, "o/a");
    await cron(NOW);
    github.install(1, ...Array.from({ length: 60 }, (_, i) => `o/r${i}`));
    github.install(2, "p/a");

    for (let run = 1; run <= 2; run++) expect((await cron(NOW + run * CYCLE)).length).toBeLessThanOrEqual(50);

    expect(await names()).toEqual(["o/a", "p/a"]);
    expect((await row("p/a")).data).toBe('{"repo":"p/a"}');
    expect((await row("o/a")).checked_at).toBe(NOW + 2 * CYCLE);
  });

  it("30 分経つまではリポジトリ一覧を引き直さない", async () => {
    github.install(1, "o/a");
    await cron(NOW);
    expect(await names()).toEqual(["o/a"]);
    const sent = await cron(NOW + 10 * MINUTE);
    expect(sent.filter((s) => s.url.pathname === "/installation/repositories")).toEqual([]);
  });
});

// ---------------------------------------------------------------- アカウントの分離

describe("アカウント（installation）の分離", () => {
  it("private を含む全リポジトリを、それを持つ installation のキーで保存し、その token でだけ読む", async () => {
    github.install(1, "o/public", "o/private");
    github.install(2, "p/private");
    github.repo("o/private").private = true;
    github.repo("p/private").private = true;

    const sent = await cron(NOW);

    expect((await rows()).map((r) => [r.installation_id, r.full_name, r.data])).toEqual([
      [1, "o/private", '{"repo":"o/private"}'],
      [1, "o/public", '{"repo":"o/public"}'],
      [2, "p/private", '{"repo":"p/private"}'],
    ]);
    const tokens = sent.flatMap((s) => {
      const repo = github.target(s.url)?.name;
      return repo ? [[repo, s.headers.get("authorization")!.split("_")[1]]] : [];
    });
    expect(tokens.sort()).toEqual([["o/private", "1"], ["o/public", "1"], ["p/private", "2"]]);
  });

  it("別のアカウントへ移ったリポジトリに、前のアカウントで保存した内容を引き継がない", async () => {
    github.install(1, "o/a");
    github.install(2);
    await cron(NOW);
    const [moved] = github.installations.get(1)!;
    github.installations.set(1, []);
    github.installations.set(2, [{ ...moved, name: "p/a" }]);
    // 移った先の取得はまだ成功していない。
    github.fail = (s) => (s.url.pathname.endsWith("data.json") ? new Response(null, { status: 502 }) : null);

    await cron(NOW + CYCLE);

    expect((await rows()).map((r) => [r.installation_id, r.full_name, r.data, r.etag])).toEqual([[2, "p/a", null, null]]);
  });
});

// ---------------------------------------------------------------- 秘密

describe("秘密の扱い", () => {
  it("失敗が起きても、鍵・トークンをコンソールにも last_error にも出さない", async () => {
    github.install(1, "o/a");
    github.fail = (s) => {
      if (s.url.pathname.endsWith("data.json")) throw new Error(`boom ${s.headers.get("authorization")}`);
      return null;
    };
    await cron(NOW);

    expect((await row("o/a")).last_error).toBeTruthy();
    expect((await row("o/a")).last_error).not.toMatch(/ghs_|PRIVATE KEY/);
    expect(consoleSpies.flatMap((s) => s.mock.calls)).toEqual([]);
  });
});

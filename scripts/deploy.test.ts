// scripts/deploy.sh を子プロセスで実行する。外部に出る npm / npx だけを差し替え、openssl は本物を使う。
import { execFileSync, spawnSync } from "node:child_process";
import { createPrivateKey, generateKeyPairSync } from "node:crypto";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const script = resolve(__dirname, "deploy.sh");
const bash = execFileSync("bash", ["-c", "command -v bash"], { encoding: "utf8" }).trim();
const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const pkcs1 = privateKey.export({ type: "pkcs1", format: "pem" }) as string;
const keyBody = pkcs1.split("\n")[1];

// deploy.sh が書き換えるので、作業ディレクトリに置いた写しを使う。
const wranglerConfig = readFileSync(resolve(__dirname, "../wrangler.jsonc"), "utf8");
const dbId = "11111111-2222-4333-8444-555555555555";
const otherDb = { uuid: "99999999-9999-4999-8999-999999999999", name: "atomaton-hub-staging" };
const hubDb = { uuid: dbId, name: "atomaton-hub" };
const vapid = { VAPID_PUBLIC_KEY: "vapid-publ1c", VAPID_PRIVATE_KEY: "vapid-pr1vate" };
const webhookSecret = "webhook-s3cret";
const required = { HUB_GITHUB_APP_PRIVATE_KEY: pkcs1, ...vapid, HUB_GITHUB_WEBHOOK_SECRET: webhookSecret };

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "deploy-"));
  writeFileSync(join(dir, "wrangler.jsonc"), wranglerConfig);
  setDatabases([otherDb, hubDb]);
  // 呼び出しを calls に記録し、`secret put <名前>` は標準入力を stdin-<名前> に残す。
  // `d1 list` は d1.json を返す。`d1 create` は一覧に足し、wrangler と同じく ID を標準出力に出す。
  // `d1 migrations apply` も ID を出す。fail-migrations があれば失敗する。
  for (const name of ["npm", "npx"]) {
    writeFileSync(
      join(dir, name),
      `#!${bash}
echo "${name} $*" >> "${dir}/calls"
if [ "$2 $3" = "secret put" ]; then cat > "${dir}/stdin-$4"; fi
if [ "$2 $3 $4" = "d1 list --json" ]; then cat "${dir}/d1.json"; fi
if [ "$2 $3" = "d1 create" ]; then
  echo '${JSON.stringify([hubDb])}' > "${dir}/d1.json"
  echo '"database_id": "${dbId}"'
fi
if [ "$2 $3 $4" = "d1 migrations apply" ]; then
  echo "Executing on remote database atomaton-hub (${dbId}):"
  echo "database ${dbId}" >&2
  [ ! -e "${dir}/fail-migrations" ] || exit 1
fi
`,
    );
    chmodSync(join(dir, name), 0o755);
  }
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const setDatabases = (dbs: object[]) => writeFileSync(join(dir, "d1.json"), JSON.stringify(dbs));
const deploy = (env: Record<string, string>) => {
  const r = spawnSync(bash, [script], {
    cwd: dir,
    env: { PATH: `${dir}:${process.env.PATH}`, ...env },
    encoding: "utf8",
  });
  return { status: r.status, output: r.stdout + r.stderr };
};
const read = (name: string) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), "utf8") : "");
const calls = () => read("calls").split("\n").filter(Boolean);

describe("scripts/deploy.sh", () => {
  it.each([
    ["未設定", {}],
    ["空", { HUB_GITHUB_APP_PRIVATE_KEY: "" }],
    ["PEM でない", { HUB_GITHUB_APP_PRIVATE_KEY: "not-a-key" }],
  ])("秘密鍵が%sなら、ビルドも配置もせずに失敗する", (_label, env) => {
    expect(deploy(env).status).not.toBe(0);
    expect(calls()).toEqual([]);
  });

  it.each([
    ["VAPID_PUBLIC_KEY", undefined],
    ["VAPID_PUBLIC_KEY", ""],
    ["VAPID_PRIVATE_KEY", undefined],
    ["VAPID_PRIVATE_KEY", ""],
    ["HUB_GITHUB_WEBHOOK_SECRET", undefined],
    ["HUB_GITHUB_WEBHOOK_SECRET", ""],
  ])("%s が欠けていれば（値: %s）、::error:: を出して何も実行しない", (name, value) => {
    const env: Record<string, string> = { ...required };
    if (value === undefined) delete env[name];
    else env[name] = value;
    const { status, output } = deploy(env);
    expect(status).not.toBe(0);
    expect(output).toMatch(new RegExp(`::error::.*${name}`));
    expect(calls()).toEqual([]);
  });

  it("D1 の確認、ビルド、マイグレーション、配置、secret の登録の順に実行する", () => {
    expect(deploy(required).status).toBe(0);
    expect(calls()).toEqual([
      "npx wrangler d1 list --json",
      "npm run build:web",
      "npx wrangler d1 migrations apply DB --remote",
      "npx wrangler deploy",
      "npx wrangler secret put HUB_GITHUB_APP_PRIVATE_KEY",
      "npx wrangler secret put VAPID_PUBLIC_KEY",
      "npx wrangler secret put VAPID_PRIVATE_KEY",
      "npx wrangler secret put GITHUB_WEBHOOK_SECRET",
    ]);
  });

  const withDbId = wranglerConfig.replace(/("database_id": ")[^"]*/, `$1${dbId}`);

  it("D1 があれば作らずに、その ID を wrangler.jsonc の database_id だけに書く", () => {
    expect(deploy(required).status).toBe(0);
    expect(calls().join("\n")).not.toContain("d1 create");
    expect(read("wrangler.jsonc")).toBe(withDbId);
  });

  it("D1 が無ければ、ビルドより前に作り、その ID を書く", () => {
    setDatabases([otherDb]);
    expect(deploy(required).status).toBe(0);
    const made = calls().indexOf("npx wrangler d1 create atomaton-hub");
    expect(made).toBeGreaterThanOrEqual(0);
    expect(made).toBeLessThan(calls().indexOf("npm run build:web"));
    expect(read("wrangler.jsonc")).toBe(withDbId);
  });

  it("database_id が一致していれば、wrangler.jsonc を変えない", () => {
    writeFileSync(join(dir, "wrangler.jsonc"), withDbId);
    expect(deploy(required).status).toBe(0);
    expect(read("wrangler.jsonc")).toBe(withDbId);
  });

  it("D1 の一覧が読めなければ、作成もビルドもせずに失敗する", () => {
    writeFileSync(join(dir, "d1.json"), "Authentication error");
    expect(deploy(required).status).not.toBe(0);
    expect(calls()).toEqual(["npx wrangler d1 list --json"]);
  });

  it("マイグレーションが失敗すれば、配置せずに失敗する", () => {
    writeFileSync(join(dir, "fail-migrations"), "");
    expect(deploy(required).status).not.toBe(0);
    expect(calls()).not.toContain("npx wrangler deploy");
  });

  it.each([
    ["既存", [hubDb]],
    ["新規作成", []],
  ])("D1 の ID を出力に出さない（%s）", (_label, dbs) => {
    setDatabases(dbs);
    const { status, output } = deploy(required);
    expect(status).toBe(0);
    expect(output).not.toContain(dbId);
  });

  it("PKCS#1 の鍵を、同じ鍵の PKCS#8 にして登録する", () => {
    deploy(required);
    const stored = read("stdin-HUB_GITHUB_APP_PRIVATE_KEY");
    // PEM の見出しをハイフン付きで書くと、gitleaks が秘密鍵と誤検知する。
    expect(stored.split("\n")[0]).toContain("BEGIN PRIVATE KEY");
    expect(createPrivateKey(stored).equals(privateKey)).toBe(true);
  });

  it("Client secret があれば、それも Worker に登録する", () => {
    deploy({ ...required, HUB_GITHUB_APP_CLIENT_SECRET: "client-s3cret" });
    expect(read("stdin-GITHUB_CLIENT_SECRET")).toBe("client-s3cret");
  });

  it("VAPID の鍵を、標準入力で同じ名前の Worker secret に登録する", () => {
    deploy(required);
    expect(read("stdin-VAPID_PUBLIC_KEY")).toBe(vapid.VAPID_PUBLIC_KEY);
    expect(read("stdin-VAPID_PRIVATE_KEY")).toBe(vapid.VAPID_PRIVATE_KEY);
  });

  it("Webhook の合言葉を、標準入力で Worker の GITHUB_WEBHOOK_SECRET に登録する", () => {
    deploy(required);
    expect(read("stdin-GITHUB_WEBHOOK_SECRET")).toBe(webhookSecret);
  });

  it("Web Push の連絡先は、本番サイトの https の URL", () => {
    expect(wranglerConfig).toMatch(/"VAPID_SUBJECT": "https:\/\/atomaton-hub\.yuma-seno\.workers\.dev"/);
  });

  it("secret の値を出力や引数に出さない", () => {
    const { output } = deploy({ ...required, HUB_GITHUB_APP_CLIENT_SECRET: "client-s3cret" });
    const visible = output + read("calls");
    expect(visible).not.toContain("client-s3cret");
    expect(visible).not.toContain("PRIVATE KEY-----");
    expect(visible).not.toContain(keyBody);
    expect(visible).not.toContain(webhookSecret);
    for (const value of Object.values(vapid)) expect(visible).not.toContain(value);
  });
});

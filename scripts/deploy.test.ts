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

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "deploy-"));
  // 呼び出しを calls に記録し、`secret put <名前>` は標準入力を stdin-<名前> に残す。
  for (const name of ["npm", "npx"]) {
    writeFileSync(
      join(dir, name),
      `#!${bash}
echo "${name} $*" >> "${dir}/calls"
if [ "$2 $3" = "secret put" ]; then cat > "${dir}/stdin-$4"; fi
`,
    );
    chmodSync(join(dir, name), 0o755);
  }
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const deploy = (env: Record<string, string>) => {
  const r = spawnSync(bash, [script], {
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

  it("ビルド、マイグレーション、配置、秘密鍵の登録の順に実行する", () => {
    expect(deploy({ HUB_GITHUB_APP_PRIVATE_KEY: pkcs1 }).status).toBe(0);
    expect(calls()).toEqual([
      "npm run build",
      "npx wrangler d1 migrations apply DB --remote",
      "npx wrangler deploy",
      "npx wrangler secret put HUB_GITHUB_APP_PRIVATE_KEY",
    ]);
  });

  it("PKCS#1 の鍵を、同じ鍵の PKCS#8 にして登録する", () => {
    deploy({ HUB_GITHUB_APP_PRIVATE_KEY: pkcs1 });
    const stored = read("stdin-HUB_GITHUB_APP_PRIVATE_KEY");
    // PEM の見出しをハイフン付きで書くと、gitleaks が秘密鍵と誤検知する。
    expect(stored.split("\n")[0]).toContain("BEGIN PRIVATE KEY");
    expect(createPrivateKey(stored).equals(privateKey)).toBe(true);
  });

  it("Client secret があれば、それも Worker に登録する", () => {
    deploy({ HUB_GITHUB_APP_PRIVATE_KEY: pkcs1, HUB_GITHUB_APP_CLIENT_SECRET: "client-s3cret" });
    expect(read("stdin-GITHUB_CLIENT_SECRET")).toBe("client-s3cret");
  });

  it("secret の値を出力や引数に出さない", () => {
    const { output } = deploy({ HUB_GITHUB_APP_PRIVATE_KEY: pkcs1, HUB_GITHUB_APP_CLIENT_SECRET: "client-s3cret" });
    const visible = output + read("calls");
    expect(visible).not.toContain("client-s3cret");
    expect(visible).not.toContain("PRIVATE KEY-----");
    expect(visible).not.toContain(keyBody);
  });
});

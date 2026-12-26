import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { build } from "esbuild";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { options } from "./build-cli.js";

const bin = join(options.absWorkingDir, options.outfile);

it("コミット済みの JS は、まとめ直した結果と一致する（違えば npm run build:cli）", async () => {
  const { outputFiles } = await build({ ...options, write: false });
  expect(readFileSync(bin, "utf8")).toBe(outputFiles![0].text);
});

describe("まとめた JS を子プロセスで動かす", () => {
  let dir: string;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "cli-"));
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  const cli = (args: string[], gh: string) => {
    writeFileSync(join(dir, "gh"), `#!/bin/sh\n${gh}\n`);
    chmodSync(join(dir, "gh"), 0o755);
    // 実行ビットと shebang ごと確かめるため、node を挟まずに起動する。
    return spawnSync(bin, args, {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}${delimiter}${process.env.PATH}` },
    });
  };

  it("list は JSON を 1 つ出して 0 で終わる", () => {
    const { status, stdout } = cli(["list"], "exit 0");
    expect(status).toBe(0);
    expect(JSON.parse(stdout)).toEqual({ repos: [], items: [], errors: [] });
  });

  it("gh が失敗すると、error の JSON を出して 1 で終わる", () => {
    const { status, stdout } = cli(["list"], "echo 'not logged in' >&2; exit 4");
    expect(status).toBe(1);
    expect(JSON.parse(stdout)).toEqual({ error: { code: "gh", message: "not logged in" } });
  });
});

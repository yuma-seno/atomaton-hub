// CLI を依存なしの 1 ファイルにまとめる。`npx github:` は呼んだ先でビルドしないので、出力もコミットする。
import { build } from "esbuild";
import { chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

export const options = {
  absWorkingDir: root,
  entryPoints: ["cli/main.ts"],
  outfile: "bin/atomaton-hub.js",
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  charset: "utf8",
  banner: { js: "#!/usr/bin/env node\n// `npm run build:cli` が作る。直接編集しない。" },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await build(options);
  chmodSync(`${root}/${options.outfile}`, 0o755);
}

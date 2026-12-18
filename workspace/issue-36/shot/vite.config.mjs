import { defineConfig } from "/home/runner/work/atomaton-hub/atomaton-hub/node_modules/vite/dist/node/index.js";
import preact from "/home/runner/work/atomaton-hub/atomaton-hub/node_modules/@preact/preset-vite/dist/esm/index.mjs";
export default defineConfig({ root: "/home/runner/work/atomaton-hub/atomaton-hub", plugins: [preact()], base: "./", build: { outDir: "/tmp/shotdist", emptyOutDir: true, rollupOptions: { input: "/home/runner/work/atomaton-hub/atomaton-hub/shot-entry.html" } } });

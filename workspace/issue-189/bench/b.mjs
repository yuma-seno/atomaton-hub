const mk = (target) => {
  const issues = [];
  let size = 0;
  for (let n = 1; size < target; n++) {
    const i = { number: n, title: `Issue ${n} ${Math.random().toString(36)} ダッシュボードの表示を直す`, state: "done", updatedAt: new Date(1.79e12 + n * 997).toISOString(), author: { login: "someone", avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4" }, agent: "engineer", commenters: ["a","b"], prs: [], children: [] };
    issues.push(i); size += Buffer.byteLength(JSON.stringify(i, null, 2));
  }
  return new TextEncoder().encode(JSON.stringify({ schemaVersion: 2, issues, unlinkedPrs: [] }, null, 2));
};
const pipe = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
const cpu = async (name, f) => { let r; const a = process.cpuUsage(); for (let i = 0; i < 10; i++) r = await f(); const d = process.cpuUsage(a); console.log(name, ((d.user + d.system) / 10000).toFixed(1), "ms"); return r; };
for (const t of [1.93e6, 6e6]) {
  const b = mk(t);
  const z = await cpu("gzip", () => pipe(b, new CompressionStream("gzip")));
  console.log("raw", b.length, "gz", z.length);
  await cpu("gunzip", () => pipe(z, new DecompressionStream("gzip")));
  await cpu("decode+parse", () => JSON.parse(new TextDecoder().decode(b)));
  await cpu("sha256", () => crypto.subtle.digest("SHA-256", b));
  const arr = Array.from(z);
  await cpu("D1 number[] -> Uint8Array", () => new Uint8Array(arr));
}

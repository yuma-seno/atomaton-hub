// テストが使う data.json と、D1 に保存した値の読み方。

/** D1 の data 列を原文に戻す。原文のままの行と、gzip の BLOB の行がある（D1 は BLOB を数の配列で返す）。 */
export async function storedText(data: unknown): Promise<string | null> {
  if (data === null || typeof data === "string") return data;
  return gunzip(new Uint8Array(data as ArrayBuffer | number[]));
}

export const gunzip = (bytes: BufferSource | Uint8Array): Promise<string> =>
  new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream("gzip"))).text();

/** size バイト以上の data.json。根 Issue 1（作成者 alice、手が必要）と、閉じた Issue の並び。 */
export function largeDataJson(size: number): string {
  const issue = (number: number) => ({
    number,
    title: number === 1 ? "issue 1" : `issue ${number} ${"閉じた Issue の長い題名 ".repeat(20)}`,
    state: number === 1 ? "needs" : "done",
    updatedAt: "2026-12-01T00:00:00Z",
    author: { login: number === 1 ? "alice" : "github-actions[bot]" },
    agent: null,
    commenters: [],
    prs: [],
    children: [],
  });
  const issues = [issue(1)];
  const bytes = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).byteLength;
  for (let total = bytes(issues[0]); total < size; total += bytes(issues.at(-1))) issues.push(issue(issues.length + 1));
  return JSON.stringify({ schemaVersion: 2, issues, unlinkedPrs: [] });
}

/** size バイト以上で、圧縮してもほとんど縮まない data.json。 */
export function incompressibleDataJson(size: number): string {
  let noise = "";
  while (noise.length < size) noise += btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(30_000))));
  return JSON.stringify({ schemaVersion: 2, issues: [], unlinkedPrs: [], noise });
}

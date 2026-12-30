// repos の data 列と root_issues 列に入れる形。

/** D1 から読んだ data 列。文字列は、圧縮を始める前に保存した原文（data.json が変わるまで残る）。BLOB は数の配列で返る。 */
export type StoredData = string | number[];

export async function pack(bytes: ArrayBuffer): Promise<Uint8Array> {
  const gzipped = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(gzipped).arrayBuffer());
}

export async function unpack(data: StoredData): Promise<string> {
  if (typeof data === "string") return data;
  return new Response(new Blob([new Uint8Array(data)]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

/**
 * 根 Issue の番号と作成者の JSON。読めない data.json では空。
 * 変化は文字列の比較で調べるので、番号順にそろえる（data.json の並びは番号順ではない）。
 */
export function rootIssues(bytes: ArrayBuffer): string {
  try {
    const { issues } = JSON.parse(new TextDecoder().decode(bytes)) as { issues: ({ number?: unknown; author?: unknown } | null)[] };
    const roots = issues.map((issue) => ({ number: issue?.number, author: issue?.author }));
    return JSON.stringify(roots.sort((a, b) => Number(a.number) - Number(b.number)));
  } catch {
    return "[]";
  }
}

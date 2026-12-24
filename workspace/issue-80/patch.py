p='worker/notify.ts'
s=open(p).read()
a=s.index('  const comments = new Map<number, Comment>();')
b=s.index('function readEntries')
s=s[:a]+'''  // Issue と PR はリポジトリ内で番号を共有するので、番号だけで引ける。
  const comments = new Map<number, Comment>();
  const visit = (nodes: Record<string, unknown>[]) => {
    for (const node of nodes) {
      const { login, at } = (node[HUMAN_COMMENT_FIELD] ?? {}) as Partial<Record<keyof Comment, unknown>>;
      // login が無いと自分のコメントか分からないので、無いものとして扱う。
      if (typeof login === "string" && typeof at === "string" && Number.isFinite(Date.parse(at))) {
        comments.set(node.number as number, { login, at });
      }
      // PR のノードは prs も children も持たない。
      visit((node.prs ?? []) as Record<string, unknown>[]);
      visit((node.children ?? []) as Record<string, unknown>[]);
    }
  };
  visit((JSON.parse(data) as { issues: Record<string, unknown>[] }).issues);
  return comments;
}

'''+s[b:]
s=s.replace('      // comments は Issue の番号で引くので、番号を共有しない PR には付かない。\n','')
s=s.replace('// 初めて見る Issue は今を基準','// 初めて見る Issue や PR は今を基準')
open(p,'w').write(s)

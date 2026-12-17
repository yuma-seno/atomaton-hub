import type { RepoGroup, TreeEntry } from "../model/derive";
import type { State } from "../model/types";
import { type Filter, isFilterActive, matchesFilter } from "./filter";

export const nodeKey = (repo: string, n: { kind: string; number: number }) => `${repo}#${n.kind}${n.number}`;
export const repoKey = (repo: string) => `repo:${repo}`;

/** 状態の絞り込み。all は絞らない。 */
export type StatusFilter = "all" | "needs" | "stale" | "running";

/** 絞り込みに合うノードとその祖先だけを残す。リポの絞り込みもここで行う。 */
export function filterGroups(groups: RepoGroup[], f: Filter, status: StatusFilter = "all"): RepoGroup[] {
  if (!isFilterActive(f) && status === "all") return groups;
  const prune = (repo: string, e: TreeEntry): TreeEntry | null => {
    const children = e.children.map((c) => prune(repo, c)).filter((c): c is TreeEntry => c !== null);
    const hit = (status === "all" || e.display === status) && matchesFilter({ repo, node: e.node }, f);
    return children.length || hit ? { ...e, children } : null;
  };
  return groups
    .filter((g) => !f.repos.length || f.repos.includes(g.repo))
    .map((g) => ({ ...g, trees: g.trees.map((t) => prune(g.repo, t)).filter((t): t is TreeEntry => t !== null) }))
    .filter((g) => g.trees.length > 0);
}

export interface Counts {
  needs: number;
  stale: number;
  running: number;
  total: number;
}

/** 部分木に含まれるノード（Issue と PR）の件数。 */
export function countEntries(trees: TreeEntry[]): Counts {
  const c: Counts = { needs: 0, stale: 0, running: 0, total: 0 };
  const visit = (e: TreeEntry) => {
    c.total += 1;
    if (e.display === "needs" || e.display === "stale" || e.display === "running") c[e.display] += 1;
    e.children.forEach(visit);
  };
  trees.forEach(visit);
  return c;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** 畳んだ行に添える「2 children · 1 PR」。直下の子 Issue と PR の数。 */
export function childSummary(e: TreeEntry): string {
  const prs = e.children.filter((c) => c.node.kind === "pr").length;
  const issues = e.children.length - prs;
  return [issues ? plural(issues, "child", "children") : "", prs ? plural(prs, "PR", "PRs") : ""].filter(Boolean).join(" · ");
}

export interface TreeItem {
  key: string;
  parentKey: string | null;
  depth: number;
  repo: string;
  /** リポ行のときは null。 */
  entry: TreeEntry | null;
  aggregate: State;
  hasChildren: boolean;
  expanded: boolean;
}

/**
 * 開閉は key → 開閉の上書きで持つ。上書きがなければ「needs を含む枝だけ開く」。
 * 検索や状態の絞り込み中（expandAll）は、結果が見えるよう全部開く。
 */
const isOpen = (key: string, aggregate: State, overrides: Record<string, boolean>, expandAll: boolean) =>
  overrides[key] ?? (expandAll || aggregate === "needs");

/** ツリーの本体（リポ行は含まない）を上から順に並べる。 */
export function flattenEntries(
  repo: string,
  trees: TreeEntry[],
  overrides: Record<string, boolean>,
  expandAll: boolean,
  depth: number,
  parentKey: string | null,
): TreeItem[] {
  const out: TreeItem[] = [];
  const walk = (e: TreeEntry, d: number, parent: string | null) => {
    const key = nodeKey(repo, e.node);
    const hasChildren = e.children.length > 0;
    const expanded = hasChildren && isOpen(key, e.aggregate, overrides, expandAll);
    out.push({ key, parentKey: parent, depth: d, repo, entry: e, aggregate: e.aggregate, hasChildren, expanded });
    if (expanded) for (const c of e.children) walk(c, d + 1, key);
  };
  for (const t of trees) walk(t, depth, parentKey);
  return out;
}

/** リスト表示: リポ行の下にそのツリー。 */
export function flattenTree(groups: RepoGroup[], overrides: Record<string, boolean>, expandAll = false): TreeItem[] {
  return groups.flatMap((g) => {
    const key = repoKey(g.repo);
    const expanded = isOpen(key, g.aggregate, overrides, expandAll);
    const head: TreeItem = { key, parentKey: null, depth: 0, repo: g.repo, entry: null, aggregate: g.aggregate, hasChildren: g.trees.length > 0, expanded };
    return expanded ? [head, ...flattenEntries(g.repo, g.trees, overrides, expandAll, 1, key)] : [head];
  });
}

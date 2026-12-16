import type { RepoGroup, TreeEntry } from "../model/derive";
import type { State } from "../model/types";
import { type Filter, isFilterActive, matchesFilter } from "./filter";

export const nodeKey = (repo: string, n: { kind: string; number: number }) => `${repo}#${n.kind}${n.number}`;
export const repoKey = (repo: string) => `repo:${repo}`;

/** 絞り込みに合うノードとその祖先だけを残す。リポの絞り込みもここで行う。 */
export function filterGroups(groups: RepoGroup[], f: Filter, now: number): RepoGroup[] {
  if (!isFilterActive(f)) return groups;
  const prune = (repo: string, e: TreeEntry): TreeEntry | null => {
    const children = e.children.map((c) => prune(repo, c)).filter((c): c is TreeEntry => c !== null);
    return children.length || matchesFilter({ repo, node: e.node, display: e.display }, f, now) ? { ...e, children } : null;
  };
  return groups
    .filter((g) => !f.repos.length || f.repos.includes(g.repo))
    .map((g) => ({ ...g, trees: g.trees.map((t) => prune(g.repo, t)).filter((t): t is TreeEntry => t !== null) }))
    .filter((g) => g.trees.length > 0);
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
 * 見えている行を上から順に並べる。畳み状態は key → 開閉の上書きで持ち、
 * 上書きがなければ「集約状態が done の部分木だけ畳む」。
 */
export function flattenTree(groups: RepoGroup[], overrides: Record<string, boolean>): TreeItem[] {
  const out: TreeItem[] = [];
  const walk = (repo: string, e: TreeEntry, depth: number, parentKey: string) => {
    const key = nodeKey(repo, e.node);
    const hasChildren = e.children.length > 0;
    const expanded = hasChildren && (overrides[key] ?? e.aggregate !== "done");
    out.push({ key, parentKey, depth, repo, entry: e, aggregate: e.aggregate, hasChildren, expanded });
    if (expanded) for (const c of e.children) walk(repo, c, depth + 1, key);
  };
  for (const g of groups) {
    const key = repoKey(g.repo);
    const expanded = overrides[key] ?? true;
    out.push({ key, parentKey: null, depth: 0, repo: g.repo, entry: null, aggregate: g.aggregate, hasChildren: g.trees.length > 0, expanded });
    if (expanded) for (const t of g.trees) walk(g.repo, t, 1, key);
  }
  return out;
}

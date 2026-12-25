import type { RepoGroup, TreeEntry } from "../model/derive";
import type { State } from "../model/types";
import { ANY_ROW, type Filter, isFilterActive, matchesCondition, matchesFilter, type RowCondition } from "./filter";

export const nodeKey = (repo: string, n: { kind: string; number: number }) => `${repo}#${n.kind}${n.number}`;
/** フォローの単位。根 Issue の "owner/repo#番号"（Worker の root_key と同じ形）。 */
export const rootKey = (repo: string, n: { number: number }) => `${repo}#${n.number}`;
export const repoKey = (repo: string) => `repo:${repo}`;

/**
 * 条件・検索・リポジトリに合う行を残す。合わないノードは、下に合う行があるときだけ
 * 子の位置を示すために faded で残す。並びと入れ子は変えない。
 */
export function filterGroups(groups: RepoGroup[], f: Filter, cond: RowCondition = ANY_ROW): RepoGroup[] {
  if (!isFilterActive(f) && cond.status === "all" && cond.kind === "all" && !cond.hideDone) return groups;
  const prune = (repo: string, e: TreeEntry): TreeEntry | null => {
    const children = e.children.map((c) => prune(repo, c)).filter((c): c is TreeEntry => c !== null);
    const hit = matchesCondition(e.node, cond) && matchesFilter({ repo, node: e.node }, f);
    return children.length || hit ? { ...e, children, faded: !hit } : null;
  };
  return groups
    .filter((g) => !f.repos.length || f.repos.includes(g.repo))
    .map((g) => ({ ...g, trees: g.trees.map((t) => prune(g.repo, t)).filter((t): t is TreeEntry => t !== null) }))
    .filter((g) => g.trees.length > 0);
}

export interface Counts {
  needs: number;
  running: number;
  total: number;
}

/** 部分木に含まれるノード（Issue と PR）の件数。 */
export function countEntries(trees: TreeEntry[]): Counts {
  const c: Counts = { needs: 0, running: 0, total: 0 };
  const visit = (e: TreeEntry) => {
    c.total += 1;
    const { state } = e.node;
    if (state === "needs" || state === "running") c[state] += 1;
    e.children.forEach(visit);
  };
  trees.forEach(visit);
  return c;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** 直下の子 Issue と PR の数。 */
export function childCounts(e: TreeEntry): { issues: number; prs: number } {
  const prs = e.children.filter((c) => c.node.kind === "pr").length;
  return { issues: e.children.length - prs, prs };
}

export const prLabel = (n: number) => plural(n, "PR", "PRs");
export const issueLabel = (n: number) => plural(n, "child", "children");

/** 畳んだ行に添える「2 children · 1 PR」。 */
export function childSummary(e: TreeEntry): string {
  const { issues, prs } = childCounts(e);
  return [issues ? issueLabel(issues) : "", prs ? prLabel(prs) : ""].filter(Boolean).join(" · ");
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
  /** 直下の PR の数と、そのうち今の並びに出ていない数。 */
  prs: number;
  hiddenPrs: number;
}

/**
 * 開閉は key → 開閉の上書きで持つ。上書きがなければ「needs を含む枝だけ開く」。
 * 検索や状態の絞り込み中（expandAll）は、結果が見えるよう全部開く。
 */
const isOpen = (key: string, aggregate: State, overrides: Record<string, boolean>, expandAll: boolean) =>
  overrides[key] ?? (expandAll || aggregate === "needs");

/**
 * 親の下に PR を出すか。PR は既定で畳み、PR 自身か配下が needs のときだけ出す。
 * 親ごとの上書き（prs）があればそれが先。絞り込み中（prsOpen）は結果が見えるよう出す。
 */
const showsPr = (parentKey: string, pr: TreeEntry, prs: Record<string, boolean>, prsOpen: boolean) =>
  prs[parentKey] ?? (prsOpen || pr.aggregate === "needs");

/** ツリーの本体（リポ行は含まない）を上から順に並べる。 */
export function flattenEntries(
  repo: string,
  trees: TreeEntry[],
  overrides: Record<string, boolean>,
  expandAll: boolean,
  depth: number,
  parentKey: string | null,
  prs: Record<string, boolean> = {},
): TreeItem[] {
  const out: TreeItem[] = [];
  const walk = (e: TreeEntry, d: number, parent: string | null) => {
    const key = nodeKey(repo, e.node);
    const hasChildren = e.children.length > 0;
    const expanded = hasChildren && isOpen(key, e.aggregate, overrides, expandAll);
    const shown = e.children.filter((c) => c.node.kind !== "pr" || showsPr(key, c, prs, expandAll));
    const prCount = childCounts(e).prs;
    out.push({ key, parentKey: parent, depth: d, repo, entry: e, aggregate: e.aggregate, hasChildren, expanded, prs: prCount, hiddenPrs: prCount - shown.filter((c) => c.node.kind === "pr").length });
    if (expanded) for (const c of shown) walk(c, d + 1, key);
  };
  for (const t of trees) walk(t, depth, parentKey);
  return out;
}

/** リスト表示: リポ行の下にそのツリー。 */
export function flattenTree(groups: RepoGroup[], overrides: Record<string, boolean>, expandAll = false, prs: Record<string, boolean> = {}): TreeItem[] {
  return groups.flatMap((g) => {
    const key = repoKey(g.repo);
    const expanded = isOpen(key, g.aggregate, overrides, expandAll);
    const head: TreeItem = { key, parentKey: null, depth: 0, repo: g.repo, entry: null, aggregate: g.aggregate, hasChildren: g.trees.length > 0, expanded, prs: 0, hiddenPrs: 0 };
    return expanded ? [head, ...flattenEntries(g.repo, g.trees, overrides, expandAll, 1, key, prs)] : [head];
  });
}

/** 連続する行を、depth が rootDepth の行ごとのグループに分ける（親とその配下で 1 枚）。 */
export function groupRoots(items: TreeItem[], rootDepth: number): TreeItem[][] {
  const out: TreeItem[][] = [];
  for (const it of items) {
    if (it.depth <= rootDepth || out.length === 0) out.push([it]);
    else out[out.length - 1].push(it);
  }
  return out;
}

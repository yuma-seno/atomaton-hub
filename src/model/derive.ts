import type { Node, RepoSnapshot, State } from "./types";

/**
 * 集約状態・更新の古さ・URL・ツリーの並びを計算する唯一の場所。
 * UI はここの関数を通して表示用の値を得る（自前で計算しない）。
 */

const STRENGTH: Record<State, number> = { done: 0, open: 1, running: 2, needs: 3 };

/** 部分木で最も強い状態（needs > running > open > done）。 */
export function aggregateState(node: Node): State {
  let best = node.state;
  for (const child of node.children) {
    const s = aggregateState(child);
    if (STRENGTH[s] > STRENGTH[best]) best = s;
  }
  return best;
}

const OUTDATED_MS = 24 * 60 * 60 * 1000;

/** 最後の更新から 1 日を超えたか（ちょうど 1 日は超えていない）。状態は変えず、日付の色にだけ使う。 */
export function isOutdated(node: Pick<Node, "updatedAt">, now: number): boolean {
  return now - node.updatedAt > OUTDATED_MS;
}

/** repo は "owner/name"。PR は /pull/、Issue は /issues/。 */
export function nodeUrl(repo: string, node: Pick<Node, "kind" | "number">): string {
  return `https://github.com/${repo}/${node.kind === "pr" ? "pull" : "issues"}/${node.number}`;
}

/** GitHub 標準の Issue 作成画面。 */
export function newIssueUrl(repo: string): string {
  return `https://github.com/${repo}/issues/new`;
}

/** 行の識別子。repo 内で番号は Issue と PR で共有なので (repo, number) で一意。 */
export function nodeKey(repo: string, node: Pick<Node, "number">): string {
  return `${repo}#${node.number}`;
}

/**
 * 前回の表示から新規になった、または状態が変わったノードの識別子。
 * 前回のスナップショットが無いリポは比べる相手がないので、全部が新規とは数えない。
 */
export function changedNodeKeys(prev: Record<string, RepoSnapshot | null>, next: Record<string, RepoSnapshot | null>): string[] {
  const out: string[] = [];
  for (const [repo, snap] of Object.entries(next)) {
    const before = prev[repo];
    if (!snap || !before) continue;
    const old = new Map<number, State>();
    const index = (node: Node) => {
      old.set(node.number, node.state);
      node.children.forEach(index);
    };
    before.roots.forEach(index);
    const visit = (node: Node) => {
      if (old.get(node.number) !== node.state) out.push(nodeKey(repo, node));
      node.children.forEach(visit);
    };
    snap.roots.forEach(visit);
  }
  return out.sort();
}

// ------------------------------------------------------------------- ツリー

export interface TreeEntry {
  node: Node;
  aggregate: State;
  /** 直下の子 Issue のうち集約状態が done のもの / 子 Issue の数（発行側の meter と同じ数え方）。PR は数えない。 */
  progress: { done: number; total: number };
  children: TreeEntry[];
}

export interface RepoGroup {
  repo: string;
  aggregate: State;
  trees: TreeEntry[];
}

/** リポ別・最上位 Issue ごとの並び。いずれも集約状態が強い順、次に新しい順。 */
export function buildTrees(snapshots: RepoSnapshot[]): RepoGroup[] {
  const groups = snapshots.map((snap): RepoGroup => {
    const trees = sortEntries(snap.roots.map(toEntry));
    return { repo: snap.repo, aggregate: strongest(trees.map((t) => t.aggregate)), trees };
  });
  return groups.sort((a, b) => STRENGTH[b.aggregate] - STRENGTH[a.aggregate] || a.repo.localeCompare(b.repo));
}

function toEntry(node: Node): TreeEntry {
  const children = sortEntries(node.children.map(toEntry));
  const issues = children.filter((c) => c.node.kind === "issue");
  return {
    node,
    aggregate: aggregateState(node),
    progress: { done: issues.filter((c) => c.aggregate === "done").length, total: issues.length },
    children,
  };
}

function sortEntries(entries: TreeEntry[]): TreeEntry[] {
  return entries.sort(
    (a, b) => STRENGTH[b.aggregate] - STRENGTH[a.aggregate] || b.node.updatedAt - a.node.updatedAt || a.node.number - b.node.number,
  );
}

function strongest(states: State[]): State {
  return states.reduce<State>((best, s) => (STRENGTH[s] > STRENGTH[best] ? s : best), "done");
}

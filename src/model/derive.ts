import type { Node, RepoSnapshot, State } from "./types";

/**
 * 集約状態・stale・URL・優先順・祖先の経路を計算する唯一の場所。
 * UI はここの関数を通して表示用の値を得る（自前で計算しない）。
 */

/** 表示状態。stale は古さから導く値で、元データには無い。 */
export type DisplayState = "needs" | "stale" | "running" | "open" | "done";

export interface StaleThresholds {
  runningMs: number;
  openMs: number;
}

export const DEFAULT_STALE_THRESHOLDS: StaleThresholds = {
  runningMs: 2 * 60 * 60 * 1000,
  openMs: 3 * 24 * 60 * 60 * 1000,
};

const STRENGTH: Record<State, number> = { done: 0, open: 1, running: 2, needs: 3 };
const QUEUE_RANK: Record<Exclude<DisplayState, "done">, number> = { needs: 0, stale: 1, running: 2, open: 3 };

/** 部分木で最も強い状態（needs > running > open > done）。 */
export function aggregateState(node: Node): State {
  let best = node.state;
  for (const child of node.children) {
    const s = aggregateState(child);
    if (STRENGTH[s] > STRENGTH[best]) best = s;
  }
  return best;
}

/** ノード自身の表示状態。stale は running / open が閾値を超えて更新されていないとき（境界は含まない）。 */
export function displayState(node: Node, now: number, thresholds: StaleThresholds = DEFAULT_STALE_THRESHOLDS): DisplayState {
  if (node.state === "needs" || node.state === "done") return node.state;
  const limit = node.state === "running" ? thresholds.runningMs : thresholds.openMs;
  return now - node.updatedAt > limit ? "stale" : node.state;
}

/** repo は "owner/name"。PR は /pull/、Issue は /issues/。 */
export function nodeUrl(repo: string, node: Pick<Node, "kind" | "number">): string {
  return `https://github.com/${repo}/${node.kind === "pr" ? "pull" : "issues"}/${node.number}`;
}

/** GitHub 標準の Issue 作成画面。 */
export function newIssueUrl(repo: string): string {
  return `https://github.com/${repo}/issues/new`;
}

export interface AncestorRef {
  kind: Node["kind"];
  number: number;
  title: string;
}

export interface QueueRow {
  repo: string;
  node: Node;
  display: Exclude<DisplayState, "done">;
  /** 最上位の祖先とその直下。最上位のノードは []、その子は [最上位]。 */
  ancestors: AncestorRef[];
}

/** 全リポのスナップショットから優先キューの行を作る。done は出さない。 */
export function buildQueue(
  snapshots: RepoSnapshot[],
  now: number,
  thresholds: StaleThresholds = DEFAULT_STALE_THRESHOLDS,
): QueueRow[] {
  const rows: QueueRow[] = [];
  const visit = (repo: string, node: Node, path: Node[]) => {
    const display = displayState(node, now, thresholds);
    if (display !== "done") {
      rows.push({ repo, node, display, ancestors: path.slice(0, 2).map(toRef) });
    }
    for (const child of node.children) visit(repo, child, [...path, node]);
  };
  for (const snap of snapshots) for (const root of snap.roots) visit(snap.repo, root, []);
  return rows.sort(compareQueue);
}

function compareQueue(a: QueueRow, b: QueueRow): number {
  const byRank = QUEUE_RANK[a.display] - QUEUE_RANK[b.display];
  if (byRank !== 0) return byRank;
  // needs / stale は待ちが長い（更新が古い）順、running / open は新しい順
  const waitingFirst = a.display === "needs" || a.display === "stale";
  const byAge = waitingFirst ? a.node.updatedAt - b.node.updatedAt : b.node.updatedAt - a.node.updatedAt;
  // 同順位は (repo, number) で決める。入力の並び（取得の到着順）に依存させない。
  return byAge || (a.repo < b.repo ? -1 : a.repo > b.repo ? 1 : 0) || a.node.number - b.node.number;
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

function toRef(node: Node): AncestorRef {
  return { kind: node.kind, number: node.number, title: node.title };
}

// ------------------------------------------------------------------- ツリー

export interface TreeEntry {
  node: Node;
  aggregate: State;
  display: DisplayState;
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
export function buildTrees(
  snapshots: RepoSnapshot[],
  now: number,
  thresholds: StaleThresholds = DEFAULT_STALE_THRESHOLDS,
): RepoGroup[] {
  const groups = snapshots.map((snap): RepoGroup => {
    const trees = sortEntries(snap.roots.map((r) => toEntry(r, now, thresholds)));
    return { repo: snap.repo, aggregate: strongest(trees.map((t) => t.aggregate)), trees };
  });
  return groups.sort((a, b) => STRENGTH[b.aggregate] - STRENGTH[a.aggregate] || a.repo.localeCompare(b.repo));
}

function toEntry(node: Node, now: number, thresholds: StaleThresholds): TreeEntry {
  const children = sortEntries(node.children.map((c) => toEntry(c, now, thresholds)));
  const issues = children.filter((c) => c.node.kind === "issue");
  return {
    node,
    aggregate: aggregateState(node),
    display: displayState(node, now, thresholds),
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

// ------------------------------------------------------------------- 件数

export type StateCounts = Record<DisplayState, number>;

/** 件数タイル用。全ノード（Issue と PR）を表示状態ごとに数える。 */
export function countByDisplayState(
  snapshots: RepoSnapshot[],
  now: number,
  thresholds: StaleThresholds = DEFAULT_STALE_THRESHOLDS,
): StateCounts {
  const counts: StateCounts = { needs: 0, stale: 0, running: 0, open: 0, done: 0 };
  const visit = (node: Node) => {
    counts[displayState(node, now, thresholds)] += 1;
    node.children.forEach(visit);
  };
  for (const snap of snapshots) snap.roots.forEach(visit);
  return counts;
}

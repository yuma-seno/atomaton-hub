// 絞り込みの単位はツリー（根の Issue）。ここは「どのツリーを出すか」と「ツリーをどの行に並べるか」。
import { nodeKey as changedKey, type RepoGroup, type TreeEntry } from "../model/derive";
import type { Node, State } from "../model/types";
import { STATE_WORD } from "./states";

export const VIEWS = [
  ["active", "Active"],
  ["needs", STATE_WORD.needs],
  ["running", STATE_WORD.running],
  ["done", STATE_WORD.done],
  ["all", "All"],
] as const;
export type View = (typeof VIEWS)[number][0];

/** 行の識別子。 */
export const nodeKey = (repo: string, n: Pick<Node, "kind" | "number">) => `${repo}#${n.kind}${n.number}`;
/** フォローの単位。根 Issue の "owner/repo#番号"（Worker の root_key と同じ形）。 */
export const rootKey = changedKey;

/** 検索語はすべて当たること。対象は題名・#番号・リポ名・エージェント・作成者。 */
function matches(repo: string, n: Node, q: string): boolean {
  const hay = `${n.title} #${n.number} ${repo} ${n.agent ?? ""} ${n.author ?? ""}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

type Test = (e: TreeEntry) => boolean;

const some = (e: TreeEntry, test: Test): boolean => test(e) || e.children.some((c) => some(c, test));

/**
 * 状態のタブが当てる行。running は、子孫がすべて done の行だけ。子の完了を待つ親にも
 * atomaton/in-progress が付くので、状態だけで当てると動いていないツリーが出る。
 */
const inState = (state: State): Test => (e) =>
  e.node.state === state && (state !== "running" || e.children.every((c) => c.aggregate === "done"));

export function inView(tree: TreeEntry, view: View): boolean {
  switch (view) {
    case "all":
      return true;
    case "active":
      return tree.aggregate !== "done";
    case "done":
      return tree.aggregate === "done";
    default:
      return some(tree, inState(view));
  }
}

/** タブと検索に当たるツリーだけを残す。ツリーの中身は削らない。 */
export function findTrees(groups: RepoGroup[], view: View, q: string): RepoGroup[] {
  return groups.map((g) => ({ ...g, trees: g.trees.filter((t) => inView(t, view) && some(t, (e) => matches(g.repo, e.node, q))) }));
}

export const countTrees = (groups: RepoGroup[]): number => groups.reduce((sum, g) => sum + g.trees.length, 0);

/** 罫線の 1 マス。v=縦線、blank=空き、tee=途中の枝、end=最後の枝。 */
export type Guide = "v" | "blank" | "tee" | "end";

export interface RowLine {
  kind: "row";
  key: string;
  parentKey: string | null;
  repo: string;
  entry: TreeEntry;
  guides: Guide[];
  hasChildren: boolean;
  expanded: boolean;
  /** 当たった行を探している間の、当たっていない行。 */
  dimmed: boolean;
}

/** 当たった経路の外の枝をまとめた 1 行。key は親の行。 */
export interface MoreLine {
  kind: "more";
  key: string;
  guides: Guide[];
  count: number;
}

export type Line = RowLine | MoreLine;

/** 手で開閉した分と、まとめた枝を開いた分。 */
export interface Folding {
  toggled: Readonly<Record<string, boolean>>;
  unfolded: ReadonlySet<string>;
}

/**
 * 手の開閉を覚える範囲。当たった行を探している間（検索・Needs you・In progress）の開閉は
 * その条件だけのものにする。共通にすると、前に畳んだ枝の下の当たりが出ないままになる。
 */
export const foldScope = (view: View, q: string): string => (q ? `q=${q}` : view === "needs" || view === "running" ? view : "");

export const foldKey = (scope: string, key: string) => `${scope} ${key}`;

/** 1 ツリーを上から順の行にする。PR は子 Issue より上。 */
export function treeLines(repo: string, tree: TreeEntry, view: View, q: string, folding: Folding): Line[] {
  const scope = foldScope(view, q);
  const focus: Test | null = q
    ? (e) => matches(repo, e.node, q)
    : view === "needs" || view === "running"
      ? inState(view)
      : view === "active"
        ? (e) => e.node.state !== "done"
        : null;
  // Active は、子が全部 done でも親を開いて「+ N more」を出す。検索や状態のタブは当たりがある枝だけ畳む。
  const finishedFolds = !q && view === "active";
  const leads = (e: TreeEntry) => focus !== null && some(e, focus);
  const out: Line[] = [];
  // below は、この行の子の行が引き継ぐ罫線。
  const walk = (e: TreeEntry, parentKey: string | null, guides: Guide[], below: Guide[]) => {
    const key = nodeKey(repo, e.node);
    const children = [...e.children.filter((c) => c.node.kind === "pr"), ...e.children.filter((c) => c.node.kind !== "pr")];
    const onPath = children.some(leads);
    // 探していないときは、全部 done のツリーの根だけ閉じる。
    const byDefault = finishedFolds || (focus ? onPath : !(parentKey === null && e.aggregate === "done"));
    const expanded = children.length > 0 && (folding.toggled[foldKey(scope, key)] ?? byDefault);
    out.push({ kind: "row", key, parentKey, repo, entry: e, guides, hasChildren: children.length > 0, expanded, dimmed: focus !== null && !focus(e) });
    if (!expanded) return;
    const shown = (finishedFolds || onPath) && !folding.unfolded.has(foldKey(scope, key)) ? children.filter(leads) : children;
    const rest = children.length - shown.length;
    shown.forEach((child, i) => {
      const last = rest === 0 && i === shown.length - 1;
      walk(child, key, [...below, last ? "end" : "tee"], [...below, last ? "blank" : "v"]);
    });
    if (rest) out.push({ kind: "more", key, guides: [...below, "end"], count: rest });
  };
  walk(tree, null, [], []);
  return out;
}

import type { Node, RepoSnapshot, State } from "./types";

/**
 * 取り込みの結果。失敗は reason で判別できる。呼び出し側は
 * 失敗は「取得失敗」として扱う。
 */
export type NormalizeResult =
  | { ok: true; snapshot: RepoSnapshot }
  | { ok: false; reason: NormalizeFailure; message: string };

export type NormalizeFailure = "invalid-shape" | "not-dashboard";

export interface NormalizeContext {
  /** "owner/name"。URL 生成の根拠なので取り込んだ文書ではなく呼び出し側が決める。 */
  repo: string;
  fetchedAt: number;
}

const STATES: readonly State[] = ["needs", "running", "open", "done"];
const MAX_DEPTH = 64;

const fail = (reason: NormalizeFailure, message: string): NormalizeResult => ({ ok: false, reason, message });

// --------------------------------------------------------------- index.html

/**
 * write-issue-tree-dashboard.ts が出す index.html を RepoSnapshot にする。
 * href は読まない（URL は derive が repo と番号から作る）。DOMParser が要る（ブラウザ、または jsdom）。
 *
 * 行の構造：
 *   section.tree > (div.row.root | details.node > summary.row + div.children)
 *   div.children > (details.prfold > div.row.prrow* | details.node | div.row)*
 */
export function parseIndexHtml(html: string, context: NormalizeContext): NormalizeResult {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const trees = Array.from(doc.querySelectorAll("section.tree"));
  // 空のリポは .tree が無く p.lede だけを出す。どちらも無ければダッシュボードではない。
  if (trees.length === 0 && !doc.querySelector("p.lede")) {
    return fail("not-dashboard", "no .tree and no .lede: not an issue-tree dashboard");
  }
  const roots: Node[] = [];
  for (const tree of trees) {
    const el = tree.firstElementChild;
    const node = el ? nodeFromElement(el, 0) : null;
    if (node === null) return fail("invalid-shape", "a .tree has no readable row");
    roots.push(node);
  }
  return { ok: true, snapshot: { version: 1, repo: context.repo, source: "index.html", fetchedAt: context.fetchedAt, roots } };
}

/** el は div.row か details.node。読めなければ null。 */
function nodeFromElement(el: Element, depth: number): Node | null {
  if (depth > MAX_DEPTH) return null;
  const isFold = el.tagName === "DETAILS";
  const row = isFold ? el.querySelector(":scope > summary.row") : el;
  if (!row || !row.classList.contains("row")) return null;

  const kind = row.getAttribute("data-kind");
  const number = Number(row.getAttribute("data-num"));
  const rawState = row.getAttribute("data-state");
  const updatedAt = Number(row.getAttribute("data-updated"));
  if ((kind !== "issue" && kind !== "pr") || !Number.isSafeInteger(number) || number <= 0) return null;
  if (!STATES.includes(rawState as State) || !Number.isFinite(updatedAt)) return null;

  const children: Node[] = [];
  if (isFold) {
    for (const child of Array.from(el.querySelectorAll(":scope > .children > *"))) {
      const group = child.matches("details.prfold") ? Array.from(child.querySelectorAll(":scope > .row")) : [child];
      for (const item of group) {
        const node = nodeFromElement(item, depth + 1);
        if (node) children.push(node);
      }
    }
  }

  const agent = row.querySelector(".agent:not(.none)");
  return {
    kind, number,
    title: row.querySelector(".ttl")?.textContent ?? "",
    state: ownState(rawState as State, el, children),
    updatedAt,
    author: row.getAttribute("data-author") || null,
    agent: agent?.textContent?.trim() || null,
    agentLive: agent?.classList.contains("live") ?? false,
    commenters: (row.getAttribute("data-commenters") ?? "").split(" ").filter((c) => c !== ""),
    children,
  };
}

/**
 * 親の行の data-state は部分木で最も強い状態の集約値で、自身の状態ではない。
 * 発行側の集約は issue の子だけを数える（PR は数えない）ので、issue の子の
 * data-state（生の値）と比べる。同じ状態の子がいれば継承しただけとみなして
 * open にする近似。done は例外：集約が done なら自身も done でしかありえない。
 */
function ownState(aggregate: State, el: Element, children: Node[]): State {
  if (aggregate === "done" || children.length === 0) return aggregate;
  const inherited = Array.from(el.querySelectorAll(":scope > .children > details.node > summary.row, :scope > .children > .row"))
    .filter((r) => r.getAttribute("data-kind") === "issue")
    .some((r) => r.getAttribute("data-state") === aggregate);
  return inherited ? "open" : aggregate;
}

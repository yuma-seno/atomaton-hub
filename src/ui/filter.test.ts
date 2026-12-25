import { describe, expect, it } from "vitest";
import { buildQueue, buildTrees } from "../model/derive";
import { demoSnapshots } from "./fixtures/demo";
import { ANY_ROW, EMPTY_FILTER, type Filter, matchesFilter, parseHash, type RowCondition, serializeHash } from "./filter";
import type { Node, State } from "../model/types";
import { childSummary, filterGroups, flattenTree } from "./tree";

const NOW = 1_800_000_000_000;
const snaps = demoSnapshots(NOW);

describe("hash の往復", () => {
  it("絞り込みを hash にして同じ値に戻せる", () => {
    const f: Filter = { repos: ["acme/widgets", "acme/legacy"], q: "fix #20 & más" };
    expect(parseHash(serializeHash(f))).toEqual(f);
  });
  it("空の絞り込みは空の hash、不正な値は捨てる", () => {
    expect(serializeHash(EMPTY_FILTER)).toBe("");
    // 廃止した state / age は読まない
    expect(parseHash("#state=needs,bogus&age=2y")).toEqual(EMPTY_FILTER);
  });
  it("トークンらしい値は hash に出ない（出せる項目が絞り込みだけ）", () => {
    expect(Object.keys(parseHash("#access_token=abc&state=needs"))).toEqual(["repos", "q"]);
  });
});

describe("キューの並びと件数", () => {
  it("needs、running、open の順で、done は出ない", () => {
    const rows = buildQueue(snaps);
    const order = rows.map((r) => r.node.state);
    const rank = { needs: 0, running: 1, open: 2 } as const;
    expect(order).toEqual([...order].sort((a, b) => rank[a as keyof typeof rank] - rank[b as keyof typeof rank]));
    expect(order).not.toContain("done");
    expect(order[0]).toBe("needs");
  });
});

describe("検索", () => {
  const row = buildQueue(snaps).find((r) => r.node.number === 9)!;
  const m = (q: string) => matchesFilter(row, { ...EMPTY_FILTER, q });
  it("タイトル・#番号・リポ名・エージェント・作成者に当たる", () => {
    expect(m("threshold")).toBe(true);
    expect(m("#9")).toBe(true);
    expect(m("api-gateway")).toBe(true);
    expect(m("atomaton")).toBe(true);
    expect(m("carol")).toBe(true);
    expect(m("nothing-here")).toBe(false);
  });
  it("空白区切りは AND", () => {
    expect(m("carol threshold")).toBe(true);
    expect(m("carol nothing-here")).toBe(false);
  });
});

describe("ツリー", () => {
  const groups = buildTrees(snaps);
  it("needs を含む枝だけ開き、done の部分木と done だけのリポは畳まれる", () => {
    const items = flattenTree(groups, {});
    expect(items.some((i) => i.key === "acme/legacy#issue7")).toBe(false);
    expect(items.find((i) => i.key === "repo:acme/legacy")!.expanded).toBe(false);
    const root = items.find((i) => i.key === "acme/widgets#issue1")!;
    expect(root.entry!.progress).toEqual({ done: 1, total: 4 });
    expect(items.some((i) => i.key === "acme/widgets#issue5")).toBe(true);
    // 完了した子 Issue（#5）の PR は畳まれて見えない
    expect(items.some((i) => i.key === "acme/widgets#pr21")).toBe(false);
  });
  it("上書きと expandAll で開閉できる", () => {
    expect(flattenTree(groups, { "acme/widgets#issue5": true }, false, { "acme/widgets#issue5": true }).some((i) => i.key === "acme/widgets#pr21")).toBe(true);
    expect(flattenTree(groups, { "acme/widgets#issue1": false }).some((i) => i.key === "acme/widgets#issue2")).toBe(false);
    expect(flattenTree(groups, {}, true).some((i) => i.key === "acme/legacy#issue7")).toBe(true);
  });
  it("畳んだ行の要約は直下の子 Issue と PR の数", () => {
    const e = (key: string) => flattenTree(groups, {}, true).find((i) => i.key === key)!.entry!;
    expect(childSummary(e("acme/widgets#issue1"))).toBe("4 children");
    expect(childSummary(e("acme/widgets#issue5"))).toBe("1 PR");
    expect(childSummary(e("acme/widgets#issue3"))).toBe("");
  });
  it("絞り込みは一致したノードとその祖先を残す", () => {
    const only = filterGroups(groups, { ...EMPTY_FILTER, q: "waiting" });
    const keys = flattenTree(only, {}, true).map((i) => i.key);
    expect(keys).toContain("acme/widgets#issue1");
    expect(keys).toContain("acme/widgets#issue2");
    expect(keys).not.toContain("acme/widgets#issue3");
    expect(keys).not.toContain("acme/legacy#issue7");
  });
  it("状態の絞り込みはその状態のノードと祖先を残す", () => {
    const keys = flattenTree(filterGroups(groups, EMPTY_FILTER, { ...ANY_ROW, status: "running" }), {}, true).map((i) => i.key);
    expect(keys).toEqual(["repo:acme/api-gateway-service", "acme/api-gateway-service#issue12", "repo:acme/widgets", "acme/widgets#issue1", "acme/widgets#issue3", "acme/widgets#issue4"]);
  });
});

describe("条件に合う行だけを出す", () => {
  const node = (number: number, kind: Node["kind"], state: State, children: Node[] = []): Node => ({
    kind, number, title: `t${number}`, state, updatedAt: NOW - number, author: null, agent: null, agentLive: false, commenters: [], children,
  });
  const groups = buildTrees([
    {
      version: 1, repo: "o/r", source: "data.json", fetchedAt: NOW,
      roots: [
        node(1, "issue", "done", [node(2, "issue", "needs"), node(3, "issue", "done")]),
        node(4, "issue", "needs", [node(5, "pr", "done"), node(6, "pr", "open")]),
        node(7, "issue", "open", [node(8, "issue", "running")]),
      ],
    },
  ]);
  /** 出る行を上から順に。薄く出る行は括弧つき、段の深さは「-」。 */
  const rows = (cond: Partial<RowCondition>, q = "") =>
    flattenTree(filterGroups(groups, { ...EMPTY_FILTER, q }, { ...ANY_ROW, ...cond }), {}, true)
      .filter((i) => i.entry)
      .map((i) => {
        const n = `#${i.entry!.node.number}`;
        return "-".repeat(i.depth - 1) + (i.entry!.faded ? `(${n})` : n);
      });

  it("条件が無ければ全部の行が出る", () => {
    expect(rows({})).toEqual(["#1", "-#2", "-#3", "#4", "-#6", "-#5", "#7", "-#8"]);
  });
  it("状態「要対応」では完了の行は出ない（子の位置を示す親だけ薄く残る）", () => {
    expect(rows({ status: "needs" })).toEqual(["(#1)", "-#2", "#4"]);
  });
  it("親が条件に合わず子が合うとき、親は薄く出る", () => {
    expect(rows({ status: "running" })).toEqual(["(#7)", "-#8"]);
    expect(rows({}, "t8")).toEqual(["(#7)", "-#8"]);
  });
  it("未着手と完了でも絞れる", () => {
    expect(rows({ status: "open" })).toEqual(["(#4)", "-#6", "#7"]);
    expect(rows({ status: "done" })).toEqual(["#1", "-#3", "(#4)", "-#5"]);
  });
  it("種類と「完了を隠す」も同じ規則", () => {
    expect(rows({ kind: "pr" })).toEqual(["(#4)", "-#6", "-#5"]);
    expect(rows({ kind: "issue" })).toEqual(["#1", "-#2", "-#3", "#4", "#7", "-#8"]);
    expect(rows({ hideDone: true })).toEqual(["(#1)", "-#2", "#4", "-#6", "#7", "-#8"]);
    expect(rows({ kind: "pr", hideDone: true })).toEqual(["(#4)", "-#6"]);
    expect(rows({ kind: "issue", hideDone: true, status: "needs" })).toEqual(["(#1)", "-#2", "#4"]);
  });
});

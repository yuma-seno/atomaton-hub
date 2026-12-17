import { describe, expect, it } from "vitest";
import { buildQueue, buildTrees } from "../model/derive";
import { EMPTY_FILTER, type Filter, matchesAge, matchesFilter, parseHash, serializeHash } from "./filter";
import { demoSnapshots } from "./fixtures/demo";
import { filterGroups, flattenTree } from "./tree";

const NOW = 1_800_000_000_000;
const snaps = demoSnapshots(NOW);

describe("hash の往復", () => {
  it("絞り込みを hash にして同じ値に戻せる", () => {
    const f: Filter = { repos: ["acme/widgets", "acme/legacy"], states: ["needs", "stale"], age: "7d+", q: "fix #20 & más" };
    expect(parseHash(serializeHash(f))).toEqual(f);
  });
  it("空の絞り込みは空の hash、不正な値は捨てる", () => {
    expect(serializeHash(EMPTY_FILTER)).toBe("");
    expect(parseHash("#state=needs,bogus&age=2y")).toEqual({ ...EMPTY_FILTER, states: ["needs"] });
  });
  it("トークンらしい値は hash に出ない（出せる項目が絞り込みだけ）", () => {
    expect(Object.keys(parseHash("#access_token=abc&state=needs"))).toEqual(["repos", "states", "age", "q"]);
  });
});

describe("古さ", () => {
  it("<1h <1d <7d は上限、7d+ は下限", () => {
    const H = 3_600_000;
    expect(matchesAge("1h", 59 * 60_000)).toBe(true);
    expect(matchesAge("1h", H)).toBe(false);
    expect(matchesAge("1d", 23 * H)).toBe(true);
    expect(matchesAge("7d", 6 * 24 * H)).toBe(true);
    expect(matchesAge("7d+", 7 * 24 * H)).toBe(true);
    expect(matchesAge("7d+", 6 * 24 * H)).toBe(false);
  });
});

describe("キューの並びと件数", () => {
  it("needs、stale、running、open の順で、done は出ない", () => {
    const rows = buildQueue(snaps, NOW);
    const order = rows.map((r) => r.display);
    const rank = { needs: 0, stale: 1, running: 2, open: 3 } as const;
    expect(order).toEqual([...order].sort((a, b) => rank[a as keyof typeof rank] - rank[b as keyof typeof rank]));
    expect(order).not.toContain("done");
    expect(order[0]).toBe("needs");
  });
});

describe("検索", () => {
  const row = buildQueue(snaps, NOW).find((r) => r.node.number === 9)!;
  const m = (q: string) => matchesFilter(row, { ...EMPTY_FILTER, q }, NOW);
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
  const groups = buildTrees(snaps, NOW);
  it("done の部分木は初期で畳まれ、親行に done/total が出る", () => {
    const items = flattenTree(groups, {});
    const legacyRoot = items.find((i) => i.key === "acme/legacy#issue7")!;
    expect(legacyRoot.aggregate).toBe("done");
    const root = items.find((i) => i.key === "acme/widgets#issue1")!;
    expect(root.entry!.progress).toEqual({ done: 1, total: 4 });
    expect(items.some((i) => i.key === "acme/widgets#issue5")).toBe(true);
    // 完了した子 Issue（#5）の PR は畳まれて見えない
    expect(items.some((i) => i.key === "acme/widgets#pr21")).toBe(false);
  });
  it("上書きで開閉できる", () => {
    expect(flattenTree(groups, { "acme/widgets#issue5": true }).some((i) => i.key === "acme/widgets#pr21")).toBe(true);
    expect(flattenTree(groups, { "acme/widgets#issue1": false }).some((i) => i.key === "acme/widgets#issue2")).toBe(false);
  });
  it("絞り込みは一致したノードとその祖先を残す", () => {
    const only = filterGroups(groups, { ...EMPTY_FILTER, states: ["needs"] }, NOW);
    const keys = flattenTree(only, {}).map((i) => i.key);
    expect(keys).toContain("acme/widgets#issue1");
    expect(keys).toContain("acme/widgets#issue2");
    expect(keys).not.toContain("acme/widgets#issue3");
    expect(keys).not.toContain("acme/legacy#issue7");
  });
});

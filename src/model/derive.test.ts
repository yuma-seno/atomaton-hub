import { describe, expect, it } from "vitest";
import {
  aggregateState, buildTrees, changedNodeKeys, isOutdated, newIssueUrl, nodeUrl,
} from "./derive";
import type { Node, RepoSnapshot } from "./types";

const H = 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 15, 12);

function node(number: number, state: Node["state"], ageMs: number, children: Node[] = [], kind: Node["kind"] = "issue"): Node {
  return {
    kind, number, title: `t${number}`, state, updatedAt: NOW - ageMs, author: null, agent: null,
    agentLive: false, commenters: [], children,
  };
}
const snap = (repo: string, ...roots: Node[]): RepoSnapshot => ({ version: 1, repo, source: "data.json", fetchedAt: NOW, roots });

describe("aggregateState", () => {
  it("is the strongest state in the subtree: needs > running > open > done", () => {
    expect(aggregateState(node(1, "done", 0))).toBe("done");
    expect(aggregateState(node(1, "done", 0, [node(2, "open", 0)]))).toBe("open");
    expect(aggregateState(node(1, "open", 0, [node(2, "running", 0)]))).toBe("running");
    expect(aggregateState(node(1, "open", 0, [node(2, "done", 0, [node(3, "needs", 0)]), node(4, "running", 0)]))).toBe("needs");
  });
  it("counts a PR child", () => {
    expect(aggregateState(node(1, "open", 0, [node(9, "needs", 0, [], "pr")]))).toBe("needs");
  });
});

describe("isOutdated", () => {
  it("is true strictly after one day without an update", () => {
    expect(isOutdated(node(1, "open", 24 * H), NOW)).toBe(false);
    expect(isOutdated(node(1, "open", 24 * H + 1), NOW)).toBe(true);
  });
});

describe("nodeUrl", () => {
  it("builds issue and pull URLs from repo, kind and number", () => {
    expect(nodeUrl("acme/widgets", { kind: "issue", number: 7 })).toBe("https://github.com/acme/widgets/issues/7");
    expect(nodeUrl("acme/widgets", { kind: "pr", number: 8 })).toBe("https://github.com/acme/widgets/pull/8");
  });
});

describe("newIssueUrl", () => {
  it("builds GitHub's standard new-issue URL for a repository", () => {
    expect(newIssueUrl("acme/widgets")).toBe("https://github.com/acme/widgets/issues/new");
  });
});

describe("buildTrees", () => {
  const groups = buildTrees([
    snap("acme/quiet", node(1, "done", 0, [node(2, "done", 0)])),
    snap("acme/busy",
      node(10, "open", 5 * H, [node(11, "done", 0), node(12, "open", 0), node(13, "open", 0, [], "pr")]),
      node(20, "open", 1 * H, [node(21, "needs", 0)]),
      node(30, "open", 1 * H),
    ),
  ]);

  it("orders repos by aggregate state, then name", () => {
    expect(groups.map((g) => [g.repo, g.aggregate])).toEqual([["acme/busy", "needs"], ["acme/quiet", "done"]]);
  });
  it("orders top-level issues by aggregate state, then recency", () => {
    expect(groups[0].trees.map((t) => t.node.number)).toEqual([20, 30, 10]);
  });
  it("counts done/total over child issues only", () => {
    const t = groups[0].trees.find((x) => x.node.number === 10)!;
    expect(t.progress).toEqual({ done: 1, total: 2 });
    expect(t.children.length).toBe(3);
  });
  it("carries the aggregate state per entry", () => {
    const t = groups[0].trees.find((x) => x.node.number === 20)!;
    expect(t.aggregate).toBe("needs");
    expect(t.node.state).toBe("open");
  });
});

describe("changedNodeKeys", () => {
  it("lists new nodes and state changes, and skips repos with no previous snapshot", () => {
    const prev = { "o/a": snap("o/a", node(1, "open", 0, [node(2, "open", 0)])), "o/b": null };
    const next = {
      "o/a": snap("o/a", node(1, "open", 0, [node(2, "needs", 0), node(3, "open", 0)])),
      "o/b": snap("o/b", node(1, "open", 0)),
    };
    expect(changedNodeKeys(prev, next)).toEqual(["o/a#2", "o/a#3"]);
  });
});

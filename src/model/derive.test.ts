import { describe, expect, it } from "vitest";
import {
  DEFAULT_STALE_THRESHOLDS, aggregateState, buildQueue, buildTrees, changedNodeKeys, countByDisplayState, displayState, newIssueUrl, nodeUrl,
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

describe("displayState", () => {
  it("needs and done are never stale", () => {
    expect(displayState(node(1, "needs", 100 * 24 * H), NOW)).toBe("needs");
    expect(displayState(node(1, "done", 100 * 24 * H), NOW)).toBe("done");
  });
  it("running goes stale strictly after 2 hours", () => {
    expect(displayState(node(1, "running", 2 * H), NOW)).toBe("running");
    expect(displayState(node(1, "running", 2 * H + 1), NOW)).toBe("stale");
  });
  it("open goes stale strictly after 3 days", () => {
    expect(displayState(node(1, "open", 72 * H), NOW)).toBe("open");
    expect(displayState(node(1, "open", 72 * H + 1), NOW)).toBe("stale");
  });
  it("takes thresholds as an argument", () => {
    const t = { runningMs: 10, openMs: 20 };
    expect(displayState(node(1, "running", 11), NOW, t)).toBe("stale");
    expect(displayState(node(1, "open", 19), NOW, t)).toBe("open");
    expect(DEFAULT_STALE_THRESHOLDS).toEqual({ runningMs: 2 * H, openMs: 72 * H });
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

describe("buildQueue", () => {
  const a = snap("acme/a",
    node(1, "open", 10 * 24 * H, [
      node(2, "needs", 1 * H),
      node(3, "needs", 5 * H, [node(7, "open", 1 * H, [node(8, "open", 1 * H)])]),
      node(4, "running", 1 * H, [node(5, "running", 30 * 60 * 1000), node(6, "done", 0)]),
    ]),
  );
  const b = snap("acme/b", node(9, "open", 1 * H), node(10, "running", 3 * H), node(11, "done", 0));
  const rows = buildQueue([a, b], NOW);
  const order = rows.map((r) => `${r.repo}#${r.node.number}:${r.display}`);

  it("orders needs, stale, running, open", () => {
    expect(order.map((o) => o.split(":")[1])).toEqual(
      ["needs", "needs", "stale", "stale", "running", "running", "open", "open", "open"],
    );
  });
  it("puts the longest-waiting needs and stale first", () => {
    expect(order.slice(0, 4)).toEqual(["acme/a#3:needs", "acme/a#2:needs", "acme/a#1:stale", "acme/b#10:stale"]);
  });
  it("puts the most recently updated running first", () => {
    expect(order.slice(4, 6)).toEqual(["acme/a#5:running", "acme/a#4:running"]);
  });
  it("leaves done out of the queue", () => {
    expect(order.some((o) => o.endsWith("#6:done") || o.includes("#11"))).toBe(false);
  });
  it("carries the topmost ancestor and its direct child as the path", () => {
    const path = (n: number) => rows.find((r) => r.node.number === n)!.ancestors.map((x) => x.number);
    expect(path(1)).toEqual([]);
    expect(path(2)).toEqual([1]);
    expect(path(7)).toEqual([1, 3]);
    expect(path(8)).toEqual([1, 3]);
    expect(rows.find((r) => r.node.number === 7)!.ancestors[1]).toEqual({ kind: "issue", number: 3, title: "t3" });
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
  ], NOW);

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
  it("carries aggregate and display state per entry", () => {
    const t = groups[0].trees.find((x) => x.node.number === 20)!;
    expect(t.aggregate).toBe("needs");
    expect(t.display).toBe("open");
  });
});

describe("countByDisplayState", () => {
  it("counts every node by display state", () => {
    const counts = countByDisplayState([
      snap("a/a", node(1, "needs", 0), node(2, "open", 4 * 24 * H), node(3, "running", 0, [node(4, "done", 0)])),
    ], NOW);
    expect(counts).toEqual({ needs: 1, stale: 1, running: 1, open: 0, done: 1 });
  });
});

describe("buildQueue order independence", () => {
  it("returns the same order whatever order the snapshots arrive in", () => {
    const snaps = ["z/r", "a/r", "m/r"].map((r) => snap(r, node(3, "needs", H), node(1, "needs", H)));
    const key = (s: RepoSnapshot[]) => buildQueue(s, NOW).map((r) => `${r.repo}#${r.node.number}`);
    const expected = key(snaps);
    expect(expected.slice(0, 2)).toEqual(["a/r#1", "a/r#3"]);
    expect(key([...snaps].reverse())).toEqual(expected);
    expect(key([snaps[1], snaps[0], snaps[2]])).toEqual(expected);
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

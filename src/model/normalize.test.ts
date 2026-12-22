// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import html from "./fixtures/index.html?raw";
import { parseIndexHtml } from "./normalize";
import type { Node, RepoSnapshot } from "./types";

const ctx = { repo: "acme/widgets", fetchedAt: 123 };

function snapshotOf(result: ReturnType<typeof parseIndexHtml>): RepoSnapshot {
  if (!result.ok) throw new Error(result.message);
  return result.snapshot;
}
const search = (nodes: Node[], kind: Node["kind"], n: number): Node | undefined => {
  for (const node of nodes) {
    if (node.kind === kind && node.number === n) return node;
    const hit = search(node.children, kind, n);
    if (hit) return hit;
  }
};
const find = (nodes: Node[], kind: Node["kind"], n: number): Node => {
  const hit = search(nodes, kind, n);
  if (!hit) throw new Error(`${kind} #${n} not found`);
  return hit;
};

describe("parseIndexHtml", () => {
  const snap = snapshotOf(parseIndexHtml(html, ctx));

  it("takes repo and fetchedAt from the caller and marks the source", () => {
    expect(snap).toMatchObject({ version: 1, repo: "acme/widgets", source: "index.html", fetchedAt: 123 });
    expect(snap.roots.map((r) => r.number)).toEqual([1, 6, 7]);
  });

  it("reads needs / running / open / done leaves", () => {
    expect(find(snap.roots, "issue", 3)).toMatchObject({ state: "running", agent: "engineer", agentLive: true });
    expect(find(snap.roots, "issue", 5).state).toBe("done");
    expect(find(snap.roots, "issue", 2).state).toBe("needs");
    expect(find(snap.roots, "issue", 4).state).toBe("open");
  });

  it("reads author, commenters, updatedAt and a non-live agent", () => {
    expect(find(snap.roots, "issue", 2)).toMatchObject({
      author: "alice", commenters: ["bob"], updatedAt: 1796979600000, agent: "architect", agentLive: false,
    });
  });

  it("keeps the title as a plain string, unescaped", () => {
    expect(find(snap.roots, "issue", 2).title).toBe('Child waiting <on> you & "co"');
  });

  it("reads PRs as children of their issue", () => {
    const pr = find(snap.roots, "pr", 20);
    expect(pr).toMatchObject({ kind: "pr", state: "needs", agent: "engineer", children: [] });
    expect(find(snap.roots, "issue", 2).children).toEqual([pr]);
    expect(find(snap.roots, "pr", 21).state).toBe("done");
  });

  it("nests child issues", () => {
    expect(find(snap.roots, "issue", 4).children.map((c) => c.number)).toEqual([5]);
    expect(snap.roots[0].children.map((c) => c.number)).toEqual([2, 3, 4]);
  });

  it("treats a parent that shares its child's aggregated state as having inherited it (open)", () => {
    // #1's data-state is "needs" only because child #2 is needs
    expect(snap.roots[0].state).toBe("open");
  });

  it("keeps a parent's aggregated state when no issue child has it", () => {
    // #2 is needs because of itself; its only child is a PR, which the aggregation does not count
    expect(find(snap.roots, "issue", 2).state).toBe("needs");
  });

  it("keeps done for a closed parent whose children are all done", () => {
    expect(find(snap.roots, "issue", 7).state).toBe("done");
  });

  it("does not read any href", () => {
    expect(JSON.stringify(snap)).not.toContain("github.com");
  });

  it("returns an empty snapshot for a repo with no issues", () => {
    const empty = '<html><body><p class="lede">No issues yet.</p></body></html>';
    expect(snapshotOf(parseIndexHtml(empty, ctx)).roots).toEqual([]);
  });

  it("rejects a page that is not an issue-tree dashboard", () => {
    expect(parseIndexHtml("<html><body>404</body></html>", ctx)).toMatchObject({ ok: false, reason: "not-dashboard" });
  });

  it("rejects a tree whose row has an unknown state", () => {
    const bad = html.replace('data-state="running"', 'data-state="bogus"').replace('data-num="1" data-state="needs"', 'data-num="1" data-state="bogus"');
    expect(parseIndexHtml(bad, ctx)).toMatchObject({ ok: false, reason: "invalid-shape" });
  });
});

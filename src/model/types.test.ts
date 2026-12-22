import { expect, it } from "vitest";
import type { Node, RepoSnapshot } from "./types";

it("RepoSnapshot の型が組み立てられる", () => {
  const node: Node = {
    kind: "issue", number: 1, title: "t", state: "open", updatedAt: 0,
    author: null, agent: null, agentLive: false, commenters: [], children: [],
  };
  const snap: RepoSnapshot = { version: 1, repo: "o/n", source: "index.html", fetchedAt: 0, roots: [node] };
  expect(snap.roots[0].number).toBe(1);
});

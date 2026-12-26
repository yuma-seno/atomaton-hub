import { describe, expect, it } from "vitest";
import json from "./fixtures/data.json?raw";
import { parseDataJson } from "./normalize";
import type { Node, RepoSnapshot } from "./types";

const ctx = { repo: "acme/widgets", fetchedAt: 123 };

function snapshotOf(text: string): RepoSnapshot {
  const result = parseDataJson(text, ctx);
  if (!result.ok) throw new Error(result.message);
  return result.snapshot;
}
/** 全ノードを (kind, number) で平らに並べる。 */
const all = (nodes: Node[]): Node[] => nodes.flatMap((n) => [n, ...all(n.children)]);
const find = (number: number): Node => {
  const hit = all(snapshotOf(json).roots).find((n) => n.number === number);
  if (!hit) throw new Error(`#${number} not found`);
  return hit;
};
const numbers = (nodes: Node[]) => nodes.map((n) => n.number).sort((a, b) => a - b);

describe("parseDataJson (atomaton schemaVersion 2)", () => {
  it("takes repo and fetchedAt from the caller, not from the document", () => {
    const snap = snapshotOf(JSON.stringify({ ...JSON.parse(json), repo: "someone/else" }));
    expect(snap).toMatchObject({ version: 1, repo: "acme/widgets", source: "data.json", fetchedAt: 123 });
  });

  it("puts child issues and pull requests under their issue, and unlinked pull requests at the top", () => {
    expect(numbers(snapshotOf(json).roots)).toEqual([1, 30]);
    expect(numbers(find(1).children)).toEqual([2, 3]);
    expect(numbers(find(2).children)).toEqual([20]);
    expect(find(30)).toMatchObject({ kind: "pr", state: "done", children: [] });
  });

  // 画面と件数は (repo, number) が一意であることを前提にしている。
  it("shows a pull request linked to several issues once, under the first issue it names", () => {
    expect(all(snapshotOf(json).roots).filter((n) => n.number === 20)).toHaveLength(1);
    expect(numbers(find(2).children)).toContain(20);
  });

  it("keeps a pull request whose first linked issue is not in the tree", () => {
    const doc = JSON.parse(json);
    for (const pr of [doc.issues[0].prs[0], doc.issues[0].children[0].prs[0]]) pr.issues = [99, 1];
    const roots = snapshotOf(JSON.stringify(doc)).roots;
    expect(all(roots).filter((n) => n.number === 20)).toHaveLength(1);
    expect(numbers(roots[0].children)).toContain(20);
  });

  it("takes an issue's own state, not the state of its subtree", () => {
    expect(find(1).state).toBe("open");
    expect(find(2).state).toBe("needs");
  });

  it("takes a pull request's turn state as its state", () => {
    expect(find(20)).toMatchObject({ kind: "pr", state: "needs" });
  });

  it("reads the people, the agent and the time", () => {
    expect(find(1)).toMatchObject({
      kind: "issue", title: "Root epic", updatedAt: Date.parse("2026-12-10T09:00:00Z"),
      author: "alice", agent: "atomaton", agentLive: false, commenters: ["bob"],
    });
    expect(find(3)).toMatchObject({ author: null, agent: null, agentLive: true, commenters: [] });
  });

  it("keeps the avatar URL of the author and of each commenter, by login", () => {
    const doc = JSON.parse(json);
    const url = (n: number) => `https://avatars.githubusercontent.com/u/${n}?v=4`;
    doc.issues[0].author = { login: "alice", avatarUrl: url(1) };
    doc.issues[0].commenters = [{ login: "bob", avatarUrl: url(2) }, { login: "dan" }];
    expect(snapshotOf(JSON.stringify(doc)).roots[0].avatars).toEqual({ alice: url(1), bob: url(2) });
  });

  it("reads a repository with nothing in it", () => {
    expect(snapshotOf(JSON.stringify({ schemaVersion: 2, issues: [], unlinkedPrs: [] })).roots).toEqual([]);
  });

  it.each([
    ["no schemaVersion", { issues: [], unlinkedPrs: [] }],
    ["the older schemaVersion 1", { schemaVersion: 1, issues: [], unlinkedPrs: [] }],
    ["a newer schemaVersion", { schemaVersion: 3, issues: [], unlinkedPrs: [] }],
  ])("rejects %s as unsupported", (_name, doc) => {
    expect(parseDataJson(JSON.stringify(doc), ctx)).toMatchObject({ ok: false, reason: "unsupported-version" });
  });

  it("rejects text that is not JSON", () => {
    expect(parseDataJson("<html>", ctx)).toMatchObject({ ok: false, reason: "invalid-json" });
  });

  const broken: [string, (d: any) => void][] = [
    ["issues that are not an array", (d) => (d.issues = {})],
    ["a missing unlinkedPrs", (d) => delete d.unlinkedPrs],
    ["a title that is not a string", (d) => (d.issues[0].children[0].title = 5)],
    ["an unknown state", (d) => (d.issues[0].state = "paused")],
    ["an unreadable time", (d) => (d.issues[0].updatedAt = "yesterday")],
    ["a pull request without a number", (d) => delete d.unlinkedPrs[0].number],
  ];
  it.each(broken)("rejects %s", (_name, mutate) => {
    const doc = JSON.parse(json);
    mutate(doc);
    expect(parseDataJson(JSON.stringify(doc), ctx)).toMatchObject({ ok: false, reason: "invalid-shape" });
  });
});

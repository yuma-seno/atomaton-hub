import type { Node, RepoSnapshot } from "../model/types";
import type { StoreSource, StoreState } from "./source";

/**
 * `src/data` のストアが入るまでの接続先。fixture 由来の形のデータを返すだけで、ネットワークには出ない。
 * 実ストアが入ったら main.tsx の接続だけをそちらへ替え、このファイルは消す。
 */
const H = 3_600_000;

const n = (kind: Node["kind"], number: number, title: string, state: Node["state"], ageMs: number, now: number, extra: Partial<Node> = {}): Node => ({
  kind, number, title, state, updatedAt: now - ageMs, author: "alice", agent: null, agentLive: false, commenters: [], children: [], ...extra,
});

export function demoSnapshots(now: number): RepoSnapshot[] {
  const snap = (repo: string, roots: Node[]): RepoSnapshot => ({ version: 1, repo, source: "data.json", fetchedAt: now, roots });
  return [
    snap("acme/widgets", [
      n("issue", 1, "Root epic", "open", 6 * H, now, { agent: "atomaton", children: [
        n("issue", 2, "Child waiting for a decision", "needs", 50 * H, now, { agent: "architect", children: [n("pr", 20, "Fix for 2", "needs", 50 * H, now, { agent: "engineer" })] }),
        n("issue", 3, "Child running", "running", 4 * 60_000, now, { agent: "engineer", agentLive: true }),
        n("issue", 4, "Running but idle", "running", 3 * H, now, { agent: "engineer" }),
        n("issue", 5, "Finished piece", "done", 30 * H, now, { children: [n("pr", 21, "Merged fix", "done", 30 * H, now)] }),
      ] }),
      n("issue", 40, "Old open question", "open", 5 * 24 * H, now, { author: "bob" }),
    ]),
    snap("acme/api-gateway-service", [
      n("issue", 9, "Threshold design: what is stale?", "needs", 5 * H, now, { agent: "atomaton", author: "carol" }),
      n("issue", 12, "README refresh", "running", 20 * 60_000, now, { agent: "engineer", agentLive: true }),
    ]),
    snap("acme/legacy", [n("issue", 7, "Old migration", "done", 40 * 24 * H, now)]),
  ];
}

export function createStubSource(now: () => number = Date.now): StoreSource {
  const t = now();
  const state: StoreState = {
    discovering: false,
    rateLimitedUntil: null,
    repos: Object.fromEntries(
      demoSnapshots(t).map((s) => [s.repo, { snapshot: s, lastSuccessAt: t - 42_000, lastError: null, excluded: false }]),
    ),
  };
  return { subscribe: () => () => {}, getState: () => state, refreshNow: () => {} };
}

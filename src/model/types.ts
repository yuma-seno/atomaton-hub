/** ノード自身の状態。集約前の値。 */
export type State = "needs" | "running" | "open" | "done";

export interface RepoSnapshot {
  version: 1;
  repo: string; // "owner/name"
  source: "data.json" | "index.html";
  fetchedAt: number; // epoch ms
  roots: Node[];
}

export interface Node {
  kind: "issue" | "pr";
  number: number;
  title: string;
  state: State;
  updatedAt: number; // epoch ms（index.html の data-updated）
  author: string | null;
  agent: string | null;
  agentLive: boolean; // .agent.live
  commenters: string[];
  children: Node[]; // PR と子 Issue を kind で区別して 1 本にまとめる
}

// Worker の GET /api/config の応答。Worker と auth/main が同じ型を使う。
export interface AppConfig {
  clientId: string;
  appSlug: string;
}

/** ノード自身の状態。集約前の値。 */
export type State = "needs" | "running" | "open" | "done";

export interface RepoSnapshot {
  version: 1;
  repo: string; // "owner/name"
  source: "data.json";
  fetchedAt: number; // epoch ms
  roots: Node[];
}

export interface Node {
  kind: "issue" | "pr";
  number: number;
  title: string;
  state: State;
  updatedAt: number; // epoch ms
  author: string | null;
  agent: string | null;
  agentLive: boolean; // エージェントが作業中
  commenters: string[];
  /** login → アイコンの URL。作成者とコメントした人の分。この項目を持たない保存値がある。 */
  avatars?: Record<string, string>;
  children: Node[]; // PR と子 Issue を kind で区別して 1 本にまとめる
}

// Worker の GET /api/config の応答。Worker と auth/main が同じ型を使う。
export interface AppConfig {
  clientId: string;
  appSlug: string;
  vapidPublicKey: string | null; // Web Push の公開鍵。未設定なら null
}

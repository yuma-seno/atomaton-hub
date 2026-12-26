import { render } from "preact";
import type { Node, RepoSnapshot } from "../src/model/types";
import { App } from "../src/ui/App";
import "../src/ui/style.css";

localStorage.setItem("hub.auth.v1", JSON.stringify({ access_token: "x", refresh_token: "y", expires_at: Date.now() + 3_600_000, refresh_token_expires_at: Date.now() + 7_200_000 }));
window.fetch = async (input) => {
  if (String(input) === "/api/config") return Response.json({ clientId: "c", appSlug: "a", vapidPublicKey: "-_--" });
  if (String(input) === "/api/follows") return Response.json({ follows: ["yuma-seno/atomaton-hub#143", "yuma-seno/atomaton-hub#169", "acme/api-gateway#12", "acme/legacy#3"].map((root_key) => ({ root_key })) });
  return Response.json({});
};
Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { ready: Promise.resolve({ pushManager: { getSubscription: async () => ({}) } }), getRegistration: async () => undefined, addEventListener() {}, removeEventListener() {} } });

const NOW = Date.now();
const av = (id: string) => `https://avatars.githubusercontent.com/${id}?v=4`;
const H = 3_600_000, M = 60_000, D = 24 * H;
const n = (number: number, title: string, state: Node["state"], age: number, extra: Partial<Node> = {}): Node => ({
  kind: "issue", number, title, state, updatedAt: NOW - age, author: "yuma-seno", agent: null, agentLive: false, commenters: [], children: [], ...extra,
  avatars: { "yuma-seno": av("u/583231"), "github-actions": av("in/15368"), alice: av("u/6154722"), bob: av("u/69631"), carol: av("u/1342004") },
});
const pr = (number: number, title: string, state: Node["state"], age: number, extra: Partial<Node> = {}) => n(number, title, state, age, { kind: "pr", ...extra });
const live = (agent: string) => ({ agent, agentLive: true });
const done = (num: number, title: string, age: number) => n(num, title, "done", age, { children: [pr(num + 1, title, "done", age)] });
const snap = (repo: string, roots: Node[]): RepoSnapshot => ({ version: 1, repo, source: "data.json", fetchedAt: NOW, roots });
const data = [
  snap("yuma-seno/atomaton-hub", [
    n(143, "画面を IDE として 0 から作り直す", "open", 3 * H, { author: "yuma-seno", children: [
      done(146, "絞り込みの表示規則を直す", 2 * D),
      n(147, "画面を組み立てる（左メニューと木、スマートフォン、通知）", "open", 2 * H, { commenters: ["github-actions"], children: [
        pr(149, "左メニューと木を組み立てる", "needs", 2 * H, { author: "github-actions", commenters: ["yuma-seno"] }),
        n(160, "左メニューの開閉状態を保存する", "open", 3 * H, { commenters: ["alice"], children: [
          pr(161, "開閉状態を localStorage に保存し、読み込み直しても同じ枝が開いたままになるようにする", "needs", 40 * D, { author: "github-actions", commenters: ["yuma-seno", "alice", "bob", "carol", "dave", "erin"] }),
        ] }),
      ] }),
      n(153, "キーボード操作を新しい木に合わせる", "running", 12 * M, { ...live("engineer"), children: [pr(155, "キーボードの移動先を木の行にする", "running", 12 * M, live("engineer"))] }),
      n(154, "ダークテーマの配色を見直す", "open", D + H, { commenters: ["alice", "bob", "carol", "dave", "erin"], ...live("very-long-release-manager-agent") }),
    ] }),
    n(169, "絞り込みが使いづらい", "running", 4 * M, { ...live("designer"), author: "yuma-seno" }),
    n(80, "github との同期を worker 側で行うようにする", "done", 5 * D, { children: [done(129, "ツリーの作成者を自動でフォローする", 6 * D), done(105, "PWA 化し、通知とツリーのフォローを作る", 7 * D)] }),
    done(151, "絞り込み中のカードの件数を直す", 3 * D),
  ]),
  snap("acme/api-gateway", [
    n(9, "Threshold design: what counts as stale?", "needs", 5 * H),
    n(12, "README refresh", "running", 20 * M, { ...live("engineer"), author: "yuma-seno" }),
    n(7, "Rate limit headers", "done", 12 * D),
  ]),
  snap("acme/widgets", [n(40, "Decide the retention policy", "open", 5 * D, { author: "yuma-seno" }), n(33, "Old migration", "done", 40 * D)]),
];
const state = {
  partial: false, user: "yuma-seno", lastError: null, progress: { done: 0, total: 0 }, refreshing: false, fromCache: false, lastSyncAt: NOW, staleAfterMs: null,
  failed: location.search.includes("page=settings") ? ["acme/widgets"] : [], changed: ["yuma-seno/atomaton-hub#161", "yuma-seno/atomaton-hub#153"],
  repos: Object.fromEntries(data.map((s) => [s.repo, { snapshot: s, lastSuccessAt: NOW - 3 * H, checkedAt: NOW, contentHash: null, lastError: null }])),
};
render(
  <App
    source={{ subscribe: () => () => {}, getState: () => state, refreshNow: () => {} }}
    auth={{ subscribe: (l) => (l("signed-in"), () => {}), login: () => {}, logout: () => {} }}
    loadInstallUrl={() => Promise.resolve("https://github.com/apps/x/installations/new")}
  />,
  document.getElementById("app")!,
);

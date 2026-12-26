/** `list` と `tree`。各リポジトリの data.json を読むだけで、状態は組み立て直さない。 */
import { aggregateState, nodeUrl } from "../src/model/derive";
import { parseDataJson } from "../src/model/normalize";
import type { Node, State } from "../src/model/types";
import { comments, Failure, read, type Gh } from "./github";
import { DASHBOARD_BRANCH, DASHBOARD_DATA_PATH, reportAgent } from "./protocol";

export interface Item {
  repo: string;
  number: number;
  kind: "issue" | "pr";
  title: string;
  url: string;
  parent: number | null;
  turn: "person" | "agent" | "none" | "done";
  stall: "not-started" | "stopped" | null;
  agent: string | null;
  updatedAt: string;
}

export type TreeNode = Item & { children: TreeNode[] };

const TURNS: Record<State, Item["turn"]> = { needs: "person", running: "agent", open: "none", done: "done" };

function treeNode(repo: string, node: Node, parent: number | null): TreeNode {
  // 自分も配下も、誰の番でもない。時間のしきい値は使わない。
  const stalled = node.state === "open" && aggregateState(node) === "open";
  return {
    repo,
    number: node.number,
    kind: node.kind,
    title: node.title,
    url: nodeUrl(repo, node),
    parent,
    turn: TURNS[node.state],
    stall: !stalled ? null : node.kind === "issue" && node.agent === null ? "not-started" : "stopped",
    agent: node.agent,
    updatedAt: new Date(node.updatedAt).toISOString(),
    children: node.children.map((child) => treeNode(repo, child, node.number)),
  };
}

interface Board {
  repo: string;
  generatedAt: string | null;
  truncated: string[];
  roots: TreeNode[];
}

async function board(gh: Gh, repo: string): Promise<Board> {
  const text = await read(gh, [
    "api",
    `repos/${repo}/contents/${DASHBOARD_DATA_PATH}?ref=${DASHBOARD_BRANCH}`,
    "-H",
    "Accept: application/vnd.github.raw+json",
  ]);
  const result = parseDataJson(text, { repo, fetchedAt: Date.now() });
  if (!result.ok) throw new Failure(result.reason, result.message);
  const { generatedAt, truncated } = JSON.parse(text);
  return {
    repo,
    generatedAt: typeof generatedAt === "string" ? generatedAt : null,
    truncated: Array.isArray(truncated) ? truncated : [],
    roots: result.snapshot.roots.map((node) => treeNode(repo, node, null)),
  };
}

const REPOSITORIES = `query($endCursor: String) {
  viewer {
    repositories(first: 100, after: $endCursor, affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER], ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]) {
      pageInfo { hasNextPage endCursor }
      nodes { nameWithOwner ref(qualifiedName: "refs/heads/${DASHBOARD_BRANCH}") { name } }
    }
  }
}`;

async function repositories(gh: Gh): Promise<string[]> {
  const out = await read(gh, [
    "api",
    "graphql",
    "--paginate",
    "-f",
    `query=${REPOSITORIES}`,
    "--jq",
    ".data.viewer.repositories.nodes[] | select(.ref != null) | .nameWithOwner",
  ]);
  return out.split("\n").filter(Boolean);
}

function flatten(node: TreeNode): Item[] {
  const { children, ...item } = node;
  return [item, ...children.flatMap(flatten)];
}

export async function list(gh: Gh, only?: string) {
  const names = only ? [only] : await repositories(gh);
  const errors: { repo: string; code: string; message: string }[] = [];
  const boards: Board[] = [];
  await Promise.all(
    names.map(async (repo) => {
      try {
        boards.push(await board(gh, repo));
      } catch (error) {
        if (!(error instanceof Failure)) throw error;
        errors.push({ repo, code: error.code, message: error.message });
      }
    }),
  );
  boards.sort((a, b) => a.repo.localeCompare(b.repo));
  return {
    repos: boards.map(({ repo, generatedAt, truncated }) => ({ repo, generatedAt, truncated })),
    items: boards.flatMap((b) => b.roots.flatMap(flatten)).filter((item) => item.turn !== "done"),
    errors: errors.sort((a, b) => a.repo.localeCompare(b.repo)),
  };
}

const contains = (node: TreeNode, number: number): boolean =>
  node.number === number || node.children.some((child) => contains(child, number));

export async function tree(gh: Gh, repo: string, number: number) {
  const { generatedAt, roots } = await board(gh, repo);
  const root = roots.find((node) => contains(node, number));
  if (!root) throw new Failure("not-found", `${repo}#${number} は data.json にありません（生成: ${generatedAt}）`);
  let report = null;
  for (const comment of (await comments(gh, repo, number)).reverse()) {
    const agent = reportAgent(comment.body);
    if (agent === undefined) continue;
    report = { agent, url: comment.url, createdAt: comment.createdAt, body: comment.body };
    break;
  }
  return { repo, generatedAt, root, report };
}

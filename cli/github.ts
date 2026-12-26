import { spawn } from "node:child_process";

export interface GhResult {
  code: number;
  stdout: string;
  stderr: string;
}

/** `gh` を 1 回呼ぶ。テストはここを差し替える。 */
export type Gh = (args: string[], input?: string) => Promise<GhResult>;

export const spawnGh: Gh = (args, input) =>
  new Promise((resolve) => {
    const child = spawn("gh", args, { stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (stdout += chunk));
    child.stderr.setEncoding("utf8").on("data", (chunk) => (stderr += chunk));
    child.on("error", (error) => resolve({ code: 127, stdout, stderr: `gh を実行できません: ${error.message}` }));
    child.on("close", (code) => resolve({ code: code ?? 1, stdout, stderr }));
    child.stdin.on("error", () => {});
    child.stdin.end(input ?? "");
  });

/** 出力の `{error: {code, message}}` になる失敗。 */
export class Failure extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export async function read(gh: Gh, args: string[], input?: string): Promise<string> {
  const result = await gh(args, input);
  if (result.code === 0) return result.stdout;
  const message = (result.stderr || result.stdout || `gh exited ${result.code}`).trim();
  throw new Failure(message.includes("HTTP 404") ? "not-found" : "gh", message);
}

export interface Comment {
  id: number;
  body: string;
  url: string;
  createdAt: string;
  byBot: boolean;
}

export function toComment(raw: any): Comment {
  return { id: raw.id, body: raw.body ?? "", url: raw.html_url, createdAt: raw.created_at, byBot: raw.user?.type === "Bot" };
}

/** 投稿順。since を渡すと、それ以降に更新されたものだけ。 */
export async function comments(gh: Gh, repo: string, number: number, since?: string): Promise<Comment[]> {
  const query = since ? `?since=${since}` : "";
  // --jq で 1 行 1 件にする。--paginate の生の出力はページごとの配列がつながって JSON にならない。
  const out = await read(gh, ["api", `repos/${repo}/issues/${number}/comments${query}`, "--paginate", "--jq", ".[]"]);
  return out
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => toComment(JSON.parse(line)));
}

import type { Node, RepoSnapshot, State } from "./types";

/** 取り込みの結果。失敗は reason で判別できる。 */
export type NormalizeResult =
  | { ok: true; snapshot: RepoSnapshot }
  | { ok: false; reason: NormalizeFailure; message: string };

export type NormalizeFailure = "invalid-json" | "unsupported-version" | "invalid-shape";

export interface NormalizeContext {
  /** "owner/name"。URL 生成の根拠なので取り込んだ文書ではなく呼び出し側が決める。 */
  repo: string;
  fetchedAt: number;
}

const STATES: readonly State[] = ["needs", "running", "open", "done"];
const SCHEMA_VERSION = 2;
const MAX_DEPTH = 64;

const fail = (reason: NormalizeFailure, message: string): NormalizeResult => ({ ok: false, reason, message });

/** 形の違いを見つけた時点で取り込み全体をやめる。一部だけの木は、消えた仕事と区別できない。 */
class Invalid extends Error {}
function check(cond: unknown, message: string): asserts cond {
  if (!cond) throw new Invalid(message);
}

/** atomaton の data.json（schemaVersion 2）を取り込む。repo と fetchedAt は context が正。 */
export function parseDataJson(text: string, context: NormalizeContext): NormalizeResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail("invalid-json", "data.json is not valid JSON");
  }
  if (!isRecord(raw)) return fail("invalid-shape", "data.json is not an object");
  if (raw.schemaVersion !== SCHEMA_VERSION) return fail("unsupported-version", "data.json schemaVersion is not 2");
  try {
    const roots = readRoots(raw.issues, raw.unlinkedPrs);
    return { ok: true, snapshot: { version: 1, repo: context.repo, source: "data.json", fetchedAt: context.fetchedAt, roots } };
  } catch (e) {
    if (e instanceof Invalid) return fail("invalid-shape", e.message);
    throw e;
  }
}

function readRoots(issues: unknown, unlinkedPrs: unknown): Node[] {
  // 複数の issue に紐づく PR は、紐づくすべての issue の下に載っている。画面は番号が一意である前提なので 1 か所に置く。
  const hosts = new Map<unknown, unknown[]>();
  const collect = (list: unknown, depth: number) => {
    check(depth <= MAX_DEPTH, "tree is too deep");
    check(Array.isArray(list), "issues must be an array");
    for (const issue of list) {
      check(isRecord(issue) && Array.isArray(issue.prs), "issue.prs must be an array");
      for (const pr of issue.prs) {
        check(isRecord(pr), "pull request is not an object");
        hosts.set(pr.number, [...(hosts.get(pr.number) ?? []), issue.number]);
      }
      collect(issue.children, depth + 1);
    }
  };
  collect(issues, 0);
  check(Array.isArray(unlinkedPrs), "unlinkedPrs must be an array");

  /** PR が名指しする順で最初の、実際に載せている issue。 */
  const home = (pr: Record<string, unknown>) => {
    const on = hosts.get(pr.number)!;
    return (Array.isArray(pr.issues) ? pr.issues.find((n) => on.includes(n)) : undefined) ?? on[0];
  };
  const issueNode = (issue: any): Node => ({
    ...node("issue", issue, issue.state),
    children: [
      ...issue.prs.filter((pr: any) => home(pr) === issue.number).map((pr: any) => node("pr", pr, pr.turnState)),
      ...issue.children.map(issueNode),
    ],
  });
  return [...(issues as unknown[]).map(issueNode), ...unlinkedPrs.map((pr) => node("pr", pr, isRecord(pr) ? pr.turnState : undefined))];
}

/** 子を持たない Node にする。 */
function node(kind: Node["kind"], raw: unknown, state: unknown): Node {
  check(isRecord(raw), "node is not an object");
  const { number, title, updatedAt, author, agent, commenters } = raw;
  check(Number.isSafeInteger(number) && (number as number) > 0, "number must be a positive integer");
  check(typeof title === "string", "title must be a string");
  check(STATES.includes(state as State), "state is not a known state");
  const time = typeof updatedAt === "string" ? Date.parse(updatedAt) : NaN;
  check(Number.isFinite(time), "updatedAt must be a date string");
  check(agent === undefined || agent === null || typeof agent === "string", "agent must be a string");
  check(Array.isArray(commenters), "commenters must be an array");
  const people = [...(author === undefined || author === null ? [] : [author]), ...commenters];
  return {
    kind,
    number: number as number,
    title,
    state: state as State,
    updatedAt: time,
    author: author === undefined || author === null ? null : login(author),
    agent: agent ?? null,
    agentLive: state === "running",
    commenters: commenters.map(login),
    avatars: Object.fromEntries(people.flatMap((p) => (isRecord(p) && typeof p.avatarUrl === "string" ? [[login(p), p.avatarUrl]] : []))),
    children: [],
  };
}

function login(person: unknown): string {
  check(isRecord(person) && typeof person.login === "string", "a person must have a login");
  return person.login;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

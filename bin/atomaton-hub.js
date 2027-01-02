#!/usr/bin/env node
// `npm run build:cli` が作る。直接編集しない。

// cli/main.ts
import { text } from "node:stream/consumers";
import { setTimeout as sleep } from "node:timers/promises";

// cli/github.ts
import { spawn } from "node:child_process";
var spawnGh = (args, input) => new Promise((resolve) => {
  const child = spawn("gh", args, { stdio: ["pipe", "pipe", "pipe"] });
  let stdout = "";
  let stderr = "";
  child.stdout.setEncoding("utf8").on("data", (chunk) => stdout += chunk);
  child.stderr.setEncoding("utf8").on("data", (chunk) => stderr += chunk);
  child.on("error", (error) => resolve({ code: 127, stdout, stderr: `gh を実行できません: ${error.message}` }));
  child.on("close", (code2) => resolve({ code: code2 ?? 1, stdout, stderr }));
  child.stdin.on("error", () => {
  });
  child.stdin.end(input ?? "");
});
var Failure = class extends Error {
  constructor(code2, message) {
    super(message);
    this.code = code2;
  }
  code;
};
async function read(gh, args, input) {
  const result = await gh(args, input);
  if (result.code === 0) return result.stdout;
  const message = (result.stderr || result.stdout || `gh exited ${result.code}`).trim();
  throw new Failure(message.includes("HTTP 404") ? "not-found" : "gh", message);
}
function toComment(raw) {
  return { id: raw.id, body: raw.body ?? "", url: raw.html_url, createdAt: raw.created_at, byBot: raw.user?.type === "Bot" };
}
async function comments(gh, repo, number, since) {
  const query = since ? `?since=${since}` : "";
  const out = await read(gh, ["api", `repos/${repo}/issues/${number}/comments${query}`, "--paginate", "--jq", ".[]"]);
  return out.split("\n").filter((line) => line.trim() !== "").map((line) => toComment(JSON.parse(line)));
}

// cli/run.ts
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";

// src/model/derive.ts
var STRENGTH = { done: 0, open: 1, running: 2, needs: 3 };
function aggregateState(node2) {
  let best = node2.state;
  for (const child of node2.children) {
    const s = aggregateState(child);
    if (STRENGTH[s] > STRENGTH[best]) best = s;
  }
  return best;
}
var OUTDATED_MS = 24 * 60 * 60 * 1e3;
function nodeUrl(repo, node2) {
  return `https://github.com/${repo}/${node2.kind === "pr" ? "pull" : "issues"}/${node2.number}`;
}

// src/model/normalize.ts
var STATES = ["needs", "running", "open", "done"];
var SCHEMA_VERSION = 2;
var MAX_DEPTH = 64;
var fail = (reason, message) => ({ ok: false, reason, message });
var Invalid = class extends Error {
};
function check(cond, message) {
  if (!cond) throw new Invalid(message);
}
function parseDataJson(text2, context) {
  let raw;
  try {
    raw = JSON.parse(text2);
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
function readRoots(issues, unlinkedPrs) {
  const hosts = /* @__PURE__ */ new Map();
  const collect = (list2, depth) => {
    check(depth <= MAX_DEPTH, "tree is too deep");
    check(Array.isArray(list2), "issues must be an array");
    for (const issue of list2) {
      check(isRecord(issue) && Array.isArray(issue.prs), "issue.prs must be an array");
      for (const pr of issue.prs) {
        check(isRecord(pr), "pull request is not an object");
        hosts.set(pr.number, [...hosts.get(pr.number) ?? [], issue.number]);
      }
      collect(issue.children, depth + 1);
    }
  };
  collect(issues, 0);
  check(Array.isArray(unlinkedPrs), "unlinkedPrs must be an array");
  const home = (pr) => {
    const on = hosts.get(pr.number);
    return (Array.isArray(pr.issues) ? pr.issues.find((n) => on.includes(n)) : void 0) ?? on[0];
  };
  const issueNode = (issue) => ({
    ...node("issue", issue, issue.state),
    children: [
      ...issue.prs.filter((pr) => home(pr) === issue.number).map((pr) => node("pr", pr, pr.turnState)),
      ...issue.children.map(issueNode)
    ]
  });
  return [...issues.map(issueNode), ...unlinkedPrs.map((pr) => node("pr", pr, isRecord(pr) ? pr.turnState : void 0))];
}
function node(kind, raw, state) {
  check(isRecord(raw), "node is not an object");
  const { number, title, updatedAt, author, agent, commenters } = raw;
  check(Number.isSafeInteger(number) && number > 0, "number must be a positive integer");
  check(typeof title === "string", "title must be a string");
  check(STATES.includes(state), "state is not a known state");
  const time = typeof updatedAt === "string" ? Date.parse(updatedAt) : NaN;
  check(Number.isFinite(time), "updatedAt must be a date string");
  check(agent === void 0 || agent === null || typeof agent === "string", "agent must be a string");
  check(Array.isArray(commenters), "commenters must be an array");
  const people = [...author === void 0 || author === null ? [] : [author], ...commenters];
  return {
    kind,
    number,
    title,
    state,
    updatedAt: time,
    author: author === void 0 || author === null ? null : login(author),
    agent: agent ?? null,
    agentLive: state === "running",
    commenters: commenters.map(login),
    avatars: Object.fromEntries(people.flatMap((p) => isRecord(p) && typeof p.avatarUrl === "string" ? [[login(p), p.avatarUrl]] : [])),
    children: []
  };
}
function login(person) {
  check(isRecord(person) && typeof person.login === "string", "a person must have a login");
  return person.login;
}
function isRecord(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// cli/protocol.ts
var DASHBOARD_BRANCH = "atomaton-dashboard";
var DASHBOARD_DATA_PATH = "data.json";
var AGENT_DEFINITIONS_DIR = ".github/atomaton/agent-definitions";
var AGENT_NAME_PATTERN = "[a-z][a-z0-9-]*";
var COMMAND_RE = new RegExp(`^\\/(${AGENT_NAME_PATTERN})(?:\\s+(.*))?$`);
var CONTROL_RE = /^!([a-z][a-z0-9_-]*)(?:\s+(.*))?$/;
var CONTROL_COMMAND_NAMES = ["stop", "resume", "upgrade", "close_with_remove_branch", "freeze", "unfreeze"];
var DISPATCH_RE = new RegExp(`^<!--\\s*atomaton:dispatch\\s*=\\s*(${AGENT_NAME_PATTERN})\\s*-->`);
var FENCE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
var TAG_PREFIX = "atomaton:";
var TOOK_VALUE = String.raw`(\d+) run=(\d+)(?: head=([0-9a-f]{7,64}))?`;
var ENDED_VALUE = String.raw`(stopped|limit|done|handoff|launched|waiting|refused) answers=(\d+) run=(\d+)(?: to=(agent|person|subtree))?(?: when=checks@([0-9a-f]{7,64}|unread))?`;
var tag = (key, value) => new RegExp(`<!--\\s*${TAG_PREFIX}${key}=(${value})\\s*-->`);
var TOOK_TAG = tag("took", TOOK_VALUE);
var ENDED_TAG = tag("ended", ENDED_VALUE);
var AGENT_TAG = tag("agent", AGENT_NAME_PATTERN);
var QUOTES_TAG = tag("quotes", "\\d+");
var RUN_TITLE_RE = /^(?:(\S+) on )?#(\d+)(?: \[([a-z-]+)\])?$/;
var TURN_WORKFLOWS = [
  "atomaton-runner.yml",
  "atomaton-entry.yml",
  "atomaton-manual-comment.yml",
  "atomaton-validate-pr.yml"
];
var RUN_FINISHED_STATUS = "completed";
var QUEUED_ALERT_MINUTES = 15;
function runNumber(title) {
  const match = RUN_TITLE_RE.exec(title.trim());
  if (!match) return;
  const [, agent, number, suffix] = match;
  if (suffix !== void 0 && !(suffix === "manual-comment" && agent === void 0)) return;
  return Number(number) || void 0;
}
function prose(body) {
  let open = null;
  return body.split("\n").map((line) => {
    const fence = FENCE_RE.exec(line.replace(/\r$/, ""));
    if (open === null) {
      if (!fence || fence[1].startsWith("`") && fence[2].includes("`")) return line;
      open = fence[1];
    } else if (fence && fence[1].startsWith(open) && fence[2].trim() === "") {
      open = null;
    }
    return "";
  }).join("\n");
}
function commandLines(body) {
  return prose(body).split("\n").map((line) => line.trim()).filter((line) => {
    const control = CONTROL_RE.exec(line);
    return control !== null && CONTROL_COMMAND_NAMES.includes(control[1]) || COMMAND_RE.test(line) || DISPATCH_RE.test(line);
  });
}
function reportAgent(body) {
  const text2 = prose(body);
  if (QUOTES_TAG.test(body) && !ENDED_TAG.test(text2)) return;
  return AGENT_TAG.exec(text2)?.[1];
}

// cli/board.ts
var TURNS = { needs: "person", running: "agent", open: "none", done: "done" };
function treeNode(repo, node2, parent) {
  const stalled = node2.state === "open" && aggregateState(node2) === "open";
  return {
    repo,
    number: node2.number,
    kind: node2.kind,
    title: node2.title,
    url: nodeUrl(repo, node2),
    parent,
    turn: TURNS[node2.state],
    stall: !stalled ? null : node2.kind === "issue" && node2.agent === null ? "not-started" : "stopped",
    agent: node2.agent,
    updatedAt: new Date(node2.updatedAt).toISOString(),
    children: node2.children.map((child) => treeNode(repo, child, node2.number))
  };
}
async function board(gh, repo) {
  const text2 = await read(gh, [
    "api",
    `repos/${repo}/contents/${DASHBOARD_DATA_PATH}?ref=${DASHBOARD_BRANCH}`,
    "-H",
    "Accept: application/vnd.github.raw+json"
  ]);
  const result = parseDataJson(text2, { repo, fetchedAt: Date.now() });
  if (!result.ok) throw new Failure(result.reason, result.message);
  const { generatedAt, truncated } = JSON.parse(text2);
  return {
    repo,
    generatedAt: typeof generatedAt === "string" ? generatedAt : null,
    truncated: Array.isArray(truncated) ? truncated : [],
    roots: result.snapshot.roots.map((node2) => treeNode(repo, node2, null))
  };
}
var REPOSITORIES = `query($endCursor: String) {
  viewer {
    repositories(first: 100, after: $endCursor, affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER], ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]) {
      pageInfo { hasNextPage endCursor }
      nodes { nameWithOwner ref(qualifiedName: "refs/heads/${DASHBOARD_BRANCH}") { name } }
    }
  }
}`;
async function repositories(gh) {
  const out = await read(gh, [
    "api",
    "graphql",
    "--paginate",
    "-f",
    `query=${REPOSITORIES}`,
    "--jq",
    ".data.viewer.repositories.nodes[] | select(.ref != null) | .nameWithOwner"
  ]);
  return out.split("\n").filter(Boolean);
}
function flatten(node2) {
  const { children, ...item } = node2;
  return [item, ...children.flatMap(flatten)];
}
async function list(gh, only) {
  const names = only ? [only] : await repositories(gh);
  const errors = [];
  const boards = [];
  await Promise.all(
    names.map(async (repo) => {
      try {
        boards.push(await board(gh, repo));
      } catch (error) {
        if (!(error instanceof Failure)) throw error;
        errors.push({ repo, code: error.code, message: error.message });
      }
    })
  );
  boards.sort((a, b) => a.repo.localeCompare(b.repo));
  return {
    repos: boards.map(({ repo, generatedAt, truncated }) => ({ repo, generatedAt, truncated })),
    items: boards.flatMap((b) => b.roots.flatMap(flatten)).filter((item) => item.turn !== "done"),
    errors: errors.sort((a, b) => a.repo.localeCompare(b.repo))
  };
}
var contains = (node2, number) => node2.number === number || node2.children.some((child) => contains(child, number));
async function tree(gh, repo, number) {
  const { generatedAt, roots } = await board(gh, repo);
  const root = roots.find((node2) => contains(node2, number));
  if (!root) throw new Failure("not-found", `${repo}#${number} は data.json にありません（生成: ${generatedAt}）`);
  let report = null;
  for (const comment of (await comments(gh, repo, number)).reverse()) {
    const agent = reportAgent(comment.body);
    if (agent === void 0) continue;
    report = { agent, url: comment.url, createdAt: comment.createdAt, body: comment.body };
    break;
  }
  return { repo, generatedAt, root, report };
}

// cli/send.ts
var BUSY_POLL_MS = 2e4;
var CONFIRM_POLL_MS = 1e4;
var CONFIRM_MS = 3 * 6e4;
var sent = (outcome, rest = {}) => ({
  outcome,
  commentUrl: null,
  runUrl: null,
  notice: null,
  ...rest
});
async function refusal(gh, { repo, number, agent, body }) {
  const extra = commandLines(body);
  if (extra.length > 0) {
    return `本文に別のコマンドとして読まれる行があります: ${extra.join(", ")}。コードの囲みに入れるか、書き換えてください。`;
  }
  const target2 = JSON.parse(await read(gh, ["api", `repos/${repo}/issues/${number}`]));
  if (target2.state !== "open") return `${repo}#${number} は閉じています。`;
  const files = await read(gh, ["api", `repos/${repo}/contents/${AGENT_DEFINITIONS_DIR}`, "--jq", ".[].name"]);
  const agents = files.split("\n").filter((name) => name.endsWith(".md")).map((name) => name.slice(0, -3));
  if (!agents.includes(agent)) return `${repo} に agent '${agent}' はありません。使える名前: ${agents.join(", ")}`;
}
async function liveRun({ gh, now }, repo, number) {
  for (const workflow of TURN_WORKFLOWS) {
    const runs = JSON.parse(
      await read(gh, [
        "run",
        "list",
        "--repo",
        repo,
        "--workflow",
        workflow,
        "--limit",
        "50",
        "--json",
        "databaseId,displayTitle,status,createdAt,url"
      ])
    );
    for (const run2 of runs) {
      if (run2.status === RUN_FINISHED_STATUS || runNumber(run2.displayTitle) !== number) continue;
      if (run2.status === "queued" && now() - Date.parse(run2.createdAt) >= QUEUED_ALERT_MINUTES * 6e4) {
        const jobs = await read(gh, ["api", `repos/${repo}/actions/runs/${run2.databaseId}/jobs`, "--jq", ".total_count"]);
        if (Number(jobs) === 0) continue;
      }
      return run2.url;
    }
  }
}
async function fate(gh, repo, number, posted) {
  const later = (await comments(gh, repo, number, posted.createdAt)).filter((c) => c.byBot && c.id !== posted.id);
  for (const comment of later) {
    const took = TOOK_TAG.exec(comment.body);
    if (took && Number(took[2]) === posted.id) {
      return sent("started", { commentUrl: posted.url, runUrl: `https://github.com/${repo}/actions/runs/${took[3]}` });
    }
  }
  const own = await gh(["api", `repos/${repo}/issues/comments/${posted.id}`]);
  if (own.code === 0 || !own.stderr.includes("HTTP 404")) return;
  const notice = later.find((c) => Number(QUOTES_TAG.exec(c.body)?.[1]) === posted.id);
  return sent("removed", { commentUrl: posted.url, notice: notice?.body ?? null });
}
async function confirm({ gh, now, sleep: sleep2 }, repo, number, posted) {
  const deadline = now() + CONFIRM_MS;
  let last;
  let error = null;
  for (; ; ) {
    try {
      last = await fate(gh, repo, number, posted);
    } catch (e) {
      if (!(e instanceof Failure)) throw e;
      error = e.message;
    }
    if (last && (last.outcome === "started" || last.notice !== null)) return last;
    if (now() >= deadline) return last ?? sent("unconfirmed", { commentUrl: posted.url, notice: error });
    await sleep2(CONFIRM_POLL_MS);
  }
}
async function send(world2, request) {
  const { gh, now, sleep: sleep2, log } = world2;
  const { repo, number, agent, body } = request;
  const reason = await refusal(gh, request);
  if (reason !== void 0) return sent("invalid", { notice: reason });
  const deadline = now() + request.waitMinutes * 6e4;
  for (let running = await liveRun(world2, repo, number); running; running = await liveRun(world2, repo, number)) {
    if (now() >= deadline) return sent("busy", { runUrl: running });
    log(`run が終わるのを待っています: ${running}`);
    await sleep2(BUSY_POLL_MS);
  }
  const text2 = body.trim() === "" ? `/${agent}` : `/${agent}
${body}`;
  const posted = toComment(
    JSON.parse(
      await read(gh, ["api", `repos/${repo}/issues/${number}/comments`, "--input", "-"], JSON.stringify({ body: text2 }))
    )
  );
  if (posted.byBot) {
    return sent("invalid", {
      commentUrl: posted.url,
      notice: "gh が bot のトークンで認証されています。atomaton は bot のコメントをコマンドとして扱いません。人のアカウントで gh にログインしてください。"
    });
  }
  log(`投稿しました。開始を確かめています: ${posted.url}`);
  return confirm(world2, repo, number, posted);
}

// cli/run.ts
var USAGE = `使い方:
  atomaton-hub list [--repo owner/name]
  atomaton-hub tree <owner/name#番号>
  atomaton-hub send <owner/name#番号> <agent> (--body 文 | --body-file パス|-) [--wait 分]
  atomaton-hub --help`;
function target(text2) {
  const match = /^([\w.-]+\/[\w.-]+)#([1-9]\d*)$/.exec(text2 ?? "");
  if (!match) throw new Failure("usage", `対象は owner/name#番号 で指定します。
${USAGE}`);
  return { repo: match[1], number: Number(match[2]) };
}
function parse(argv) {
  try {
    return parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        repo: { type: "string" },
        body: { type: "string" },
        "body-file": { type: "string" },
        wait: { type: "string" },
        help: { type: "boolean", short: "h" }
      }
    });
  } catch (error) {
    throw new Failure("usage", `${error.message}
${USAGE}`);
  }
}
async function dispatch(argv, world2, stdin) {
  const { values, positionals } = parse(argv);
  if (values.help) return { code: 0, output: { usage: USAGE } };
  const [command, where, agent] = positionals;
  if (command === "list") {
    const output2 = await list(world2.gh, values.repo);
    return { code: output2.repos.length === 0 && output2.errors.length > 0 ? 1 : 0, output: output2 };
  }
  if (command === "tree") {
    const { repo, number } = target(where);
    return { code: 0, output: await tree(world2.gh, repo, number) };
  }
  if (command === "send") {
    const { repo, number } = target(where);
    const file = values["body-file"];
    const waitMinutes = Number(values.wait ?? 30);
    if (!agent || values.body === void 0 === (file === void 0) || !(waitMinutes >= 0)) {
      throw new Failure("usage", USAGE);
    }
    const body = values.body ?? (file === "-" ? await stdin() : await readFile(file, "utf8"));
    const output2 = await send(world2, { repo, number, agent, body, waitMinutes });
    return { code: output2.outcome === "started" ? 0 : 1, output: output2 };
  }
  throw new Failure("usage", USAGE);
}
async function run(argv, world2, stdin) {
  try {
    return await dispatch(argv, world2, stdin);
  } catch (error) {
    const code2 = error instanceof Failure ? error.code : "internal";
    return { code: 1, output: { error: { code: code2, message: error.message } } };
  }
}

// cli/main.ts
var world = { gh: spawnGh, now: Date.now, sleep: (ms) => sleep(ms), log: (message) => console.error(message) };
var { code, output } = await run(process.argv.slice(2), world, () => text(process.stdin));
process.stdout.write(`${JSON.stringify(output)}
`);
process.exitCode = code;

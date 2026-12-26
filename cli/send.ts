/**
 * `send`。ガード（走行中のコメントを消す）の判定は真似ず、run が終わるのを待って投稿し、
 * スレッドに付く印で結果を確かめる。
 */
import { comments, Failure, read, toComment, type Comment, type Gh } from "./github";
import {
  AGENT_DEFINITIONS_DIR,
  commandLines,
  QUEUED_ALERT_MINUTES,
  QUOTES_TAG,
  RUN_FINISHED_STATUS,
  runNumber,
  TOOK_TAG,
  TURN_WORKFLOWS,
} from "./protocol";

export interface World {
  gh: Gh;
  now: () => number;
  sleep: (ms: number) => Promise<void>;
  /** 途中経過。標準出力の JSON には混ぜない。 */
  log: (message: string) => void;
}

export interface Request {
  repo: string;
  number: number;
  agent: string;
  body: string;
  waitMinutes: number;
}

export interface Sent {
  outcome: "started" | "removed" | "busy" | "unconfirmed" | "invalid";
  commentUrl: string | null;
  runUrl: string | null;
  notice: string | null;
}

const BUSY_POLL_MS = 20_000;
const CONFIRM_POLL_MS = 10_000;
const CONFIRM_MS = 3 * 60_000;

const sent = (outcome: Sent["outcome"], rest: Partial<Sent> = {}): Sent => ({
  outcome,
  commentUrl: null,
  runUrl: null,
  notice: null,
  ...rest,
});

async function refusal(gh: Gh, { repo, number, agent, body }: Request): Promise<string | undefined> {
  const extra = commandLines(body);
  if (extra.length > 0) {
    return `本文に別のコマンドとして読まれる行があります: ${extra.join(", ")}。コードの囲みに入れるか、書き換えてください。`;
  }
  const target = JSON.parse(await read(gh, ["api", `repos/${repo}/issues/${number}`]));
  if (target.state !== "open") return `${repo}#${number} は閉じています。`;
  const files = await read(gh, ["api", `repos/${repo}/contents/${AGENT_DEFINITIONS_DIR}`, "--jq", ".[].name"]);
  const agents = files.split("\n").filter((name) => name.endsWith(".md")).map((name) => name.slice(0, -3));
  if (!agents.includes(agent)) return `${repo} に agent '${agent}' はありません。使える名前: ${agents.join(", ")}`;
}

/** この番号で走っている run の URL。無ければ undefined。 */
async function liveRun({ gh, now }: World, repo: string, number: number): Promise<string | undefined> {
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
        "databaseId,displayTitle,status,createdAt,url",
      ]),
    );
    for (const run of runs) {
      if (run.status === RUN_FINISHED_STATUS || runNumber(run.displayTitle) !== number) continue;
      if (run.status === "queued" && now() - Date.parse(run.createdAt) >= QUEUED_ALERT_MINUTES * 60_000) {
        const jobs = await read(gh, ["api", `repos/${repo}/actions/runs/${run.databaseId}/jobs`, "--jq", ".total_count"]);
        if (Number(jobs) === 0) continue;
      }
      return run.url;
    }
  }
}

/** 投稿したコメントがどうなったか。まだ分からなければ undefined。 */
async function fate(gh: Gh, repo: string, number: number, posted: Comment): Promise<Sent | undefined> {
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

async function confirm({ gh, now, sleep }: World, repo: string, number: number, posted: Comment): Promise<Sent> {
  const deadline = now() + CONFIRM_MS;
  let last: Sent | undefined;
  let error: string | null = null;
  for (;;) {
    try {
      last = await fate(gh, repo, number, posted);
    } catch (e) {
      // 投稿は済んでいる。ここで失敗を返すと呼び手が送り直すので、確認を続ける。
      if (!(e instanceof Failure)) throw e;
      error = e.message;
    }
    // 通知文は削除より少し遅れて付くので、removed は通知文が揃うまで待つ。
    if (last && (last.outcome === "started" || last.notice !== null)) return last;
    if (now() >= deadline) return last ?? sent("unconfirmed", { commentUrl: posted.url, notice: error });
    await sleep(CONFIRM_POLL_MS);
  }
}

export async function send(world: World, request: Request): Promise<Sent> {
  const { gh, now, sleep, log } = world;
  const { repo, number, agent, body } = request;
  const reason = await refusal(gh, request);
  if (reason !== undefined) return sent("invalid", { notice: reason });

  const deadline = now() + request.waitMinutes * 60_000;
  for (let running = await liveRun(world, repo, number); running; running = await liveRun(world, repo, number)) {
    if (now() >= deadline) return sent("busy", { runUrl: running });
    log(`run が終わるのを待っています: ${running}`);
    await sleep(BUSY_POLL_MS);
  }

  const text = body.trim() === "" ? `/${agent}` : `/${agent}\n${body}`;
  const posted = toComment(
    JSON.parse(
      await read(gh, ["api", `repos/${repo}/issues/${number}/comments`, "--input", "-"], JSON.stringify({ body: text })),
    ),
  );
  if (posted.byBot) {
    return sent("invalid", {
      commentUrl: posted.url,
      notice: "gh が bot のトークンで認証されています。atomaton は bot のコメントをコマンドとして扱いません。人のアカウントで gh にログインしてください。",
    });
  }
  log(`投稿しました。開始を確かめています: ${posted.url}`);
  return confirm(world, repo, number, posted);
}

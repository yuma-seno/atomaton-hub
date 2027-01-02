/**
 * atomaton 側の決まりに依存する値は、すべてここに置く。
 * protocol.test.ts が `.github/atomaton-runtime/` と `.github/workflows/` の実物と比べるので、
 * 決まりが変わると atomaton の更新 PR でテストが落ちる。
 */

export const DASHBOARD_BRANCH = "atomaton-dashboard";
export const DASHBOARD_DATA_PATH = "data.json";
export const AGENT_DEFINITIONS_DIR = ".github/atomaton/agent-definitions";

export const AGENT_NAME_PATTERN = "[a-z][a-z0-9-]*";
export const COMMAND_RE = new RegExp(`^\\/(${AGENT_NAME_PATTERN})(?:\\s+(.*))?$`);
export const CONTROL_RE = /^!([a-z][a-z0-9_-]*)(?:\s+(.*))?$/;
export const CONTROL_COMMAND_NAMES = ["stop", "resume", "upgrade", "close_with_remove_branch", "freeze", "unfreeze"];
export const DISPATCH_RE = new RegExp(`^<!--\\s*atomaton:dispatch\\s*=\\s*(${AGENT_NAME_PATTERN})\\s*-->`);
export const FENCE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

export const TAG_PREFIX = "atomaton:";
export const TOOK_VALUE = String.raw`(\d+) run=(\d+)(?: head=([0-9a-f]{7,64}))?`;
export const ENDED_VALUE = String.raw`(stopped|limit|done|handoff|launched|waiting|refused) answers=(\d+) run=(\d+)(?: to=(agent|person|subtree))?(?: when=checks@([0-9a-f]{7,64}|unread))?`;

const tag = (key: string, value: string) => new RegExp(`<!--\\s*${TAG_PREFIX}${key}=(${value})\\s*-->`);
export const TOOK_TAG = tag("took", TOOK_VALUE);
export const ENDED_TAG = tag("ended", ENDED_VALUE);
export const AGENT_TAG = tag("agent", AGENT_NAME_PATTERN);
export const QUOTES_TAG = tag("quotes", "\\d+");

export const RUN_TITLE_RE = /^(?:(\S+) on )?#(\d+)(?: \[([a-z-]+)\])?$/;
/** この 4 つのワークフローの run が、ある番号を「走行中」にする。 */
export const TURN_WORKFLOWS = [
  "atomaton-runner.yml",
  "atomaton-entry.yml",
  "atomaton-manual-comment.yml",
  "atomaton-validate-pr.yml",
];
export const RUN_FINISHED_STATUS = "completed";
/** この分数を超えて queued のまま job が無い run は、atomaton も走行中とは数えない。 */
export const QUEUED_ALERT_MINUTES = 15;

/** run の題名が指す Issue・PR の番号。run の題名でなければ undefined。 */
export function runNumber(title: string): number | undefined {
  const match = RUN_TITLE_RE.exec(title.trim());
  if (!match) return;
  const [, agent, number, suffix] = match;
  if (suffix !== undefined && !(suffix === "manual-comment" && agent === undefined)) return;
  return Number(number) || undefined;
}

/**
 * コードの囲みを除いた本文。atomaton はコマンドと印をここからだけ読む。
 * 引用の中や字下げした囲みは除かないので、atomaton より厳しい側に外れる。
 */
export function prose(body: string): string {
  let open: string | null = null;
  return body
    .split("\n")
    .map((line) => {
      const fence = FENCE_RE.exec(line.replace(/\r$/, ""));
      if (open === null) {
        if (!fence || (fence[1].startsWith("`") && fence[2].includes("`"))) return line;
        open = fence[1];
      } else if (fence && fence[1].startsWith(open) && fence[2].trim() === "") {
        open = null;
      }
      return "";
    })
    .join("\n");
}

/** atomaton がコマンドとして読む行。 */
export function commandLines(body: string): string[] {
  return prose(body)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => {
      const control = CONTROL_RE.exec(line);
      return (control !== null && CONTROL_COMMAND_NAMES.includes(control[1])) || COMMAND_RE.test(line) || DISPATCH_RE.test(line);
    });
}

/** エージェントの報告なら、その名前。他人の報告を引用しただけのコメントは数えない。 */
export function reportAgent(body: string): string | undefined {
  const text = prose(body);
  if (QUOTES_TAG.test(body) && !ENDED_TAG.test(text)) return;
  return AGENT_TAG.exec(text)?.[1];
}

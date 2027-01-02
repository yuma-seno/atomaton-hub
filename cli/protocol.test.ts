/** protocol.ts の値を、この hub に入っている atomaton の実物と比べる。 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as protocol from "./protocol";

const file = (path: string) => readFileSync(new URL(`../.github/${path}`, import.meta.url), "utf8");
const script = (name: string) => file(`atomaton-runtime/scripts/${name}.ts`);

describe("コマンドの形と印", () => {
  const guard = script("guard-comment-during-run");

  it.each([
    `var AGENT_NAME_PATTERN = "${protocol.AGENT_NAME_PATTERN}";`,
    "var COMMAND_RE = new RegExp(`^\\\\/(${AGENT_NAME_PATTERN})(?:\\\\s+(.*))?$`);",
    "var DISPATCH_RE = new RegExp(`^<!--\\\\s*atomaton:dispatch\\\\s*=\\\\s*(${AGENT_NAME_PATTERN})\\\\s*-->`);",
    `var CONTROL_RE = ${protocol.CONTROL_RE};`,
    `var CONTROL_COMMAND_NAMES = ["${protocol.CONTROL_COMMAND_NAMES.join('", "')}"];`,
    `var FENCE = ${protocol.FENCE_RE};`,
    "var TAG_PREFIX = `" + protocol.TAG_PREFIX + "`;",
    `makeCompoundTag("took", String.raw\`${protocol.TOOK_VALUE}\``,
    `makeCompoundTag("ended", String.raw\`${protocol.ENDED_VALUE}\``,
    `var AGENT_TAG = stringTag("agent", AGENT_NAME_PATTERN);`,
    `var QUOTES_TAG = numericTag("quotes");`,
    `const match = ${protocol.RUN_TITLE_RE}.exec(`,
    `var QUEUED_ALERT_MINUTES = ${protocol.QUEUED_ALERT_MINUTES};`,
    `var FINISHED_STATUS = "${protocol.RUN_FINISHED_STATUS}";`,
  ])("%s", (declaration) => {
    expect(guard).toContain(declaration);
  });

  it("走行中を決めるワークフローが同じ", () => {
    const value = (name: string) => new RegExp(`var ${name} = (?:dispatchableWorkflow\\()?"([^"]+)"`).exec(guard)![1];
    const body = /var WORKFLOWS = \{([\s\S]*?)\};/.exec(guard)![1];
    const workflows = [...body.matchAll(/^\s*(?:\[(\w+)\]|"([^"]+)"): /gm)].map(([, name, literal]) =>
      literal ?? value(name),
    );
    expect(workflows.sort()).toEqual([...protocol.TURN_WORKFLOWS].sort());
  });

  it.each(protocol.TURN_WORKFLOWS)("%s の run の題名から番号が読める", (workflow) => {
    const title = /^run-name: '(.*)'$/m.exec(file(`workflows/${workflow}`))![1];
    const filled = title.replace("${{ inputs.agent }}", "engineer").replace(/\$\{\{[^}]*number \}\}/, "12");
    expect(protocol.runNumber(filled)).toBe(12);
  });
});

describe("置き場所", () => {
  it("ダッシュボードのブランチとファイル名が同じ", () => {
    const dashboard = script("write-issue-tree-dashboard");
    expect(dashboard).toContain(`var DASHBOARD_BRANCH = "${protocol.DASHBOARD_BRANCH}";`);
    expect(dashboard).toContain(`var DASHBOARD_DATA_PATH = "${protocol.DASHBOARD_DATA_PATH}";`);
  });

  it("agent の定義の場所が同じ", () => {
    expect(script("guard-comment-during-run")).toContain("var AGENT_DEFINITIONS_DIR = `${USER_ROOT}/agent-definitions`;");
    expect(protocol.AGENT_DEFINITIONS_DIR).toBe(".github/atomaton/agent-definitions");
  });
});

describe("本文の読み方", () => {
  it("コードの囲みの中は、コマンドにも印にも数えない", () => {
    expect(protocol.commandLines("説明\n```\n/engineer\n!stop\n```\n")).toEqual([]);
    expect(protocol.reportAgent("~~~\n<!-- atomaton:agent=engineer -->\n~~~")).toBeUndefined();
  });

  it("コマンドとして読まれる行を返し、パスは数えない", () => {
    expect(protocol.commandLines("/tmp/x を見る\n /architect \n!stop\n!important\n/engineer recover")).toEqual([
      "/architect",
      "!stop",
      "/engineer recover",
    ]);
  });
});

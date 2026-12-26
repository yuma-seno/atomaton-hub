/** コマンドを呼び手と同じ形で呼ぶ。差し替えるのは gh と時計だけ。 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { GhResult } from "./github";
import { run } from "./run";

const data = readFileSync(new URL("../src/model/fixtures/data.json", import.meta.url), "utf8");

const ok = (value: unknown): GhResult => ({ code: 0, stdout: typeof value === "string" ? value : JSON.stringify(value), stderr: "" });
const notFound: GhResult = { code: 1, stdout: "", stderr: "gh: Not Found (HTTP 404)" };
const lines = (values: unknown[]) => values.map((v) => JSON.stringify(v)).join("\n");
const comment = (id: number, body: string, type = "Bot") => ({
  id,
  body,
  html_url: `https://github.com/acme/widgets/issues/2#issuecomment-${id}`,
  created_at: "2026-12-26T00:00:00Z",
  user: { type },
});

async function call(argv: string[], answer: (path: string, args: string[], input?: string) => GhResult, stdin = "") {
  let clock = Date.parse("2026-12-26T00:00:00Z");
  return (await run(
    argv,
    {
      gh: async (args, input) => answer(args[1], args, input),
      now: () => clock,
      sleep: async (ms) => void (clock += ms),
      log: () => {},
    },
    async () => stdin,
  )) as { code: number; output: any };
}

describe("list", () => {
  const repos = (path: string) => {
    if (path === "graphql") return ok("acme/widgets\nacme/old\n");
    if (path.startsWith("repos/acme/old/")) return ok({ schemaVersion: 1 });
    return ok(data);
  };

  it("開いているものだけを、番と親を付けて返し、読めないリポジトリは errors に載せる", async () => {
    const { code, output } = await call(["list"], repos);
    expect(code).toBe(0);
    expect(output.repos).toEqual([{ repo: "acme/widgets", generatedAt: "2026-12-15T12:00:00.000Z", truncated: [] }]);
    expect(output.errors).toMatchObject([{ repo: "acme/old", code: "unsupported-version" }]);
    const byNumber = Object.fromEntries(output.items.map((item: any) => [item.number, item]));
    expect(byNumber[30]).toBeUndefined();
    expect(byNumber[2]).toMatchObject({ kind: "issue", parent: 1, turn: "person", stall: null, agent: "architect" });
    expect(byNumber[20]).toMatchObject({ kind: "pr", parent: 2, url: "https://github.com/acme/widgets/pull/20" });
    expect(byNumber[3]).toMatchObject({ turn: "agent", stall: null });
    // 自分は誰の番でもないが、配下に番がある。
    expect(byNumber[1]).toMatchObject({ turn: "none", stall: null });
  });

  it.each([
    [undefined, "not-started"],
    ["engineer", "stopped"],
  ])("誰の番でもなく配下にも番が無い Issue（agent: %s）は %s", async (agent, stall) => {
    const issue = { number: 5, title: "t", state: "open", updatedAt: "2026-12-01T00:00:00Z", commenters: [], agent, prs: [], children: [] };
    const { output } = await call(["list", "--repo", "acme/widgets"], () =>
      ok({ schemaVersion: 2, generatedAt: "2026-12-01T00:00:00Z", truncated: [], issues: [issue], unlinkedPrs: [] }),
    );
    expect(output.items).toMatchObject([{ number: 5, turn: "none", stall }]);
  });

  it("指定した 1 つが読めなければ 1 で終わる", async () => {
    const { code, output } = await call(["list", "--repo", "acme/none"], () => notFound);
    expect(code).toBe(1);
    expect(output.errors).toMatchObject([{ repo: "acme/none", code: "not-found" }]);
  });
});

describe("tree", () => {
  it("最上位からの木と、指定した番号の最後の報告を返す", async () => {
    const thread = [
      comment(1, "<!-- atomaton:agent=architect -->\n古い報告"),
      comment(2, "<!-- atomaton:agent=engineer -->\n最後の報告"),
      comment(3, "<!-- atomaton:quotes=9 -->\n<!-- atomaton:agent=reviewer -->\n引用"),
      comment(4, "人のコメント", "User"),
    ];
    const { code, output } = await call(["tree", "acme/widgets#2"], (path) =>
      path.includes("/comments") ? ok(lines(thread)) : ok(data),
    );
    expect(code).toBe(0);
    expect(output.root.number).toBe(1);
    expect(output.root.children.map((c: any) => c.number)).toContain(2);
    expect(output.report).toMatchObject({ agent: "engineer", body: "<!-- atomaton:agent=engineer -->\n最後の報告" });
  });

  it("data.json に無い番号は not-found", async () => {
    const { code, output } = await call(["tree", "acme/widgets#999"], () => ok(data));
    expect(code).toBe(1);
    expect(output.error.code).toBe("not-found");
  });
});

describe("使い方の表示", () => {
  it.each([[["--help"]], [["-h"]], [["send", "--help"]]])("%j は、GitHub を呼ばずに使い方を返して 0 で終わる", async (argv) => {
    const { code, output } = await call(argv, () => {
      throw new Error("gh は呼ばない");
    });
    expect(code).toBe(0);
    expect(output).toEqual({ usage: expect.stringContaining("atomaton-hub list") });
  });
});

/** 1 本の Issue を持つ GitHub の代わり。 */
function github(options: {
  state?: string;
  runs?: (call: number) => unknown[];
  author?: string;
  later?: unknown[];
  deleted?: boolean;
}) {
  const posted: string[] = [];
  let listings = 0;
  const answer = (path: string, args: string[], input?: string): GhResult => {
    if (args[0] === "run") {
      const runner = args.includes("atomaton-runner.yml");
      return ok(runner ? (options.runs?.(listings++) ?? []) : []);
    }
    if (path === "repos/acme/widgets/issues/2") return ok({ state: options.state ?? "open" });
    if (path.includes("/agent-definitions")) return ok("engineer.md\narchitect.md\n");
    if (path.endsWith("/comments") && input) {
      posted.push(JSON.parse(input).body);
      return ok(comment(100, posted[0], options.author ?? "User"));
    }
    if (path === "repos/acme/widgets/issues/comments/100") return options.deleted ? notFound : ok({});
    if (path.includes("/issues/2/comments?since=")) return ok(lines(options.later ?? []));
    throw new Error(`想定していない呼び出し: ${args.join(" ")}`);
  };
  return { answer, posted };
}

const running = { databaseId: 7, displayTitle: "engineer on #2", status: "in_progress", createdAt: "2026-12-26T00:00:00Z", url: "https://run/7" };
const send = ["send", "acme/widgets#2", "engineer", "--body", "直してください"];

describe("send", () => {
  const took = comment(101, "<!-- atomaton:took=100 run=555 -->\nAtomaton: claimed this turn.");

  it("run が終わるのを待ち、1 行目にコマンドを置いて投稿し、印が付けば started", async () => {
    const hub = github({ runs: (n) => (n < 2 ? [running] : [{ ...running, status: "completed" }]), later: [took] });
    const { code, output } = await call(send, hub.answer);
    expect(hub.posted).toEqual(["/engineer\n直してください"]);
    expect(code).toBe(0);
    expect(output).toEqual({
      outcome: "started",
      commentUrl: "https://github.com/acme/widgets/issues/2#issuecomment-100",
      runUrl: "https://github.com/acme/widgets/actions/runs/555",
      notice: null,
    });
  });

  it("--body-file - は標準入力を本文にする", async () => {
    const hub = github({ later: [took] });
    await call(["send", "acme/widgets#2", "engineer", "--body-file", "-"], hub.answer, "標準入力の指示");
    expect(hub.posted).toEqual(["/engineer\n標準入力の指示"]);
  });

  it("コメントが消えていれば removed とし、通知文を返す", async () => {
    const notice = "<!-- atomaton:quotes=100 -->\nYour comment was removed because ...";
    const { code, output } = await call(send, github({ deleted: true, later: [comment(102, notice)] }).answer);
    expect(code).toBe(1);
    expect(output).toMatchObject({ outcome: "removed", notice });
  });

  it("待っても run が終わらなければ、送らずに busy", async () => {
    const hub = github({ runs: () => [running] });
    const { code, output } = await call([...send, "--wait", "1"], hub.answer);
    expect(code).toBe(1);
    expect(output).toMatchObject({ outcome: "busy", runUrl: "https://run/7" });
    expect(hub.posted).toEqual([]);
  });

  it("印も削除も無ければ unconfirmed とし、送り直さない", async () => {
    const other = comment(101, "<!-- atomaton:took=99 run=1 -->");
    const forged = comment(102, "<!-- atomaton:took=100 run=1 -->", "User");
    const hub = github({ later: [other, forged] });
    const { code, output } = await call(send, hub.answer);
    expect(code).toBe(1);
    expect(output.outcome).toBe("unconfirmed");
    expect(hub.posted).toHaveLength(1);
  });

  it.each([
    ["閉じた対象", { state: "closed" }, send],
    ["無い agent", {}, ["send", "acme/widgets#2", "nobody", "--body", "x"]],
    ["本文に別のコマンド", {}, ["send", "acme/widgets#2", "engineer", "--body", "先に\n!stop"]],
  ])("%s は、送らずに invalid", async (_name, options, argv) => {
    const hub = github(options);
    const { code, output } = await call(argv, hub.answer);
    expect(code).toBe(1);
    expect(output.outcome).toBe("invalid");
    expect(hub.posted).toEqual([]);
  });

  it("gh が bot のトークンなら、理由を付けて invalid", async () => {
    const { output } = await call(send, github({ author: "Bot" }).answer);
    expect(output).toMatchObject({ outcome: "invalid", notice: expect.stringContaining("bot") });
  });
});

/** 引数を読んでコマンドを呼び、標準出力に出す JSON と終了コードを決める。 */
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { list, tree } from "./board";
import { Failure } from "./github";
import { send, type World } from "./send";

const USAGE = `使い方:
  atomaton-hub list [--repo owner/name]
  atomaton-hub tree <owner/name#番号>
  atomaton-hub send <owner/name#番号> <agent> (--body 文 | --body-file パス|-) [--wait 分]
  atomaton-hub --help`;

export interface Result {
  code: number;
  output: unknown;
}

function target(text: string | undefined): { repo: string; number: number } {
  const match = /^([\w.-]+\/[\w.-]+)#([1-9]\d*)$/.exec(text ?? "");
  if (!match) throw new Failure("usage", `対象は owner/name#番号 で指定します。\n${USAGE}`);
  return { repo: match[1], number: Number(match[2]) };
}

function parse(argv: string[]) {
  try {
    return parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        repo: { type: "string" },
        body: { type: "string" },
        "body-file": { type: "string" },
        wait: { type: "string" },
        help: { type: "boolean", short: "h" },
      },
    });
  } catch (error) {
    throw new Failure("usage", `${(error as Error).message}\n${USAGE}`);
  }
}

async function dispatch(argv: string[], world: World, stdin: () => Promise<string>): Promise<Result> {
  const { values, positionals } = parse(argv);
  if (values.help) return { code: 0, output: { usage: USAGE } };
  const [command, where, agent] = positionals;
  if (command === "list") {
    const output = await list(world.gh, values.repo);
    return { code: output.repos.length === 0 && output.errors.length > 0 ? 1 : 0, output };
  }
  if (command === "tree") {
    const { repo, number } = target(where);
    return { code: 0, output: await tree(world.gh, repo, number) };
  }
  if (command === "send") {
    const { repo, number } = target(where);
    const file = values["body-file"];
    const waitMinutes = Number(values.wait ?? 30);
    if (!agent || (values.body === undefined) === (file === undefined) || !(waitMinutes >= 0)) {
      throw new Failure("usage", USAGE);
    }
    const body = values.body ?? (file === "-" ? await stdin() : await readFile(file!, "utf8"));
    const output = await send(world, { repo, number, agent, body, waitMinutes });
    return { code: output.outcome === "started" ? 0 : 1, output };
  }
  throw new Failure("usage", USAGE);
}

export async function run(argv: string[], world: World, stdin: () => Promise<string>): Promise<Result> {
  try {
    return await dispatch(argv, world, stdin);
  } catch (error) {
    const code = error instanceof Failure ? error.code : "internal";
    return { code: 1, output: { error: { code, message: (error as Error).message } } };
  }
}

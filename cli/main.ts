import { text } from "node:stream/consumers";
import { setTimeout as sleep } from "node:timers/promises";
import { spawnGh } from "./github";
import { run } from "./run";

const world = { gh: spawnGh, now: Date.now, sleep: (ms: number) => sleep(ms), log: (message: string) => console.error(message) };
const { code, output } = await run(process.argv.slice(2), world, () => text(process.stdin));
process.stdout.write(`${JSON.stringify(output)}\n`);
// process.exit はパイプへの出力を途中で切ることがある。
process.exitCode = code;

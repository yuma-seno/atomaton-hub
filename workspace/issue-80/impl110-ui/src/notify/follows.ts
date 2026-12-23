// ツリーのフォロー。root_key は根 Issue の "owner/repo#番号"。

import { workerFetch } from "../auth";
import { sendJson } from "./send";

export async function loadFollows(): Promise<ReadonlySet<string>> {
  const res = await workerFetch("/follows", { cache: "no-store" });
  if (!res.ok) throw new Error(`GET /follows failed: ${res.status}`);
  const { follows } = (await res.json()) as { follows: { root_key: string }[] };
  return new Set(follows.map((f) => f.root_key));
}

export const setFollow = (rootKey: string, follow: boolean) => sendJson(follow ? "PUT" : "DELETE", "/follows", { root_key: rootKey });

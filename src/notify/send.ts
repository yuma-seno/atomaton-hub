import { workerFetch } from "../auth";

/** Worker の書き込み API。2xx 以外は投げる。 */
export async function sendJson(method: "POST" | "PUT" | "DELETE", path: string, body: unknown): Promise<void> {
  const res = await workerFetch(path, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`${method} ${path} failed: ${res.status}`);
}

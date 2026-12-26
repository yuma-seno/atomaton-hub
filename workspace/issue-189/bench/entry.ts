import worker from "/home/runner/work/atomaton-hub/atomaton-hub/worker/index";
import { pack } from "/home/runner/work/atomaton-hub/atomaton-hub/worker/stored_data";
import { largeDataJson } from "/home/runner/work/atomaton-hub/atomaton-hub/worker/fixtures/data";
export { Signals } from "/home/runner/work/atomaton-hub/atomaton-hub/worker/index";
export default {
  async fetch(request: Request, env: any, ctx: any) {
    const url = new URL(request.url);
    const text = largeDataJson(6_500_000);
    if (url.pathname === "/__original") return new Response(text);
    if (url.pathname === "/__seed") {
      const { sql } = (await request.json()) as { sql: string[] };
      for (const s of sql) await env.DB.prepare(s).run();
      await env.DB.prepare("INSERT INTO repos (installation_id, repo_id, full_name, data, checked_at) VALUES (1, 1, 'o/a', ?, 0)")
        .bind(await pack(new TextEncoder().encode(text).buffer)).run();
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ghu_x"))), (b) => b.toString(16).padStart(2, "0")).join("");
      await env.DB.prepare("INSERT INTO access_cache VALUES (?, '[[1,1]]', ?)").bind(hash, Date.now() + 600000).run();
      return new Response("ok");
    }
    return worker.fetch!(request as any, env, ctx);
  },
};

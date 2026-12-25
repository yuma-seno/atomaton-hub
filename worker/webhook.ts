// GitHub App の Webhook。知らせは取り直すきっかけにだけ使い、内容は GitHub から読み直し、そのまま通知まで共通経路で進める。
// 取りこぼしと、ここで扱わないアンインストールやリポジトリの除外は、Cron の同期が反映する。
import { runAndNotify } from "./notify";
import { syncRepos, type RepoRef, type SyncEnv } from "./sync";
import type { PushEnv } from "./webpush";

export interface WebhookEnv extends SyncEnv, Partial<PushEnv> {
  GITHUB_WEBHOOK_SECRET?: string; // secret。GitHub App の Webhook secret
}

const DASHBOARD_REF = "refs/heads/atomaton-dashboard";

/** 比較は crypto.subtle.verify に任せる（定数時間）。合言葉が未設定なら、すべて拒む。 */
async function signed(secret: string | undefined, header: string | null, body: ArrayBuffer): Promise<boolean> {
  const hex = /^sha256=([0-9a-f]{64})$/.exec(header ?? "")?.[1];
  if (!secret || hex === undefined) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "verify",
  ]);
  const signature = Uint8Array.from(hex.match(/../g)!, (byte) => parseInt(byte, 16));
  return crypto.subtle.verify("HMAC", key, signature, body);
}

interface Payload {
  action?: string;
  ref?: string;
  installation?: { id?: number };
  repository?: RepoRef;
  repositories?: RepoRef[];
  repositories_added?: RepoRef[];
}

/** この知らせで取り直すリポジトリ。 */
function targets(event: string | null, payload: Payload): RepoRef[] {
  if (event === "push") return payload.ref === DASHBOARD_REF && payload.repository ? [payload.repository] : [];
  if (event === "installation") return payload.action === "created" ? (payload.repositories ?? []) : [];
  if (event === "installation_repositories") return payload.repositories_added ?? [];
  return [];
}

export async function webhook(request: Request, env: WebhookEnv, ctx: ExecutionContext): Promise<Response> {
  const body = await request.arrayBuffer();
  if (!(await signed(env.GITHUB_WEBHOOK_SECRET, request.headers.get("x-hub-signature-256"), body))) {
    return new Response(null, { status: 401 });
  }
  let payload: Payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(body)) as Payload;
  } catch {
    return new Response(null, { status: 400 });
  }
  const installationId = payload.installation?.id;
  const repos = targets(request.headers.get("x-github-event"), payload).map(({ id, full_name }) => ({ id, full_name }));
  // GitHub は 10 秒で打ち切るので、先に応える。
  if (installationId !== undefined && repos.length > 0) {
    ctx.waitUntil(runAndNotify(env, (budget) => syncRepos(env, installationId, repos, budget)));
  }
  return new Response(null, { status: 202 });
}

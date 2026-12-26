// /api/* のみ Worker が受ける（wrangler.jsonc の run_worker_first）。
// 静的アセットと SPA フォールバックは assets に任せる。
//
// 本文・トークン・code・secret はログにもエラー文にも出さない。
// worker/ の console に出すのは通知の失敗件数だけ（notify.ts。テストが監視している）。

const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";

import { SIGNALS_PATH, SIGNALS_PROTOCOL } from "../src/model/signals";
import type { AppConfig } from "../src/model/types";
import { authorize, type VisibleSnapshots } from "./access";
import { GitHubError } from "./github";
import { runAndNotify } from "./notify";
import { PUSH_ROUTES } from "./push_api";
import { connect } from "./signals";
import { sync } from "./sync";
import { webhook, type WebhookEnv } from "./webhook";

export { Signals } from "./signals";

export interface Env extends WebhookEnv {
  GITHUB_APP_SLUG: string;
  GITHUB_CLIENT_SECRET: string; // secret: wrangler secret put
  VAPID_PUBLIC_KEY?: string; // secret: wrangler secret put
}

/** body は JSON の文字列。 */
function raw(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function json(body: unknown, status = 200): Response {
  return raw(JSON.stringify(body), status);
}

function fail(status: number, error: string): Response {
  return json({ error }, status);
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body !== null && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function strings(body: Record<string, unknown>, keys: string[]): Record<string, string> | null {
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = body[k];
    if (typeof v !== "string" || v === "") return null;
    out[k] = v;
  }
  return out;
}

// GitHub が「入力が悪い」と返すもの。それ以外は上流障害として 502 にする。
const CLIENT_ERRORS = new Set([
  "bad_verification_code",
  "bad_refresh_token",
  "incorrect_client_credentials",
  "redirect_uri_mismatch",
  "invalid_grant",
  "invalid_request",
]);

function toEpochMs(now: number, seconds: unknown): number | null {
  return typeof seconds === "number" && Number.isFinite(seconds) ? now + seconds * 1000 : null;
}

async function exchange(env: Env, params: Record<string, string>): Promise<Response> {
  const form = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    client_secret: env.GITHUB_CLIENT_SECRET,
    ...params,
  });
  let data: Record<string, unknown>;
  try {
    const res = await fetch(GITHUB_TOKEN_URL, {
      method: "POST",
      headers: { accept: "application/json", "content-type": "application/x-www-form-urlencoded" },
      body: form,
    });
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    return fail(502, "upstream_error");
  }
  if (data === null || typeof data !== "object") return fail(502, "upstream_error");
  if (typeof data.error === "string") {
    return CLIENT_ERRORS.has(data.error) ? fail(400, "invalid_grant") : fail(502, "upstream_error");
  }
  const now = Date.now();
  const expiresAt = toEpochMs(now, data.expires_in);
  const refreshExpiresAt = toEpochMs(now, data.refresh_token_expires_in);
  if (
    typeof data.access_token !== "string" ||
    typeof data.refresh_token !== "string" ||
    expiresAt === null ||
    refreshExpiresAt === null
  ) {
    return fail(502, "upstream_error");
  }
  return json({
    access_token: data.access_token,
    expires_at: expiresAt,
    refresh_token: data.refresh_token,
    refresh_token_expires_at: refreshExpiresAt,
  });
}

function bearer(request: Request): string | undefined {
  return /^Bearer (\S+)$/i.exec(request.headers.get("authorization") ?? "")?.[1];
}

/** GitHub での確認に失敗したときの応答。 */
function unverified(e: unknown): Response {
  return e instanceof GitHubError && e.status === 401 ? fail(401, "unauthorized") : fail(502, "upstream_error");
}

/** repo があれば本文、無ければ一覧。 */
async function snapshots(request: Request, env: Env, repo: string | undefined): Promise<Response> {
  const token = bearer(request);
  if (token === undefined) return fail(401, "unauthorized");
  let visible: VisibleSnapshots;
  try {
    visible = await authorize(env.DB, token);
  } catch (e) {
    return unverified(e);
  }
  if (repo === undefined) return json({ snapshots: await visible.list(), stale_after_ms: await visible.staleAfterMs() });
  const data = await visible.data(repo);
  if (data === null) return fail(404, "not_found");
  if (typeof data === "string") return raw(data);
  // 展開せずに返す。6 MB の展開は CPU 時間を数十 ms 使う。manual にしないと workerd がもう一度圧縮する。
  return new Response(new Uint8Array(data), {
    encodeBody: "manual",
    headers: { "content-type": "application/json", "content-encoding": "gzip", "cache-control": "no-store" },
  });
}

/** 合図の接続。トークンはサブプロトコルで受ける（src/model/signals.ts）。 */
async function signals(request: Request, env: Env, origin: string): Promise<Response> {
  // WebSocket には同一オリジン制限が無いので、Origin が無いものも拒む。
  if (request.headers.get("origin") !== origin) return fail(403, "forbidden");
  if (request.headers.get("upgrade")?.toLowerCase() !== "websocket") return fail(426, "upgrade_required");
  const [protocol, token] = (request.headers.get("sec-websocket-protocol") ?? "").split(",").map((s) => s.trim());
  if (protocol !== SIGNALS_PROTOCOL || !token) return fail(401, "unauthorized");
  if (!env.SIGNALS) return fail(404, "not_found");
  let viewer: string;
  try {
    ({ viewer } = await authorize(env.DB, token));
  } catch (e) {
    return unverified(e);
  }
  return connect(env.SIGNALS, viewer);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    if (!pathname.startsWith("/api/")) return new Response("Not Found", { status: 404 });
    // GitHub は Origin を付けないので、下の同一オリジンの確認より前に置く。本人確認は署名で行う。
    if (pathname === "/api/webhook" && request.method === "POST") return webhook(request, env, ctx);

    if (pathname === `/api${SIGNALS_PATH}` && request.method === "GET") return signals(request, env, url.origin);

    const isPost = pathname === "/api/token" || pathname === "/api/refresh";
    const repo = /^\/api\/snapshots\/([^/]+\/[^/]+)$/.exec(pathname)?.[1];
    const isSnapshots = pathname === "/api/snapshots" || repo !== undefined;
    const push = PUSH_ROUTES[pathname];
    if (pathname !== "/api/config" && !isPost && !isSnapshots && !push) return fail(404, "not_found");
    const methods = push ? Object.keys(push) : [isPost ? "POST" : "GET"];
    if (!methods.includes(request.method)) {
      return new Response(JSON.stringify({ error: "method_not_allowed" }), {
        status: 405,
        headers: { "content-type": "application/json", allow: methods.join(", ") },
      });
    }

    const origin = request.headers.get("origin");
    if (origin !== null ? origin !== url.origin : request.method !== "GET") return fail(403, "forbidden");

    if (pathname === "/api/config") {
      const config: AppConfig = {
        clientId: env.GITHUB_CLIENT_ID,
        appSlug: env.GITHUB_APP_SLUG,
        vapidPublicKey: env.VAPID_PUBLIC_KEY || null,
      };
      return json(config);
    }

    if (isSnapshots) return snapshots(request, env, repo);

    if (push) {
      const token = bearer(request);
      if (token === undefined) return fail(401, "unauthorized");
      const body = request.method === "GET" ? {} : await readJson(request);
      if (body === null) return fail(400, "invalid_request");
      try {
        const reply = await push[request.method](env.DB, token, body);
        return json(reply.body, reply.status);
      } catch (e) {
        return unverified(e);
      }
    }

    const body = await readJson(request);
    if (body === null) return fail(400, "invalid_request");
    if (pathname === "/api/token") {
      const p = strings(body, ["code", "code_verifier", "redirect_uri"]);
      if (p === null) return fail(400, "invalid_request");
      return exchange(env, p);
    }
    const p = strings(body, ["refresh_token"]);
    if (p === null) return fail(400, "invalid_request");
    return exchange(env, { grant_type: "refresh_token", refresh_token: p.refresh_token });
  },

  async scheduled(_controller: ScheduledController, env: Env): Promise<void> {
    await runAndNotify(env, (budget) => sync(env, budget));
  },
} satisfies ExportedHandler<Env>;

// /api/* のみ Worker が受ける（wrangler.jsonc の run_worker_first）。
// 静的アセットと SPA フォールバックは assets に任せる。
//
// 本文・トークン・code・secret はログにもエラー文にも出さない。
// worker/ に console 呼び出しを足さないこと（テストが監視している）。

const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";

import type { AppConfig } from "../src/model/types";
import { sync, type SyncEnv } from "./sync";

export interface Env extends SyncEnv {
  GITHUB_APP_SLUG: string;
  GITHUB_CLIENT_SECRET: string; // secret: wrangler secret put
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    if (!pathname.startsWith("/api/")) return new Response("Not Found", { status: 404 });

    const isPost = pathname === "/api/token" || pathname === "/api/refresh";
    if (pathname !== "/api/config" && !isPost) return fail(404, "not_found");
    const method = isPost ? "POST" : "GET";
    if (request.method !== method) {
      return new Response(JSON.stringify({ error: "method_not_allowed" }), {
        status: 405,
        headers: { "content-type": "application/json", allow: method },
      });
    }

    const origin = request.headers.get("origin");
    if (origin !== null ? origin !== url.origin : isPost) return fail(403, "forbidden");

    if (pathname === "/api/config") {
      const config: AppConfig = { clientId: env.GITHUB_CLIENT_ID, appSlug: env.GITHUB_APP_SLUG };
      return json(config);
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
    await sync(env);
  },
} satisfies ExportedHandler<Env>;

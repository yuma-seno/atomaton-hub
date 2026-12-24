import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker, { type Env } from "./index";

const env: Env = {
  DB: {} as D1Database,
  GITHUB_CLIENT_ID: "cid",
  GITHUB_APP_SLUG: "my-app",
  GITHUB_CLIENT_SECRET: "s3cret-value",
};
const ORIGIN = "https://hub.example.com";
const NOW = 1_700_000_000_000;

const call = (path: string, init: RequestInit & { origin?: string | null } = {}) => {
  const { origin = ORIGIN, ...rest } = init;
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (origin !== null) headers.origin = origin;
  return worker.fetch(new Request(ORIGIN + path, { ...rest, headers }), env, {} as ExecutionContext);
};
const post = (path: string, body: unknown, origin: string | null = ORIGIN) =>
  call(path, { method: "POST", body: JSON.stringify(body), origin });

const ghOk = {
  access_token: "gho_ACCESS",
  expires_in: 28800,
  refresh_token: "ghr_REFRESH",
  refresh_token_expires_in: 15811200,
};
const tokenBody = { code: "the-code", code_verifier: "the-verifier", redirect_uri: "https://hub.example.com/cb" };

let fetchMock: ReturnType<typeof vi.fn>;
let consoleSpies: ReturnType<typeof vi.spyOn>[];

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  fetchMock = vi.fn(async () => Response.json(ghOk));
  vi.stubGlobal("fetch", fetchMock);
  consoleSpies = (["log", "info", "warn", "error", "debug"] as const).map((m) =>
    vi.spyOn(console, m).mockImplementation(() => {}),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const sentToGitHub = () => new URLSearchParams(String(fetchMock.mock.calls[0][1].body));

describe("/api/config", () => {
  it("returns clientId and appSlug", async () => {
    const res = await call("/api/config");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ clientId: "cid", appSlug: "my-app", vapidPublicKey: null });
    expect(await (await call("/api/config", { origin: null })).json()).toEqual({
      clientId: "cid",
      appSlug: "my-app",
      vapidPublicKey: null,
    });
  });
  it("rejects a foreign Origin with 403", async () => {
    expect((await call("/api/config", { origin: "https://evil.example" })).status).toBe(403);
  });
});

describe("/api/token", () => {
  it("exchanges the code and returns absolute times", async () => {
    const res = await post("/api/token", tokenBody);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      access_token: "gho_ACCESS",
      expires_at: NOW + 28800_000,
      refresh_token: "ghr_REFRESH",
      refresh_token_expires_at: NOW + 15811200_000,
    });
    expect(fetchMock.mock.calls[0][0]).toBe("https://github.com/login/oauth/access_token");
    const sent = sentToGitHub();
    expect(Object.fromEntries(sent)).toEqual({
      client_id: "cid",
      client_secret: "s3cret-value",
      code: "the-code",
      code_verifier: "the-verifier",
      redirect_uri: "https://hub.example.com/cb",
    });
  });
  it("rejects missing fields with 400 without calling GitHub", async () => {
    expect((await post("/api/token", { code: "x" })).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("/api/refresh", () => {
  it("refreshes with grant_type=refresh_token", async () => {
    const res = await post("/api/refresh", { refresh_token: "ghr_OLD" });
    expect(res.status).toBe(200);
    expect(((await res.json()) as { access_token: string }).access_token).toBe("gho_ACCESS");
    const sent = Object.fromEntries(sentToGitHub());
    expect(sent).toEqual({
      client_id: "cid",
      client_secret: "s3cret-value",
      grant_type: "refresh_token",
      refresh_token: "ghr_OLD",
    });
  });
});

describe("GitHub errors", () => {
  it("maps a client-side error to a fixed 400 without echoing input", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ error: "bad_verification_code", error_description: "the-code is bad" }),
    );
    const res = await post("/api/token", tokenBody);
    expect(res.status).toBe(400);
    const text = await res.text();
    expect(JSON.parse(text)).toEqual({ error: "invalid_grant" });
    for (const s of ["the-code", "the-verifier", "s3cret-value"]) expect(text).not.toContain(s);
  });
  it("maps other errors, bad bodies and network failures to 502", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ error: "server_error" }));
    expect((await post("/api/refresh", { refresh_token: "r" })).status).toBe(502);
    fetchMock.mockResolvedValueOnce(Response.json({ access_token: "only" }));
    expect((await post("/api/refresh", { refresh_token: "r" })).status).toBe(502);
    fetchMock.mockRejectedValueOnce(new Error("boom r s3cret-value"));
    const res = await post("/api/refresh", { refresh_token: "r" });
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "upstream_error" });
  });
});

describe("request gating", () => {
  it("rejects POST with foreign or missing Origin with 403", async () => {
    expect((await post("/api/token", tokenBody, "https://evil.example")).status).toBe(403);
    expect((await post("/api/refresh", { refresh_token: "r" }, null)).status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("returns 405 for wrong methods and 404 for unknown paths", async () => {
    expect((await call("/api/token")).status).toBe(405);
    expect((await call("/api/config", { method: "POST", body: "{}" })).status).toBe(405);
    expect((await call("/api/nope")).status).toBe(404);
  });
});

describe("secrecy", () => {
  it("never writes tokens, codes or the secret to the console", async () => {
    await post("/api/token", tokenBody);
    await post("/api/refresh", { refresh_token: "ghr_OLD" });
    fetchMock.mockResolvedValueOnce(Response.json({ error: "bad_refresh_token" }));
    await post("/api/refresh", { refresh_token: "ghr_OLD" });
    fetchMock.mockRejectedValueOnce(new Error("ghr_OLD"));
    await post("/api/refresh", { refresh_token: "ghr_OLD" });
    await post("/api/refresh", "not-an-object");
    const out = JSON.stringify(consoleSpies.flatMap((s) => s.mock.calls));
    expect(consoleSpies.every((s) => s.mock.calls.length === 0)).toBe(true);
    for (const s of ["gho_ACCESS", "ghr_REFRESH", "ghr_OLD", "the-code", "the-verifier", "s3cret-value"]) {
      expect(out).not.toContain(s);
    }
  });
});

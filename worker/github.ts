// GitHub App として GitHub を読む。鍵・トークンはエラー文に入れない。

const API = "https://api.github.com";
const RS256 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };

export class GitHubError extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

export class RateLimited extends GitHubError {
  constructor(status: number, readonly until: number) {
    super(status);
  }
}

const base64url = (bytes: ArrayBuffer | Uint8Array): string =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** pkcs8 は PKCS#8 の PEM。GitHub が配る PKCS#1 は配置時に変換しておく。 */
export async function appJwt(clientId: string, pkcs8: string, now: number): Promise<string> {
  const der = Uint8Array.from(atob(pkcs8.replace(/-----[^-]+-----|\s/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, RS256, false, ["sign"]);
  const part = (value: object) => base64url(new TextEncoder().encode(JSON.stringify(value)));
  const seconds = Math.floor(now / 1000);
  // iat は時計のずれを見込んで過去にする。exp は GitHub の上限 10 分より手前。
  const unsigned = `${part({ alg: "RS256", typ: "JWT" })}.${part({ iss: clientId, iat: seconds - 60, exp: seconds + 540 })}`;
  return `${unsigned}.${base64url(await crypto.subtle.sign(RS256, key, new TextEncoder().encode(unsigned)))}`;
}

function rateLimit(res: Response): RateLimited | null {
  if (res.status !== 403 && res.status !== 429) return null;
  const retryAfter = res.headers.get("retry-after");
  if (retryAfter !== null) return new RateLimited(res.status, Date.now() + Number(retryAfter) * 1000);
  if (res.headers.get("x-ratelimit-remaining") === "0") {
    return new RateLimited(res.status, Number(res.headers.get("x-ratelimit-reset")) * 1000);
  }
  return res.status === 429 ? new RateLimited(res.status, Date.now() + 60_000) : null;
}

/** 1 回の実行で送れる要求数を数えながら GitHub を呼ぶ。 */
export class Requests {
  used = 0;
  /** signal は、この中の全要求に共通の期限。 */
  constructor(private readonly max: number, private readonly signal?: AbortSignal) {}

  has(count: number): boolean {
    return this.used + count <= this.max;
  }

  /** 2xx と 304 以外は投げる。404 は呼び出し側が判断するので返す。 */
  async send(url: string, token: string, init: { method?: string; headers?: Record<string, string>; body?: string } = {}): Promise<Response> {
    if (!this.has(1)) throw new Error("request budget exhausted");
    this.used++;
    const res = await fetch(url.startsWith("/") ? API + url : url, {
      ...init,
      signal: this.signal,
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token}`,
        "user-agent": "atomaton-hub",
        ...init.headers,
      },
    });
    const limited = rateLimit(res);
    if (limited) throw limited;
    if (!res.ok && res.status !== 304 && res.status !== 404) throw new GitHubError(res.status);
    return res;
  }

  /** 全ページ読めたときだけ返る。1 ページでも欠けるか、maxPages を超えれば投げる。 */
  async pages<T>(path: string, token: string, items: (body: unknown) => T[], maxPages = Infinity): Promise<T[]> {
    const all: T[] = [];
    let next: string | undefined = path;
    for (let page = 1; next !== undefined; page++) {
      if (page > maxPages) throw new Error("too many pages");
      const res: Response = await this.send(next, token);
      if (!res.ok) throw new GitHubError(res.status);
      all.push(...items(await res.json()));
      next = /<([^>]+)>;\s*rel="next"/.exec(res.headers.get("link") ?? "")?.[1];
      if (next !== undefined && !next.startsWith(`${API}/`)) throw new Error("unexpected next page");
    }
    return all;
  }
}

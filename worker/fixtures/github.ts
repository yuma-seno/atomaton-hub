// 偽の GitHub（外部サービス）。

export interface FakeRepo {
  id: number;
  name: string;
  /** null は dashboard ブランチ（data.json）が無い。 */
  data: string | null;
  etag: string;
  private?: boolean;
}

export interface Sent {
  method: string;
  url: URL;
  headers: Headers;
  body: string;
}

export class FakeGitHub {
  installations = new Map<number, FakeRepo[]>();
  sent: Sent[] = [];
  pageSize = 100;
  /** Response を返せば、その要求はそれで応える。 */
  fail: (request: Sent) => Response | null = () => null;

  install(installationId: number, ...names: string[]) {
    this.installations.set(
      installationId,
      names.map((name, i) => ({ id: installationId * 1000 + i, name, data: `{"repo":"${name}"}`, etag: `"${name}-1"` })),
    );
  }

  repo(name: string): FakeRepo {
    return [...this.installations.values()].flat().find((r) => r.name === name)!;
  }

  /** data.json の取得ならその宛先の repo。GitHub と同じく、名前でも id でも引ける。 */
  target(url: URL): FakeRepo | undefined {
    const [, name, id] = /^\/(?:repos\/(.+)|repositories\/(\d+))\/contents\/data\.json$/.exec(url.pathname) ?? [];
    return [...this.installations.values()].flat().find((r) => r.name === name || r.id === Number(id));
  }

  /** data.json の取得だけ（要求順の repo 名）。 */
  reads(): string[] {
    return this.sent.flatMap((s) => this.target(s.url)?.name ?? []);
  }

  readonly fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const request = new Request(input, init);
    const sent: Sent = {
      method: request.method,
      url: new URL(request.url),
      headers: request.headers,
      body: await request.text(),
    };
    this.sent.push(sent);
    return this.fail(sent) ?? this.answer(sent);
  };

  private answer({ method, url, headers }: Sent): Response {
    if (url.origin !== "https://api.github.com") return new Response(null, { status: 404 });
    const bearer = (headers.get("authorization") ?? "").replace(/^Bearer /i, "");
    if (url.pathname === "/app/installations") {
      return this.page(url, [...this.installations.keys()].map((id) => ({ id })), (items) => items);
    }
    const tokenFor = /^\/app\/installations\/(\d+)\/access_tokens$/.exec(url.pathname);
    if (tokenFor && method === "POST") return Response.json({ token: `ghs_${tokenFor[1]}` }, { status: 201 });

    const repos = this.installations.get(Number(/^ghs_(\d+)$/.exec(bearer)?.[1]));
    if (!repos) return new Response(null, { status: 401 });
    if (url.pathname === "/installation/repositories") {
      const listed = repos.map((r) => ({ id: r.id, full_name: r.name, private: r.private ?? false }));
      return this.page(url, listed, (items) => ({ total_count: listed.length, repositories: items }));
    }
    const file = this.target(url);
    if (!file || !repos.includes(file) || file.data === null || url.searchParams.get("ref") !== "atomaton-dashboard") {
      return new Response(null, { status: 404 });
    }
    if (headers.get("if-none-match") === file.etag) return new Response(null, { status: 304 });
    return new Response(file.data, { headers: { etag: file.etag } });
  }

  private page<T>(url: URL, items: T[], wrap: (items: T[]) => unknown): Response {
    const page = Number(url.searchParams.get("page") ?? 1);
    const next = new URL(url);
    next.searchParams.set("page", String(page + 1));
    const headers: Record<string, string> =
      page * this.pageSize < items.length ? { link: `<${next.href}>; rel="next"` } : {};
    return Response.json(wrap(items.slice((page - 1) * this.pageSize, page * this.pageSize)), { headers });
  }
}

// /api/* のみ Worker が受ける（wrangler.jsonc の run_worker_first）。本実装は別の葉。
// 静的アセットと SPA フォールバックは assets に任せる。
export default {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith("/api/")) {
      return new Response("Not Implemented", { status: 501 });
    }
    return new Response("Not Found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

interface Env {
  GITHUB_CLIENT_ID: string;
  GITHUB_APP_SLUG: string;
  GITHUB_CLIENT_SECRET: string; // secret: wrangler secret put
}

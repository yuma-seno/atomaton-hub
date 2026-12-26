// 開いている画面への合図。接続は Durable Object（WebSocket Hibernation API）が 1 つにまとめて持つ。
// cloudflare:workers を import しない（テストが worker/ を Node で読み込むため）。
import { CHANGED, PING, PONG, SIGNALS_PROTOCOL } from "../src/model/signals";
import { watching, type RepoId } from "./access";
import type { Budget } from "./budget";

/** 閲覧の確認が切れた接続を閉じる番号。画面はつなぎ直し、確認し直される。 */
const EXPIRED = 4001;
const VIEWER_HEADER = "x-viewer";
// Durable Object の宛先。ホスト名は使われない。
const URL_OF_SIGNALS = "https://signals/";

/** 1 つだけのインスタンス。 */
const signalsOf = (namespace: DurableObjectNamespace) => namespace.get(namespace.idFromName("hub"));

export class Signals {
  constructor(private readonly ctx: DurableObjectState, private readonly env: { DB: D1Database }) {
    // 生存確認には、眠ったまま応える。
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(PING, PONG));
  }

  /** POST は変わったリポジトリの知らせ、GET は画面の接続。どちらも Worker からしか届かない。 */
  async fetch(request: Request): Promise<Response> {
    if (request.method === "POST") {
      await this.tell((await request.json()) as RepoId[]);
      return new Response(null, { status: 204 });
    }
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(request.headers.get(VIEWER_HEADER));
    return new Response(null, { status: 101, webSocket: client, headers: { "sec-websocket-protocol": SIGNALS_PROTOCOL } });
  }

  private async tell(changed: RepoId[]): Promise<void> {
    const sockets = this.ctx.getWebSockets().map((socket) => [socket, socket.deserializeAttachment() as string] as const);
    if (sockets.length === 0) return;
    const sees = await watching(this.env.DB, [...new Set(sockets.map(([, viewer]) => viewer))], changed);
    for (const [socket, viewer] of sockets) {
      try {
        const seen = sees.get(viewer);
        if (seen === undefined) socket.close(EXPIRED, "expired");
        else if (seen) socket.send(CHANGED);
      } catch {
        // 切れかけの接続。残りには送る。
      }
    }
  }

  // 画面からは生存確認しか来ない。
  webSocketMessage(): void {}

  webSocketClose(socket: WebSocket): void {
    try {
      socket.close(1000);
    } catch {
      // すでに閉じている。
    }
  }
}

/** 確認済みの利用者の接続を Durable Object に渡す。渡すのはトークンのハッシュだけ。 */
export function connect(namespace: DurableObjectNamespace, viewer: string): Promise<Response> {
  return signalsOf(namespace).fetch(URL_OF_SIGNALS, { headers: { upgrade: "websocket", [VIEWER_HEADER]: viewer } });
}

/** 変わったリポジトリを知らせる。失敗は捨てる: 画面は定期の取得で追いつくので、同期と通知を止めない。 */
export async function announce(namespace: DurableObjectNamespace, budget: Budget, changed: RepoId[]): Promise<void> {
  if (changed.length === 0) return;
  try {
    budget.take();
    await signalsOf(namespace).fetch(URL_OF_SIGNALS, { method: "POST", body: JSON.stringify(changed) });
  } catch {
    // 上のとおり。
  }
}

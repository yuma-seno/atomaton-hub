// 合図の接続を 1 本保つ。切れたら、間隔を延ばしながらつなぎ直す。

import { workerSocket } from "../auth";
import { CHANGED, PING, PONG, SIGNALS_PATH, SIGNALS_PROTOCOL } from "../model/signals";

export const PING_INTERVAL_MS = 30_000;
export const MAX_RETRY_MS = 60_000;

export interface Watch {
  /** 合図が届く状態か。 */
  readonly connected: boolean;
  close(): void;
}

/**
 * onStale は「取り直すべき」（接続できた直後と、合図を受けたとき）。
 * onLost は、つながっていた接続が切れたとき。
 */
export function watch(onStale: () => void, onLost: () => void): Watch {
  let socket: WebSocket | null = null;
  let connected = false;
  let closed = false;
  let retryMs = 1000;
  let timer: ReturnType<typeof setTimeout> | undefined;

  /** 今の接続を手放し、閉じていなければ次を予約する。 */
  const drop = () => {
    clearTimeout(timer);
    const lost = connected;
    connected = false;
    socket?.close();
    socket = null;
    if (closed) return;
    timer = setTimeout(open, retryMs);
    retryMs = Math.min(retryMs * 2, MAX_RETRY_MS);
    if (lost) onLost();
  };

  // 黙って切れた接続は close が来ないので、応えが無ければこちらから切る。
  const beat = (current: WebSocket, waiting: boolean) => {
    if (waiting) return drop();
    current.send(PING);
    timer = setTimeout(() => beat(current, true), PING_INTERVAL_MS);
  };

  const open = async () => {
    let next: WebSocket;
    try {
      next = await workerSocket(SIGNALS_PATH, SIGNALS_PROTOCOL);
    } catch {
      return drop();
    }
    if (closed) return next.close();
    socket = next;
    // 手放した接続の遅れて届く出来事は、今の接続に影響させない。
    next.onopen = () => {
      if (socket !== next) return;
      connected = true;
      retryMs = 1000;
      timer = setTimeout(() => beat(next, false), PING_INTERVAL_MS);
      onStale();
    };
    next.onmessage = ({ data }) => {
      if (socket !== next) return;
      if (data === CHANGED) onStale();
      if (data === PONG) {
        clearTimeout(timer);
        timer = setTimeout(() => beat(next, false), PING_INTERVAL_MS);
      }
    };
    next.onclose = () => {
      if (socket === next) drop();
    };
  };

  void open();
  return {
    get connected() {
      return connected;
    },
    close() {
      closed = true;
      drop();
    },
  };
}

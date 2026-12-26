// 「data.json が変わった」の合図（WebSocket）の約束事。Worker と画面が同じ値を使う。

export const SIGNALS_PATH = "/signals";
/**
 * サブプロトコル名。ブラウザの WebSocket はヘッダーを足せないので、トークンはこの名前と並べて
 * Sec-WebSocket-Protocol で送る。URL に載せない（URL はログに残る）。
 */
export const SIGNALS_PROTOCOL = "hub.v1";
/** 合図はこの 1 語だけ。リポジトリ名も本文も載せない。 */
export const CHANGED = "changed";
export const PING = "ping";
export const PONG = "pong";

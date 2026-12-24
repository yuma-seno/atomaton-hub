// Web Push の送信（VAPID は RFC 8292、本文の暗号化は RFC 8291 / 8188 の aes128gcm）。

export interface PushSubscriptionJSON {
  endpoint: string;
  keys: { p256dh: string; auth: string };
}

export interface PushEnv {
  /** 非圧縮形式の公開鍵（65 バイト）の base64url。 */
  VAPID_PUBLIC_KEY: string;
  /** 秘密鍵の d（32 バイト）の base64url。PEM や PKCS#8 ではない。 */
  VAPID_PRIVATE_KEY: string;
  VAPID_SUBJECT: string;
}

const P256 = { name: "ECDH", namedCurve: "P-256" };
/** Push サービスは 24 時間を超える exp を拒む。 */
const JWT_LIFETIME_SECONDS = 12 * 60 * 60;
const TTL_SECONDS = 24 * 60 * 60;
/** 1 レコードだけ送る。Push サービスの本文の上限と同じ大きさ。 */
const RECORD_SIZE = 4096;

const text = new TextEncoder();

function decode(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
}

function encode(value: ArrayBuffer | Uint8Array): string {
  return btoa(String.fromCharCode(...new Uint8Array(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function concat(...parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

async function vapidToken(endpoint: string, env: PushEnv): Promise<string> {
  const publicKey = decode(env.VAPID_PUBLIC_KEY);
  const key = await crypto.subtle.importKey(
    "jwk",
    {
      kty: "EC",
      crv: "P-256",
      d: env.VAPID_PRIVATE_KEY,
      x: encode(publicKey.slice(1, 33)),
      y: encode(publicKey.slice(33)),
    },
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const claims = {
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + JWT_LIFETIME_SECONDS,
    sub: env.VAPID_SUBJECT,
  };
  const unsigned = [{ typ: "JWT", alg: "ES256" }, claims]
    .map((part) => encode(text.encode(JSON.stringify(part))))
    .join(".");
  const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, text.encode(unsigned));
  return `${unsigned}.${encode(signature)}`;
}

async function hkdf(
  salt: Uint8Array<ArrayBuffer>,
  ikm: ArrayBuffer,
  info: Uint8Array<ArrayBuffer>,
  length: number,
): Promise<ArrayBuffer> {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8);
}

/** 返すのは送る本文そのもの：salt || record size || keyid 長 || 送信側の公開鍵 || 暗号文。 */
async function encrypt(plaintext: Uint8Array, keys: PushSubscriptionJSON["keys"]): Promise<Uint8Array<ArrayBuffer>> {
  const receiverPublic = decode(keys.p256dh);
  const receiverKey = await crypto.subtle.importKey("raw", receiverPublic, P256, false, []);
  const sender = (await crypto.subtle.generateKey(P256, false, ["deriveBits"])) as CryptoKeyPair;
  const senderPublic = new Uint8Array((await crypto.subtle.exportKey("raw", sender.publicKey)) as ArrayBuffer);
  const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: receiverKey }, sender.privateKey, 256);

  const ikm = await hkdf(decode(keys.auth), shared, concat(text.encode("WebPush: info\0"), receiverPublic, senderPublic), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, text.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, text.encode("Content-Encoding: nonce\0"), 12);

  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  // 0x02 は「これが最後のレコード」の区切り。
  const record = concat(plaintext, new Uint8Array([2]));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, record);

  const header = new Uint8Array(21);
  header.set(salt);
  new DataView(header.buffer).setUint32(16, RECORD_SIZE);
  header[20] = senderPublic.length;
  return concat(header, senderPublic, new Uint8Array(ciphertext));
}

/** 404 と 410（購読が無い）も例外にせず status で返す。消すのは呼び出し元。 */
export async function sendWebPush(
  sub: PushSubscriptionJSON,
  payload: { title: string; body: string; url: string; tag: string },
  env: PushEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<{ status: number }> {
  const response = await fetchImpl(sub.endpoint, {
    method: "POST",
    headers: {
      Authorization: `vapid t=${await vapidToken(sub.endpoint, env)}, k=${env.VAPID_PUBLIC_KEY}`,
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: String(TTL_SECONDS),
    },
    body: await encrypt(text.encode(JSON.stringify(payload)), sub.keys),
  });
  return { status: response.status };
}

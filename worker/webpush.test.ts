// Web Push の送信。Push サービス（fetch）だけを偽物にし、鍵と暗号は本物の Web Crypto。
import { beforeAll, describe, expect, it, vi } from "vitest";
import { sendWebPush, type PushEnv, type PushSubscriptionJSON } from "./webpush";

const text = new TextEncoder();
const bytes = (value: string) => new Uint8Array(Buffer.from(value, "base64url"));
const base64url = (value: ArrayBuffer | Uint8Array) =>
  Buffer.from(value instanceof Uint8Array ? value : new Uint8Array(value)).toString("base64url");
const concat = (...parts: Uint8Array[]) => new Uint8Array(Buffer.concat(parts));

// ---------------------------------------------------------------- 受け手（ブラウザ）側

interface Receiver {
  privateKey: CryptoKey;
  publicKey: Uint8Array<ArrayBuffer>;
  auth: Uint8Array<ArrayBuffer>;
}

/** 非圧縮形式（0x04 || x || y）の公開鍵と d から、P-256 の秘密鍵を読む。 */
function ecdhPrivateKey(publicKey: Uint8Array, d: string) {
  const jwk = { kty: "EC", crv: "P-256", d, x: base64url(publicKey.slice(1, 33)), y: base64url(publicKey.slice(33)) };
  return crypto.subtle.importKey("jwk", jwk, { name: "ECDH", namedCurve: "P-256" }, false, ["deriveBits"]);
}

async function hmac(key: Uint8Array<ArrayBuffer>, data: Uint8Array<ArrayBuffer>) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

/** RFC 8291 3.4 の手順どおりに復号する。実装とは独立に、HMAC だけで鍵を導く。 */
async function decrypt(body: Uint8Array<ArrayBuffer>, receiver: Receiver): Promise<string> {
  const salt = body.slice(0, 16);
  const idLength = body[20];
  const senderPublic = body.slice(21, 21 + idLength);
  const senderKey = await crypto.subtle.importKey("raw", senderPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(
    await crypto.subtle.deriveBits({ name: "ECDH", public: senderKey }, receiver.privateKey, 256),
  );
  const one = new Uint8Array([1]);
  const keyInfo = concat(text.encode("WebPush: info\0"), receiver.publicKey, senderPublic);
  const ikm = await hmac(await hmac(receiver.auth, shared), concat(keyInfo, one));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, concat(text.encode("Content-Encoding: aes128gcm\0"), one))).slice(0, 16);
  const nonce = (await hmac(prk, concat(text.encode("Content-Encoding: nonce\0"), one))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["decrypt"]);
  const record = new Uint8Array(
    await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, key, body.slice(21 + idLength)),
  );
  // 最後のレコードは 0x02 が区切りで、後ろはゼロ詰め。
  const end = record.lastIndexOf(2);
  expect(record.slice(end + 1).every((b) => b === 0)).toBe(true);
  return new TextDecoder().decode(record.slice(0, end));
}

// ---------------------------------------------------------------- 送信

const ENDPOINT = "https://push.example.net/push/JzLQ3raZJfFBR0aqvOMsLrt54w4rJUsV";
const PAYLOAD = { title: "手が必要です", body: "#12 ログインが直らない", url: "https://github.com/o/r/issues/12", tag: "o/r#12" };

let env: PushEnv;
let vapidPublic: CryptoKey;
let receiver: Receiver;
let subscription: PushSubscriptionJSON;

beforeAll(async () => {
  const vapid = (await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"])) as CryptoKeyPair;
  vapidPublic = vapid.publicKey;
  env = {
    VAPID_PUBLIC_KEY: base64url((await crypto.subtle.exportKey("raw", vapid.publicKey)) as ArrayBuffer),
    VAPID_PRIVATE_KEY: ((await crypto.subtle.exportKey("jwk", vapid.privateKey)) as JsonWebKey).d!,
    VAPID_SUBJECT: "mailto:push@example.com",
  };

  const pair = (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, false, ["deriveBits"])) as CryptoKeyPair;
  receiver = {
    privateKey: pair.privateKey,
    publicKey: new Uint8Array((await crypto.subtle.exportKey("raw", pair.publicKey)) as ArrayBuffer),
    auth: crypto.getRandomValues(new Uint8Array(16)),
  };
  subscription = { endpoint: ENDPOINT, keys: { p256dh: base64url(receiver.publicKey), auth: base64url(receiver.auth) } };
});

async function send(status = 201) {
  const fetchImpl = vi.fn<typeof fetch>(async () => new Response(null, { status }));
  const result = await sendWebPush(subscription, PAYLOAD, env, fetchImpl);
  expect(fetchImpl).toHaveBeenCalledTimes(1);
  const [input, init] = fetchImpl.mock.calls[0];
  const request = new Request(input, init);
  return { result, request, body: new Uint8Array(await request.arrayBuffer()) };
}

/** `Authorization: vapid t=<jwt>, k=<key>` を分ける。 */
function authorization(request: Request) {
  const match = /^vapid t=([\w-]+)\.([\w-]+)\.([\w-]+), k=([\w-]+)$/.exec(request.headers.get("authorization") ?? "");
  expect(match).not.toBeNull();
  const [, header, claims, signature, k] = match!;
  const decode = (part: string) => JSON.parse(new TextDecoder().decode(bytes(part)));
  return { header: decode(header), claims: decode(claims), signed: text.encode(`${header}.${claims}`), signature: bytes(signature), k };
}

describe("sendWebPush", () => {
  it("購読の endpoint へ、aes128gcm の本文と TTL を付けて POST する", async () => {
    const { result, request } = await send();

    expect(result).toEqual({ status: 201 });
    expect(request.url).toBe(ENDPOINT);
    expect(request.method).toBe("POST");
    expect(request.headers.get("content-encoding")).toBe("aes128gcm");
    expect(request.headers.get("content-type")).toBe("application/octet-stream");
    expect(Number(request.headers.get("ttl"))).toBeGreaterThan(0);
  });

  it("VAPID の JWT は endpoint の origin 宛てで、12 時間以内に切れ、公開鍵で検証できる", async () => {
    const before = Math.floor(Date.now() / 1000);
    const { header, claims, signed, signature, k } = authorization((await send()).request);

    expect(k).toBe(env.VAPID_PUBLIC_KEY);
    expect(header).toEqual({ typ: "JWT", alg: "ES256" });
    expect(claims.aud).toBe("https://push.example.net");
    expect(claims.sub).toBe(env.VAPID_SUBJECT);
    expect(claims.exp).toBeGreaterThan(before);
    expect(claims.exp - before).toBeLessThanOrEqual(12 * 60 * 60 + 1);
    expect(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, vapidPublic, signature, signed)).toBe(true);
  });

  it("本文は RFC 8188 のヘッダで始まり、購読の秘密鍵で payload に戻る", async () => {
    const { body } = await send();

    const recordSize = new DataView(body.buffer).getUint32(16);
    expect(body[20]).toBe(65); // keyid は送信側の公開鍵（非圧縮形式）
    expect(body[21]).toBe(4);
    expect(recordSize).toBeGreaterThanOrEqual(body.length - 86); // 1 レコードに収まる
    expect(JSON.parse(await decrypt(body, receiver))).toEqual(PAYLOAD);
  });

  it("salt と送信側の鍵は、送るたびに新しい", async () => {
    const [first, second] = [(await send()).body, (await send()).body];

    expect(first.slice(0, 16)).not.toEqual(second.slice(0, 16));
    expect(first.slice(21, 86)).not.toEqual(second.slice(21, 86));
  });

  it.each([404, 410])("%i は例外にせず、そのまま返す", async (status) => {
    expect((await send(status)).result).toEqual({ status });
  });
});

// 上の往復テストの復号が RFC どおりであることを、RFC 8291 の 5 章と付録 A の値で固定する。
describe("テストの復号（RFC 8291 の既知ベクタ）", () => {
  it("RFC の例の本文を、例の平文に戻す", async () => {
    const publicKey = bytes("BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4");
    const example = {
      privateKey: await ecdhPrivateKey(publicKey, "q1dXpw3UpT5VOmu_cf_v6ih07Aems3njxI-JWgLcM94"),
      publicKey,
      auth: bytes("BTBZMqHH6r4Tts7J_aSIgg"),
    };
    const body = bytes(
      "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
    );

    expect(await decrypt(body, example)).toBe("When I grow up, I want to be a watermelon");
  });
});

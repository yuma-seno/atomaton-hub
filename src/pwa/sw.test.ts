import { describe, expect, it, vi } from "vitest";
import source from "../../public/sw.js?raw";

const ORIGIN = "https://hub.test";

// 配る sw.js そのものを、ブラウザの API だけ偽物にして動かし、イベントで確かめる。
function startWorker() {
  const listeners = new Map<string, (event: unknown) => void>();
  const stored = new Map<string, Response>();
  const keyOf = (key: string | { url: string }) => new URL(typeof key === "string" ? key : key.url, ORIGIN).href;
  const network = vi.fn(async (request: string | { url: string }) => page(`network ${keyOf(request)}`));
  const cache = {
    addAll: async (urls: string[]) => {
      for (const url of urls) stored.set(keyOf(url), await network(url));
    },
    put: async (key: string | { url: string }, response: Response) => void stored.set(keyOf(key), response),
    match: async (key: string | { url: string }) => stored.get(keyOf(key))?.clone(),
  };
  const self = {
    location: new URL(ORIGIN),
    addEventListener: (type: string, listener: (event: unknown) => void) => void listeners.set(type, listener),
    registration: { showNotification: vi.fn(async (_title: string, _options: object) => {}) },
    clients: { openWindow: vi.fn(async (_url: string) => null) },
  };
  new Function("self", "caches", "fetch", source)(self, { open: async () => cache }, network);

  async function dispatch(type: string, fields: object = {}): Promise<Response | undefined> {
    const waits: Promise<unknown>[] = [];
    let response: Promise<Response> | undefined;
    listeners.get(type)!({
      ...fields,
      waitUntil: (p: Promise<unknown>) => void waits.push(p),
      respondWith: (p: Promise<Response>) => void (response = p),
    });
    const result = await response;
    await Promise.all(waits);
    return result;
  }
  const get = (path: string, mode = "cors", method = "GET") =>
    dispatch("fetch", { request: { url: new URL(path, ORIGIN).href, method, mode } });
  const offline = () => network.mockRejectedValue(new TypeError("offline"));
  return { self, stored, network, dispatch, get, offline };
}

const page = (body: string, type = "text/html; charset=utf-8", status = 200) => new Response(body, { status, headers: { "Content-Type": type } });

describe("offline shell", () => {
  it("precaches only / and /index.html", async () => {
    const worker = startWorker();
    await worker.dispatch("install");
    expect([...worker.stored.keys()].sort()).toEqual([`${ORIGIN}/`, `${ORIGIN}/index.html`]);
  });

  it("leaves /api, other origins and non-GET requests to the browser", async () => {
    const worker = startWorker();
    expect(await worker.get("/api/snapshots")).toBeUndefined();
    expect(await worker.get("https://api.github.com/user")).toBeUndefined();
    expect(await worker.get("https://avatars.githubusercontent.com/u/1")).toBeUndefined();
    expect(await worker.get("/anything", "cors", "POST")).toBeUndefined();
    expect(worker.stored.size).toBe(0);
  });

  it("answers from the network while online", async () => {
    const worker = startWorker();
    await worker.dispatch("install");
    worker.network.mockResolvedValueOnce(page("new shell"));
    expect(await (await worker.get("/", "navigate"))?.text()).toBe("new shell");
  });

  it("shows the shell for any page while offline, without keeping the page's query", async () => {
    const worker = startWorker();
    await worker.dispatch("install");
    worker.network.mockResolvedValueOnce(page("latest shell"));
    await worker.get("/auth/callback?code=secret", "navigate");
    worker.offline();
    expect(await (await worker.get("/somewhere", "navigate"))?.text()).toBe("latest shell");
    expect([...worker.stored.keys()].join()).not.toContain("secret");
  });

  it("keeps the shell when a file is opened as a page", async () => {
    const worker = startWorker();
    await worker.dispatch("install");
    worker.network.mockResolvedValueOnce(page("<svg/>", "image/svg+xml"));
    await worker.get("/favicon-light.svg", "navigate");
    worker.offline();
    expect(await (await worker.get("/", "navigate"))?.text()).toBe(`network ${ORIGIN}/`);
  });

  it("serves a script loaded earlier while offline, so the shell can render", async () => {
    const worker = startWorker();
    worker.network.mockResolvedValueOnce(page("app code", "text/javascript"));
    await worker.get("/assets/index.js");
    worker.offline();
    expect(await (await worker.get("/assets/index.js"))?.text()).toBe("app code");
  });

  it("fails a file it never saw instead of answering with the shell", async () => {
    const worker = startWorker();
    await worker.dispatch("install");
    worker.offline();
    await expect(worker.get("/assets/unknown.js")).rejects.toThrow("offline");
  });

  it("does not keep an error response", async () => {
    const worker = startWorker();
    worker.network.mockResolvedValueOnce(page("broken", "text/html", 500));
    await worker.get("/", "navigate");
    expect(worker.stored.size).toBe(0);
  });
});

describe("push", () => {
  const push = async (data: unknown) => {
    const worker = startWorker();
    await worker.dispatch("push", { data });
    return worker.self.registration.showNotification;
  };

  it("shows the notification the server described", async () => {
    const message = { title: "Needs you", body: "#1 fix", url: "https://github.com/o/r/issues/1", tag: "o/r#1" };
    expect(await push({ json: () => message })).toHaveBeenCalledWith("Needs you", {
      body: "#1 fix",
      tag: "o/r#1",
      data: { url: message.url },
    });
  });

  // 表示を省くとブラウザが購読を打ち切ることがあるので、読めなくても何かは出す。
  it.each([
    ["no data", null],
    ["data that is not JSON", { json: () => JSON.parse("plain") }],
    ["JSON null", { json: () => null }],
  ])("still shows a notification for %s", async (_name, data) => {
    expect(await push(data)).toHaveBeenCalledWith("atomaton hub", expect.anything());
  });
});

describe("notificationclick", () => {
  it("closes the notification and opens its url in a new window", async () => {
    const worker = startWorker();
    const notification = { data: { url: "https://github.com/o/r/issues/1" }, close: vi.fn() };
    await worker.dispatch("notificationclick", { notification });
    expect(notification.close).toHaveBeenCalled();
    expect(worker.self.clients.openWindow).toHaveBeenCalledWith("https://github.com/o/r/issues/1");
  });

  it("opens nothing for a notification without a url", async () => {
    const worker = startWorker();
    await worker.dispatch("notificationclick", { notification: { data: {}, close: vi.fn() } });
    expect(worker.self.clients.openWindow).not.toHaveBeenCalled();
  });
});

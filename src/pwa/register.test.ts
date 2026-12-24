import { afterEach, describe, expect, it, vi } from "vitest";
import { registerServiceWorker } from "./register";

afterEach(() => vi.unstubAllGlobals());

describe("registerServiceWorker", () => {
  it("does nothing where service workers are not supported", () => {
    vi.stubGlobal("navigator", {});
    expect(() => registerServiceWorker()).not.toThrow();
  });

  it("registers /sw.js", () => {
    const register = vi.fn(async () => ({}));
    vi.stubGlobal("navigator", { serviceWorker: { register } });
    registerServiceWorker();
    expect(register).toHaveBeenCalledWith("/sw.js");
  });

  it("swallows a rejected registration", async () => {
    // vi.fn は返した Promise に自分で処理を付けるので、素の関数にしないと unhandled にならない。
    const register = () => Promise.reject(new Error("blocked"));
    vi.stubGlobal("navigator", { serviceWorker: { register } });
    registerServiceWorker();
    // 握りつぶしていなければ、vitest が unhandled rejection として失敗させる。
    await new Promise((resolve) => setTimeout(resolve));
  });
});

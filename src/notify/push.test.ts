// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ENDPOINT, KEYS, VAPID_KEY, fakePushBrowser, fakeWorker, removePushBrowser } from "./fixtures/browser";
import { pushSubscribed, subscribePush, unsubscribePush } from "./push";

beforeEach(() => localStorage.clear());
afterEach(removePushBrowser);

describe("subscribePush", () => {
  it("asks for a user-visible subscription with the VAPID key and posts it", async () => {
    const browser = fakePushBrowser();
    const worker = fakeWorker();
    expect(await subscribePush(VAPID_KEY)).toBe(true);
    const options = browser.subscribe.mock.calls[0][0];
    expect(options.userVisibleOnly).toBe(true);
    expect([...(options.applicationServerKey as Uint8Array)]).toEqual([0xfb, 0xff, 0xbe]);
    expect(worker.writes()).toEqual([{ method: "POST", path: "/api/push/subscribe", body: { endpoint: ENDPOINT, keys: KEYS } }]);
  });

  it.each(["denied", "default"] as const)("does nothing when the permission is %s", async (permission) => {
    const browser = fakePushBrowser({ permission });
    const worker = fakeWorker();
    expect(await subscribePush(VAPID_KEY)).toBe(false);
    expect(browser.subscribe).not.toHaveBeenCalled();
    expect(worker.sent).toEqual([]);
  });

  it("drops the browser subscription when the Worker does not save it", async () => {
    const browser = fakePushBrowser();
    fakeWorker({ status: { "POST /api/push/subscribe": 500 } });
    await expect(subscribePush(VAPID_KEY)).rejects.toThrow("500");
    expect(browser.unsubscribe).toHaveBeenCalled();
  });
});

describe("unsubscribePush", () => {
  it("removes the subscription from the Worker, then from the browser", async () => {
    const browser = fakePushBrowser({ subscribed: true });
    const worker = fakeWorker();
    expect(await unsubscribePush()).toBe(false);
    expect(worker.writes()).toEqual([{ method: "DELETE", path: "/api/push/subscribe", body: { endpoint: ENDPOINT } }]);
    expect(browser.unsubscribe).toHaveBeenCalled();
    expect(await pushSubscribed()).toBe(false);
  });

  it("keeps the browser subscription when the Worker refuses", async () => {
    const browser = fakePushBrowser({ subscribed: true });
    fakeWorker({ status: { "DELETE /api/push/subscribe": 500 } });
    await expect(unsubscribePush()).rejects.toThrow("500");
    expect(browser.unsubscribe).not.toHaveBeenCalled();
  });
});

it("returns null without sending anything where Push is not supported", async () => {
  const worker = fakeWorker();
  expect([await pushSubscribed(), await subscribePush(VAPID_KEY), await unsubscribePush()]).toEqual([null, null, null]);
  expect(worker.sent).toEqual([]);
});

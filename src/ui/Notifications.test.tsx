// @vitest-environment jsdom
import { render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthState } from "../auth";
import type { NotifyEvent } from "../notify/store";
import { App, type AuthPort } from "./App";
import { demoSnapshots } from "./fixtures/demo";
import { badgeText, Bell, type NotifyPort } from "./Notifications";
import type { StoreSource, StoreState } from "./source";

const NOW = 1_800_000_000_000;
let host: HTMLElement;

function fakeStore(initial: NotifyEvent[]): NotifyPort & { add(e: NotifyEvent): void } {
  let events = initial; // 新しい順
  const ls = new Set<() => void>();
  const emit = () => ls.forEach((l) => l());
  return {
    subscribe: (l) => (ls.add(l), () => void ls.delete(l)),
    getEvents: () => events,
    unreadCount: () => events.filter((e) => !e.read).length,
    markRead: (id) => {
      events = events.map((e) => (e.id === id ? { ...e, read: true } : e));
      emit();
    },
    markAllRead: () => {
      events = events.map((e) => ({ ...e, read: true }));
      emit();
    },
    add: (e) => {
      events = [e, ...events];
      emit();
    },
  };
}
const ev = (n: number, over: Partial<NotifyEvent> = {}): NotifyEvent => ({
  id: `acme/x#${n}:needs:${n}`, kind: "needs", repo: "acme/x", number: n, title: `Title ${n}`, at: NOW - n * 60_000, read: false, ...over,
});

const compact = (el: Element | null) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
const click = (el: Element | null) => act(() => void (el as HTMLElement).click());
const bell = () => host.querySelector<HTMLElement>("button.bell")!;
const panel = () => host.querySelector(".np");
const ids = () => [...host.querySelectorAll<HTMLElement>(".nr")].map((r) => r.dataset.id);
const markAll = () => [...host.querySelectorAll<HTMLButtonElement>("button")].find((b) => compact(b) === "Mark all as read")!;

async function mountBell(store: NotifyPort, onOpen = vi.fn()) {
  await act(() => void render(<Bell store={store} now={NOW} onOpen={onOpen} />, host));
  return onOpen;
}

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
});
afterEach(() => {
  render(null, host);
  host.remove();
});

describe("badge", () => {
  it("shows the unread count with an accessible label, and is hidden at 0", async () => {
    await mountBell(fakeStore([ev(1), ev(2), ev(3, { read: true })]));
    expect(compact(host.querySelector(".badge"))).toBe("2");
    expect(bell().getAttribute("aria-label")).toBe("Notifications, 2 unread");
    render(null, host);
    await mountBell(fakeStore([ev(1, { read: true })]));
    expect(host.querySelector(".badge")).toBeNull();
    expect(bell().getAttribute("aria-label")).toBe("Notifications, 0 unread");
  });

  it("caps the badge at 99+", () => {
    expect(badgeText(99)).toBe("99");
    expect(badgeText(100)).toBe("99+");
  });
});

describe("panel", () => {
  it("opens on click, closes on Esc, outside click and the close button", async () => {
    await mountBell(fakeStore([ev(1)]));
    expect(panel()).toBeNull();
    await click(bell());
    expect(panel()).not.toBeNull();
    await act(() => void document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    expect(panel()).toBeNull();
    await click(bell());
    await click(document.body);
    expect(panel()).toBeNull();
    await click(bell());
    await click(host.querySelector('button[aria-label="Close notifications"]'));
    expect(panel()).toBeNull();
  });

  it("lists newest first with kind, repo#number, title and relative time", async () => {
    await mountBell(fakeStore([ev(1), ev(2)]));
    await click(bell());
    expect(ids()).toEqual(["acme/x#1:needs:1", "acme/x#2:needs:2"]);
    const rows = [...host.querySelectorAll(".nr")].map((r) => [...r.children].map(compact).filter(Boolean).join(" "));
    expect(rows[0]).toBe("Unread. Needs your turn 1m ago acme/x#1 Title 1");
    expect(rows[1]).toBe("Unread. Needs your turn 2m ago acme/x#2 Title 2");
  });

  it("shows the empty state, with Mark all as read disabled", async () => {
    await mountBell(fakeStore([]));
    await click(bell());
    expect(compact(host.querySelector(".np .none"))).toBe("No notifications yet");
    expect(markAll().disabled).toBe(true);
  });

  it("marks one row read when it is clicked, and tells the caller", async () => {
    const store = fakeStore([ev(1), ev(2)]);
    const onOpen = await mountBell(store);
    await click(bell());
    await click(host.querySelector('.nr[data-id="acme/x#2:needs:2"]'));
    expect(store.unreadCount()).toBe(1);
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ number: 2 }));
    expect(panel()).toBeNull();
  });

  it("marks all read", async () => {
    const store = fakeStore([ev(1), ev(2)]);
    await mountBell(store);
    await click(bell());
    expect(markAll().disabled).toBe(false);
    await click(markAll());
    expect(store.unreadCount()).toBe(0);
    expect(host.querySelector(".badge")).toBeNull();
    expect(host.querySelectorAll(".nr.unread").length).toBe(0);
    expect(markAll().disabled).toBe(true);
  });

  it("adds a new event on top without reordering the rows below", async () => {
    const store = fakeStore([ev(2), ev(1)]);
    await mountBell(store);
    await click(bell());
    const before = ids();
    await act(() => store.add(ev(3)));
    expect(ids()).toEqual(["acme/x#3:needs:3", ...before]);
    expect(compact(host.querySelector(".badge"))).toBe("3");
  });
});

describe("App integration", () => {
  const state = (): StoreState => ({
    partial: false,
    user: null,
    lastError: null, progress: { done: 0, total: 0 }, refreshing: false, fromCache: false,
    lastSyncAt: NOW - 42_000, staleAfterMs: null, failed: [], changed: [],
    repos: Object.fromEntries(demoSnapshots(NOW).map((s) => [s.repo, { snapshot: s, lastSuccessAt: NOW - 42_000, checkedAt: NOW - 42_000, contentHash: null, lastError: null }])),
  });
  const src: StoreSource = { subscribe: () => () => {}, getState: state, refreshNow: vi.fn() };
  const auth: AuthPort = { subscribe: (l) => (l("signed-in" as AuthState), () => {}), login: vi.fn(), logout: vi.fn() };

  it("opens the GitHub URL of a row, whether or not its item is in the data", async () => {
    const snap = demoSnapshots(NOW)[0];
    const node = snap.roots[0];
    const store = fakeStore([ev(999_999, { repo: "acme/gone" }), ev(node.number, { repo: snap.repo, title: node.title })]);
    const openUrl = vi.fn();
    await act(() => void render(<App source={src} auth={auth} clock={() => NOW} openUrl={openUrl} notify={store} />, host));
    expect(document.title).toBe("(2) atomaton hub");

    await click(bell());
    await click(host.querySelector(`.nr[data-id="${ev(node.number, { repo: snap.repo }).id}"]`));
    expect(openUrl).toHaveBeenCalledWith(`https://github.com/${snap.repo}/issues/${node.number}`);
    expect(host.querySelector('[role="dialog"]')).toBeNull();
    expect(document.title).toBe("(1) atomaton hub");

    await click(bell());
    await click(host.querySelector('.nr[data-id="acme/x#999999:needs:999999"]'));
    expect(openUrl).toHaveBeenCalledWith("https://github.com/acme/gone/issues/999999");
    expect(document.title).toBe("atomaton hub");
  });
});

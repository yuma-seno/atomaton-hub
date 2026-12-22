// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Node, RepoSnapshot, State } from "../model/types";

let n: typeof import("./store");
beforeEach(async () => {
  localStorage.clear();
  vi.resetModules();
  n = await import("./store");
});

const H = 3_600_000;
const node = (number: number, state: State, updatedAt = 0, title = `t${number}`): Node => ({
  kind: "issue", number, title, state, updatedAt, author: null, agent: null, agentLive: false, commenters: [], children: [],
});
const snap = (roots: Node[], fetchedAt = 1000, repo = "o/r"): RepoSnapshot => ({ version: 1, repo, source: "index.html", fetchedAt, roots });
const ingest = (prev: Record<string, RepoSnapshot | null>, next: Record<string, RepoSnapshot | null>) => n.notifications.ingest(prev, next);

describe("detect", () => {
  it("raises needs when an item becomes needs", () => {
    ingest({ "o/r": snap([node(1, "running")]) }, { "o/r": snap([node(1, "needs")]) });
    const [e] = n.notifications.getEvents();
    expect(e).toMatchObject({ kind: "needs", repo: "o/r", number: 1, title: "t1", read: false });
    expect(n.notifications.unreadCount()).toBe(1);
  });

  it("raises needs for a new item that already needs you", () => {
    ingest({ "o/r": snap([node(1, "open")]) }, { "o/r": snap([node(1, "open"), node(2, "needs")]) });
    expect(n.notifications.getEvents().map((e) => [e.number, e.kind])).toEqual([[2, "needs"]]);
  });

  it("raises stale when an item becomes stalled", () => {
    const prev = snap([node(1, "running", 0)], 1 * H);
    const next = snap([node(1, "running", 0)], 3 * H);
    ingest({ "o/r": prev }, { "o/r": next });
    expect(n.notifications.getEvents().map((e) => e.kind)).toEqual(["stale"]);
  });

  it("raises nothing when the state is unchanged", () => {
    const s = snap([node(1, "needs"), node(2, "running", 0)], 3 * H);
    ingest({ "o/r": s }, { "o/r": s });
    expect(n.notifications.getEvents()).toEqual([]);
  });

  it("records nothing on the first run (no previous snapshot)", () => {
    ingest({}, { "o/r": snap([node(1, "needs")]) });
    ingest({ "o/r": null }, { "o/r": snap([node(1, "needs")]) });
    expect(n.notifications.getEvents()).toEqual([]);
  });

  it("raises nothing for a repo that failed to fetch", () => {
    ingest({ "o/r": snap([node(1, "open")]) }, { "o/r": null });
    expect(n.notifications.getEvents()).toEqual([]);
  });

  it("does not re-raise an already-read item refetched in the same state", () => {
    const a = snap([node(1, "open")]);
    const b = snap([node(1, "needs")]);
    ingest({ "o/r": a }, { "o/r": b });
    n.notifications.markAllRead();
    ingest({ "o/r": b }, { "o/r": snap([node(1, "needs")], 2000) });
    expect(n.notifications.getEvents()).toHaveLength(1);
    expect(n.notifications.unreadCount()).toBe(0);
  });
});

describe("storage", () => {
  it("keeps at most 200 events, dropping the oldest", () => {
    const many = (state: State) => snap(Array.from({ length: 250 }, (_, i) => node(i, state)));
    ingest({ "o/r": many("open") }, { "o/r": many("needs") });
    const events = n.notifications.getEvents();
    expect(events).toHaveLength(200);
    expect(JSON.parse(localStorage.getItem("hub.notify.v1")!).events).toHaveLength(200);
  });

  it("markRead, markAllRead and unreadCount", () => {
    ingest({ "o/r": snap([node(1, "open"), node(2, "open")]) }, { "o/r": snap([node(1, "needs"), node(2, "needs")]) });
    const listener = vi.fn();
    n.notifications.subscribe(listener);
    expect(n.notifications.unreadCount()).toBe(2);
    n.notifications.markRead(n.notifications.getEvents()[0].id);
    expect(n.notifications.unreadCount()).toBe(1);
    expect(n.notifications.getEvents().filter((e) => e.read)).toHaveLength(1);
    n.notifications.markAllRead();
    expect(n.notifications.unreadCount()).toBe(0);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("returns events newest first", async () => {
    vi.spyOn(Date, "now").mockReturnValueOnce(100).mockReturnValueOnce(200);
    ingest({ "o/r": snap([node(1, "open")]) }, { "o/r": snap([node(1, "needs")]) });
    ingest({ "o/r": snap([node(2, "open")]) }, { "o/r": snap([node(2, "needs")]) });
    expect(n.notifications.getEvents().map((e) => e.at)).toEqual([200, 100]);
  });

  it.each(["{not json", JSON.stringify({ version: 0, events: [] }), JSON.stringify({ version: 1, events: "x" }), "null"])(
    "discards corrupt or old-version data without throwing: %s",
    async (raw) => {
      localStorage.setItem("hub.notify.v1", raw);
      vi.resetModules();
      n = await import("./store");
      expect(n.notifications.getEvents()).toEqual([]);
      expect(n.notifications.unreadCount()).toBe(0);
    },
  );

  it("persists across a reload, including read state", async () => {
    ingest({ "o/r": snap([node(1, "open"), node(2, "open")]) }, { "o/r": snap([node(1, "needs"), node(2, "needs")]) });
    n.notifications.markRead(n.notifications.getEvents()[0].id);
    vi.resetModules();
    n = await import("./store");
    expect(n.notifications.getEvents()).toHaveLength(2);
    expect(n.notifications.unreadCount()).toBe(1);
  });
});

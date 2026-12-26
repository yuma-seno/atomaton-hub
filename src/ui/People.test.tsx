// @vitest-environment jsdom
// 行に出る人: 作成者とコメントした人のアイコン、名前、プロフィールへのリンク。
import { act } from "preact/test-utils";
import { describe, expect, it, vi } from "vitest";
import { auth, button, click, compact, host, key, mount, node, only, query, row, rowKeys, search, useScreen } from "./fixtures/screen";

useScreen();

const avatar = (path: string) => `https://avatars.githubusercontent.com/${path}?v=4`;
const people = (k: string) => [...row(k)!.querySelectorAll<HTMLAnchorElement>('a[aria-label$="(author)"], a[aria-label$="(commenter)"]')];
const labels = (k: string) => people(k).map((a) => a.getAttribute("aria-label"));
const one = (extra: Parameters<typeof node>[4]) => only([node("issue", 1, "open", [], extra)]);
const K = "acme/x#issue1";

describe("people on a row", () => {
  it("shows the author first and then each commenter, once each, on Issue and PR rows", async () => {
    const pr = node("pr", 2, "open", [], { author: "carol", commenters: ["alice"] });
    await mount(only([node("issue", 1, "open", [pr], { author: "alice", commenters: ["bob", "alice", "bob"] })]));
    expect(labels(K)).toEqual(["alice (author)", "bob (commenter)"]);
    expect(labels("acme/x#pr2")).toEqual(["carol (author)", "alice (commenter)"]);
  });

  it("shows only the commenters when the author is unknown, and nobody when there is no one", async () => {
    await mount(only([node("issue", 1, "open", [node("pr", 2, "open")], { commenters: ["bob"] })]));
    expect(labels(K)).toEqual(["bob (commenter)"]);
    expect(labels("acme/x#pr2")).toEqual([]);
  });

  it("is an avatar with the name beside it, linking to the profile in a new tab", async () => {
    await mount(one({ author: "alice", avatars: { alice: avatar("u/1") } }));
    const [link] = people(K);
    const img = link.querySelector("img")!;
    expect(img.getAttribute("src")!.startsWith("https://avatars.githubusercontent.com/u/1?")).toBe(true);
    expect(img.getAttribute("alt")).toBe("");
    expect(compact(link)).toContain("alice");
    expect(link.getAttribute("href")).toBe("https://github.com/alice");
    expect(link.target).toBe("_blank");
    expect(link.rel.split(" ")).toContain("noopener");
  });

  it.each([
    ["github-actions", avatar("in/15368")],
    ["renovate[bot]", avatar("in/2740")],
  ])("links the bot %s to its app page, not to a user page", async (login, url) => {
    await mount(one({ author: login, avatars: { [login]: url } }));
    expect(people(K)[0].getAttribute("href")).toBe(`https://github.com/apps/${login.replace("[bot]", "")}`);
    expect(people(K)[0].querySelector("img")).not.toBeNull();
  });

  // CSP が許すのは avatars.githubusercontent.com だけ。ほかは読めず、壊れた画像になる。
  it.each([
    ["no avatar URL", undefined],
    ["an avatar on another host", "https://example.com/a.png"],
    ["a look-alike host", "https://avatars.githubusercontent.com.example.com/a.png"],
  ])("draws no image for %s, and keeps the link", async (_name, url) => {
    await mount(one({ author: "alice", avatars: url ? { alice: url } : undefined }));
    expect(people(K)).toHaveLength(1);
    expect(people(K)[0].querySelector("img")).toBeNull();
  });

  it("Enter on a person does not also open the selected row", async () => {
    const openUrl = vi.fn();
    await mount(one({ author: "alice" }), auth(), openUrl);
    await key("j");
    const [link] = people(K);
    link.focus();
    await key("Enter", link);
    expect(openUrl).not.toHaveBeenCalled();
  });
});

const crowd = (count: number) => Array.from({ length: count - 1 }, (_, i) => `c${i + 1}`);
/** 作成者 alice と、コメントした人 count - 1 人。子があるので行の余白で開閉する。 */
const crowded = (count: number) =>
  only([node("issue", 1, "open", [node("issue", 2, "open")], { author: "alice", commenters: crowd(count) })]);

describe("people who do not fit in their column", () => {
  it("shows all of up to six people without a +N", async () => {
    await mount(crowded(6));
    expect(people(K)).toHaveLength(6);
    expect(row(K)!.querySelector("button[aria-expanded]:not(.cv)")).toBeNull();
  });

  it("shows the first four of more than six, and counts the rest on a button", async () => {
    await mount(crowded(7));
    expect(labels(K)).toEqual(["alice (author)", "c1 (commenter)", "c2 (commenter)", "c3 (commenter)"]);
    const more = button("3 more people", row(K)!)!;
    expect(more.tagName).toBe("BUTTON");
    expect(compact(more)).toBe("+3");
    expect(more.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens the rest with their names and profile links, without folding the row", async () => {
    await mount(crowded(7));
    await click(button("3 more people", row(K)!));
    expect(button("3 more people", row(K)!)!.getAttribute("aria-expanded")).toBe("true");
    const rest = people(K).slice(4);
    expect(rest.map((a) => a.getAttribute("aria-label"))).toEqual(["c4 (commenter)", "c5 (commenter)", "c6 (commenter)"]);
    expect(rest.map((a) => a.getAttribute("href"))).toEqual(["https://github.com/c4", "https://github.com/c5", "https://github.com/c6"]);
    expect(compact(rest[0])).toContain("c4");
    expect(rest[0].target).toBe("_blank");
    // 中身の余白を押しても、行の開閉にはならない。
    await click(rest[0].parentElement);
    expect(rowKeys()).toEqual([K, "acme/x#issue2"]);
  });

  it.each([
    ["the button again", () => click(button("3 more people", row(K)!))],
    ["a press elsewhere", () => act(() => void host.dispatchEvent(new Event("pointerdown", { bubbles: true })))],
    ["focus moving elsewhere", () => act(() => row(K)!.querySelector<HTMLElement>("a.t")!.focus())],
  ])("closes on %s", async (_name, leave) => {
    await mount(crowded(7));
    await click(button("3 more people", row(K)!));
    await leave();
    expect(people(K)).toHaveLength(4);
  });

  // 一覧を閉じる Esc で、検索まで消さない。
  it("closes on Esc and keeps the search", async () => {
    await mount(crowded(7));
    await search("t1");
    await click(button("3 more people", row(K)!));
    await key("Escape");
    expect(people(K)).toHaveLength(4);
    expect(query()).toBe("?q=t1");
  });

  it("Enter on the button does not also open the selected row", async () => {
    const openUrl = vi.fn();
    await mount(crowded(7), auth(), openUrl);
    await key("j");
    await key("Enter", button("3 more people", row(K)!)!);
    expect(openUrl).not.toHaveBeenCalled();
  });
});

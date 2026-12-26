// @vitest-environment jsdom
// 行に出る人: 作成者とコメントした人のアイコン、名前、プロフィールへのリンク。
import { describe, expect, it, vi } from "vitest";
import { auth, compact, key, mount, node, only, row, useScreen } from "./fixtures/screen";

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

// @vitest-environment jsdom
// 行の何もないところのクリック: 配下の開閉。
import { act } from "preact/test-utils";
import { describe, expect, it } from "vitest";
import { button, click, mount, node, only, row, rowKeys, useScreen } from "./fixtures/screen";

useScreen();

const K = "acme/x#issue1";
const tree = () => only([node("issue", 1, "open", [node("issue", 2, "open")], { author: "alice" })]);
const OPEN = [K, "acme/x#issue2"];

describe("clicking a row", () => {
  it("closes and reopens its children, sharing the state with the triangle", async () => {
    await mount(tree());
    await click(row(K));
    expect(rowKeys()).toEqual([K]);
    expect(button("Expand", row(K)!)).not.toBeNull();
    await click(row(K));
    expect(rowKeys()).toEqual(OPEN);
    await click(button("Collapse", row(K)!));
    expect(rowKeys()).toEqual([K]);
    await click(row(K));
    expect(rowKeys()).toEqual(OPEN);
  });

  it("works on the information beside the title too", async () => {
    await mount(tree());
    await click(row(K)!.querySelector(".ag"));
    expect(rowKeys()).toEqual([K]);
  });

  it("does nothing on a row with nothing under it", async () => {
    await mount(tree());
    await click(row("acme/x#issue2"));
    expect(rowKeys()).toEqual(OPEN);
  });

  it.each([
    ["the title", ".t"],
    ["a person", 'a[aria-label="alice (author)"]'],
  ])("leaves the branch as it is when %s is clicked", async (_name, selector) => {
    await mount(tree());
    const link = row(K)!.querySelector<HTMLAnchorElement>(selector)!;
    link.addEventListener("click", (e) => e.preventDefault()); // jsdom はページ移動を持たない。
    await click(link);
    expect(rowKeys()).toEqual(OPEN);
  });

  it("leaves the branch as it is when the click ends a drag that selected text", async () => {
    await mount(tree());
    await act(() => void getSelection()!.selectAllChildren(row(K)!.querySelector(".t")!));
    await click(row(K));
    expect(rowKeys()).toEqual(OPEN);
    getSelection()!.removeAllRanges();
  });
});

// @vitest-environment jsdom
// 画面の状態と URL の往復: 読み込み直し、戻る、既定値。
import { act } from "preact/test-utils";
import { describe, expect, it, vi } from "vitest";
import {
  button, click, currentTab, mount, query, reload, repoItem, repoLines, rowKeys, search, searchBox, section,
  settingsLink, tab, useScreen,
} from "./fixtures/screen";

useScreen();

const W = "acme/widgets";
const current = (name: string) => repoItem(name)!.hasAttribute("aria-current");
/** ブラウザの戻る。popstate は後から届く。 */
const back = async (check: () => void) => {
  history.back();
  await vi.waitFor(async () => {
    await act(async () => {});
    check();
  });
};

describe("the screen in the URL", () => {
  it("writes nothing for the defaults", async () => {
    await mount();
    expect(location.search).toBe("");
    await click(tab("Done"));
    await click(tab("Active"));
    await click(repoItem("widgets"));
    await click(repoItem("All"));
    expect(location.search).toBe("");
  });

  it.each([
    ["Needs you", "needs"],
    ["In progress", "running"],
    ["Done", "done"],
    ["All", "all"],
  ])("the %s tab is view=%s, and survives a reload", async (name, view) => {
    await mount();
    await click(tab(name));
    expect(query()).toBe(`?view=${view}`);
    await reload();
    expect(currentTab()).toEqual([name]);
  });

  it("repo, view and q together give the same screen again", async () => {
    await mount();
    await click(repoItem("widgets"));
    await click(tab("Needs you"));
    await search("decision");
    expect(query()).toBe("?repo=acme/widgets&view=needs&q=decision");
    const shown = rowKeys();
    await reload();
    expect(rowKeys()).toEqual(shown);
    expect(searchBox().value).toBe("decision");
    expect(currentTab()).toEqual(["Needs you"]);
    expect(current("widgets")).toBe(true);
  });

  it("a search with # and & comes back whole after a reload", async () => {
    await mount();
    await search("fix #20 & más");
    await reload();
    expect(searchBox().value).toBe("fix #20 & más");
  });

  it("back returns to the tab and the repository before", async () => {
    await mount();
    await click(tab("Needs you"));
    await click(repoItem("widgets"));
    await back(() => expect(repoLines()).toEqual(["acme/api-gateway-service", W]));
    expect(currentTab()).toEqual(["Needs you"]);
    await back(() => expect(currentTab()).toEqual(["Active"]));
  });

  it("Settings is page=settings, survives a reload, and back leaves it", async () => {
    await mount();
    await click(settingsLink());
    expect(query()).toBe("?page=settings");
    expect(section("Appearance")).not.toBeNull();
    await reload();
    expect(section("Appearance")).not.toBeNull();
    expect(settingsLink()!.hasAttribute("aria-current")).toBe(true);
    await click(repoItem("widgets"));
    expect(query()).toBe(`?repo=${W}`);
    await back(() => expect(section("Appearance")).not.toBeNull());
  });

  it("typing in the search box adds no history entry", async () => {
    await mount();
    const entries = history.length;
    await search("fix");
    await search("fix for");
    expect(query().replace(/\+/g, " ")).toBe("?q=fix for");
    expect(history.length).toBe(entries);
  });

  it("Show all goes to view=all with the same search", async () => {
    await mount();
    await search("migration");
    await click(button("Show all"));
    expect(query()).toBe("?view=all&q=migration");
  });

  it("an old #repo= address and an unknown view are ignored", async () => {
    history.replaceState(null, "", "/?view=bogus#repo=acme/widgets");
    await mount();
    expect(currentTab()).toEqual(["Active"]);
    expect(current("All")).toBe(true);
  });
});

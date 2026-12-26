// @vitest-environment jsdom
// 設定画面。通知とフォローは Follow.test.tsx。
import { describe, expect, it, vi } from "vitest";
import { demoSnapshots } from "./fixtures/demo";
import { NOW, auth, button, click, compact, demo, host, key, mount, section, settingsLink, source, useScreen } from "./fixtures/screen";

useScreen();

const INSTALL = "https://github.com/apps/atomaton-hub/installations/new";
const open = () => history.replaceState(null, "", "/?page=settings");
const item = (repo: string) => [...section("Repositories")!.querySelectorAll("li")].find((x) => compact(x).includes(repo))!;

describe("settings", () => {
  it("has the five sections in order", async () => {
    open();
    await mount();
    expect([...host.querySelectorAll("main section h2")].map(compact)).toEqual(["Notifications", "Repositories", "Appearance", "Keyboard", "Account"]);
  });

  it("Notifications says that a tree's bell stops its notifications", async () => {
    open();
    await mount();
    expect(compact(section("Notifications"))).toMatch(/tree's bell to stop its notifications/);
  });

  it("Repositories says which fetch failed and since when, and gives no time for the others", async () => {
    const [a, b, c] = demoSnapshots(NOW);
    open();
    await mount(
      source(
        { [a.repo]: { snapshot: a, lastSuccessAt: NOW - 3 * 60_000, lastError: "boom" }, [b.repo]: { snapshot: b, checkedAt: NOW - 3 * 3_600_000 }, [c.repo]: { snapshot: c } },
        { failed: [a.repo] },
      ),
    );
    expect(item(a.repo).getAttribute("data-status")).toBe("failed");
    expect(compact(item(a.repo))).toContain("showing data from 3m ago");
    expect(item(b.repo).getAttribute("data-status")).toBe("stale");
    expect(compact(item(b.repo))).toContain("Not synced: last checked 3h ago");
    expect(item(c.repo).getAttribute("data-status")).toBe("ok");
    expect(compact(item(c.repo))).not.toContain("ago");
  });

  it("can refresh now", async () => {
    const src = demo();
    open();
    await mount(src);
    await click(button("Refresh now", section("Repositories")!));
    expect(src.refreshNow).toHaveBeenCalled();
  });

  it("links to the GitHub App settings in a new tab, only when the address is known", async () => {
    open();
    await mount(demo(), auth(), () => {}, INSTALL);
    const link = section("Repositories")!.querySelector<HTMLAnchorElement>("a.install-link")!;
    expect(link.getAttribute("href")).toBe(INSTALL);
    expect(link.target).toBe("_blank");
    expect(link.rel).toBe("noopener noreferrer");
  });

  it("has no such link without an address", async () => {
    open();
    await mount();
    expect(host.querySelector("a.install-link")).toBeNull();
  });

  it("Appearance picks the theme and remembers it", async () => {
    open();
    await mount();
    const choice = (name: string) => button(name, section("Appearance")!)!;
    const pressed = () => ["System", "Light", "Dark"].filter((n) => choice(n).getAttribute("aria-pressed") === "true");
    expect(pressed()).toEqual(["System"]);
    await click(choice("Dark"));
    expect(pressed()).toEqual(["Dark"]);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("hub.theme")).toBe("dark");
    await click(choice("System"));
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it("Keyboard lists the shortcuts of the tree screen", async () => {
    open();
    await mount();
    expect([...section("Keyboard")!.querySelectorAll("kbd")].map(compact)).toEqual(["j / k", "h / l", "Enter", "/", "Esc", "t"]);
    expect(compact(section("Keyboard"))).toContain("Open on GitHub");
  });

  it("row keys do nothing to the tree behind it, and leave arrow keys to scroll the page", async () => {
    const openUrl = vi.fn();
    await mount(demo(), auth(), openUrl);
    await key("j");
    await click(settingsLink());
    await key("Enter");
    await key("j");
    await key("Enter");
    expect(openUrl).not.toHaveBeenCalled();
    const down = new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true });
    document.body.dispatchEvent(down);
    expect(down.defaultPrevented).toBe(false);
  });

  it("Account shows who is signed in and logs out", async () => {
    const a = auth();
    open();
    await mount(demo({ user: "alice" }), a);
    expect(compact(section("Account"))).toContain("@alice");
    await click(button("Log out", section("Account")!));
    await expect.poll(() => a.logout).toHaveBeenCalled();
  });
});

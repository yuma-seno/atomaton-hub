// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { followTheme } from "./favicon";

let dark = false;
let onChange = () => {};

const href = () => document.querySelector('link[rel="icon"]')!.getAttribute("href");

beforeEach(() => {
  dark = false;
  document.head.innerHTML = '<link rel="icon" href="/favicon-light.svg">';
  vi.stubGlobal("matchMedia", (query: string) => ({
    get matches() {
      return query === "(prefers-color-scheme: dark)" && dark;
    },
    addEventListener: (_type: "change", listener: () => void) => (onChange = listener),
  }));
});

describe("followTheme", () => {
  it("picks the icon of the current theme at startup", () => {
    dark = true;
    followTheme();
    expect(href()).toBe("/favicon-dark.svg");
  });

  it("switches when the theme changes", () => {
    followTheme();
    expect(href()).toBe("/favicon-light.svg");
    dark = true;
    onChange();
    expect(href()).toBe("/favicon-dark.svg");
  });

  // 隠れたタブには change が届かないことがある。
  it("catches up when the tab becomes visible again", () => {
    followTheme();
    dark = true;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(href()).toBe("/favicon-dark.svg");
    dark = false;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(href()).toBe("/favicon-light.svg");
  });
});

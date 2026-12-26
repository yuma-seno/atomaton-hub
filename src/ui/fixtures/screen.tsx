/**
 * 画面のテストの足場。App を載せて、利用者に見えるもの（タブ、サイドバー、行、設定の区切り）を引く。
 * 本番のコードからは読まない。
 */
import { render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, vi } from "vitest";
import type { AuthState } from "../../auth";
import type { Node, RepoSnapshot } from "../../model/types";
import { App, type AuthPort } from "../App";
import type { RepoEntry, StoreSource, StoreState } from "../source";
import { demoSnapshots } from "./demo";

export const NOW = 1_800_000_000_000;
export let host: HTMLElement;

/** 各テストの前に、空の画面・URL・保存値にする。テストファイルの先頭で呼ぶ。 */
export function useScreen(): void {
  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
    localStorage.clear();
    history.replaceState(null, "", "/");
    delete document.documentElement.dataset.theme;
  });
  afterEach(async () => {
    await act(() => void render(null, host));
    host.remove();
  });
}

export function source(repos: Record<string, Partial<RepoEntry> & { snapshot: RepoSnapshot | null }>, extra: Partial<StoreState> = {}): StoreSource {
  const state: StoreState = {
    partial: false,
    user: null,
    lastError: null,
    progress: { done: 0, total: 0 },
    refreshing: false,
    fromCache: false,
    lastSyncAt: NOW - 42_000,
    staleAfterMs: 90 * 60_000,
    failed: [],
    changed: [],
    ...extra,
    repos: Object.fromEntries(Object.entries(repos).map(([k, v]) => [k, { lastSuccessAt: NOW - 42_000, checkedAt: NOW - 42_000, contentHash: null, lastError: null, ...v }])),
  };
  return { subscribe: () => () => {}, getState: () => state, refreshNow: vi.fn() };
}

export const demo = (extra: Partial<StoreState> = {}) => source(Object.fromEntries(demoSnapshots(NOW).map((s) => [s.repo, { snapshot: s }])), extra);

/** 1 リポだけの画面。 */
export const only = (roots: Node[]) => source({ "acme/x": { snapshot: { version: 1, repo: "acme/x", source: "data.json", fetchedAt: NOW, roots } } });

export const node = (kind: Node["kind"], number: number, state: Node["state"], children: Node[] = [], extra: Partial<Node> = {}): Node => ({
  kind, number, title: `t${number}`, state, updatedAt: NOW - number * 60_000, author: null, agent: null, agentLive: false, commenters: [], children, ...extra,
});

export const auth = (s: AuthState = "signed-in"): AuthPort => ({ subscribe: (l) => (l(s), () => {}), login: vi.fn(), logout: vi.fn() });

export async function mount(src: StoreSource = demo(), a: AuthPort = auth(), openUrl: (u: string) => void = () => {}, installUrl: string | null = null) {
  const loadInstallUrl = () => Promise.resolve(installUrl);
  await act(() => void render(<App source={src} auth={a} clock={() => NOW} openUrl={openUrl} loadInstallUrl={loadInstallUrl} />, host));
}
/** 読み込み直し。URL と保存値は残る。 */
export async function reload(src: StoreSource = demo()) {
  await act(() => void render(null, host));
  await mount(src);
}

export const key = (k: string, target: EventTarget = document.body) =>
  act(() => void target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })));
export const click = (el: Element | null | undefined) => {
  if (!el) throw new Error("nothing to click");
  return act(() => void (el as HTMLElement).click());
};
export const compact = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
const all = (selector: string, within: Element = host) => [...within.querySelectorAll<HTMLElement>(selector)];
export const button = (label: string, within: Element = host) =>
  all("button, a", within).find((b) => (b.getAttribute("aria-label") ?? compact(b)) === label) ?? null;

export const rows = () => all(".row");
export const rowKeys = () => rows().map((r) => r.getAttribute("data-key"));
export const row = (k: string) => host.querySelector<HTMLElement>(`.row[data-key="${k}"]`);
export const repoLine = (repo: string) => host.querySelector<HTMLElement>(`.rh[data-key="repo:${repo}"]`);
export const repoLines = () => all(".rh").map((h) => h.getAttribute("data-key")!.replace("repo:", ""));

/** 「名前 件数」の形に揃える。 */
const labelled = (el: Element) => compact(el).replace(/\s*(\d+)$/, " $1");

export const tabs = () => all('[aria-label="Views"] a, [aria-label="Views"] button');
export const tabLabels = () => tabs().map(labelled);
export const tab = (name: string) => tabs().find((t) => labelled(t).replace(/ \d+$/, "") === name);
export const currentTab = () => tabs().filter((t) => t.hasAttribute("aria-current")).map((t) => labelled(t).replace(/ \d+$/, ""));

export const sidebar = () => host.querySelector('nav[aria-label="Repositories"]');
const sideItems = () => (sidebar() ? all("a, button", sidebar()!) : []);
export const settingsLink = () => sideItems().find((i) => compact(i).endsWith("Settings"));
export const repoItems = () => sideItems().filter((i) => !compact(i).endsWith("Settings"));
export const repoItemLabels = () => repoItems().map(labelled);
export const repoItem = (name: string) => repoItems().find((i) => labelled(i).replace(/ \d+$/, "") === name);

export const searchBox = () => host.querySelector<HTMLInputElement>('header input[name="q"]')!;
export const search = (value: string) =>
  act(() => {
    searchBox().value = value;
    searchBox().dispatchEvent(new Event("input", { bubbles: true }));
  });

/** 設定画面の区切り。見出しで引く。 */
export const section = (name: string) => all("section").find((s) => compact(s.querySelector("h2")) === name) ?? null;
export const query = () => decodeURIComponent(location.search);

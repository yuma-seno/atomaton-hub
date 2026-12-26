// @vitest-environment jsdom
// 起動してから一覧が出るまでを、本物のストアと画面で見る。差し替えるのは外との通信だけ。
import { render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const githubMock = vi.fn();
const workerMock = vi.fn();
vi.mock("../auth", () => ({
  githubFetch: (path: string) => githubMock(path),
  workerFetch: (path: string) => workerMock(path),
  subscribeAuthState: (l: (s: string) => void) => (l("signed-in"), () => {}),
}));

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const data = (number: number, state: string) =>
  JSON.stringify({
    schemaVersion: 2,
    issues: [{ number, state, title: `issue ${number}`, labels: [], commenters: [], updatedAt: "2026-12-01T00:00:00Z", children: [], prs: [] }],
    unlinkedPrs: [],
  });
const bodies: Record<string, string> = { "o/a": data(1, "open"), "o/b": data(2, "needs") };

let release: Record<string, () => void>;
let host: HTMLElement;
let store: typeof import("../data/store");

const flush = () => act(async () => void (await new Promise((r) => setTimeout(r, 0))));
const heads = () => [...host.querySelectorAll(".rh")].map((h) => h.getAttribute("data-key"));
const click = (el: Element | null | undefined) => act(() => void (el as HTMLElement).click());

beforeEach(async () => {
  localStorage.clear();
  history.replaceState(null, "", "/");
  release = {};
  const waits = Object.fromEntries(Object.keys(bodies).map((n) => [n, new Promise<void>((r) => (release[n] = r))]));
  githubMock.mockReset().mockImplementation(async () => json({ login: "me" }));
  workerMock.mockReset().mockImplementation(async (path: string) => {
    if (path === "/snapshots") {
      return json({
        snapshots: Object.keys(bodies).map((repo) => ({ repo, content_hash: "h1", changed_at: 1, checked_at: Date.now(), last_error: null })),
      });
    }
    const name = path.replace("/snapshots/", "");
    if (!(name in bodies)) return json({}, 404);
    await waits[name];
    return new Response(bodies[name]);
  });
  vi.resetModules();
  store = await import("../data/store");
  const { App } = await import("./App");
  const source = { subscribe: store.subscribeStore, getState: store.getStoreState, refreshNow: () => void store.refreshNow() };
  const auth = { subscribe: (l: (s: "signed-in") => void) => (l("signed-in"), () => {}), login: vi.fn(), logout: vi.fn() };
  host = document.createElement("div");
  document.body.appendChild(host);
  await act(() => void render(<App source={source} auth={auth} />, host));
  await act(() => void store.start());
  await flush();
});
afterEach(async () => {
  store.stop();
  // preact は後始末の effect をタイマーへ回す。act の外だと jsdom の破棄後に走り、CI で未処理エラーになる。
  await act(() => void render(null, host));
  host.remove();
});

describe("保存値が無いときの起動", () => {
  it("本文が 1 つも届く前に、リポの行を名前順で出す", () => {
    expect(heads()).toEqual(["repo:o/a", "repo:o/b"]);
  });

  it("本文は届いたものから行に入り、行は飛ばない。並べ替えは全部届いてから", async () => {
    release["o/b"]();
    await flush();
    expect(heads()).toEqual(["repo:o/a", "repo:o/b"]);
    expect(host.querySelector('.row[data-key="o/b#issue2"]')).not.toBeNull();
    release["o/a"]();
    await flush();
    expect(heads()).toEqual(["repo:o/b", "repo:o/a"]);
  });

  it("ログイン名は、ストアが確かめたものを出し、/user は 1 回だけ呼ぶ", async () => {
    await click([...host.querySelectorAll('nav[aria-label="Repositories"] a, nav[aria-label="Repositories"] button')].find((x) => x.textContent!.includes("Settings")));
    expect(host.querySelector("main")!.textContent).toContain("@me");
    expect(githubMock).toHaveBeenCalledTimes(1);
  });
});

import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { AuthState } from "../auth";
import { buildQueue, buildTrees, countByDisplayState, type DisplayState, nodeUrl } from "../model/derive";
import { type Filter, matchesFilter, parseHash, serializeHash, toggle } from "./filter";
import { Banners, HelpDialog, LoginPanel, NoRepos, RepoList, SettingsDialog } from "./Panels";
import { FilterBar, Header, Tiles } from "./Header";
import { Queue, rowKey } from "./Queue";
import { applyTheme, loadSettings, loadTheme, nextTheme, saveSettings, saveTheme, toThresholds, type Settings, type ThemeChoice } from "./settings";
import type { StoreSource } from "./source";
import { Tree } from "./Tree";
import { filterGroups, flattenTree } from "./tree";

/** 認証モジュール（src/auth）との接点。テストでは差し替える。 */
export interface AuthPort {
  subscribe(listener: (s: AuthState) => void): () => void;
  login(): void;
  logout(): void;
}

export interface AppProps {
  source: StoreSource;
  auth: AuthPort;
  /** 現在時刻。テストで固定する。 */
  clock?: () => number;
  loadUser?: () => Promise<string | null>;
  loadInstallUrl?: () => Promise<string | null>;
  openUrl?: (url: string) => void;
}

const NARROW = "(max-width: 719.98px)";
const isNarrow = () => typeof matchMedia === "function" && matchMedia(NARROW).matches;
const defaultOpen = (url: string) => void window.open(url, "_blank", "noopener,noreferrer");

function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
}

export function App({ source, auth, clock = Date.now, loadUser, loadInstallUrl, openUrl = defaultOpen }: AppProps) {
  const [authState, setAuthState] = useState<AuthState>("signed-in");
  const [, setVersion] = useState(0);
  const [now, setNow] = useState(clock());
  // 狭い画面は件数タイルとキューだけで、最初は needs。hash に状態があればそれを優先する。
  const [filter, setFilterState] = useState<Filter>(() => {
    const f = parseHash(location.hash);
    return isNarrow() && f.states.length === 0 ? { ...f, states: ["needs"] } : f;
  });
  const [view, setView] = useState<"queue" | "tree">("queue");
  const [narrow, setNarrow] = useState(isNarrow());
  const [theme, setTheme] = useState<ThemeChoice>(loadTheme);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [overlay, setOverlay] = useState<"help" | "settings" | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [user, setUser] = useState<string | null>(null);
  const [installUrl, setInstallUrl] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => auth.subscribe(setAuthState), [auth]);
  useEffect(() => source.subscribe(() => setVersion((v) => v + 1)), [source]);
  useEffect(() => {
    const id = setInterval(() => setNow(clock()), 30_000);
    return () => clearInterval(id);
  }, [clock]);
  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => {
    if (authState === "signed-in") void loadUser?.().then(setUser, () => setUser(null));
  }, [authState, loadUser]);
  useEffect(() => void loadInstallUrl?.().then(setInstallUrl, () => setInstallUrl(null)), [loadInstallUrl]);
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const mq = matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const setFilter = useCallback((f: Filter) => {
    setFilterState(f);
    // replaceState は hashchange を起こさない。戻るボタンの履歴を絞り込みごとに積まないためでもある。
    history.replaceState(null, "", serializeHash(f) || location.pathname + location.search);
  }, []);
  useEffect(() => {
    const on = () => setFilterState(parseHash(location.hash));
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);

  const thresholds = useMemo(() => toThresholds(settings), [settings]);
  const state = source.getState();
  const entries = Object.entries(state.repos).filter(([, e]) => !e.excluded);
  const snapshots = entries.flatMap(([, e]) => (e.snapshot ? [e.snapshot] : []));
  const failed = entries.filter(([, e]) => e.lastError !== null);
  const lastSyncAt = entries.reduce<number | null>((m, [, e]) => (e.lastSuccessAt !== null && (m === null || e.lastSuccessAt > m) ? e.lastSuccessAt : m), null);
  const effView = narrow ? "queue" : view;

  const counts = countByDisplayState(snapshots, now, thresholds);
  const queueRows = useMemo(
    () => buildQueue(snapshots, now, thresholds).filter((r) => matchesFilter(r, filter, now)),
    [state, now, thresholds, filter],
  );
  const treeItems = useMemo(
    () => flattenTree(filterGroups(buildTrees(snapshots, now, thresholds), filter, now), overrides),
    [state, now, thresholds, filter, overrides],
  );

  // 選択可能な項目と、その Enter / o の挙き先。
  const nav = useMemo(() => {
    if (effView === "queue") return queueRows.map((r) => ({ key: rowKey(r), url: nodeUrl(r.repo, r.node), parentKey: null as string | null, hasChildren: false, expanded: false }));
    return treeItems.map((i) => ({ key: i.key, url: i.entry ? nodeUrl(i.repo, i.entry.node) : null, parentKey: i.parentKey, hasChildren: i.hasChildren, expanded: i.expanded }));
  }, [effView, queueRows, treeItems]);

  const setOpen = (key: string, open: boolean) => setOverrides((o) => ({ ...o, [key]: open }));
  const toggleState = (s: DisplayState) => setFilter({ ...filter, states: toggle(filter.states, s) });
  const cycleTheme = () => {
    const t = nextTheme(theme);
    setTheme(t);
    saveTheme(t);
  };
  const changeSettings = (s: Settings) => {
    setSettings(s);
    saveSettings(s);
  };

  // キー操作。毎回の描画で作り直し、最新の状態を見る。
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      if (overlay) setOverlay(null);
      else if (isTyping(e.target)) {
        (e.target as HTMLElement).blur();
        if (filter.q) setFilter({ ...filter, q: "" });
      } else {
        setFilter({ repos: [], states: [], age: null, q: "" });
        setSelected(null);
      }
      return;
    }
    if (isTyping(e.target) || overlay) return;
    const idx = nav.findIndex((n) => n.key === selected);
    const cur = idx >= 0 ? nav[idx] : null;
    switch (e.key) {
      case "j":
      case "ArrowDown":
        if (nav.length) setSelected(nav[Math.min(nav.length - 1, idx + 1)].key);
        break;
      case "k":
      case "ArrowUp":
        if (nav.length) setSelected(nav[Math.max(0, idx - 1)].key);
        break;
      case "Enter":
      case "o":
        if (cur?.url) openUrl(cur.url);
        else if (cur?.hasChildren) setOpen(cur.key, !cur.expanded);
        break;
      case "h":
      case "ArrowLeft":
        if (effView !== "tree" || !cur) break;
        if (cur.hasChildren && cur.expanded) setOpen(cur.key, false);
        else if (cur.parentKey) setSelected(cur.parentKey);
        break;
      case "l":
      case "ArrowRight":
        if (effView === "tree" && cur?.hasChildren && !cur.expanded) setOpen(cur.key, true);
        break;
      case "/":
        searchRef.current?.focus();
        break;
      case "1":
        setView("queue");
        break;
      case "2":
        setView("tree");
        break;
      case "n":
        toggleState("needs");
        break;
      case "s":
        toggleState("stale");
        break;
      case "r":
        toggleState("running");
        break;
      case "t":
        cycleTheme();
        break;
      case "?":
        setOverlay("help");
        break;
      default:
        return;
    }
    e.preventDefault();
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => keyRef.current(e);
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, []);
  useEffect(() => {
    if (selected) document.querySelector(`[data-key="${CSS.escape(selected)}"]`)?.scrollIntoView?.({ block: "nearest" });
  }, [selected]);

  const signedOut = authState === "signed-out";
  const repoNames = entries.map(([r]) => r).sort();

  return (
    <div class="app">
      <Header
        lastSyncAt={lastSyncAt}
        now={now}
        repoCount={entries.length}
        user={user}
        installUrl={installUrl}
        theme={theme}
        onTheme={cycleTheme}
        onSettings={() => setOverlay("settings")}
        onRefresh={() => source.refreshNow()}
        onLogout={signedOut ? null : auth.logout}
      />
      <Banners auth={authState} onLogin={auth.login} failed={failed} now={now} rateLimitedUntil={state.rateLimitedUntil} />
      {signedOut ? (
        <LoginPanel onLogin={auth.login} installUrl={installUrl} />
      ) : (
        <main>
          <Tiles counts={counts} filter={filter} onToggle={toggleState} />
          {entries.length === 0 && !state.discovering ? (
            <NoRepos installUrl={installUrl} />
          ) : (
            <>
              <RepoList entries={entries} installUrl={installUrl} />
              <FilterBar filter={filter} repos={repoNames} view={effView} onView={setView} onChange={setFilter} searchRef={searchRef} />
              {state.discovering && entries.length === 0 ? <p class="empty">リポジトリを探しています…</p> : null}
              {effView === "queue" ? (
                <Queue rows={queueRows} now={now} selectedKey={selected} onSelect={setSelected} />
              ) : (
                <Tree items={treeItems} now={now} selectedKey={selected} onSelect={setSelected} onToggle={(k) => setOpen(k, !treeItems.find((i) => i.key === k)?.expanded)} />
              )}
            </>
          )}
        </main>
      )}
      {overlay === "help" ? <HelpDialog onClose={() => setOverlay(null)} /> : null}
      {overlay === "settings" ? <SettingsDialog settings={settings} onChange={changeSettings} onClose={() => setOverlay(null)} /> : null}
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { AuthState } from "../auth";
import { buildQueue, buildTrees, nodeUrl } from "../model/derive";
import { type Filter, matchesFilter, parseHash, serializeHash } from "./filter";
import { Banners, HelpDialog, LoginPanel, NoRepos, SettingsDialog, Skeleton, StatusDialog } from "./Panels";
import { FilterBar, Header, type SectionId, Summary } from "./Header";
import { doneRows, type ListRow, Queue, repoCounts, rowKey, Section } from "./Queue";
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

/** 初期の開閉。進行中と、そのほかは畳む。幅によらず同じ（スマホでも要対応と止まっているだけ開く）。 */
const INITIAL_OPEN: Record<SectionId, boolean> = { needs: true, stale: true, running: false, rest: false };
const defaultOpen = (url: string) => void window.open(url, "_blank", "noopener,noreferrer");

function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
}

export function App({ source, auth, clock = Date.now, loadUser, loadInstallUrl, openUrl = defaultOpen }: AppProps) {
  const [authState, setAuthState] = useState<AuthState>("signed-in");
  const [, setVersion] = useState(0);
  const [now, setNow] = useState(clock());
  const [filter, setFilterState] = useState<Filter>(() => parseHash(location.hash));
  const [view, setView] = useState<"queue" | "tree">("queue");
  const [open, setOpenSections] = useState(INITIAL_OPEN);
  const [jump, setJump] = useState<SectionId | null>(null);
  const [rowOpen, setRowOpen] = useState<Record<string, boolean>>({});
  const [theme, setTheme] = useState<ThemeChoice>(loadTheme);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [overlay, setOverlay] = useState<"help" | "settings" | "status" | null>(null);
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
    if (jump) document.getElementById(`sec-${jump}`)?.scrollIntoView?.({ block: "start" });
    setJump(null);
  }, [jump]);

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
  const changed = useMemo(() => new Set(state.changed), [state.changed]);
  const failedAt = new Map(state.failed.map((r) => [r, state.repos[r]?.lastSuccessAt ?? null]));

  const sections = useMemo(() => {
    const keep = (r: ListRow) => matchesFilter(r, filter);
    const queue = buildQueue(snapshots, now, thresholds).filter(keep);
    const of = (d: string) => queue.filter((r) => r.display === d);
    return {
      needs: of("needs"),
      stale: of("stale"),
      running: of("running"),
      rest: [...of("open"), ...doneRows(snapshots).filter(keep)] as ListRow[],
    };
  }, [state, now, thresholds, filter]);
  const treeItems = useMemo(
    () => flattenTree(filterGroups(buildTrees(snapshots, now, thresholds), filter), overrides),
    [state, now, thresholds, filter, overrides],
  );

  // 選択可能な項目と、その Enter / o の挙き先。見えている行だけ。
  const nav = useMemo(() => {
    if (view === "queue") {
      const rows = (Object.keys(sections) as SectionId[]).flatMap((id) => (open[id] ? sections[id] : []));
      return rows.map((r) => ({ key: rowKey(r), url: nodeUrl(r.repo, r.node), parentKey: null as string | null, hasChildren: true, expanded: !!rowOpen[rowKey(r)] }));
    }
    return treeItems.map((i) => ({ key: i.key, url: i.entry ? nodeUrl(i.repo, i.entry.node) : null, parentKey: i.parentKey, hasChildren: i.hasChildren, expanded: i.expanded }));
  }, [view, sections, open, rowOpen, treeItems]);

  const setOpen = (key: string, o: boolean) => setOverrides((v) => ({ ...v, [key]: o }));
  const toggleSection = (id: SectionId) => setOpenSections((o) => ({ ...o, [id]: !o[id] }));
  const jumpTo = (id: SectionId) => {
    setOpenSections((o) => ({ ...o, [id]: true }));
    setJump(id);
  };
  // 行は queue では詳細の開閉、tree では子の開閉。
  const setExpanded = (key: string, o: boolean) => (view === "queue" ? setRowOpen((v) => ({ ...v, [key]: o })) : setOpen(key, o));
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
        setFilter({ repos: [], q: "" });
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
        if (!cur) break;
        if (cur.hasChildren && cur.expanded) setExpanded(cur.key, false);
        else if (cur.parentKey) setSelected(cur.parentKey);
        break;
      case "l":
      case "ArrowRight":
        if (cur?.hasChildren && !cur.expanded) setExpanded(cur.key, true);
        break;
      case "/":
        searchRef.current?.focus();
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
  const loading = entries.length === 0 && (state.refreshing || state.discovering);

  // 行を押すと選択し、親の道筋と PR を開閉する。
  const pickRow = (key: string) => {
    setSelected(key);
    setRowOpen((v) => ({ ...v, [key]: !v[key] }));
  };

  const section = (id: SectionId, label: string, empty: string, showState = false) => (
    <Section id={id} label={label} count={sections[id].length} open={open[id]} onToggle={() => toggleSection(id)} hint={repoCounts(sections[id])}>
      <Queue rows={sections[id]} now={now} selectedKey={selected} expanded={rowOpen} changed={changed} failedAt={failedAt} showState={showState} empty={empty} onSelect={pickRow} />
    </Section>
  );

  return (
    <div class="app">
      <Header
        refreshing={state.refreshing}
        progress={state.progress}
        fromCache={state.fromCache}
        lastSyncAt={state.lastSyncAt}
        now={now}
        failedCount={state.failed.length}
        user={user}
        installUrl={installUrl}
        theme={theme}
        treeView={view === "tree"}
        onTheme={cycleTheme}
        onRefresh={() => source.refreshNow()}
        onSettings={() => setOverlay("settings")}
        onStatus={() => setOverlay("status")}
        onHelp={() => setOverlay("help")}
        onToggleTree={() => setView(view === "tree" ? "queue" : "tree")}
        onLogout={signedOut ? null : auth.logout}
      />
      <Banners auth={authState} onLogin={auth.login} now={now} rateLimitedUntil={state.rateLimitedUntil} />
      {signedOut ? (
        <LoginPanel onLogin={auth.login} installUrl={installUrl} />
      ) : (
        <main>
          {loading ? (
            <Skeleton progress={state.progress} />
          ) : entries.length === 0 ? (
            <NoRepos installUrl={installUrl} />
          ) : (
            <>
              <Summary counts={{ needs: sections.needs.length, stale: sections.stale.length, running: sections.running.length }} onJump={jumpTo} />
              <FilterBar filter={filter} repos={repoNames} onChange={setFilter} searchRef={searchRef} />
              {view === "queue" ? (
                <>
                  {section("needs", "要対応", "いま判断を待っているものはありません。")}
                  {section("stale", "止まっている", "止まっているものはありません。")}
                  {section("running", "進行中", "進行中のものはありません。")}
                  {section("rest", "そのほか open・完了", "該当するものはありません。", true)}
                </>
              ) : (
                <Tree items={treeItems} now={now} selectedKey={selected} onSelect={setSelected} onToggle={(k) => setOpen(k, !treeItems.find((i) => i.key === k)?.expanded)} />
              )}
            </>
          )}
        </main>
      )}
      {overlay === "help" ? <HelpDialog onClose={() => setOverlay(null)} /> : null}
      {overlay === "settings" ? <SettingsDialog settings={settings} onChange={changeSettings} onClose={() => setOverlay(null)} /> : null}
      {overlay === "status" ? <StatusDialog entries={entries} failed={state.failed} now={now} installUrl={installUrl} onClose={() => setOverlay(null)} /> : null}
    </div>
  );
}

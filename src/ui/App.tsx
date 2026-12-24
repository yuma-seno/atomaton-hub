import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { AuthState } from "../auth";
import { buildTrees, countByState, newIssueUrl, type RepoGroup } from "../model/derive";
import { type Filter, isFilterActive, parseHash, serializeHash } from "./filter";
import { FilterBar, Header, Hero, type Bulk, Tools } from "./Header";
import { NewIssueDialog } from "./NewIssueDialog";
import { Bell, type NotifyPort, useUnread } from "./Notifications";
import { useNotifySettings } from "./notifySettings";
import { forgetPush } from "../notify/push";
import { notifications } from "../notify/store";
import type { NotifyEvent } from "../notify/store";
import { Banners, HelpDialog, LoginPanel, NoRepos, Skeleton, StatusDialog } from "./Panels";
import { applyTheme, loadTheme, loadView, nextTheme, saveTheme, saveView, type ThemeChoice, type ViewChoice } from "./settings";
import type { StoreSource } from "./source";
import { countEntries, filterGroups, flattenEntries, flattenTree, nodeKey, repoKey, type StatusFilter, type TreeItem } from "./tree";
import { CardView, ListView } from "./Views";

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
  loadInstallUrl?: () => Promise<string | null>;
  openUrl?: (url: string) => void;
  notify?: NotifyPort;
}

const defaultOpen = (url: string) => void window.open(url, "_blank", "noopener,noreferrer");

function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
}

export function App({ source, auth, clock = Date.now, loadInstallUrl, openUrl = defaultOpen, notify = notifications }: AppProps) {
  const [authState, setAuthState] = useState<AuthState>("signed-in");
  const [, setVersion] = useState(0);
  const [now, setNow] = useState(clock());
  const [filter, setFilterState] = useState<Filter>(() => parseHash(location.hash));
  const [status, setStatus] = useState<StatusFilter>("needs");
  const [view, setViewState] = useState<ViewChoice>(loadView);
  const [theme, setTheme] = useState<ThemeChoice>(loadTheme);
  const [overlay, setOverlay] = useState<"help" | "status" | "new-issue" | null>(null);
  // 詳細を開いている行。
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  // 親ごとの「PR を出す」上書き。取得 1 周の差し替えでは触らない（手で開閉した状態を保つ）。
  const [prs, setPrs] = useState<Record<string, boolean>>({});
  const [bulk, setBulk] = useState<Bulk | null>(null);
  const [installUrl, setInstallUrl] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => auth.subscribe(setAuthState), [auth]);
  useEffect(() => source.subscribe(() => setVersion((v) => v + 1)), [source]);
  useEffect(() => {
    const id = setInterval(() => setNow(clock()), 30_000);
    return () => clearInterval(id);
  }, [clock]);
  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => void loadInstallUrl?.().then(setInstallUrl, () => setInstallUrl(null)), [loadInstallUrl]);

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

  const state = source.getState();
  const { follows, push, error } = useNotifySettings(authState === "signed-in", state.user);
  const entries = Object.entries(state.repos);
  const snapshots = entries.flatMap(([, e]) => (e.snapshot ? [e.snapshot] : []));
  const changed = useMemo(() => new Set(state.changed), [state.changed]);
  // しきい値を知らないうち（キャッシュの表示中）は、停滞と決めない。
  const staleAfter = state.staleAfterMs ?? Infinity;
  const stale = entries.flatMap(([r, e]) => (e.checkedAt !== null && now - e.checkedAt > staleAfter ? [r] : [])).sort();
  const failedAt = new Map(state.failed.map((r) => [r, state.repos[r]?.lastSuccessAt ?? null]));

  // 取得中は state が差し替わるまで同じ並びを保つ（#35）。並びは buildTrees が決める。
  // partial の間は名前順で固定し、本文が届いたリポの中身だけを入れる。
  const allGroups = useMemo(
    (): RepoGroup[] =>
      state.partial
        ? entries
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([repo, e]) => (e.snapshot ? buildTrees([e.snapshot])[0] : { repo, aggregate: "open", trees: [] }))
        : buildTrees(snapshots),
    [state],
  );
  const loadingRepos = new Set(state.partial ? entries.flatMap(([r, e]) => (e.snapshot === null && e.lastError === null ? [r] : [])) : []);
  const counts = useMemo(() => countByState(snapshots), [state]);
  const statusCounts: Record<StatusFilter, number> = {
    all: countEntries(allGroups.flatMap((g) => g.trees)).total,
    needs: counts.needs,
    running: counts.running,
  };
  const expandAll = status !== "all" || isFilterActive(filter);
  const groups = useMemo(() => {
    const found = filterGroups(allGroups, filter, status);
    if (!state.partial) return found;
    // 読み込み中は、状態の絞り込みで中身が空になるリポも見出しを残す（行を動かさない）。
    return allGroups
      .filter((g) => !filter.repos.length || filter.repos.includes(g.repo))
      .map((g) => found.find((f) => f.repo === g.repo) ?? { ...g, trees: [] });
  }, [allGroups, filter, status]);
  // 見えている行。キー操作の移動先。カードは needs の無いリポを畳む。
  const items: TreeItem[] = useMemo(
    () =>
      view === "list"
        ? flattenTree(groups, overrides, expandAll, prs)
        : groups.flatMap((g) => (!expandAll && overrides[repoKey(g.repo)] !== true && countEntries(g.trees).needs === 0 ? [] : flattenEntries(g.repo, g.trees, overrides, expandAll, 0, null, prs))),
    [view, groups, overrides, expandAll, prs],
  );

  const setOpen = (key: string, o: boolean) => {
    setBulk(null);
    setOverrides((v) => ({ ...v, [key]: o }));
  };
  const toggleKey = (key: string) => setOpen(key, !items.find((i) => i.key === key)?.expanded);
  const togglePrs = (key: string) => {
    setBulk(null);
    setPrs((v) => ({ ...v, [key]: !((items.find((i) => i.key === key)?.hiddenPrs ?? 0) === 0) }));
  };
  // 行を押す: 詳細と、配下（PR も）の開閉。
  const toggleRow = (key: string) => {
    const open = !opened.has(key);
    setOpened((v) => {
      const next = new Set(v);
      if (open) next.add(key);
      else next.delete(key);
      return next;
    });
    setOpen(key, open);
    // 閉じるときは PR の上書きを消し、三角で開き直したら既定の出し方に戻るようにする。
    setPrs(({ [key]: _, ...rest }) => (open ? { ...rest, [key]: true } : rest));
  };
  // 全体の開閉。リポも Issue も PR も、今あるキーすべてに上書きを置く。
  const setAll = (mode: Bulk) => {
    const open = mode !== "collapse";
    const keys = allGroups.flatMap((g) => [repoKey(g.repo), ...flattenEntries(g.repo, g.trees, {}, true, 0, null).map((i) => i.key)]);
    if (mode === "collapse") setOpened(new Set());
    setOverrides(Object.fromEntries(keys.map((k) => [k, open])));
    setPrs(mode === "expand" ? Object.fromEntries(keys.map((k) => [k, true])) : {});
    setBulk(mode);
  };
  const setView = (v: ViewChoice) => {
    setViewState(v);
    saveView(v);
  };
  const cycleTheme = () => {
    const t = nextTheme(theme);
    setTheme(t);
    saveTheme(t);
  };
  // 通知の行: GitHub を新しいタブで開く（/issues/N は PR にも転送される）。
  const openEvent = (e: NotifyEvent) => openUrl(`https://github.com/${e.repo}/issues/${e.number}`);
  const unread = useUnread(notify);
  useEffect(() => {
    document.title = unread > 0 ? `(${unread}) atomaton hub` : "atomaton hub";
  }, [unread]);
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
        setStatus("all");
        setSelected(null);
      }
      return;
    }
    if (isTyping(e.target) || overlay) return;
    const idx = items.findIndex((n) => n.key === selected);
    const cur = idx >= 0 ? items[idx] : null;
    switch (e.key) {
      case "j":
      case "ArrowDown":
        if (items.length) setSelected(items[Math.min(items.length - 1, idx + 1)].key);
        break;
      case "k":
      case "ArrowUp":
        if (items.length) setSelected(items[Math.max(0, idx - 1)].key);
        break;
      case "Enter":
      case "o":
        // フォーカス中のボタンやリンクは自分の動作を持つ。
        if ((e.target as HTMLElement).closest?.("button, a, [role=button]")) return;
        if (cur?.entry) toggleRow(cur.key);
        else if (cur?.hasChildren) setOpen(cur.key, !cur.expanded);
        break;
      case "h":
      case "ArrowLeft":
        if (!cur) break;
        if (cur.hasChildren && cur.expanded) setOpen(cur.key, false);
        else if (cur.parentKey) setSelected(cur.parentKey);
        break;
      case "l":
      case "ArrowRight":
        if (cur?.hasChildren && !cur.expanded) setOpen(cur.key, true);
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
  const loading = entries.length === 0 && state.refreshing;
  const shared = { loading: loadingRepos, now, selectedKey: selected, changed, opened, failedAt, follows, onActivate: toggleRow, onToggle: toggleKey, onTogglePrs: togglePrs };

  return (
    <div class="app">
      <Header
        refreshing={state.refreshing}
        progress={state.progress}
        lastSyncAt={state.lastSyncAt}
        stale={stale}
        now={now}
        failedCount={state.failed.length}
        user={state.user}
        installUrl={installUrl}
        push={push}
        bell={<Bell store={notify} now={now} onOpen={openEvent} />}
        theme={theme}
        onTheme={cycleTheme}
        onNewIssue={() => setOverlay("new-issue")}
        onRefresh={() => source.refreshNow()}
        onStatus={() => setOverlay("status")}
        onHelp={() => setOverlay("help")}
        onLogout={signedOut ? null : () => void forgetPush().catch(() => {}).finally(() => auth.logout())}
      />
      <Banners auth={authState} onLogin={auth.login} lastError={state.lastError} actionError={error} />
      {signedOut ? (
        <LoginPanel onLogin={auth.login} installUrl={installUrl} />
      ) : (
        <main>
          {loading ? (
            <Skeleton progress={state.progress} />
          ) : entries.length === 0 && state.lastError !== null ? null : entries.length === 0 ? (
            <NoRepos installUrl={installUrl} />
          ) : (
            <>
              <Hero loading={state.partial} needs={counts.needs} running={counts.running} view={view} onView={setView} />
              <FilterBar filter={filter} status={status} counts={statusCounts} repos={repoNames} onChange={setFilter} onStatus={setStatus} searchRef={searchRef} />
              <Tools bulk={bulk} onBulk={setAll} />
              {groups.length === 0 ? (
                <p class="empty">Nothing matches the current filters.</p>
              ) : view === "list" ? (
                <ListView {...shared} groups={groups} items={items} />
              ) : (
                <CardView {...shared} groups={groups} overrides={overrides} prs={prs} expandAll={expandAll} />
              )}
            </>
          )}
        </main>
      )}
      {overlay === "new-issue" ? (
        <NewIssueDialog
          repos={repoNames}
          onPick={(repo) => {
            openUrl(newIssueUrl(repo));
            setOverlay(null);
          }}
          onClose={() => setOverlay(null)}
        />
      ) : null}
      {overlay === "help" ? <HelpDialog onClose={() => setOverlay(null)} /> : null}
      {overlay === "status" ? <StatusDialog entries={entries} failed={state.failed} stale={stale} now={now} installUrl={installUrl} onClose={() => setOverlay(null)} /> : null}
    </div>
  );
}

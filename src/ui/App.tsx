import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { AuthState } from "../auth";
import { buildTrees, newIssueUrl, nodeUrl, type RepoGroup } from "../model/derive";
import { forgetPush } from "../notify/push";
import { notifications, type NotifyEvent } from "../notify/store";
import { ago } from "./format";
import { Header } from "./Header";
import { NewIssueDialog } from "./NewIssueDialog";
import { Bell, type NotifyPort, useUnread } from "./Notifications";
import { useNotifySettings } from "./notifySettings";
import { Banners, HelpDialog, LoginPanel, NoRepos, Skeleton } from "./Panels";
import { RepoNav } from "./RepoNav";
import { parseScreen, type Screen, screenSearch } from "./screenUrl";
import { applyTheme, loadTheme, nextTheme, saveTheme, type ThemeChoice } from "./settings";
import { Settings } from "./Settings";
import type { StoreSource } from "./source";
import { countTrees, findTrees, foldKey, foldScope, type RowLine, treeLines, type View, VIEWS } from "./tree";
import { type Section, TreeView } from "./TreeView";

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
  const [screen, setScreen] = useState<Screen>(() => parseScreen(location.search));
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeChoice>(loadTheme);
  const [overlay, setOverlay] = useState<"help" | "new-issue" | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  // 手の開閉。取得の差し替えでは触らない。
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [unfolded, setUnfolded] = useState<ReadonlySet<string>>(new Set());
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
  useEffect(() => {
    const on = () => setScreen(parseScreen(location.search));
    addEventListener("popstate", on);
    return () => removeEventListener("popstate", on);
  }, []);

  /** 画面を移る。戻るボタンで戻れるように履歴を積む。replace は検索の打ち込みのように積みたくないとき。 */
  const go = (change: Partial<Screen>, replace = false) => {
    const next = { ...screen, ...change };
    setScreen(next);
    setNavOpen(false);
    const search = screenSearch(next);
    if (search === screenSearch(screen)) return;
    history[replace ? "replaceState" : "pushState"](null, "", location.pathname + search);
  };
  // 設定画面で打ち始めたときは、ツリーへ移る 1 回だけ履歴を積む。
  const setQuery = (q: string) => go({ q, page: "tree" }, screen.page === "tree");

  const state = source.getState();
  const { follows, push, error } = useNotifySettings(authState === "signed-in", state.user);
  const entries = Object.entries(state.repos);
  const changed = useMemo(() => new Set(state.changed), [state.changed]);
  // しきい値を知らないうち（キャッシュの表示中）は、停滞と決めない。
  const staleAfter = state.staleAfterMs ?? Infinity;
  const stale = entries.flatMap(([r, e]) => (e.checkedAt !== null && now - e.checkedAt > staleAfter ? [r] : [])).sort();

  // 取得中は state が差し替わるまで同じ並びを保つ（#35）。並びは buildTrees が決める。
  // partial の間は名前順で固定し、本文が届いたリポの中身だけを入れる。
  const groups = useMemo(
    (): RepoGroup[] =>
      state.partial
        ? entries
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([repo, e]) => (e.snapshot ? buildTrees([e.snapshot])[0] : { repo, aggregate: "open", trees: [] }))
        : buildTrees(entries.flatMap(([, e]) => (e.snapshot ? [e.snapshot] : []))),
    [state],
  );
  const picked = screen.repo === null ? groups : groups.filter((g) => g.repo === screen.repo);
  const counts = Object.fromEntries(VIEWS.map(([v]) => [v, countTrees(findTrees(picked, v, screen.q))])) as Record<View, number>;

  const notes = (repo: string): string[] => {
    const e = state.repos[repo];
    return [
      state.failed.includes(repo) ? `Showing data from ${e.lastSuccessAt === null ? "an earlier fetch" : ago(now - e.lastSuccessAt)}` : null,
      stale.includes(repo) ? `Not synced: last checked ${ago(now - e.checkedAt!)}` : null,
      state.partial && !e.snapshot && e.lastError === null ? "Loading…" : null,
    ].filter((n): n is string => n !== null);
  };
  const sections: Section[] = findTrees(picked, screen.view, screen.q)
    .map((g) => ({
      repo: g.repo,
      notes: notes(g.repo),
      trees: g.trees.map((t) => treeLines(g.repo, t, screen.view, screen.q, { toggled, unfolded })),
    }))
    // 当たるツリーの無いリポは出さない。取得の具合を知らせるものは残し、読み込み中は行を動かさない。
    .filter((s) => s.trees.length > 0 || s.notes.length > 0 || state.partial);
  // 見えている行。キー操作の移動先。
  const rows = sections.flatMap((s) => s.trees.flat()).filter((l): l is RowLine => l.kind === "row");

  const scope = foldScope(screen.view, screen.q);
  const setOpen = (key: string, open: boolean) => setToggled((v) => ({ ...v, [foldKey(scope, key)]: open }));
  const unfold = (key: string) => setUnfolded((v) => new Set(v).add(foldKey(scope, key)));
  const chooseTheme = (t: ThemeChoice) => {
    setTheme(t);
    saveTheme(t);
  };
  const logout = () => void forgetPush().catch(() => {}).finally(() => auth.logout());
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
      else if (navOpen) setNavOpen(false);
      else {
        if (isTyping(e.target)) (e.target as HTMLElement).blur();
        else setSelected(null);
        if (screen.q) go({ q: "" }, true);
      }
      return;
    }
    if (isTyping(e.target) || overlay) return;
    // 設定画面にツリーの行は無い。行の操作は止め、矢印キーはページのスクロールに残す。
    if (screen.page === "settings" && !["/", "t", "?"].includes(e.key)) return;
    const idx = rows.findIndex((r) => r.key === selected);
    const cur = idx >= 0 ? rows[idx] : null;
    switch (e.key) {
      case "j":
      case "ArrowDown":
        if (rows.length) setSelected(rows[Math.min(rows.length - 1, idx + 1)].key);
        break;
      case "k":
      case "ArrowUp":
        if (rows.length) setSelected(rows[Math.max(0, idx - 1)].key);
        break;
      case "Enter":
        // フォーカス中のボタンやリンクは自分の動作を持つ。
        if ((e.target as HTMLElement).closest?.("button, a")) return;
        if (cur) openUrl(nodeUrl(cur.repo, cur.entry.node));
        break;
      case "h":
      case "ArrowLeft":
        if (cur?.expanded) setOpen(cur.key, false);
        else if (cur?.parentKey) setSelected(cur.parentKey);
        break;
      case "l":
      case "ArrowRight":
        if (cur?.hasChildren && !cur.expanded) setOpen(cur.key, true);
        break;
      case "/":
        searchRef.current?.focus();
        break;
      case "t":
        chooseTheme(nextTheme(theme));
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
  // 一覧（と設定への入口）を出せる状態か。
  const listed = !signedOut && !loading;

  return (
    <div class="app">
      <Header
        nav={listed ? { open: navOpen, toggle: () => setNavOpen(!navOpen) } : null}
        q={screen.q}
        onQuery={setQuery}
        searchRef={searchRef}
        bell={<Bell store={notify} now={now} onOpen={openEvent} />}
        onNewIssue={() => setOverlay("new-issue")}
      />
      <Banners auth={authState} onLogin={auth.login} lastError={state.lastError} actionError={error} />
      {signedOut ? (
        <LoginPanel onLogin={auth.login} installUrl={installUrl} />
      ) : (
        <div class="layout">
          {listed ? (
            <RepoNav
              repos={groups.map((g) => ({ repo: g.repo, needs: countTrees(findTrees([g], "needs", "")) }))}
              screen={screen}
              open={navOpen}
              onPick={(repo) => go({ repo, page: "tree" })}
              onSettings={() => go({ page: "settings" })}
              onClose={() => setNavOpen(false)}
            />
          ) : null}
          <main>
            {loading ? (
              <Skeleton progress={state.progress} />
            ) : screen.page === "settings" ? (
              <Settings
                groups={groups}
                entries={entries}
                failed={state.failed}
                stale={stale}
                now={now}
                follows={follows}
                push={push}
                theme={theme}
                user={state.user}
                installUrl={installUrl}
                onTheme={chooseTheme}
                onRefresh={() => source.refreshNow()}
                onLogout={logout}
              />
            ) : entries.length === 0 ? (
              state.lastError === null ? <NoRepos installUrl={installUrl} /> : null
            ) : (
              <TreeView
                view={screen.view}
                counts={counts}
                sections={sections}
                outside={screen.q ? counts.all - counts[screen.view] : 0}
                now={now}
                selectedKey={selected}
                changed={changed}
                follows={follows}
                onView={(view) => go({ view })}
                onToggle={(line) => setOpen(line.key, !line.expanded)}
                onUnfold={unfold}
              />
            )}
          </main>
        </div>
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
    </div>
  );
}

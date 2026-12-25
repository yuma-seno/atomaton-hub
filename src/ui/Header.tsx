import type { ComponentChildren, Ref } from "preact";
import { useState } from "preact/hooks";
import { type RowCondition, type StatusFilter } from "./filter";
import { ago, clockTime } from "./format";
import type { PushSwitch } from "./notifySettings";
import type { ThemeChoice } from "./settings";
import { STATE_WORD } from "./states";

const THEME_LABEL: Record<ThemeChoice, string> = { auto: "Auto", light: "Light", dark: "Dark" };

export interface HeaderProps {
  refreshing: boolean;
  /** 保存してあった一覧を出している。 */
  fromCache: boolean;
  /** 選んでいるリポの短い名前か All。狭い画面でだけ出す。 */
  where: string;
  /** リポジトリの引き出し。一覧が無い間は null。 */
  nav: { open: boolean; toggle: () => void } | null;
  progress: { done: number; total: number };
  lastSyncAt: number | null;
  /** 同期が止まっているリポ。 */
  stale: string[];
  now: number;
  failedCount: number;
  user: string | null;
  installUrl: string | null;
  push: PushSwitch | null;
  /** 通知ベル。 */
  bell: ComponentChildren;
  theme: ThemeChoice;
  onTheme: () => void;
  onNewIssue: () => void;
  onRefresh: () => void;
  onStatus: () => void;
  onHelp: () => void;
  onLogout: (() => void) | null;
}

/** 1 行: タイトル・更新状態・通知ベル・New Issue・メニュー。取得状況とテーマはメニューの中。 */
export function Header(p: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const item = (fn: () => void) => () => {
    setMenu(false);
    fn();
  };
  const pct = p.progress.total ? Math.round((p.progress.done / p.progress.total) * 100) : 0;
  return (
    <header class="top">
      {p.nav ? (
        <button type="button" class="btn burger" aria-label="Repositories" aria-expanded={p.nav.open} onClick={p.nav.toggle}>☰</button>
      ) : null}
      <b>atomaton hub</b>
      {p.nav ? <span class="where">{p.where}</span> : null}
      <span class="upd" role="status">
        {p.refreshing && p.fromCache ? (
          `Saved ${p.lastSyncAt === null ? "list" : clockTime(p.lastSyncAt)} · checking for updates`
        ) : p.refreshing ? (
          <>
            Updating {p.progress.done}/{p.progress.total}
            <i style={{ "--pct": `${pct}%` } as Record<string, string>} />
          </>
        ) : p.lastSyncAt === null ? (
          "Not updated yet"
        ) : (
          `Last updated ${ago(p.now - p.lastSyncAt)}`
        )}
      </span>
      <span class="sp" />
      {p.stale.length ? (
        <button type="button" class="btn stale" onClick={p.onStatus} title={p.stale.join(", ")} aria-label={`Not synced: ${p.stale.join(", ")}`}>
          ⚠ {p.stale.length} not synced
        </button>
      ) : null}
      {p.bell}
      <button type="button" class="btn new-issue" aria-haspopup="dialog" onClick={p.onNewIssue}>New Issue</button>
      <div class="menu">
        <button type="button" class="btn" aria-label="Menu" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>⋯</button>
        {menu ? (
          <div class="menu-pop" role="menu">
            {p.user ? <span class="user">@{p.user}</span> : null}
            <button type="button" role="menuitem" onClick={item(p.onRefresh)}>Refresh now</button>
            <button type="button" role="menuitem" onClick={item(p.onStatus)}>Fetch status{p.failedCount ? ` (${p.failedCount} failed)` : ""}</button>
            <button type="button" role="menuitem" onClick={item(p.onTheme)} title="Theme (t)">Theme: {THEME_LABEL[p.theme]}</button>
            {p.push ? (
              <button type="button" role="menuitemcheckbox" aria-checked={p.push.on} onClick={item(p.push.toggle)}>
                Receive notifications: {p.push.on ? "On" : "Off"}
              </button>
            ) : null}
            <button type="button" role="menuitem" onClick={item(p.onHelp)}>Keyboard shortcuts</button>
            {p.installUrl ? (
              <a class="install-link" role="menuitem" href={p.installUrl} target="_blank" rel="noopener noreferrer">Add or change repositories</a>
            ) : null}
            {p.onLogout ? <button type="button" role="menuitem" onClick={item(p.onLogout)}>Log out</button> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}

const STATUS_OPTIONS: StatusFilter[] = ["all", "needs", "running", "open", "done"];
const KIND_OPTIONS: [RowCondition["kind"], string][] = [["all", "Issues & PRs"], ["issue", "Issues"], ["pr", "PRs"]];

/** 行の絞り込み（状態・種類・完了を隠す）と検索。リポジトリは左の一覧で選ぶ。 */
export function FilterBar(props: {
  q: string;
  condition: RowCondition;
  counts: Record<StatusFilter, number>;
  onQuery: (q: string) => void;
  onCondition: (c: RowCondition) => void;
  /** 何も絞っていなければ null。 */
  onClear: (() => void) | null;
  searchRef: Ref<HTMLInputElement>;
}) {
  const c = props.condition;
  const chip = (key: string, on: boolean, label: string, next: Partial<RowCondition>) => (
    <button key={key} type="button" class="chip" aria-pressed={on} onClick={() => props.onCondition({ ...c, ...next })}>
      {label}
    </button>
  );
  return (
    <div class="fl" role="group" aria-label="Filters">
      <div class="chips" role="group" aria-label="Status">
        <span aria-hidden="true">Status</span>
        {STATUS_OPTIONS.map((s) => chip(s, c.status === s, `${s === "all" ? "All" : STATE_WORD[s]} ${props.counts[s]}`, { status: s }))}
      </div>
      <div class="chips" role="group" aria-label="Type">
        <span aria-hidden="true">Type</span>
        {KIND_OPTIONS.map(([kind, label]) => chip(kind, c.kind === kind, label, { kind }))}
      </div>
      {chip("hideDone", c.hideDone, "Hide done", { hideDone: !c.hideDone })}
      <input
        ref={props.searchRef}
        class="q"
        type="search"
        name="q"
        placeholder="Search title, #number, repo, agent, author"
        aria-label="Search"
        value={props.q}
        onInput={(e) => props.onQuery((e.currentTarget as HTMLInputElement).value)}
      />
      {props.onClear ? <button type="button" class="btn" onClick={props.onClear}>Clear</button> : null}
    </div>
  );
}

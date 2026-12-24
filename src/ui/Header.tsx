import type { ComponentChildren, Ref } from "preact";
import { useState } from "preact/hooks";
import { type Filter, isFilterActive, toggle } from "./filter";
import { ago } from "./format";
import type { PushSwitch } from "./notifySettings";
import type { ThemeChoice, ViewChoice } from "./settings";
import { STATE_WORD } from "./states";
import type { StatusFilter } from "./tree";

const THEME_LABEL: Record<ThemeChoice, string> = { auto: "Auto", light: "Light", dark: "Dark" };

export interface HeaderProps {
  refreshing: boolean;
  progress: { done: number; total: number };
  lastSyncAt: number | null;
  /** 同期が止まっているリポ。 */
  stale: string[];
  now: number;
  failedCount: number;
  user: string | null;
  installUrl: string | null;
  push: PushSwitch | null;
  /** 通知ベル（更新状態とテーマの間）。 */
  bell: ComponentChildren;
  theme: ThemeChoice;
  onTheme: () => void;
  onNewIssue: () => void;
  onRefresh: () => void;
  onStatus: () => void;
  onHelp: () => void;
  onLogout: (() => void) | null;
}

/** 1 行: タイトル・更新状態・通知ベル・テーマ・メニュー。取得状況はメニューの中だけ。 */
export function Header(p: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const item = (fn: () => void) => () => {
    setMenu(false);
    fn();
  };
  const pct = p.progress.total ? Math.round((p.progress.done / p.progress.total) * 100) : 0;
  return (
    <header class="top">
      <b>atomaton hub</b>
      <span class="sp" />
      <span class="upd" role="status">
        {p.refreshing ? (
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
      {p.stale.length ? (
        <button type="button" class="btn stale" onClick={p.onStatus} title={p.stale.join(", ")} aria-label={`Not synced: ${p.stale.join(", ")}`}>
          ⚠ {p.stale.length} not synced
        </button>
      ) : null}
      {p.bell}
      <button type="button" class="btn" onClick={p.onTheme} title="Theme (t)" aria-label={`Theme: ${THEME_LABEL[p.theme]}`}>
        {THEME_LABEL[p.theme]}
      </button>
      <button type="button" class="btn" aria-haspopup="dialog" onClick={p.onNewIssue}>New Issue</button>
      <div class="menu">
        <button type="button" class="btn" aria-label="Menu" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>⋯</button>
        {menu ? (
          <div class="menu-pop" role="menu">
            {p.user ? <span class="user">@{p.user}</span> : null}
            <button type="button" role="menuitem" onClick={item(p.onRefresh)}>Refresh now</button>
            <button type="button" role="menuitem" onClick={item(p.onStatus)}>Fetch status{p.failedCount ? ` (${p.failedCount} failed)` : ""}</button>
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

/** 見出し「N items need your turn」と、リスト / カードの切り替え。 */
export function Hero(props: { loading: boolean; needs: number; running: number; view: ViewChoice; onView: (v: ViewChoice) => void }) {
  const n = props.needs;
  return (
    <div class="hero">
      <div>
        <h1>
          {n === 0 ? (
            props.loading ? "Checking what needs you…" : "Nothing needs your turn"
          ) : (
            <>
              <span>{n}</span> {n === 1 ? "item needs" : "items need"} your turn
            </>
          )}
        </h1>
        <p>{props.running} in progress</p>
      </div>
      <div class="seg" role="group" aria-label="View">
        {(["list", "card"] as const).map((v) => (
          <button key={v} type="button" class={props.view === v ? "on" : ""} aria-pressed={props.view === v} onClick={() => props.onView(v)}>
            {v === "list" ? "List" : "Card"}
          </button>
        ))}
      </div>
    </div>
  );
}

const STATUS_OPTIONS: StatusFilter[] = ["all", "needs", "running"];

/** 絞り込みは状態・リポジトリ・検索。 */
export function FilterBar(props: {
  filter: Filter;
  status: StatusFilter;
  counts: Record<StatusFilter, number>;
  repos: string[];
  onChange: (f: Filter) => void;
  onStatus: (s: StatusFilter) => void;
  searchRef: Ref<HTMLInputElement>;
}) {
  const f = props.filter;
  return (
    <div class="fl">
      <div class="seg" role="group" aria-label="Status">
        {STATUS_OPTIONS.map((s) => (
          <button key={s} type="button" class={props.status === s ? "on" : ""} aria-pressed={props.status === s} onClick={() => props.onStatus(s)}>
            {s === "all" ? "All" : STATE_WORD[s]} {props.counts[s]}
          </button>
        ))}
      </div>
      <details class="repo-filter">
        <summary>Repository{f.repos.length ? ` (${f.repos.length})` : ""}</summary>
        <div class="pop">
          {props.repos.map((r) => (
            <label key={r}>
              <input type="checkbox" checked={f.repos.includes(r)} onChange={() => props.onChange({ ...f, repos: toggle(f.repos, r) })} />
              {r}
            </label>
          ))}
        </div>
      </details>
      <input
        ref={props.searchRef}
        class="q"
        type="search"
        name="q"
        placeholder="Search title, #number, repo, agent, author"
        aria-label="Search"
        value={f.q}
        onInput={(e) => props.onChange({ ...f, q: (e.currentTarget as HTMLInputElement).value })}
      />
      {isFilterActive(f) || props.status !== "all" ? (
        <button type="button" class="btn" onClick={() => { props.onChange({ repos: [], q: "" }); props.onStatus("all"); }}>Clear</button>
      ) : null}
    </div>
  );
}

export type Bulk = "collapse" | "expand" | "expandNoPr";

const BULK_BUTTONS: [Bulk, string][] = [
  ["collapse", "Collapse all"],
  ["expand", "Expand all"],
  ["expandNoPr", "Expand all except PRs"],
];

/** 一覧全体の開閉。押した直後だけ選択中に見え、手で開閉すると解ける。 */
export function Tools(props: { bulk: Bulk | null; onBulk: (b: Bulk) => void }) {
  return (
    <div class="tools" role="group" aria-label="Expand or collapse">
      {BULK_BUTTONS.map(([b, label]) => (
        <button key={b} type="button" class={`tb${props.bulk === b ? " on" : ""}`} aria-pressed={props.bulk === b} onClick={() => props.onBulk(b)}>
          {label}
        </button>
      ))}
    </div>
  );
}

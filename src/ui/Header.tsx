import type { Ref } from "preact";
import { useState } from "preact/hooks";
import { type Filter, isFilterActive, toggle } from "./filter";
import { agoJa } from "./format";
import type { ThemeChoice } from "./settings";
import { STATE_WORD } from "./states";

const THEME_LABEL: Record<ThemeChoice, string> = { auto: "自動", light: "明", dark: "暗" };

export interface HeaderProps {
  refreshing: boolean;
  progress: { done: number; total: number };
  fromCache: boolean;
  lastSyncAt: number | null;
  now: number;
  failedCount: number;
  user: string | null;
  installUrl: string | null;
  theme: ThemeChoice;
  treeView: boolean;
  onTheme: () => void;
  onRefresh: () => void;
  onSettings: () => void;
  onStatus: () => void;
  onHelp: () => void;
  onToggleTree: () => void;
  onLogout: (() => void) | null;
}

/** 1 行: タイトル・更新状態・（失敗があれば）⚠・更新・テーマ・メニュー。 */
export function Header(p: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const item = (fn: () => void) => () => {
    setMenu(false);
    fn();
  };
  return (
    <header class="bar">
      <h1>atomaton hub</h1>
      <span class="meta">
        {p.refreshing
          ? `更新中… ${p.progress.done}/${p.progress.total}`
          : p.fromCache
            ? null
            : `同期 ${p.lastSyncAt === null ? "—" : agoJa(p.now - p.lastSyncAt)}`}
      </span>
      {p.fromCache ? <span class="meta cached">前回のデータ{p.lastSyncAt !== null ? `（${agoJa(p.now - p.lastSyncAt)}）` : ""}</span> : null}
      <span class="spacer" />
      {p.failedCount > 0 ? (
        <button type="button" class="fail-badge" onClick={p.onStatus} title="取得状況を開く">⚠ {p.failedCount} 件失敗</button>
      ) : null}
      <button type="button" onClick={p.onRefresh} title="今すぐ再取得">更新</button>
      <button type="button" onClick={p.onTheme} title="テーマ（t）">テーマ: {THEME_LABEL[p.theme]}</button>
      <div class="menu">
        <button type="button" aria-label="メニュー" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>⋯</button>
        {menu ? (
          <div class="menu-pop" role="menu">
            {p.user ? <span class="user">@{p.user}</span> : null}
            <button type="button" role="menuitem" onClick={item(p.onToggleTree)}>{p.treeView ? "一覧表示に戻る" : "ツリー表示"}</button>
            <button type="button" role="menuitem" onClick={item(p.onStatus)}>取得状況</button>
            <button type="button" role="menuitem" onClick={item(p.onSettings)}>設定</button>
            <button type="button" role="menuitem" onClick={item(p.onHelp)}>キーボード操作</button>
            {p.installUrl ? (
              <a class="install-link" role="menuitem" href={p.installUrl} target="_blank" rel="noopener noreferrer">リポジトリを追加・変更する</a>
            ) : null}
            {p.onLogout ? <button type="button" role="menuitem" onClick={item(p.onLogout)}>ログアウト</button> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}

export type SectionId = "needs" | "stale" | "running" | "rest";

/** 要対応・止まっている・進行中の件数。押すとその区画へ。色だけに頼らず語を添える。 */
export function Summary(props: { counts: { needs: number; stale: number; running: number }; onJump: (id: SectionId) => void }) {
  const tile = (id: "needs" | "stale" | "running") => (
    <button type="button" class={`tile s-${id}`} onClick={() => props.onJump(id)}>
      <b>{props.counts[id]}</b> {STATE_WORD[id]}
    </button>
  );
  return (
    <div class="tiles">
      {tile("needs")}
      {tile("stale")}
      {tile("running")}
    </div>
  );
}

/** 絞り込みは検索とリポジトリだけ。 */
export function FilterBar(props: { filter: Filter; repos: string[]; onChange: (f: Filter) => void; searchRef: Ref<HTMLInputElement> }) {
  const f = props.filter;
  return (
    <div class="filters">
      <input
        ref={props.searchRef}
        type="search"
        name="q"
        placeholder="/ 検索（タイトル・#番号・リポ・エージェント・作成者）"
        value={f.q}
        onInput={(e) => props.onChange({ ...f, q: (e.currentTarget as HTMLInputElement).value })}
      />
      <details class="repo-filter">
        <summary>リポ{f.repos.length ? `（${f.repos.length}）` : ""}</summary>
        <div class="pop">
          {props.repos.map((r) => (
            <label key={r}>
              <input type="checkbox" checked={f.repos.includes(r)} onChange={() => props.onChange({ ...f, repos: toggle(f.repos, r) })} />
              {r}
            </label>
          ))}
        </div>
      </details>
      {isFilterActive(f) ? <button type="button" onClick={() => props.onChange({ repos: [], q: "" })}>解除</button> : null}
    </div>
  );
}

import type { Ref } from "preact";
import type { DisplayState, StateCounts } from "../model/derive";
import { AGE_LABEL, type AgeBucket, type Filter, isFilterActive, toggle } from "./filter";
import { agoJa } from "./format";
import type { ThemeChoice } from "./settings";
import { DISPLAY_STATES, STATE_WORD } from "./states";

const THEME_LABEL: Record<ThemeChoice, string> = { auto: "自動", light: "明", dark: "暗" };

export function Header(props: {
  lastSyncAt: number | null;
  now: number;
  repoCount: number;
  user: string | null;
  installUrl: string | null;
  theme: ThemeChoice;
  onTheme: () => void;
  onSettings: () => void;
  onRefresh: () => void;
  onLogout: (() => void) | null;
}) {
  return (
    <header class="bar">
      <h1>atomaton hub</h1>
      <span class="meta">同期 {props.lastSyncAt === null ? "—" : agoJa(props.now - props.lastSyncAt)}</span>
      <span class="meta">{props.repoCount} リポ</span>
      <span class="spacer" />
      <button type="button" onClick={props.onRefresh} title="今すぐ再取得">更新</button>
      <button type="button" onClick={props.onTheme} title="テーマ（t）">テーマ: {THEME_LABEL[props.theme]}</button>
      <button type="button" onClick={props.onSettings}>設定</button>
      {props.installUrl ? (
        <a class="install-link" href={props.installUrl} target="_blank" rel="noopener noreferrer">リポジトリを追加・変更する</a>
      ) : null}
      {props.user ? <span class="user">@{props.user}</span> : null}
      {props.onLogout ? <button type="button" onClick={props.onLogout}>ログアウト</button> : null}
    </header>
  );
}

export function Tiles(props: { counts: StateCounts; filter: Filter; onToggle: (s: DisplayState) => void }) {
  const tile = (s: DisplayState, cls: string) => (
    <button type="button" class={`tile ${cls} s-${s}`} aria-pressed={props.filter.states.includes(s)} onClick={() => props.onToggle(s)}>
      <b>{props.counts[s]}</b> {STATE_WORD[s]}
    </button>
  );
  return (
    <div class="tiles">
      {tile("needs", "big")}
      {tile("stale", "big")}
      {tile("running", "big")}
      {tile("open", "sub")}
      {tile("done", "sub")}
    </div>
  );
}

export function FilterBar(props: {
  filter: Filter;
  repos: string[];
  view: "queue" | "tree";
  onView: (v: "queue" | "tree") => void;
  onChange: (f: Filter) => void;
  searchRef: Ref<HTMLInputElement>;
}) {
  const f = props.filter;
  return (
    <div class="filters">
      <div class="views" role="group" aria-label="ビュー">
        <button type="button" aria-pressed={props.view === "queue"} onClick={() => props.onView("queue")}>キュー</button>
        <button type="button" aria-pressed={props.view === "tree"} onClick={() => props.onView("tree")}>ツリー</button>
      </div>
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
      <div class="chips" role="group" aria-label="状態">
        {DISPLAY_STATES.map((s) => (
          <button type="button" key={s} class={`s-${s}`} aria-pressed={f.states.includes(s)} onClick={() => props.onChange({ ...f, states: toggle(f.states, s) })}>
            {STATE_WORD[s]}
          </button>
        ))}
      </div>
      <div class="chips" role="group" aria-label="古さ">
        {(Object.keys(AGE_LABEL) as AgeBucket[]).map((a) => (
          <button type="button" key={a} aria-pressed={f.age === a} onClick={() => props.onChange({ ...f, age: f.age === a ? null : a })}>
            {AGE_LABEL[a]}
          </button>
        ))}
      </div>
      {isFilterActive(f) ? (
        <button type="button" onClick={() => props.onChange({ repos: [], states: [], age: null, q: "" })}>解除</button>
      ) : null}
    </div>
  );
}

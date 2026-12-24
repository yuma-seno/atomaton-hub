import type { AuthState } from "../auth";
import { ago } from "./format";
import type { RepoEntry } from "./source";

export function LoginPanel(props: { onLogin: () => void; installUrl: string | null }) {
  return (
    <section class="panel login">
      <h2>Connect to GitHub</h2>
      <p>See what is waiting for you or in progress across every repository that uses atomaton, on one screen.</p>
      <button type="button" class="primary" onClick={props.onLogin}>Connect GitHub</button>
      {props.installUrl ? (
        <p>
          If you have not installed the app yet, <a href={props.installUrl} target="_blank" rel="noopener noreferrer">install the GitHub App</a>.
        </p>
      ) : null}
    </section>
  );
}

export function NoRepos(props: { installUrl: string | null }) {
  return (
    <section class="panel">
      <h2>No repositories to show</h2>
      <p>Install the GitHub App first and choose the repositories the hub may read. Repositories with an `atomaton-dashboard` branch appear here shortly after you install the app or push to that branch.</p>
      {props.installUrl ? (
        <p>
          <a href={props.installUrl} target="_blank" rel="noopener noreferrer">Install the GitHub App or add repositories</a>
        </p>
      ) : null}
    </section>
  );
}

/** メニューの「取得状況」。読めたリポ・失敗したリポ（前回のデータを表示中）を出す。 */
export function StatusDialog(props: { entries: [string, RepoEntry][]; failed: string[]; stale: string[]; now: number; installUrl: string | null; onClose: () => void }) {
  const sorted = [...props.entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return (
    <div class="dialog repo-list" role="dialog" aria-label="Fetch status">
      <h2>Fetch status ({sorted.length})</h2>
      <ul>
        {sorted.map(([repo, e]) => {
          const failed = props.failed.includes(repo);
          const stale = props.stale.includes(repo);
          const status = failed ? "failed" : stale ? "stale" : "ok";
          return (
            <li key={repo} class={status} data-status={status}>
              <b>{repo}</b>{" "}
              <span>
                {failed
                  ? e.lastSuccessAt !== null
                    ? `Fetch failed (showing data from ${ago(props.now - e.lastSuccessAt)})`
                    : "Could not be read (fetch failed)"
                  : stale
                    ? `Not synced: last checked ${ago(props.now - e.checkedAt!)}`
                    : e.snapshot
                      ? "Read"
                      : "Loading"}
              </span>
            </li>
          );
        })}
      </ul>
      {props.installUrl ? (
        <p>
          <a href={props.installUrl} target="_blank" rel="noopener noreferrer">Add or change repositories</a>
        </p>
      ) : null}
      <div class="actions"><button type="button" onClick={props.onClose}>Close</button></div>
    </div>
  );
}

/** 認証切れと一覧の取得失敗。リポ 1 つの取得失敗はここに積まず、ヘッダーの ⚠ 1 つにまとめる。 */
export function Banners(props: { auth: AuthState; onLogin: () => void; lastError: string | null; actionError: string | null }) {
  return (
    <div class="banners">
      {props.auth === "reauth-required" ? (
        <div class="banner warn" role="alert">
          <span>Your sign-in has expired. The data on screen is unchanged.</span>
          <button type="button" onClick={props.onLogin}>Sign in again</button>
        </div>
      ) : null}
      {props.lastError !== null ? (
        <div class="banner warn" role="status">
          Could not load the latest data ({props.lastError}). Retrying.
        </div>
      ) : null}
      {props.actionError !== null ? (
        <div class="banner warn" role="alert">
          Could not update notification settings ({props.actionError}).
        </div>
      ) : null}
    </div>
  );
}

/** キャッシュが無い読み込み中。骨組みと進み具合だけを出す。 */
export function Skeleton(props: { progress: { done: number; total: number } }) {
  return (
    <div class="skeleton" role="status" aria-label="Loading">
      <p>Loading {props.progress.done}/{props.progress.total}</p>
      {[0, 1, 2].map((i) => <div class="bone" key={i} />)}
    </div>
  );
}

const KEYS: [string, string][] = [
  ["j / k", "Move down / up"],
  ["Enter / o", "Open or close the selected row"],
  ["h / l (← / →)", "Collapse / expand"],
  ["/", "Search"],
  ["Esc", "Close; clear search and filters"],
  ["t", "Change theme"],
  ["?", "This help"],
];

export function HelpDialog(props: { onClose: () => void }) {
  return (
    <div class="dialog" role="dialog" aria-label="Keyboard shortcuts">
      <h2>Keyboard shortcuts</h2>
      <dl>
        {KEYS.map(([k, d]) => (
          <div key={k}>
            <dt><kbd>{k}</kbd></dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <div class="actions"><button type="button" onClick={props.onClose}>Close</button></div>
    </div>
  );
}

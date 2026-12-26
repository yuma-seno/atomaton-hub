import type { AuthState } from "../auth";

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

/** 認証切れと一覧の取得失敗。リポ 1 つの取得失敗はここに積まず、そのリポの区切り線と設定画面に出す。 */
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

/** ツリーの画面のキー操作。設定画面とヘルプが出す。 */
export const SHORTCUTS: [string, string][] = [
  ["j / k", "Move down / up"],
  ["h / l", "Collapse / expand"],
  ["Enter", "Open on GitHub"],
  ["/", "Search"],
  ["Esc", "Clear search"],
  ["t", "Change theme"],
];

export function HelpDialog(props: { onClose: () => void }) {
  return (
    <div class="dialog" role="dialog" aria-label="Keyboard shortcuts">
      <h2>Keyboard shortcuts</h2>
      <dl>
        {[...SHORTCUTS, ["?", "This help"]].map(([k, d]) => (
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

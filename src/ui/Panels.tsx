import type { AuthState } from "../auth";
import { agoJa } from "./format";
import { DEFAULT_SETTINGS, type Settings } from "./settings";
import type { RepoEntry } from "./source";

export function LoginPanel(props: { onLogin: () => void; installUrl: string | null }) {
  return (
    <section class="panel login">
      <h2>GitHub と連携してください</h2>
      <p>atomaton を導入したリポジトリを横断して、人の判断待ち・実行中・止まっている項目を 1 画面で見ます。</p>
      <button type="button" class="primary" onClick={props.onLogin}>GitHub と連携</button>
      {props.installUrl ? (
        <p>
          まだ App をインストールしていない場合は <a href={props.installUrl} target="_blank" rel="noopener noreferrer">GitHub App をインストール</a> してください。
        </p>
      ) : null}
    </section>
  );
}

export function NoRepos(props: { installUrl: string | null }) {
  return (
    <section class="panel">
      <h2>表示できるリポジトリがありません</h2>
      <p>まず GitHub App をインストールしてください。インストールのときに hub に読ませるリポジトリを選びます。`atomaton-dashboard` ブランチを持つリポジトリがここに並びます。</p>
      {props.installUrl ? (
        <p>
          <a href={props.installUrl} target="_blank" rel="noopener noreferrer">GitHub App をインストール／リポジトリを追加</a>
        </p>
      ) : null}
    </section>
  );
}

/** メニューの「取得状況」。読めたリポ・失敗したリポ（前回のデータを表示中）を出す。 */
export function StatusDialog(props: { entries: [string, RepoEntry][]; failed: string[]; now: number; installUrl: string | null; onClose: () => void }) {
  const sorted = [...props.entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return (
    <div class="dialog repo-list" role="dialog" aria-label="取得状況">
      <h2>取得状況（{sorted.length}）</h2>
      <ul>
        {sorted.map(([repo, e]) => {
          const failed = props.failed.includes(repo);
          return (
            <li key={repo} class={failed ? "failed" : "ok"} data-status={failed ? "failed" : "ok"}>
              <b>{repo}</b>{" "}
              <span>
                {failed
                  ? e.lastSuccessAt !== null
                    ? `取得失敗（前回 ${agoJa(props.now - e.lastSuccessAt)}のデータを表示中）`
                    : "読めなかった（取得失敗）"
                  : e.snapshot
                    ? "読めた"
                    : "読み込み中"}
              </span>
            </li>
          );
        })}
      </ul>
      {props.installUrl ? (
        <p>
          <a href={props.installUrl} target="_blank" rel="noopener noreferrer">リポジトリを追加・変更する</a>
        </p>
      ) : null}
      <div class="actions"><button type="button" onClick={props.onClose}>閉じる</button></div>
    </div>
  );
}

/** 認証切れとレート制限だけ。取得失敗はここに積まず、ヘッダーの ⚠ 1 つにまとめる。 */
export function Banners(props: { auth: AuthState; onLogin: () => void; now: number; rateLimitedUntil: number | null }) {
  return (
    <div class="banners">
      {props.auth === "reauth-required" ? (
        <div class="banner warn" role="alert">
          <span>認証の有効期限が切れました。表示中のデータはそのままです。</span>
          <button type="button" onClick={props.onLogin}>再ログイン</button>
        </div>
      ) : null}
      {props.rateLimitedUntil !== null && props.rateLimitedUntil > props.now ? (
        <div class="banner warn" role="status">
          GitHub API のレート制限中です。{new Date(props.rateLimitedUntil).toLocaleTimeString()} 以降に再取得します。
        </div>
      ) : null}
    </div>
  );
}

/** キャッシュが無い読み込み中。骨組みと進み具合だけを出す。 */
export function Skeleton(props: { progress: { done: number; total: number } }) {
  return (
    <div class="skeleton" role="status" aria-label="読み込み中">
      <p>読み込み中 {props.progress.done}/{props.progress.total}</p>
      {[0, 1, 2].map((i) => <div class="bone" key={i} />)}
    </div>
  );
}

export function SettingsDialog(props: { settings: Settings; onChange: (s: Settings) => void; onClose: () => void }) {
  const set = (k: keyof Settings) => (e: Event) => {
    const v = Number((e.currentTarget as HTMLInputElement).value);
    if (Number.isFinite(v) && v > 0) props.onChange({ ...props.settings, [k]: v });
  };
  return (
    <div class="dialog" role="dialog" aria-label="設定">
      <h2>設定</h2>
      <p>更新がこの時間を超えた進行中・open を「止まっている」として扱います。</p>
      <label>
        進行中を「止まっている」にするまで（時間）
        <input type="number" min="1" step="1" name="runningHours" value={props.settings.runningHours} onInput={set("runningHours")} />
      </label>
      <label>
        open を「止まっている」にするまで（日）
        <input type="number" min="1" step="1" name="openDays" value={props.settings.openDays} onInput={set("openDays")} />
      </label>
      <div class="actions">
        <button type="button" onClick={() => props.onChange(DEFAULT_SETTINGS)}>既定に戻す</button>
        <button type="button" onClick={props.onClose}>閉じる</button>
      </div>
    </div>
  );
}

const KEYS: [string, string][] = [
  ["j / k", "下 / 上へ移動"],
  ["Enter / o", "GitHub で開く（ツリーのリポ行は開閉）"],
  ["h / l（← / →）", "畳む / 開く（行の親の道筋と PR・ツリー）"],
  ["/", "検索"],
  ["Esc", "閉じる・検索と絞り込みを解除"],
  ["t", "テーマ切り替え"],
  ["?", "このヘルプ"],
];

export function HelpDialog(props: { onClose: () => void }) {
  return (
    <div class="dialog" role="dialog" aria-label="キーボード操作">
      <h2>キーボード操作</h2>
      <dl>
        {KEYS.map(([k, d]) => (
          <div key={k}>
            <dt><kbd>{k}</kbd></dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <div class="actions"><button type="button" onClick={props.onClose}>閉じる</button></div>
    </div>
  );
}

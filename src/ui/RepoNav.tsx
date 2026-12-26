import { repoShort } from "./format";
import type { Screen } from "./screenUrl";

export interface NavRepo {
  repo: string;
  /** 自分の番があるツリーの数。 */
  needs: number;
}

/** 左の一覧（リポジトリと設定）。狭い画面ではヘッダーのボタンで開く引き出し。 */
export function RepoNav(props: {
  repos: NavRepo[];
  screen: Screen;
  open: boolean;
  onPick: (repo: string | null) => void;
  onSettings: () => void;
  onClose: () => void;
}) {
  const settings = props.screen.page === "settings";
  const all = props.repos.reduce((n, r) => n + r.needs, 0);
  const item = (repo: string | null, label: string, needs: number) => (
    <li key={repo ?? ""}>
      <button type="button" aria-current={!settings && props.screen.repo === repo ? "true" : undefined} title={repo ?? undefined} onClick={() => props.onPick(repo)}>
        <span class="name">{label}</span>
        {needs ? <em title={`${needs} ${needs === 1 ? "tree needs" : "trees need"} you`}>{needs}</em> : null}
      </button>
    </li>
  );
  return (
    <>
      {props.open ? <div class="scrim" onClick={props.onClose} /> : null}
      <nav class={`side${props.open ? " open" : ""}`} aria-label="Repositories">
        {/* 地の色はページの下まで伸ばし、中身は画面の高さに留める。長いページでも Settings が下に逃げない。 */}
        <div class="in">
          <h2>Repositories</h2>
          <ul>
            {item(null, "All", all)}
            {props.repos.map((r) => item(r.repo, repoShort(r.repo), r.needs))}
          </ul>
          <div class="foot">
            <button type="button" aria-current={settings ? "page" : undefined} onClick={props.onSettings}>
              <span class="name"><span aria-hidden="true">⚙ </span>Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

import { repoShort } from "./format";
import { STATE_WORD } from "./states";

export interface NavRepo {
  repo: string;
  needs: number;
}

/** リポジトリの一覧。広い画面では左の列、狭い画面ではヘッダーのボタンで開く引き出し。 */
export function RepoNav(props: {
  repos: NavRepo[];
  /** 選んでいるリポ。空なら All。 */
  picked: string[];
  open: boolean;
  onPick: (repo: string | null) => void;
  onClose: () => void;
}) {
  const all = props.repos.reduce((n, r) => n + r.needs, 0);
  const item = (repo: string | null, label: string, needs: number) => {
    const current = repo === null ? props.picked.length === 0 : props.picked.includes(repo);
    return (
      <li key={repo ?? ""}>
        <button type="button" aria-current={current ? "true" : undefined} title={repo ?? undefined} onClick={() => props.onPick(repo)}>
          <span class="name">{label}</span>
          {needs ? <em class={`pl${repo === null ? " plain" : " n"}`}>{STATE_WORD.needs} {needs}</em> : null}
        </button>
      </li>
    );
  };
  return (
    <>
      {props.open ? <div class="scrim" onClick={props.onClose} /> : null}
      <nav class={`side${props.open ? " open" : ""}`} aria-label="Repositories">
        <h2>Repositories ({props.repos.length})</h2>
        <ul>
          {item(null, "All", all)}
          {props.repos.map((r) => item(r.repo, repoShort(r.repo), r.needs))}
        </ul>
      </nav>
    </>
  );
}

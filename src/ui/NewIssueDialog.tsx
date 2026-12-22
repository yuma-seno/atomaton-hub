/** 右上の「New Issue」。どのリポジトリに作るかだけを選ぶ。 */
export function NewIssueDialog(props: { repos: string[]; onPick: (repo: string) => void; onClose: () => void }) {
  return (
    <div class="dialog repo-pick" role="dialog" aria-label="New Issue">
      <h2>New Issue</h2>
      {props.repos.length ? (
        <ul>
          {props.repos.map((repo) => (
            <li key={repo}>
              <button type="button" onClick={() => props.onPick(repo)}>{repo}</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No repositories</p>
      )}
      <div class="actions"><button type="button" onClick={props.onClose}>Close</button></div>
    </div>
  );
}

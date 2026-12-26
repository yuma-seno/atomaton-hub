import type { ComponentChildren } from "preact";
import { isOutdated, nodeKey as changedKey, newIssueUrl, nodeUrl } from "../model/derive";
import type { Node, State } from "../model/types";
import { shortAge } from "./format";
import type { Follows } from "./notifySettings";
import { STATE_WORD } from "./states";
import { type Guide, type MoreLine, rootKey, type RowLine } from "./tree";

/** 他リポ由来の文字列は Preact のテキストノードでだけ描く。リンク先はここで URL を組み立てたものだけ。 */
export function ExtLink(props: { href: string; class?: string; title?: string; label?: string; children: ComponentChildren }) {
  return (
    <a class={props.class} href={props.href} title={props.title} aria-label={props.label} target="_blank" rel="noopener noreferrer">
      {props.children}
    </a>
  );
}

/** img-src の CSP が許すのはこのホストだけ。ほかは壊れた画像になるので描かない。 */
function avatarSrc(url: string | undefined): string | null {
  try {
    const u = new URL(url ?? "");
    if (u.protocol !== "https:" || u.host !== "avatars.githubusercontent.com") return null;
    u.searchParams.set("s", "40");
    return u.href;
  } catch {
    return null;
  }
}

/** data.json の bot は [bot] が付かないことがある。GitHub App のアイコンは /in/ の下にある。 */
function profileUrl(login: string, avatar: string | null): string {
  const name = login.replace(/\[bot\]$/, "");
  const app = name !== login || (avatar !== null && new URL(avatar).pathname.startsWith("/in/"));
  return `https://github.com/${app ? "apps/" : ""}${encodeURIComponent(name)}`;
}

/** 名前の吹き出しが画面の右にはみ出すと横スクロールが出るので、出すときに左へ寄せる。 */
function keepInView(e: { currentTarget: HTMLElement }) {
  const tip = e.currentTarget.querySelector<HTMLElement>(".nm")!;
  tip.style.marginLeft = "";
  const over = tip.getBoundingClientRect().right + 4 - document.documentElement.clientWidth;
  if (over > 0) tip.style.marginLeft = `${-over}px`;
}

/** 作成者、コメントした人の順。1 人 1 回。 */
function People({ node }: { node: Node }) {
  const logins = [...new Set([...(node.author === null ? [] : [node.author]), ...node.commenters])];
  return (
    <>
      {logins.map((login) => {
        const author = login === node.author;
        const label = `${login} (${author ? "author" : "commenter"})`;
        const src = avatarSrc(node.avatars?.[login]);
        return (
          <a key={login} class={author ? "who author" : "who"} href={profileUrl(login, src)} aria-label={label} target="_blank" rel="noopener noreferrer" onPointerEnter={keepInView} onFocus={keepInView}>
            {src ? <img src={src} alt="" width="18" height="18" loading="lazy" /> : <i aria-hidden="true">{login.slice(0, 1).toUpperCase()}</i>}
            <span class="nm">{label}</span>
          </a>
        );
      })}
    </>
  );
}

/** 状態の形。色だけに頼らないよう形を状態ごとに変え、読み上げには状態の語を付ける。 */
function StateIcon({ state }: { state: State }) {
  return (
    <svg viewBox="0 0 16 16" role="img" aria-label={STATE_WORD[state]} fill="none" stroke="currentColor" stroke-width="1.8">
      {state === "needs" ? (
        <>
          <rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor" stroke="none" />
          <path d="M8 4v5M8 11v1.6" stroke="var(--bg)" stroke-width="2" />
        </>
      ) : state === "done" ? (
        <path d="m3 8.5 3.2 3.2L13 4.8" stroke-width="2" />
      ) : (
        <>
          <circle cx="8" cy="8" r="6" />
          {state === "running" ? <path d="M8 8V4.5M8 8h3" /> : null}
        </>
      )}
    </svg>
  );
}

/** PR の印。紫は PR 専用の色。 */
function PrTag() {
  return (
    <span class="prt">
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="4" cy="3.5" r="1.8" />
        <circle cx="4" cy="12.5" r="1.8" />
        <circle cx="12" cy="12.5" r="1.8" />
        <path d="M4 5.3v5.4M12 10.7V6a2 2 0 0 0-2-2H8" />
      </svg>
      PR
    </span>
  );
}

function FollowButton(props: { follows: Follows; rootKey: string; number: number }) {
  const following = props.follows.keys.has(props.rootKey);
  return (
    <button
      type="button"
      class="follow"
      aria-label={`${following ? "Following" : "Follow"} #${props.number}`}
      aria-pressed={following}
      title={following ? "Unfollow" : "Follow"}
      onClick={() => props.follows.toggle(props.rootKey)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" fill={following ? "currentColor" : "none"} stroke="currentColor" stroke-width="1.5">
        <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1H3zM6.5 14h3" />
      </svg>
    </button>
  );
}

const Guides = ({ guides }: { guides: Guide[] }) => <>{guides.map((g, i) => <i class={`g ${g}`} key={i} />)}</>;

export function Row(props: {
  line: RowLine;
  now: number;
  selected: boolean;
  changed: ReadonlySet<string>;
  follows: Follows | null;
  onToggle: (line: RowLine) => void;
}) {
  const { line, follows, now } = props;
  const { entry, repo } = line;
  const n = entry.node;
  const root = line.parentKey === null;
  // 三角のほか、行の余白でも開閉する。リンクやボタンは自分の動作を持ち、文字を選んだドラッグの終わりは開閉ではない。
  const toggleFromRow = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button") || getSelection()?.isCollapsed === false) return;
    props.onToggle(line);
  };
  return (
    <div
      class={`row ${n.state}${root ? " root" : ""}${line.hasChildren ? " toggles" : ""}${line.dimmed ? " dimmed" : ""}${props.selected ? " selected" : ""}`}
      data-key={line.key}
      onClick={line.hasChildren ? toggleFromRow : undefined}
    >
      <Guides guides={line.guides} />
      {line.hasChildren ? (
        <button
          type="button"
          class="cv"
          aria-label={line.expanded ? "Collapse" : "Expand"}
          aria-expanded={line.expanded}
          onClick={() => props.onToggle(line)}
        />
      ) : (
        <span class="cv" />
      )}
      <span class="ic">
        <StateIcon state={n.state} />
      </span>
      <span class="rb">
        <span class="head">
          {n.kind === "pr" ? <PrTag /> : null}
          <ExtLink class="t" title={n.title} href={nodeUrl(repo, n)}>{n.title}</ExtLink>
        </span>
        {/* 値が無くても枠は残す。どの行でも同じ横位置に出すため。 */}
        <span class="meta">
          <span class="num">#{n.number}</span>
          <span class="flags">
            {props.changed.has(changedKey(repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
            {n.state === "needs" ? <span class="tag">{STATE_WORD.needs}</span> : null}
          </span>
          <span class="progress" title={entry.progress.total ? "Child issues done" : undefined}>
            {entry.progress.total ? (
              <>
                <i aria-hidden="true">
                  <b style={{ width: `${(entry.progress.done / entry.progress.total) * 100}%` }} />
                </i>
                {entry.progress.done}/{entry.progress.total}
              </>
            ) : null}
          </span>
          <span class="agent">{n.agentLive && n.agent ? `${n.agent} working` : ""}</span>
          <span class={`ag${n.state !== "done" && isOutdated(n, now) ? " old" : ""}`}>{shortAge(now - n.updatedAt)}</span>
          <span class="people">
            <People node={n} />
          </span>
          <span class="bell-slot">
            {follows && root && n.kind === "issue" && follows.author === n.author ? <FollowButton follows={follows} rootKey={rootKey(repo, n)} number={n.number} /> : null}
          </span>
        </span>
      </span>
    </div>
  );
}

export function More(props: { line: MoreLine; onUnfold: (key: string) => void }) {
  return (
    <div class="more">
      <Guides guides={props.line.guides} />
      <span class="cv" />
      <button type="button" onClick={() => props.onUnfold(props.line.key)}>+ {props.line.count} more in this tree</button>
    </div>
  );
}

/** リポの区切り線。取得の具合（失敗・停滞・読み込み中）はここに添える。 */
export function RepoLine(props: { repo: string; notes: string[] }) {
  const { repo } = props;
  return (
    <div class="rh" data-key={`repo:${repo}`}>
      <h3>{repo}</h3>
      {props.notes.map((note) => <span class="warn" key={note}>{note}</span>)}
      <span class="rule" />
      <ExtLink href={newIssueUrl(repo)} label={`New Issue in ${repo}`}>+ New issue</ExtLink>
    </div>
  );
}

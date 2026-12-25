import type { ComponentChildren } from "preact";
import { isOutdated, nodeKey as changedKey, newIssueUrl, nodeUrl, type TreeEntry } from "../model/derive";
import type { State } from "../model/types";
import { ago, repoShort, shortAge } from "./format";
import type { Follows } from "./notifySettings";
import { STATE_WORD } from "./states";
import { childCounts, countEntries, issueLabel, prLabel, rootKey, type Counts, type TreeItem } from "./tree";

/** 他リポ由来の文字列は Preact のテキストノードでだけ描く。リンク先は repo/kind/number から作った URL だけ。 */
export function ExtLink(props: { href: string; class?: string; title?: string; onClick?: (e: MouseEvent) => void; children: ComponentChildren }) {
  return (
    <a class={props.class} href={props.href} title={props.title} onClick={props.onClick} target="_blank" rel="noopener noreferrer">
      {props.children}
    </a>
  );
}

/** 状態の形。色だけに頼らないため、語と形を必ず一緒に出す。 */
function StateIcon({ state }: { state: State }) {
  switch (state) {
    case "needs":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" />
          <rect x="7.2" y="4.5" width="1.6" height="4.6" fill="var(--bg)" />
          <rect x="7.2" y="10.4" width="1.6" height="1.6" fill="var(--bg)" />
        </svg>
      );
    case "running":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="M8 8V4.5" stroke="currentColor" stroke-width="1.8" />
        </svg>
      );
    case "done":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="m5.5 8.2 1.8 1.8 3.4-3.6" fill="none" stroke="currentColor" stroke-width="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8" />
        </svg>
      );
  }
}

function Chevron(props: { item: TreeItem; onToggle?: (key: string) => void }) {
  const { item } = props;
  if (!item.hasChildren || !props.onToggle) return <span class="cv e" />;
  const toggle = props.onToggle;
  return (
    <button
      type="button"
      class={`cv${item.expanded ? " o" : ""}`}
      aria-label={item.expanded ? "Collapse" : "Expand"}
      aria-expanded={item.expanded}
      onClick={(e) => {
        e.stopPropagation();
        toggle(item.key);
      }}
    />
  );
}

/** PR の印。紫は PR 専用の色。 */
export function PrTag(props: { children?: ComponentChildren }) {
  return (
    <span class="prt">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="4.5" cy="3.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5" />
        <circle cx="4.5" cy="12.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5" />
        <circle cx="11.5" cy="12.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5" />
        <path d="M4.5 5.2v5.6M11.5 10.8V6.5a2 2 0 0 0-2-2H8" fill="none" stroke="currentColor" stroke-width="1.5" />
      </svg>
      {props.children ?? "PR"}
    </span>
  );
}

/** 行の補足。畳んでいる間は子の数、開いている間は作業中のエージェントと PR の件数。 */
function Note(props: { item: TreeItem; onTogglePrs?: (key: string) => void }) {
  const { item } = props;
  const e = item.entry!;
  if (item.hasChildren && !item.expanded) {
    const { issues, prs } = childCounts(e);
    return (
      <>
        {issues ? issueLabel(issues) : null}
        {prs ? <PrTag>{prLabel(prs)}</PrTag> : null}
      </>
    );
  }
  const agent = e.node.agentLive && e.node.agent ? `${e.node.agent} working` : "";
  const toggle = props.onTogglePrs;
  const pressed = item.hiddenPrs === 0;
  const prTag = item.prs === 0 ? null : toggle ? (
    <button type="button" class="prb" aria-pressed={pressed} aria-label={`${pressed ? "Hide" : "Show"} ${prLabel(item.prs)}`} onClick={(ev) => { ev.stopPropagation(); toggle(item.key); }}>
      <PrTag>{prLabel(item.prs)}</PrTag>
    </button>
  ) : (
    <PrTag>{prLabel(item.prs)}</PrTag>
  );
  return (
    <>
      {agent}
      {prTag}
    </>
  );
}

function FollowButton(props: { follows: Follows; rootKey: string; number: number }) {
  const following = props.follows.keys.has(props.rootKey);
  const label = following ? "Following" : "Follow";
  return (
    <button
      type="button"
      class="follow"
      aria-label={`${label} #${props.number}`}
      aria-pressed={following}
      title={following ? "Unfollow" : undefined}
      onClick={(ev) => {
        ev.stopPropagation();
        props.follows.toggle(props.rootKey);
      }}
    >
      {label}
    </button>
  );
}

export function Row(props: {
  item: TreeItem;
  /** 行を左へ寄せる段数（リスト表示ではリポ行の下が 1 段目なので 1 を引く）。 */
  level: number;
  now: number;
  selected: boolean;
  /** 詳細を開いているか。 */
  open: boolean;
  changed: ReadonlySet<string>;
  onActivate: (key: string) => void;
  onToggle: (key: string) => void;
  onTogglePrs: (key: string) => void;
  follows: Follows | null;
}) {
  const { item } = props;
  const e = item.entry!;
  const n = e.node;
  const { follows } = props;
  const ownRoot = props.level === 0 && n.kind === "issue" && follows?.author === n.author;
  return (
    <div
      class={`row ${n.state}${n.kind === "pr" ? " pr-row" : ""}${props.level === 0 ? " root" : ""}${props.selected ? " selected" : ""}${e.faded ? " faded" : ""}`}
      data-key={item.key}
      role="button"
      tabIndex={0}
      aria-expanded={props.open}
      onClick={() => props.onActivate(item.key)}
      onKeyDown={(ev) => {
        if ((ev.key === "Enter" || ev.key === " ") && ev.target === ev.currentTarget) {
          ev.preventDefault();
          ev.stopPropagation();
          props.onActivate(item.key);
        }
      }}
    >
      <span class="ic">
        <StateIcon state={n.state} />
      </span>
      <span class="mn">
        {Array.from({ length: props.level }, (_, i) => <i class="g" key={i} />)}
        <Chevron item={item} onToggle={props.onToggle} />
        <span class="ref">#{n.number}</span>
        {props.changed.has(changedKey(item.repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
        {n.kind === "pr" ? <PrTag /> : null}
        <ExtLink class="t" title={n.title} href={nodeUrl(item.repo, n)} onClick={(ev) => ev.stopPropagation()}>{n.title}</ExtLink>
      </span>
      <span class="rt">
        {follows && ownRoot ? <FollowButton follows={follows} rootKey={rootKey(item.repo, n)} number={n.number} /> : null}
        <span class="st">{STATE_WORD[n.state]}</span>
        <span class="nt"><Note item={item} onTogglePrs={props.onTogglePrs} /></span>
        <span class={`ag${isOutdated(n, props.now) ? " old" : ""}`}>{shortAge(props.now - n.updatedAt)}</span>
      </span>
    </div>
  );
}

/** 行を開くと下に出る詳細。子の Issue と PR は、この下に行として並ぶ。 */
export function Details(props: { itemKey: string; entry: TreeEntry; now: number }) {
  const { entry: e, now } = props;
  const n = e.node;
  const below = countEntries(e.children).needs;
  const items = `${below} item${below === 1 ? "" : "s"}`;
  const verb = below === 1 ? "needs" : "need";
  const why =
    n.state === "needs"
      ? `This ${n.kind === "pr" ? "pull request" : "issue"} is waiting for your input.${below ? ` ${items} below also ${verb} you.` : ""}`
      : below
        ? `${items} below ${verb} you.`
        : null;
  return (
    <div class="det" data-for={props.itemKey}>
      {why ? <p class="ask">{why}</p> : null}
      <ul class="act">
        {e.progress.total ? <li>{e.progress.done} of {e.progress.total} sub-issues done</li> : null}
        <li class={isOutdated(n, now) ? "old" : undefined}>Updated {ago(now - n.updatedAt)}</li>
        {n.author ? <li>Opened by @{n.author}</li> : null}
        {n.agentLive && n.agent ? <li>Agent: {n.agent} (working now)</li> : null}
        {n.commenters.length ? <li>Comments from {n.commenters.map((c) => `@${c}`).join(", ")}</li> : null}
      </ul>
    </div>
  );
}

/** リポの見出し。件数は小さなピルで、状態の語つき。 */
export function RepoHead(props: {
  repo: string;
  counts: Counts;
  item?: TreeItem;
  selected?: boolean;
  /** 取得に失敗して前回のデータを出している。最後に取れた時刻（無ければ null）。 */
  failedAt?: number | null;
  /** 本文がまだ届いていない。件数の代わりに読み込み中と出す。 */
  loading: boolean;
  now: number;
  onToggle?: (key: string) => void;
}) {
  const c = props.counts;
  const { item } = props;
  const quiet = !!item && !props.loading && c.needs === 0 && !item.expanded;
  return (
    <div
      class={`rh${props.selected ? " selected" : ""}${item && props.onToggle ? " clickable" : ""}${quiet ? " quiet" : ""}`}
      data-key={item?.key}
      // リンクの click は開閉に数えない。伝播は止めず、document 側で拾う処理には届かせる。
      onClick={item && props.onToggle ? (ev) => (ev.target as Element).closest("a") || props.onToggle!(item.key) : undefined}
    >
      {item ? <Chevron item={item} onToggle={props.onToggle} /> : null}
      <h2 class="rn" title={props.repo}>{repoShort(props.repo)}</h2>
      {/* 文字を持たせない。見出しの読みは名前と件数だけにする。 */}
      <a class="ni" href={newIssueUrl(props.repo)} target="_blank" rel="noopener noreferrer" aria-label={`New Issue in ${props.repo}`} title="New Issue">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      </a>
      <span class="pls">
        {c.needs ? <em class="pl n">{STATE_WORD.needs} {c.needs}</em> : null}
        {c.running ? <em class="pl">{STATE_WORD.running} {c.running}</em> : null}
        {props.failedAt !== undefined ? (
          <em class="pl warn">Showing data from {props.failedAt === null ? "an earlier fetch" : ago(props.now - props.failedAt)}</em>
        ) : null}
      </span>
      <span class="cnt">{props.loading ? "Loading…" : `${quiet ? "Nothing needs you · " : ""}${c.total} ${c.total === 1 ? "item" : "items"}`}</span>
    </div>
  );
}

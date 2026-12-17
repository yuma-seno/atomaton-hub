import type { ComponentChildren } from "preact";
import type { DisplayState, QueueRow } from "../model/derive";
import { nodeKey, nodeUrl } from "../model/derive";
import type { Node } from "../model/types";
import { agoJa, repoShort, shortAge } from "./format";
import { STATE_WORD } from "./states";

/** 他リポ由来の文字列は Preact のテキストノードでだけ描く。リンク先は repo/kind/number から作った URL だけ。 */
export function ExtLink(props: { href: string; class?: string; title?: string; children: ComponentChildren; onClick?: (e: MouseEvent) => void }) {
  return (
    <a class={props.class} href={props.href} target="_blank" rel="noopener noreferrer" title={props.title} onClick={props.onClick}>
      {props.children}
    </a>
  );
}

/** 区画に並べる行。done も含むので display は QueueRow より広い。 */
export type ListRow = Omit<QueueRow, "display"> & { display: DisplayState };

export const rowKey = (r: ListRow) => nodeKey(r.repo, r.node);

/** 完了ノードの行。buildQueue は done を出さないので、ここで同じ形に起こす。新しい順。 */
export function doneRows(snapshots: { repo: string; roots: Node[] }[]): ListRow[] {
  const rows: ListRow[] = [];
  const visit = (repo: string, node: Node, path: Node[]) => {
    if (node.state === "done") rows.push({ repo, node, display: "done", ancestors: path.slice(0, 2).map(({ kind, number, title }) => ({ kind, number, title })) });
    for (const c of node.children) visit(repo, c, [...path, node]);
  };
  for (const s of snapshots) for (const r of s.roots) visit(s.repo, r, []);
  return rows.sort((a, b) => b.node.updatedAt - a.node.updatedAt || a.repo.localeCompare(b.repo) || a.node.number - b.node.number);
}

/** 畳んだ区画の見出しに添える、リポジトリ別の件数。 */
export function repoCounts(rows: ListRow[]): string {
  const m = new Map<string, number>();
  for (const r of rows) m.set(r.repo, (m.get(r.repo) ?? 0) + 1);
  return [...m].sort(([a], [b]) => a.localeCompare(b)).map(([repo, n]) => `${repo} ${n}`).join(" · ");
}

export function Section(props: {
  id: string;
  label: string;
  count: number;
  open: boolean;
  onToggle: () => void;
  /** 畳んでいる間だけ見出しの横に出す。 */
  hint?: string;
  children: ComponentChildren;
}) {
  return (
    <section class={`section s-${props.id}`} id={`sec-${props.id}`} aria-label={props.label}>
      <h2>
        <button type="button" class="section-head" aria-expanded={props.open} onClick={props.onToggle}>
          <span class="fold">{props.open ? "▾" : "▸"}</span>
          <span class="label">{props.label}</span>
          <b class="count">{props.count}</b>
          {!props.open && props.hint ? <span class="hint">{props.hint}</span> : null}
        </button>
      </h2>
      {props.open ? props.children : null}
    </section>
  );
}

export function Queue(props: {
  rows: ListRow[];
  now: number;
  selectedKey: string | null;
  expanded: Record<string, boolean>;
  changed: ReadonlySet<string>;
  /** 取得に失敗したリポ → 最後に取れた時刻。前回のデータであることを行に添える。 */
  failedAt: ReadonlyMap<string, number | null>;
  /** 状態の語を行に添える（要対応・止まっている・進行中の区画は見出しが語を持つので不要）。 */
  showState: boolean;
  empty: string;
  onSelect: (key: string) => void;
}) {
  if (props.rows.length === 0) return <p class="empty">{props.empty}</p>;
  return (
    <ol class="queue">
      {props.rows.map((r) => {
        const key = rowKey(r);
        const isOpen = !!props.expanded[key];
        const prs = r.node.kind === "issue" ? r.node.children.filter((c) => c.kind === "pr") : [];
        const path = r.ancestors.map((a) => `#${a.number} ${a.title}`).join(" › ");
        const failed = props.failedAt.has(r.repo);
        const lastAt = props.failedAt.get(r.repo) ?? null;
        return (
          <li key={key} data-key={key} class={`row s-${r.display}${props.selectedKey === key ? " selected" : ""}`} onClick={() => props.onSelect(key)}>
            <div class="line1">
              {props.changed.has(key) ? <span class="changed" title="前回の表示から変わった" aria-label="更新あり">●</span> : null}
              <span class="title" title={r.node.title}>{r.node.title}</span>
              {props.showState ? <span class={`chip s-${r.display}`}>{STATE_WORD[r.display]}</span> : null}
            </div>
            <div class="line2">
              <span class="repo">{repoShort(r.repo)}</span>
              <ExtLink class="num" href={nodeUrl(r.repo, r.node)} onClick={(e) => e.stopPropagation()}>
                {r.node.kind === "pr" ? "PR " : ""}#{r.node.number}
              </ExtLink>
              <span class="age">{shortAge(props.now - r.node.updatedAt)}</span>
              {r.node.agent ? <span class="agent">{r.node.agent}</span> : null}
              {failed ? <span class="stale-data">前回 {lastAt === null ? "—" : agoJa(props.now - lastAt)}</span> : null}
            </div>
            {isOpen ? (
              <div class="detail">
                {path ? <p class="parent">› {path}</p> : null}
                {prs.length ? (
                  <p class="prs">
                    {prs.map((p) => (
                      <ExtLink key={p.number} class="pr" href={nodeUrl(r.repo, p)} title={p.title} onClick={(e) => e.stopPropagation()}>
                        PR#{p.number}
                      </ExtLink>
                    ))}
                  </p>
                ) : null}
                {!path && !prs.length ? <p class="parent">親も PR もありません</p> : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

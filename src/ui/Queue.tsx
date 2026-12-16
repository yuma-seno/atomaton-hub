import type { QueueRow } from "../model/derive";
import { nodeUrl } from "../model/derive";
import { repoShort, shortAge } from "./format";
import { STATE_WORD } from "./states";
import { nodeKey } from "./tree";

/** 他リポ由来の文字列は Preact のテキストノードでだけ描く。リンク先は repo/kind/number から作った URL だけ。 */
export function ExtLink(props: { href: string; class?: string; title?: string; children: preact.ComponentChildren }) {
  return (
    <a class={props.class} href={props.href} target="_blank" rel="noopener noreferrer" title={props.title}>
      {props.children}
    </a>
  );
}

export const rowKey = (r: QueueRow) => nodeKey(r.repo, r.node);

export function Queue(props: { rows: QueueRow[]; now: number; selectedKey: string | null; onSelect: (key: string) => void }) {
  if (props.rows.length === 0) return <p class="empty">条件に合う項目はありません。</p>;
  return (
    <ol class="queue">
      {props.rows.map((r) => {
        const key = rowKey(r);
        const prs = r.node.children.filter((c) => c.kind === "pr");
        const path = r.ancestors.map((a) => `#${a.number} ${a.title}`).join(" › ");
        return (
          <li key={key} data-key={key} class={`row s-${r.display}${props.selectedKey === key ? " selected" : ""}`} onClick={() => props.onSelect(key)}>
            <span class={`chip s-${r.display}`}>{STATE_WORD[r.display]}</span>
            <span class="repo">{repoShort(r.repo)}</span>
            <ExtLink class="num" href={nodeUrl(r.repo, r.node)}>
              {r.node.kind === "pr" ? "PR " : ""}#{r.node.number}
            </ExtLink>
            <span class="title" title={r.node.title}>{r.node.title}</span>
            <span class="brk" />
            <span class="parent" title={path}>{path ? `› ${path}` : ""}</span>
            <span class="agent">{r.node.agent ?? ""}</span>
            <span class="age">{shortAge(props.now - r.node.updatedAt)}</span>
            <span class="prs">
              {r.node.kind === "issue" &&
                prs.slice(0, 2).map((p) => (
                  <ExtLink key={p.number} class="pr" href={nodeUrl(r.repo, p)} title={p.title}>
                    PR#{p.number}
                  </ExtLink>
                ))}
              {prs.length > 2 ? <span class="more">+{prs.length - 2}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

import { nodeUrl } from "../model/derive";
import { shortAge } from "./format";
import { ExtLink } from "./Queue";
import { STATE_WORD } from "./states";
import type { TreeItem } from "./tree";

export function Tree(props: {
  items: TreeItem[];
  now: number;
  selectedKey: string | null;
  onSelect: (key: string) => void;
  onToggle: (key: string) => void;
}) {
  if (props.items.length === 0) return <p class="empty">条件に合う項目はありません。</p>;
  return (
    <ul class="tree" role="tree">
      {props.items.map((it) => {
        const sel = props.selectedKey === it.key ? " selected" : "";
        const toggle = (
          <button type="button" class="fold" aria-label={it.expanded ? "畳む" : "開く"} disabled={!it.hasChildren} onClick={(e) => { e.stopPropagation(); props.onToggle(it.key); }}>
            {it.hasChildren ? (it.expanded ? "▾" : "▸") : ""}
          </button>
        );
        const indent = { "--depth": it.depth } as Record<string, number>;
        if (!it.entry) {
          return (
            <li key={it.key} data-key={it.key} role="treeitem" aria-expanded={it.expanded} class={`row repo-row${sel}`} style={indent} onClick={() => props.onSelect(it.key)}>
              {toggle}
              <span class="repo-name">{it.repo}</span>
            </li>
          );
        }
        const e = it.entry;
        return (
          <li key={it.key} data-key={it.key} role="treeitem" aria-expanded={it.hasChildren ? it.expanded : undefined} class={`row s-${e.display}${sel}`} style={indent} onClick={() => props.onSelect(it.key)}>
            {toggle}
            <span class={`chip s-${e.display}`}>{STATE_WORD[e.display]}</span>
            <ExtLink class="num" href={nodeUrl(it.repo, e.node)}>
              {e.node.kind === "pr" ? "PR " : ""}#{e.node.number}
            </ExtLink>
            <span class="title" title={e.node.title}>{e.node.title}</span>
            {e.progress.total > 0 ? <span class="progress" title={`子 Issue ${e.progress.total} 件中 ${e.progress.done} 件が done`}>{e.progress.done}/{e.progress.total}</span> : null}
            {e.aggregate !== e.display && e.children.length > 0 ? <span class="agg" title="部分木で最も強い状態">{STATE_WORD[e.aggregate]}</span> : null}
            <span class="agent">{e.node.agent ?? ""}</span>
            <span class="age">{shortAge(props.now - e.node.updatedAt)}</span>
          </li>
        );
      })}
    </ul>
  );
}

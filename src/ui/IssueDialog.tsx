import { useEffect, useRef, useState } from "preact/hooks";
import { nodeUrl, type TreeEntry } from "../model/derive";
import { ago, shortAge } from "./format";
import { Row } from "./Rows";
import { flattenEntries } from "./tree";

/** 行を押すと開く詳細。スマホでは下から出るシート。Esc は App のキー処理が閉じる。 */
export function IssueDialog(props: {
  repo: string;
  entry: TreeEntry;
  now: number;
  changed: ReadonlySet<string>;
  onOpenTab: (url: string) => void;
  onSelect: (key: string) => void;
  onClose: () => void;
}) {
  const { entry: e, repo, now } = props;
  const n = e.node;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), [n.number, n.kind, repo]);

  // 子ツリーも PR は畳んで始める。needs の PR だけ出す。
  const [prs, setPrs] = useState<Record<string, boolean>>({});
  const children = flattenEntries(repo, e.children, {}, true, 0, null, prs, false);
  const togglePrs = (key: string) => setPrs((v) => ({ ...v, [key]: (children.find((c) => c.key === key)?.hiddenPrs ?? 0) > 0 }));
  const childNeeds = children.filter((c) => c.entry!.display === "needs").length;
  const why =
    e.display === "needs"
      ? `This ${n.kind === "pr" ? "pull request" : "issue"} is waiting for your input.${childNeeds ? ` ${childNeeds} item${childNeeds === 1 ? "" : "s"} below also need${childNeeds === 1 ? "s" : ""} you.` : ""}`
      : e.display === "stale"
        ? `No update for ${shortAge(now - n.updatedAt)}. It may be stalled.`
        : childNeeds
          ? `${childNeeds} item${childNeeds === 1 ? "" : "s"} below need${childNeeds === 1 ? "s" : ""} you.`
          : null;
  const activity = [
    `Updated ${ago(now - n.updatedAt)}`,
    n.author ? `Opened by @${n.author}` : null,
    n.agent ? `Agent: ${n.agent}${n.agentLive ? " (working now)" : ""}` : null,
    n.commenters.length ? `Comments from ${n.commenters.map((c) => `@${c}`).join(", ")}` : null,
  ].filter((x): x is string => x !== null);

  return (
    <div class="ov" onClick={(ev) => ev.target === ev.currentTarget && props.onClose()}>
      <div class="dlg" role="dialog" aria-modal="true" aria-label={n.title} tabIndex={-1} ref={box}>
        <div class="dh">
          <div class="dt">
            <h2>{n.title}</h2>
            <p class="sub">{n.kind === "pr" ? "PR " : ""}#{n.number} · {repo}</p>
          </div>
          <button type="button" class="btn" onClick={() => props.onOpenTab(nodeUrl(repo, n))}>Open in new tab</button>
          <button type="button" class="btn x" aria-label="Close" onClick={props.onClose}>✕</button>
        </div>
        <div class="db">
          <h4>Why it needs you</h4>
          {why ? <p class="ask">{why}</p> : <p class="none">Nothing needs you here right now.</p>}
          {children.length ? (
            <>
              <h4>Sub-issues and pull requests</h4>
              <div class="sub-tree">
                {children.map((c) => (
                  <Row key={c.key} item={c} level={c.depth} now={now} selected={false} changed={props.changed} compact onOpen={props.onSelect} onTogglePrs={togglePrs} />
                ))}
              </div>
            </>
          ) : null}
          <h4>Recent activity</h4>
          <ul class="act">
            {activity.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

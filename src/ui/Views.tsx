import type { RepoGroup } from "../model/derive";
import { RepoHead, Row } from "./Rows";
import { countEntries, flattenEntries, repoKey, type TreeItem } from "./tree";

interface Shared {
  now: number;
  selectedKey: string | null;
  changed: ReadonlySet<string>;
  /** 取得に失敗したリポ → 最後に取れた時刻。 */
  failedAt: ReadonlyMap<string, number | null>;
  onOpen: (key: string) => void;
  onToggle: (key: string) => void;
}

/** リスト表示: リポごとの見出しと、その下のツリー。 */
export function ListView(props: Shared & { groups: RepoGroup[]; items: TreeItem[] }) {
  const groups = new Map(props.groups.map((g) => [repoKey(g.repo), g]));
  return (
    <div class="list">
      {props.items.map((it) => {
        if (it.entry) {
          return <Row key={it.key} item={it} level={it.depth - 1} now={props.now} selected={props.selectedKey === it.key} changed={props.changed} onOpen={props.onOpen} onToggle={props.onToggle} />;
        }
        const g = groups.get(it.key)!;
        return (
          <RepoHead key={it.key} repo={it.repo} counts={countEntries(g.trees)} item={it} selected={props.selectedKey === it.key} failedAt={props.failedAt.get(it.repo)} now={props.now} onToggle={props.onToggle} />
        );
      })}
    </div>
  );
}

/** カード表示: リポ 1 つにつき 1 枚。needs か stalled があれば橙の枠、無ければ小さな灰色のカード。 */
export function CardView(props: Shared & { groups: RepoGroup[]; overrides: Record<string, boolean>; expandAll: boolean }) {
  return (
    <div class="cards">
      {props.groups.map((g) => {
        const counts = countEntries(g.trees);
        const urgent = counts.needs + counts.stale > 0;
        const calm = !urgent && !props.expandAll;
        const items = calm ? [] : flattenEntries(g.repo, g.trees, props.overrides, props.expandAll, 0, null);
        return (
          <section key={g.repo} class={`card${urgent ? " u" : calm ? " calm-card" : ""}`} aria-label={g.repo}>
            <RepoHead repo={g.repo} counts={counts} failedAt={props.failedAt.get(g.repo)} now={props.now} />
            {calm ? (
              <p class="calm">Nothing needs you · {counts.total} {counts.total === 1 ? "item" : "items"}</p>
            ) : (
              items.map((it) => (
                <Row key={it.key} item={it} level={it.depth} now={props.now} selected={props.selectedKey === it.key} changed={props.changed} onOpen={props.onOpen} onToggle={props.onToggle} />
              ))
            )}
          </section>
        );
      })}
    </div>
  );
}

import { Fragment } from "preact";
import type { RepoGroup } from "../model/derive";
import type { Follows } from "./notifySettings";
import { Details, RepoHead, Row } from "./Rows";
import { countEntries, flattenEntries, groupRoots, repoKey, type TreeItem } from "./tree";

interface Shared {
  now: number;
  selectedKey: string | null;
  changed: ReadonlySet<string>;
  /** 詳細を開いている行。 */
  opened: ReadonlySet<string>;
  /** 取得に失敗したリポ → 最後に取れた時刻。 */
  failedAt: ReadonlyMap<string, number | null>;
  onActivate: (key: string) => void;
  onToggle: (key: string) => void;
  onTogglePrs: (key: string) => void;
  follows: Follows | null;
  /** 本文がまだ届いていないリポ。 */
  loading: ReadonlySet<string>;
}

/** 親 Issue とその配下で 1 枚。needs を含めば橙の枠、全部 done なら破線。 */
function Group(props: Shared & { items: TreeItem[]; level: number }) {
  const root = props.items[0];
  const cls = root.aggregate === "needs" ? " hot" : root.aggregate === "done" ? " dn" : "";
  return (
    <div class={`group${cls}`}>
      {props.items.map((it) => {
        const open = props.opened.has(it.key);
        return (
          <Fragment key={it.key}>
            <Row item={it} level={it.depth - props.level} now={props.now} selected={props.selectedKey === it.key} open={open} changed={props.changed} onActivate={props.onActivate} onToggle={props.onToggle} onTogglePrs={props.onTogglePrs} follows={props.follows} />
            {open ? <Details itemKey={it.key} entry={it.entry!} now={props.now} /> : null}
          </Fragment>
        );
      })}
    </div>
  );
}

/** リスト表示: リポごとの見出しと、その下のグループ。 */
export function ListView(props: Shared & { groups: RepoGroup[]; items: TreeItem[] }) {
  const groups = new Map(props.groups.map((g) => [repoKey(g.repo), g]));
  const sections: { head: TreeItem; body: TreeItem[] }[] = [];
  for (const it of props.items) {
    if (it.entry) sections[sections.length - 1].body.push(it);
    else sections.push({ head: it, body: [] });
  }
  return (
    <div class="list">
      {sections.map(({ head, body }) => {
        const g = groups.get(head.key)!;
        const counts = countEntries(g.trees);
        return (
          <section key={head.key} class={`repo${counts.needs > 0 ? " hot" : ""}`}>
            <RepoHead loading={props.loading.has(head.repo)} repo={head.repo} counts={counts} item={head} selected={props.selectedKey === head.key} failedAt={props.failedAt.get(head.repo)} now={props.now} onToggle={props.onToggle} />
            {groupRoots(body, 1).map((items) => (
              items.length ? <Group key={items[0].key} {...props} items={items} level={1} /> : null
            ))}
          </section>
        );
      })}
    </div>
  );
}

/** カード表示: リポ 1 つにつき 1 枚。needs があれば橙の枠、無ければ小さな灰色のカード。 */
export function CardView(props: Shared & { groups: RepoGroup[]; overrides: Record<string, boolean>; prs: Record<string, boolean>; expandAll: boolean }) {
  return (
    <div class="cards">
      {props.groups.map((g) => {
        const counts = countEntries(g.trees);
        const urgent = counts.needs > 0;
        // 「Expand all」はリポの上書きで開くので、それも畳まない理由にする。
        const calm = !urgent && !props.expandAll && props.overrides[repoKey(g.repo)] !== true;
        const items = calm ? [] : flattenEntries(g.repo, g.trees, props.overrides, props.expandAll, 0, null, props.prs);
        return (
          <section key={g.repo} class={`card${urgent ? " u" : calm ? " calm-card" : ""}`} aria-label={g.repo}>
            <RepoHead loading={props.loading.has(g.repo)} repo={g.repo} counts={counts} failedAt={props.failedAt.get(g.repo)} now={props.now} />
            {props.loading.has(g.repo) ? null : calm ? (
              <p class="calm">Nothing needs you · {counts.total} {counts.total === 1 ? "item" : "items"}</p>
            ) : (
              groupRoots(items, 0).map((gi) => <Group key={gi[0].key} {...props} items={gi} level={0} />)
            )}
          </section>
        );
      })}
    </div>
  );
}

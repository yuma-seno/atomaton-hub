import { Fragment } from "preact";
import type { RepoGroup } from "../model/derive";
import type { Follows } from "./notifySettings";
import { Details, RepoHead, Row } from "./Rows";
import { countEntries, type TreeItem } from "./tree";

interface Props {
  /** カードにするリポと行（絞り込み後）。items はリポ行に続けてその中身が並ぶ。 */
  items: TreeItem[];
  /** 絞り込み前のリポ。絞り込んでいないときの見出しの件数はここから数える。 */
  all: RepoGroup[];
  /** 行を絞っている間は、見出しの件数をカードに出ている行から数える。 */
  narrowed: boolean;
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

/** リポ 1 つにつき 1 枚のカード。 */
export function Cards(props: Props) {
  const cards: { head: TreeItem; body: TreeItem[] }[] = [];
  for (const it of props.items) {
    if (it.entry) cards[cards.length - 1].body.push(it);
    else cards.push({ head: it, body: [] });
  }
  return (
    <div class="cards">
      {cards.map(({ head, body }) => {
        // 出ている行は子を外して渡す。畳んだ下の行は数えない。
        const counted = props.narrowed ? body.map((it) => ({ ...it.entry!, children: [] })) : props.all.find((g) => g.repo === head.repo)!.trees;
        return (
          <section key={head.key} class="card" aria-label={head.repo}>
            <RepoHead item={head} counts={countEntries(counted)} loading={props.loading.has(head.repo)} selected={props.selectedKey === head.key} failedAt={props.failedAt.get(head.repo)} now={props.now} onToggle={props.onToggle} />
            {body.map((it) => {
              const open = props.opened.has(it.key);
              return (
                <Fragment key={it.key}>
                  <Row item={it} level={it.depth - 1} now={props.now} selected={props.selectedKey === it.key} open={open} changed={props.changed} onActivate={props.onActivate} onToggle={props.onToggle} onTogglePrs={props.onTogglePrs} follows={props.follows} />
                  {open ? <Details itemKey={it.key} entry={it.entry!} now={props.now} /> : null}
                </Fragment>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

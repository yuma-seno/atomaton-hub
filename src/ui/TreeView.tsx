import type { Follows } from "./notifySettings";
import { More, RepoLine, Row } from "./Rows";
import { type Line, type RowLine, type View, VIEWS } from "./tree";

export interface Section {
  repo: string;
  /** 区切り線に添える取得の具合。 */
  notes: string[];
  /** ツリーごとの行。 */
  trees: Line[][];
}

/** タブと、リポごとの区切り線とツリー。 */
export function TreeView(props: {
  view: View;
  counts: Record<View, number>;
  sections: Section[];
  /** 検索に当たるが、このタブに無いツリーの数。 */
  outside: number;
  now: number;
  selectedKey: string | null;
  changed: ReadonlySet<string>;
  follows: Follows | null;
  onView: (view: View) => void;
  onToggle: (line: RowLine) => void;
  onUnfold: (key: string) => void;
}) {
  const found = props.sections.some((s) => s.trees.length > 0);
  return (
    <div class="wrap">
      <div class="tabs" role="group" aria-label="Views">
        {VIEWS.map(([view, label]) => (
          <button
            type="button"
            key={view}
            class={view === "needs" && props.counts.needs ? "nd" : undefined}
            aria-current={props.view === view ? "page" : undefined}
            onClick={() => props.onView(view)}
          >
            {label}
            <i>{props.counts[view]}</i>
          </button>
        ))}
      </div>
      {props.sections.map((s) => (
        <section key={s.repo} aria-label={s.repo}>
          <RepoLine repo={s.repo} notes={s.notes} />
          {s.trees.map((lines) => (
            <div class="tree" key={lines[0].key}>
              {lines.map((line) =>
                line.kind === "more" ? (
                  <More key={`more:${line.key}`} line={line} onUnfold={props.onUnfold} />
                ) : (
                  <Row key={line.key} line={line} now={props.now} selected={props.selectedKey === line.key} changed={props.changed} follows={props.follows} onToggle={props.onToggle} />
                ),
              )}
            </div>
          ))}
        </section>
      ))}
      {!found && !props.outside ? <p class="note">No trees here.</p> : null}
      {props.outside ? (
        <p class="note">
          {props.outside}
          {found ? " more" : ""} matching {props.outside === 1 ? "tree" : "trees"} outside this view.{" "}
          <button type="button" onClick={() => props.onView("all")}>Show all</button>
        </p>
      ) : null}
    </div>
  );
}

import type { ComponentChildren, Ref } from "preact";

/** 1 行: ☰（狭い画面）・タイトル・検索・通知ベル・New issue。 */
export function Header(props: {
  /** 一覧の無い間（未ログイン・読み込み中）は null。 */
  nav: { open: boolean; toggle: () => void } | null;
  q: string;
  onQuery: (q: string) => void;
  searchRef: Ref<HTMLInputElement>;
  /** 通知ベル。 */
  bell: ComponentChildren;
  onNewIssue: () => void;
}) {
  return (
    <header class="top">
      {props.nav ? (
        <button type="button" class="burger" aria-label="Repositories" aria-expanded={props.nav.open} onClick={props.nav.toggle}>☰</button>
      ) : null}
      <b>atomaton hub</b>
      {props.nav ? (
        <input
          ref={props.searchRef}
          class="q"
          type="search"
          name="q"
          placeholder="Search title or #number   ( / )"
          aria-label="Search"
          value={props.q}
          onInput={(e) => props.onQuery((e.currentTarget as HTMLInputElement).value)}
        />
      ) : null}
      <span class="sp" />
      {props.bell}
      <button type="button" class="btn new-issue" aria-haspopup="dialog" onClick={props.onNewIssue}>New issue</button>
    </header>
  );
}

import type { State } from "../model/types";

/** 状態の語。色だけに頼らないため、画面に出す状態はすべてここを通す。 */
export const STATE_WORD: Record<State, string> = {
  needs: "Needs you",
  running: "In progress",
  open: "Open",
  done: "Done",
};

import type { DisplayState } from "../model/derive";

/** 状態の語。色だけに頼らないため、画面に出す状態はすべてここを通す。 */
export const STATE_WORD: Record<DisplayState, string> = {
  needs: "Needs you",
  stale: "Stalled",
  running: "In progress",
  open: "Open",
  done: "Done",
};

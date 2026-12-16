import type { DisplayState } from "../model/derive";

/** 状態の語。色だけに頼らないため、画面に出す状態はすべてここを通す。 */
export const STATE_WORD: Record<DisplayState, string> = {
  needs: "needs you",
  stale: "stale",
  running: "running",
  open: "open",
  done: "done",
};

export const DISPLAY_STATES: readonly DisplayState[] = ["needs", "stale", "running", "open", "done"];

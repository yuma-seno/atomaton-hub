import type { DisplayState } from "../model/derive";

/** 状態の語。色だけに頼らないため、画面に出す状態はすべてここを通す。 */
export const STATE_WORD: Record<DisplayState, string> = {
  needs: "要対応",
  stale: "止まっている",
  running: "進行中",
  open: "open",
  done: "完了",
};

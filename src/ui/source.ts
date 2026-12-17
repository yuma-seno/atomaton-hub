/**
 * UI が見るストアの形。`src/data` の公開 API（getStoreState / subscribeStore / refreshNow）そのもの。
 * 型だけを取り込む（store.ts は読み込み時に localStorage を読むので、値は import しない）。
 */
export type { RepoState as RepoEntry, StoreState } from "../data/store";
import type { StoreState } from "../data/store";

export interface StoreSource {
  subscribe(listener: () => void): () => void;
  getState(): StoreState;
  refreshNow(): void;
}

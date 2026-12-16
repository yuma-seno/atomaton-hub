import type { RepoSnapshot } from "../model/types";

/**
 * UI が見るストアの形。`src/data` の公開 API（getStoreState / subscribeStore / refreshNow）と同じ形にしてあり、
 * 実物は `fromDataStore` 相当の薄い写しで繋げる。
 */
export interface RepoEntry {
  snapshot: RepoSnapshot | null;
  lastSuccessAt: number | null;
  lastError: string | null;
  excluded: boolean;
}

export interface StoreState {
  discovering: boolean;
  repos: Record<string, RepoEntry>;
  rateLimitedUntil: number | null;
}

export interface StoreSource {
  subscribe(listener: () => void): () => void;
  getState(): StoreState;
  refreshNow(): void;
}

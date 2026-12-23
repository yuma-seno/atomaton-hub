// 前回の repos の写しを localStorage に置く。持つのは 1 ユーザー分だけで、中身にログイン名を書く。
// 別のユーザーのキャッシュを読み分けるのではなく、ユーザーが変わったら消す（他人の private リポのタイトルを残さないため）。

import type { RepoState } from "./store";

const KEY = "hub.cache.v1";
const VERSION = 2;

export interface Cache {
  login: string;
  syncedAt: number | null;
  repos: Record<string, RepoState>;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function asRepo(v: unknown): RepoState | null {
  if (!isObject(v)) return null;
  const { snapshot } = v;
  if (snapshot !== null && !(isObject(snapshot) && Array.isArray(snapshot.roots))) return null;
  return {
    snapshot: snapshot as RepoState["snapshot"],
    contentHash: typeof v.contentHash === "string" ? v.contentHash : null,
    lastSuccessAt: typeof v.lastSuccessAt === "number" ? v.lastSuccessAt : null,
    checkedAt: typeof v.checkedAt === "number" ? v.checkedAt : null,
    lastError: typeof v.lastError === "string" ? v.lastError : null,
  };
}

/** 壊れた JSON・版違い・形の違うものは無かったことにする。 */
export function loadCache(): Cache | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v: unknown = JSON.parse(raw);
    if (!isObject(v) || v.version !== VERSION || typeof v.login !== "string" || !isObject(v.repos)) return null;
    const repos: Record<string, RepoState> = {};
    for (const [name, r] of Object.entries(v.repos)) {
      const repo = asRepo(r);
      if (repo) repos[name] = repo;
    }
    return { login: v.login, syncedAt: typeof v.syncedAt === "number" ? v.syncedAt : null, repos };
  } catch {
    return null;
  }
}

export function saveCache(cache: Cache) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, ...cache }));
  } catch {
    // 容量超過・保存禁止でも表示は続ける。
  }
}

export function clearCache() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 消せない環境では、読み出しも失敗する。
  }
}

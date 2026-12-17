import type { Node } from "../model/types";

/** 絞り込みは検索とリポジトリだけ。 */
export interface Filter {
  repos: string[];
  q: string;
}

export const EMPTY_FILTER: Filter = { repos: [], q: "" };

export const isFilterActive = (f: Filter): boolean => f.repos.length > 0 || f.q !== "";

// ---- URL の hash。入るのは絞り込みだけ（トークンや画面状態は入れない）。

export function serializeHash(f: Filter): string {
  const p = new URLSearchParams();
  if (f.repos.length) p.set("repo", f.repos.join(","));
  if (f.q) p.set("q", f.q);
  const s = p.toString();
  return s ? `#${s}` : "";
}

export function parseHash(hash: string): Filter {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  return { repos: (p.get("repo") ?? "").split(",").filter(Boolean), q: p.get("q") ?? "" };
}

// ---- 一致判定

export interface Filterable {
  repo: string;
  node: Node;
}

export function matchesFilter(item: Filterable, f: Filter): boolean {
  if (f.repos.length && !f.repos.includes(item.repo)) return false;
  const tokens = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const n = item.node;
  const hay = `${n.title} #${n.number} ${item.repo} ${n.agent ?? ""} ${n.author ?? ""}`.toLowerCase();
  return tokens.every((t) => hay.includes(t));
}

export function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

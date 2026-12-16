import type { DisplayState } from "../model/derive";
import type { Node } from "../model/types";
import { DISPLAY_STATES } from "./states";

export type AgeBucket = "1h" | "1d" | "7d" | "7d+";

export interface Filter {
  repos: string[];
  states: DisplayState[];
  age: AgeBucket | null;
  q: string;
}

export const EMPTY_FILTER: Filter = { repos: [], states: [], age: null, q: "" };

export const AGE_LABEL: Record<AgeBucket, string> = { "1h": "<1h", "1d": "<1d", "7d": "<7d", "7d+": "7d+" };
const AGES = Object.keys(AGE_LABEL) as AgeBucket[];
const LIMIT: Record<Exclude<AgeBucket, "7d+">, number> = { "1h": 3_600_000, "1d": 86_400_000, "7d": 7 * 86_400_000 };

export const isFilterActive = (f: Filter): boolean => f.repos.length > 0 || f.states.length > 0 || f.age !== null || f.q !== "";

// ---- URL の hash。入るのは絞り込みだけ（トークンや画面状態は入れない）。

export function serializeHash(f: Filter): string {
  const p = new URLSearchParams();
  if (f.repos.length) p.set("repo", f.repos.join(","));
  if (f.states.length) p.set("state", f.states.join(","));
  if (f.age) p.set("age", f.age);
  if (f.q) p.set("q", f.q);
  const s = p.toString();
  return s ? `#${s}` : "";
}

export function parseHash(hash: string): Filter {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const list = (k: string) => (p.get(k) ?? "").split(",").filter(Boolean);
  const age = p.get("age");
  return {
    repos: list("repo"),
    states: list("state").filter((s): s is DisplayState => (DISPLAY_STATES as readonly string[]).includes(s)),
    age: AGES.includes(age as AgeBucket) ? (age as AgeBucket) : null,
    q: p.get("q") ?? "",
  };
}

// ---- 一致判定

export interface Filterable {
  repo: string;
  node: Node;
  display: DisplayState;
}

/** 「<1h」「<1d」「<7d」は上限、「7d+」は下限。 */
export function matchesAge(bucket: AgeBucket, ageMs: number): boolean {
  return bucket === "7d+" ? ageMs >= LIMIT["7d"] : ageMs < LIMIT[bucket];
}

export function matchesFilter(item: Filterable, f: Filter, now: number): boolean {
  if (f.repos.length && !f.repos.includes(item.repo)) return false;
  if (f.states.length && !f.states.includes(item.display)) return false;
  if (f.age && !matchesAge(f.age, now - item.node.updatedAt)) return false;
  const tokens = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const n = item.node;
  const hay = `${n.title} #${n.number} ${item.repo} ${n.agent ?? ""} ${n.author ?? ""}`.toLowerCase();
  return tokens.every((t) => hay.includes(t));
}

export function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

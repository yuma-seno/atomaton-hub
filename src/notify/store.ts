// 通知の検出と既読の保存。UI には依存しない（src/ui からこのモジュールを使う側）。

import { displayState, nodeKey } from "../model/derive";
import type { Node, RepoSnapshot } from "../model/types";

export type NotifyKind = "needs" | "stale";

export interface NotifyEvent {
  id: string;
  kind: NotifyKind;
  repo: string;
  number: number;
  title: string;
  at: number;
  read: boolean;
}

const KEY = "hub.notify.v1";
const VERSION = 1;
export const MAX_EVENTS = 200;

interface Stored {
  version: number;
  lastReadAt: number | null;
  /** 古い順。 */
  events: NotifyEvent[];
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function asEvent(v: unknown): NotifyEvent | null {
  if (!isObject(v)) return null;
  const { id, kind, repo, number, title, at, read } = v;
  if (typeof id !== "string" || (kind !== "needs" && kind !== "stale")) return null;
  if (typeof repo !== "string" || typeof number !== "number" || typeof title !== "string" || typeof at !== "number") return null;
  return { id, kind, repo, number, title, at, read: read === true };
}

/** 壊れた JSON・版違い・形の違うものは捨てる。投げない。 */
function load(): Stored {
  const empty: Stored = { version: VERSION, lastReadAt: null, events: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const v: unknown = JSON.parse(raw);
    if (!isObject(v) || v.version !== VERSION || !Array.isArray(v.events)) return empty;
    const events = v.events.map(asEvent).filter((e): e is NotifyEvent => e !== null);
    return { version: VERSION, lastReadAt: typeof v.lastReadAt === "number" ? v.lastReadAt : null, events };
  } catch {
    return empty;
  }
}

let data = load();
let snapshot: NotifyEvent[] | null = null;
const listeners = new Set<() => void>();

function commit(next: Stored) {
  data = { ...next, events: next.events.slice(-MAX_EVENTS) };
  snapshot = null;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // 容量超過・保存不可でも表示中の状態は保つ。
  }
  for (const l of [...listeners]) l();
}

function states(snap: RepoSnapshot): Map<number, { node: Node; display: string }> {
  const out = new Map<number, { node: Node; display: string }>();
  const visit = (node: Node) => {
    out.set(node.number, { node, display: displayState(node, snap.fetchedAt) });
    node.children.forEach(visit);
  };
  snap.roots.forEach(visit);
  return out;
}

/**
 * 前回と今回のスナップショットから新しい通知を作る。
 * 前回が無いリポ（初回・新規発見）と取得に失敗したリポ（今回が null）は何も出さない。
 * 状態の判定は各スナップショットの取得時刻で行う（現在時刻だと前回分まで stale になり遷移が消える）。
 */
export function detect(
  prev: Record<string, RepoSnapshot | null>,
  next: Record<string, RepoSnapshot | null>,
  at: number,
): Omit<NotifyEvent, "read">[] {
  const out: Omit<NotifyEvent, "read">[] = [];
  for (const [repo, snap] of Object.entries(next)) {
    const before = prev[repo];
    if (!snap || !before) continue;
    const old = states(before);
    for (const [number, { node, display }] of states(snap)) {
      if (display !== "needs" && display !== "stale") continue;
      if (old.get(number)?.display === display) continue;
      const key = nodeKey(repo, node);
      out.push({ id: `${key}:${display}:${at}`, kind: display, repo, number, title: node.title, at });
    }
  }
  return out;
}

export const notifications = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  /** 新しい順。同じ状態の間は同一参照。 */
  getEvents(): NotifyEvent[] {
    return (snapshot ??= [...data.events].reverse());
  },
  unreadCount(): number {
    return data.events.filter((e) => !e.read).length;
  },
  markRead(id: string): void {
    if (!data.events.some((e) => e.id === id && !e.read)) return;
    commit({ ...data, events: data.events.map((e) => (e.id === id ? { ...e, read: true } : e)) });
  },
  markAllRead(): void {
    if (this.unreadCount() === 0) return;
    commit({ ...data, lastReadAt: Date.now(), events: data.events.map((e) => (e.read ? e : { ...e, read: true })) });
  },
  /** 取得 1 周の差し替えのたびに 1 回呼ぶ。 */
  ingest(prev: Record<string, RepoSnapshot | null>, next: Record<string, RepoSnapshot | null>): void {
    const fresh = detect(prev, next, Date.now());
    if (fresh.length === 0) return;
    commit({ ...data, events: [...data.events, ...fresh.map((e) => ({ ...e, read: false }))] });
  },
};

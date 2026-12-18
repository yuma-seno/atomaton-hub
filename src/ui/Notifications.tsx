import { useEffect, useRef, useState } from "preact/hooks";
import type { NotifyEvent } from "../notify/store";
import { ago } from "./format";

/** 通知ストア（src/notify）との接点。テストでは差し替える。 */
export interface NotifyPort {
  subscribe(listener: () => void): () => void;
  getEvents(): NotifyEvent[];
  unreadCount(): number;
  markRead(id: string): void;
  markAllRead(): void;
}

const KIND_TEXT: Record<NotifyEvent["kind"], string> = { needs: "Needs your turn", stale: "Stalled" };

export const badgeText = (n: number) => (n > 99 ? "99+" : String(n));

/** ストアの変化で再描画し、未読数を返す。 */
export function useUnread(store: NotifyPort): number {
  const [, bump] = useState(0);
  useEffect(() => store.subscribe(() => bump((v) => v + 1)), [store]);
  return store.unreadCount();
}

/** ヘッダのベル。押すと通知パネル（デスクトップはドロップダウン、狭い幅は全画面）。Esc・外側クリックで閉じる。 */
export function Bell(props: { store: NotifyPort; now: number; onOpen: (e: NotifyEvent) => void }) {
  const { store } = props;
  const unread = useUnread(store);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (ev: MouseEvent) => {
      if (!box.current?.contains(ev.target as Node)) setOpen(false);
    };
    // App の Esc（絞り込み解除）より先に取り、パネルを閉じるだけにする。
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key !== "Escape") return;
      ev.stopPropagation();
      setOpen(false);
      box.current?.querySelector<HTMLElement>(".bell")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const events = store.getEvents();
  const pick = (e: NotifyEvent) => {
    store.markRead(e.id);
    setOpen(false);
    props.onOpen(e);
  };
  return (
    <div class="notif" ref={box}>
      <button
        type="button"
        class="btn bell"
        aria-label={`Notifications, ${unread} unread`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 1.8a4 4 0 0 0-4 4v2.6L2.6 11v1h10.8v-1L12 8.4V5.8a4 4 0 0 0-4-4Zm-1.6 11.4a1.7 1.7 0 0 0 3.2 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
        </svg>
        {unread > 0 ? <span class="badge" aria-hidden="true">{badgeText(unread)}</span> : null}
      </button>
      {open ? (
        <div class="np" role="dialog" aria-label="Notifications">
          <div class="nh">
            <h2>Notifications</h2>
            <button type="button" class="btn" disabled={unread === 0} onClick={() => store.markAllRead()}>Mark all as read</button>
            <button type="button" class="btn x" aria-label="Close notifications" onClick={() => setOpen(false)}>✕</button>
          </div>
          {events.length === 0 ? (
            <p class="none">No notifications yet</p>
          ) : (
            <ul class="nl">
              {events.map((e) => (
                <li key={e.id}>
                  <button type="button" class={`nr${e.read ? "" : " unread"}`} data-id={e.id} onClick={() => pick(e)}>
                    <span class="dot" aria-hidden="true" />
                    <span class="nk">
                      {e.read ? null : <span class="sr">Unread. </span>}
                      {KIND_TEXT[e.kind]}
                    </span>
                    <span class="nw">{ago(props.now - e.at)}</span>
                    <span class="nt2">
                      <code>{e.repo}#{e.number}</code> {e.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}

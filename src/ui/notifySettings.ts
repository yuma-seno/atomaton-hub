// 通知のオン・オフと、ツリーのフォロー。状態は Worker とブラウザが持ち、ここは画面に写すだけ。
import { useEffect, useState } from "preact/hooks";
import { loadFollows, setFollow } from "../notify/follows";
import { loadVapidKey, pushSubscribed, subscribePush, unsubscribePush } from "../notify/push";

/** フォローの操作。自分が作った根 Issue の行が使う。 */
export interface Follows {
  author: string;
  keys: ReadonlySet<string>;
  toggle: (rootKey: string) => void;
}

/** 通知を受け取るか。出せないとき（未対応・鍵なし）は null。 */
export interface PushSwitch {
  on: boolean;
  toggle: () => void;
}

export function useNotifySettings(signedIn: boolean, user: string | null) {
  const [keys, setKeys] = useState<ReadonlySet<string> | null>(null);
  const [push, setPush] = useState<{ on: boolean; vapidKey: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fail = (e: unknown) => setError(e instanceof Error ? e.message : String(e));
  // 前の失敗は次の操作で消す。
  const run = (action: Promise<void>) => {
    setError(null);
    action.catch(fail);
  };

  useEffect(() => setError(null), [signedIn]);
  useEffect(() => {
    setKeys(null);
    if (signedIn && user) loadFollows().then(setKeys, fail);
  }, [signedIn, user]);
  useEffect(() => {
    setPush(null);
    if (!signedIn) return;
    // 鍵は先に読んでおく。押してから読むと、許可の確認が利用者の操作から離れる。
    void (async () => {
      const on = await pushSubscribed();
      const vapidKey = on === null ? null : await loadVapidKey();
      if (on !== null && vapidKey) setPush({ on, vapidKey });
    })().catch(fail);
  }, [signedIn]);

  const follows: Follows | null =
    keys && user
      ? {
          author: user,
          keys,
          toggle: (key) => {
            const follow = !keys.has(key);
            run(
              setFollow(key, follow).then(() =>
                setKeys((current) => {
                  const next = new Set(current);
                  if (follow) next.add(key);
                  else next.delete(key);
                  return next;
                }),
              ),
            );
          },
        }
      : null;
  const pushSwitch: PushSwitch | null = push && {
    on: push.on,
    toggle: () =>
      run(
        (push.on ? unsubscribePush() : subscribePush(push.vapidKey)).then((on) => {
          if (on !== null) setPush({ ...push, on });
        }),
      ),
  };
  // App は認証状態が届くまでログイン中とみなすので、トークンの無い読み込みが一度走って失敗する。その失敗は出さない。
  return { follows, push: pushSwitch, error: signedIn ? error : null };
}

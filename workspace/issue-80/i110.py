def sub(p, old, new):
    s = open(p).read()
    assert s.count(old) == 1, (p, old)
    open(p, "w").write(s.replace(old, new))
p = "src/ui/App.tsx"
sub(p, 'import { Bell, type NotifyPort, useUnread } from "./Notifications";\n', 'import { Bell, type NotifyPort, useUnread } from "./Notifications";\nimport { useNotifySettings } from "./notifySettings";\n')
sub(p, "  const searchRef = useRef<HTMLInputElement>(null);\n", "  const searchRef = useRef<HTMLInputElement>(null);\n  const { follows, push, error } = useNotifySettings(authState === \"signed-in\", user);\n")
sub(p, "changed, opened, failedAt, ", "changed, opened, failedAt, follows, ")
sub(p, "        installUrl={installUrl}\n        bell=", "        installUrl={installUrl}\n        push={push}\n        bell=")
sub(p, "lastError={state.lastError} />", "lastError={state.lastError} actionError={error} />")
p = "src/ui/Panels.tsx"
sub(p, "onLogin: () => void; lastError: string | null }) {", "onLogin: () => void; lastError: string | null; actionError: string | null }) {")
sub(p, "Retrying.\n        </div>\n      ) : null}\n", "Retrying.\n        </div>\n      ) : null}\n      {props.actionError !== null ? (\n        <div class=\"banner warn\" role=\"alert\">\n          Could not update notification settings ({props.actionError}).\n        </div>\n      ) : null}\n")
p = "src/ui/Header.tsx"
sub(p, 'import { ago } from "./format";\n', 'import { ago } from "./format";\nimport type { PushSwitch } from "./notifySettings";\n')
sub(p, "  installUrl: string | null;\n  /** 通知ベル", "  installUrl: string | null;\n  push: PushSwitch | null;\n  /** 通知ベル")
sub(p, "Fetch status{p.failedCount ? ` (${p.failedCount} failed)` : \"\"}</button>\n", "Fetch status{p.failedCount ? ` (${p.failedCount} failed)` : \"\"}</button>\n            {p.push ? (\n              <button type=\"button\" role=\"menuitemcheckbox\" aria-checked={p.push.on} onClick={item(p.push.toggle)}>\n                Receive notifications: {p.push.on ? \"On\" : \"Off\"}\n              </button>\n            ) : null}\n")
p = "src/ui/Views.tsx"
sub(p, 'import type { RepoGroup } from "../model/derive";\n', 'import type { RepoGroup } from "../model/derive";\nimport type { Follows } from "./notifySettings";\n')
sub(p, "  onTogglePrs: (key: string) => void;\n}", "  onTogglePrs: (key: string) => void;\n  follows: Follows | null;\n}")
sub(p, "onTogglePrs={props.onTogglePrs} />\n            {open", "onTogglePrs={props.onTogglePrs} follows={props.follows} />\n            {open")
p = "src/ui/Rows.tsx"
sub(p, 'import { STATE_WORD } from "./states";\n', 'import type { Follows } from "./notifySettings";\nimport { STATE_WORD } from "./states";\n')
sub(p, "childCounts, countEntries, issueLabel, prLabel, type Counts,", "childCounts, countEntries, issueLabel, prLabel, rootKey, type Counts,")
sub(p, "  onTogglePrs: (key: string) => void;\n}) {", "  onTogglePrs: (key: string) => void;\n  follows: Follows | null;\n}) {")
sub(p, "  const n = e.node;\n  return (\n    <div\n      class={`row", "  const n = e.node;\n  const { follows } = props;\n  const ownRoot = props.level === 0 && n.kind === \"issue\" && follows?.author === n.author;\n  return (\n    <div\n      class={`row")
sub(p, '      <span class="rt">\n', '      <span class="rt">\n        {follows && ownRoot ? <FollowButton follows={follows} rootKey={rootKey(item.repo, n)} number={n.number} /> : null}\n')
sub(p, "export function Row(props: {", '''function FollowButton(props: { follows: Follows; rootKey: string; number: number }) {
  const label = props.follows.keys.has(props.rootKey) ? "Unfollow" : "Follow";
  return (
    <button
      type="button"
      class="follow"
      aria-label={`${label} #${props.number}`}
      onClick={(ev) => {
        ev.stopPropagation();
        props.follows.toggle(props.rootKey);
      }}
    >
      {label}
    </button>
  );
}

export function Row(props: {''')
p = "src/ui/tree.ts"
sub(p, "export const repoKey =", "/** フォローの単位。根 Issue の \"owner/repo#番号\"（Worker の root_key と同じ形）。 */\nexport const rootKey = (repo: string, n: { number: number }) => `${repo}#${n.number}`;\nexport const repoKey =")
p = "src/ui/style.css"
sub(p, ".changed { color: var(--ac);", ".follow { font-size: 12px; padding: 0 8px; border: 1px solid var(--ln); border-radius: 6px; background: var(--sf); white-space: nowrap; }\n.changed { color: var(--ac);")
p = "src/notify/README.md"
open(p,"a").write('''
ブラウザを閉じていても届く Push は別の経路で、`push.ts`（購読と解除）と `follows.ts`（ツリーのフォロー）が Worker の API を呼ぶ。
''')
sub(p, "通知（「あなたの番」になったことをブラウザ内だけで知らせる）。UI には依存しない。", "通知（ブラウザ内の通知と、Push の購読）。UI には依存しない。")
sub(p, "公開 API は `src/notify/store.ts`", "ブラウザ内の通知の公開 API は `src/notify/store.ts`")
p = "src/ui/README.md"
sub(p, "- `filter.ts` 絞り込み", "- 通知のオン・オフ（メニュー ⋯）と、自分が作った根 Issue の行の Follow / Unfollow は `notifySettings.ts`。失敗はバナーに出す。\n- `filter.ts` 絞り込み")

import type { ComponentChildren } from "preact";
import type { RepoGroup } from "../model/derive";
import { ago } from "./format";
import type { Follows, PushSwitch } from "./notifySettings";
import { SHORTCUTS } from "./Panels";
import { ExtLink } from "./Rows";
import type { ThemeChoice } from "./settings";
import type { RepoEntry } from "./source";
import { inView, rootKey } from "./tree";

const THEMES: [ThemeChoice, string][] = [["auto", "System"], ["light", "Light"], ["dark", "Dark"]];

function Section(props: { title: string; note?: string; children: ComponentChildren }) {
  return (
    <section class="sec">
      <div>
        <h2>{props.title}</h2>
        {props.note ? <p>{props.note}</p> : null}
      </div>
      <div>{props.children}</div>
    </section>
  );
}

export function Settings(props: {
  groups: RepoGroup[];
  entries: [string, RepoEntry][];
  failed: string[];
  /** 同期が止まっているリポ。 */
  stale: string[];
  now: number;
  follows: Follows | null;
  push: PushSwitch | null;
  theme: ThemeChoice;
  user: string | null;
  installUrl: string | null;
  onTheme: (t: ThemeChoice) => void;
  onRefresh: () => void;
  onLogout: () => void;
}) {
  const { follows, push } = props;
  // 手元に無いツリーもフォローは外せるように、キーだけでも行を出す。
  const titles = new Map(props.groups.flatMap((g) => g.trees.map((t) => [rootKey(g.repo, t.node), t.node.title] as const)));
  const status = (repo: string, e: RepoEntry): [string, string] => {
    if (props.failed.includes(repo)) {
      return ["failed", e.lastSuccessAt === null ? "Fetch failed · could not be read" : `Fetch failed · showing data from ${ago(props.now - e.lastSuccessAt)}`];
    }
    if (props.stale.includes(repo)) return ["stale", `Not synced: last checked ${ago(props.now - e.checkedAt!)}`];
    if (!e.snapshot) return ["ok", "Loading"];
    const active = props.groups.find((g) => g.repo === repo)?.trees.filter((t) => inView(t, "active")).length ?? 0;
    return ["ok", `${active} active ${active === 1 ? "tree" : "trees"}`];
  };
  return (
    <div class="wrap set">
      <h1>Settings</h1>
      <Section title="Notifications" note="Sent for trees you created or follow.">
        {push ? (
          <div class="box">
            <div class="line">
              <div class="grow">
                Push notifications on this device
                <small>When something starts waiting for you, or a person comments</small>
              </div>
              <button type="button" class="sw" role="switch" aria-checked={push.on} aria-label="Push notifications" onClick={push.toggle} />
            </div>
          </div>
        ) : (
          <p>Push notifications are not available on this device.</p>
        )}
      </Section>
      <Section title="Followed trees" note="Trees you create are followed automatically.">
        {follows?.keys.size ? (
          <ul class="box">
            {[...follows.keys].sort().map((key) => {
              const title = titles.get(key);
              const label = key.replace("#", " #");
              return (
                <li class="line" key={key}>
                  <div class="grow">
                    {title ?? label}
                    {title === undefined ? null : <small>{label}</small>}
                  </div>
                  <button type="button" class="btn" onClick={() => follows.toggle(key)}>Unfollow</button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p>{follows ? "You follow no trees." : "Not loaded."}</p>
        )}
      </Section>
      <Section title="Repositories" note="Repositories the GitHub App can read.">
        <div class="box">
          <ul>
            {[...props.entries].sort(([a], [b]) => a.localeCompare(b)).map(([repo, e]) => {
              const [kind, text] = status(repo, e);
              return (
                <li class="line" key={repo} data-status={kind}>
                  <span class="dot" aria-hidden="true" />
                  <div class="grow">
                    {repo}
                    <small>{text}</small>
                  </div>
                </li>
              );
            })}
          </ul>
          <div class="line">
            <div class="grow">Check for updates</div>
            <button type="button" class="btn" onClick={props.onRefresh}>Refresh now</button>
          </div>
          {props.installUrl ? (
            <div class="line">
              <div class="grow">
                Add or remove repositories
                <small>Opens the GitHub App settings</small>
              </div>
              <ExtLink class="btn install-link" href={props.installUrl}>Manage on GitHub ↗</ExtLink>
            </div>
          ) : null}
        </div>
      </Section>
      <Section title="Appearance" note="Saved on this device.">
        <div class="themes">
          {THEMES.map(([theme, label]) => (
            <button type="button" class={`th ${theme}`} key={theme} aria-pressed={props.theme === theme} onClick={() => props.onTheme(theme)}>
              <span aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </Section>
      <Section title="Keyboard" note="Available on the tree screen.">
        <ul class="box">
          {SHORTCUTS.map(([keys, what]) => (
            <li class="line" key={keys}>
              <div class="grow">{what}</div>
              <kbd>{keys}</kbd>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Account">
        <div class="box">
          <div class="line">
            <div class="grow">
              {props.user ? `@${props.user}` : "GitHub account"}
              <small>Signed in with GitHub</small>
            </div>
            <button type="button" class="btn" onClick={props.onLogout}>Log out</button>
          </div>
        </div>
      </Section>
    </div>
  );
}

def sub(p, old, new, n=1):
    s = open(p).read()
    assert s.count(old) == n, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
def cut(p, start, end, new):
    s = open(p).read()
    a = s.index(start); b = s.index(end) if end else len(s)
    open(p,'w').write(s[:a]+new+s[b:])

D='src/model/derive.ts'
cut(D, ' * 集約状態・stale・URL', ' * UI はここ', ' * 集約状態・更新の古さ・URL・優先順・祖先の経路を計算する唯一の場所。\n')
cut(D, '/** 表示状態。stale は', 'const STRENGTH', '')
sub(D, 'const QUEUE_RANK: Record<Exclude<DisplayState, "done">, number> = { needs: 0, stale: 1, running: 2, open: 3 };', 'const QUEUE_RANK: Record<Exclude<State, "done">, number> = { needs: 0, running: 1, open: 2 };')
cut(D, '/** ノード自身の表示状態。', '/** repo は "owner/name"', '''const OUTDATED_MS = 24 * 60 * 60 * 1000;

/** 最後の更新から 1 日を超えたか（ちょうど 1 日は超えていない）。状態は変えず、日付の色にだけ使う。 */
export function isOutdated(node: Pick<Node, "updatedAt">, now: number): boolean {
  return now - node.updatedAt > OUTDATED_MS;
}

''')
sub(D, '  display: Exclude<DisplayState, "done">;\n  /** 最上位', '  /** 最上位')
cut(D, 'export function buildQueue(', 'function compareQueue', '''export function buildQueue(snapshots: RepoSnapshot[]): QueueRow[] {
  const rows: QueueRow[] = [];
  const visit = (repo: string, node: Node, path: Node[]) => {
    if (node.state !== "done") rows.push({ repo, node, ancestors: path.slice(0, 2).map(toRef) });
    for (const child of node.children) visit(repo, child, [...path, node]);
  };
  for (const snap of snapshots) for (const root of snap.roots) visit(snap.repo, root, []);
  return rows.sort(compareQueue);
}

''')
sub(D, '''  const byRank = QUEUE_RANK[a.display] - QUEUE_RANK[b.display];''', '''  // done は buildQueue が行にしないので、順位を持つ状態だけが来る。
  const rank = (r: QueueRow) => QUEUE_RANK[r.node.state as keyof typeof QUEUE_RANK];
  const byRank = rank(a) - rank(b);''')
sub(D, '''  // needs / stale は待ちが長い（更新が古い）順、running / open は新しい順
  const waitingFirst = a.display === "needs" || a.display === "stale";''', '''  // needs は待ちが長い（更新が古い）順、running / open は新しい順
  const waitingFirst = a.node.state === "needs";''')
sub(D, '  display: DisplayState;\n', '')
cut(D, '/** リポ別・最上位 Issue ごとの並び。', 'function sortEntries', '''/** リポ別・最上位 Issue ごとの並び。いずれも集約状態が強い順、次に新しい順。 */
export function buildTrees(snapshots: RepoSnapshot[]): RepoGroup[] {
  const groups = snapshots.map((snap): RepoGroup => {
    const trees = sortEntries(snap.roots.map(toEntry));
    return { repo: snap.repo, aggregate: strongest(trees.map((t) => t.aggregate)), trees };
  });
  return groups.sort((a, b) => STRENGTH[b.aggregate] - STRENGTH[a.aggregate] || a.repo.localeCompare(b.repo));
}

function toEntry(node: Node): TreeEntry {
  const children = sortEntries(node.children.map(toEntry));
  const issues = children.filter((c) => c.node.kind === "issue");
  return {
    node,
    aggregate: aggregateState(node),
    progress: { done: issues.filter((c) => c.aggregate === "done").length, total: issues.length },
    children,
  };
}

''')
cut(D, 'export type StateCounts', None, '''export type StateCounts = Record<State, number>;

/** 件数タイル用。全ノード（Issue と PR）を状態ごとに数える。 */
export function countByState(snapshots: RepoSnapshot[]): StateCounts {
  const counts: StateCounts = { needs: 0, running: 0, open: 0, done: 0 };
  const visit = (node: Node) => {
    counts[node.state] += 1;
    node.children.forEach(visit);
  };
  for (const snap of snapshots) snap.roots.forEach(visit);
  return counts;
}
''')

N='src/notify/store.ts'
sub(N, 'displayState, nodeKey', 'nodeKey')
sub(N, 'export type NotifyKind = "needs" | "stale";', 'export type NotifyKind = "needs";')
sub(N, '(kind !== "needs" && kind !== "stale")', 'kind !== "needs"')
cut(N, 'function states(snap', 'export const notifications', '''function nodesByNumber(snap: RepoSnapshot): Map<number, Node> {
  const out = new Map<number, Node>();
  const visit = (node: Node) => {
    out.set(node.number, node);
    node.children.forEach(visit);
  };
  snap.roots.forEach(visit);
  return out;
}

/**
 * 前回と今回のスナップショットから新しい通知を作る。
 * 前回が無いリポ（初回・新規発見）と取得に失敗したリポ（今回が null）は何も出さない。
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
    const old = nodesByNumber(before);
    for (const [number, node] of nodesByNumber(snap)) {
      if (node.state !== "needs" || old.get(number)?.state === "needs") continue;
      const key = nodeKey(repo, node);
      out.push({ id: `${key}:needs:${at}`, kind: "needs", repo, number, title: node.title, at });
    }
  }
  return out;
}

''')
sub('src/notify/README.md', '通知（「あなたの番」になった・止まった、を', '通知（「あなたの番」になったことを')
sub('src/notify/README.md', '- 種別は `needs`（needs になった、または新規で最初から needs）と `stale`（stale になった）。', '- 種別は `needs`（needs になった、または新規で最初から needs）だけ。')
sub('src/ui/Notifications.tsx', '{ needs: "Needs your turn", stale: "Stalled" }', '{ needs: "Needs your turn" }')

sub('src/ui/states.ts', 'import type { DisplayState } from "../model/derive";', 'import type { State } from "../model/types";')
sub('src/ui/states.ts', 'Record<DisplayState, string>', 'Record<State, string>')
sub('src/ui/states.ts', '  stale: "Stalled",\n', '')
sub('src/ui/format.ts', 'needs 5h、stale 3d のように短く', '5h、3d のように短く')
sub('src/ui/format.ts', 'ダイアログの更新時刻', '行の詳細の更新時刻')

T='src/ui/tree.ts'
sub(T, '"all" | "needs" | "stale" | "running"', '"all" | "needs" | "running"')
sub(T, 'e.display === status', 'e.node.state === status')
sub(T, '  stale: number;\n', '')
sub(T, '{ needs: 0, stale: 0, running: 0, total: 0 }', '{ needs: 0, running: 0, total: 0 }')
sub(T, 'if (e.display === "needs" || e.display === "stale" || e.display === "running") c[e.display] += 1;', 'const { state } = e.node;\n    if (state === "needs" || state === "running") c[state] += 1;')
sub(T, '''  prs: Record<string, boolean> = {},
  prsOpen = expandAll,
''', '''  prs: Record<string, boolean> = {},
''')
sub(T, 'showsPr(key, c, prs, prsOpen)', 'showsPr(key, c, prs, expandAll)')

S='src/ui/settings.ts'
cut(S, 'import type { StaleThresholds }', 'const THEME_KEY', '')
cut(S, '/** 画面に出す単位', 'export function loadTheme', '')

R='src/ui/Rows.tsx'
sub(R, '''import type { DisplayState } from "../model/derive";
import { nodeKey as changedKey } from "../model/derive";''', '''import { isOutdated, nodeKey as changedKey, nodeUrl, type TreeEntry } from "../model/derive";
import type { State } from "../model/types";''')
sub(R, 'import { childCounts, issueLabel, prLabel,', 'import { childCounts, countEntries, issueLabel, prLabel,')
sub(R, 'export function ExtLink(props: { href: string; class?: string; children: ComponentChildren }) {', 'export function ExtLink(props: { href: string; class?: string; title?: string; onClick?: (e: MouseEvent) => void; children: ComponentChildren }) {')
sub(R, '<a class={props.class} href={props.href} target="_blank" rel="noopener noreferrer">', '<a class={props.class} href={props.href} title={props.title} onClick={props.onClick} target="_blank" rel="noopener noreferrer">')
sub(R, '{ state }: { state: DisplayState }', '{ state }: { state: State }')
cut(R, '    case "stale":', '    case "running":', '')
sub(R, '/** 行の補足。畳んでいる間は子の数、開いている間は作業中のエージェントと、出していない PR の件数。 */', '/** 行の補足。畳んでいる間は子の数、開いている間は作業中のエージェントと PR の件数。 */')
sub(R, 'const agent = e.node.agent ? (e.node.agentLive ? `${e.node.agent} working` : e.node.agent) : "";', 'const agent = e.node.agentLive && e.node.agent ? `${e.node.agent} working` : "";')

cut(R, 'export function Row(props', '/** リポの見出し。', '''export function Row(props: {
  item: TreeItem;
  /** 行を左へ寄せる段数（リスト表示ではリポ行の下が 1 段目なので 1 を引く）。 */
  level: number;
  now: number;
  selected: boolean;
  /** 詳細を開いているか。 */
  open: boolean;
  changed: ReadonlySet<string>;
  onActivate: (key: string) => void;
  onToggle: (key: string) => void;
  onTogglePrs: (key: string) => void;
}) {
  const { item } = props;
  const e = item.entry!;
  const n = e.node;
  return (
    <div
      class={`row ${n.state}${n.kind === "pr" ? " pr-row" : ""}${props.level === 0 ? " root" : ""}${props.selected ? " selected" : ""}`}
      data-key={item.key}
      role="button"
      tabIndex={0}
      aria-expanded={props.open}
      onClick={() => props.onActivate(item.key)}
      onKeyDown={(ev) => {
        if ((ev.key === "Enter" || ev.key === " ") && ev.target === ev.currentTarget) {
          ev.preventDefault();
          ev.stopPropagation();
          props.onActivate(item.key);
        }
      }}
    >
      <span class="ic">
        <StateIcon state={n.state} />
      </span>
      <span class="mn">
        {Array.from({ length: props.level }, (_, i) => <i class="g" key={i} />)}
        <Chevron item={item} onToggle={props.onToggle} />
        <span class="ref">#{n.number}</span>
        {props.changed.has(changedKey(item.repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
        {n.kind === "pr" ? <PrTag /> : null}
        <ExtLink class="t" title={n.title} href={nodeUrl(item.repo, n)} onClick={(ev) => ev.stopPropagation()}>{n.title}</ExtLink>
      </span>
      <span class="rt">
        <span class="st">{STATE_WORD[n.state]}</span>
        <span class="nt"><Note item={item} onTogglePrs={props.onTogglePrs} /></span>
        <span class={`ag${isOutdated(n, props.now) ? " old" : ""}`}>{shortAge(props.now - n.updatedAt)}</span>
      </span>
    </div>
  );
}

/** 行を開くと下に出る詳細。子の Issue と PR は、この下に行として並ぶ。 */
export function Details(props: { itemKey: string; entry: TreeEntry; now: number }) {
  const { entry: e, now } = props;
  const n = e.node;
  const below = countEntries(e.children).needs;
  const items = `${below} item${below === 1 ? "" : "s"}`;
  const verb = below === 1 ? "needs" : "need";
  const why =
    n.state === "needs"
      ? `This ${n.kind === "pr" ? "pull request" : "issue"} is waiting for your input.${below ? ` ${items} below also ${verb} you.` : ""}`
      : below
        ? `${items} below ${verb} you.`
        : null;
  return (
    <div class="det" data-for={props.itemKey}>
      {why ? <p class="ask">{why}</p> : null}
      <ul class="act">
        {e.progress.total ? <li>{e.progress.done} of {e.progress.total} sub-issues done</li> : null}
        <li class={isOutdated(n, now) ? "old" : undefined}>Updated {ago(now - n.updatedAt)}</li>
        {n.author ? <li>Opened by @{n.author}</li> : null}
        {n.agentLive && n.agent ? <li>Agent: {n.agent} (working now)</li> : null}
        {n.commenters.length ? <li>Comments from {n.commenters.map((c) => `@${c}`).join(", ")}</li> : null}
      </ul>
    </div>
  );
}

''')
sub(R, 'const quiet = !!item && c.needs + c.stale === 0 && !item.expanded;', 'const quiet = !!item && c.needs === 0 && !item.expanded;')
sub(R, '        {c.stale ? <em class="pl s">{STATE_WORD.stale} {c.stale}</em> : null}\n', '')
sub(R, '<em class="pl s">Showing data', '<em class="pl warn">Showing data')

V='src/ui/Views.tsx'
sub(V, 'import { RepoHead, Row } from "./Rows";', 'import { Details, RepoHead, Row } from "./Rows";')
sub(V, '''  changed: ReadonlySet<string>;
  /** 取得''', '''  changed: ReadonlySet<string>;
  /** 詳細を開いている行。 */
  opened: ReadonlySet<string>;
  /** 取得''')
sub(V, '  onOpen: (key: string) => void;\n', '  onActivate: (key: string) => void;\n')
sub(V, '''      {props.items.map((it) => (
        <Row key={it.key} item={it} level={it.depth - props.level} now={props.now} selected={props.selectedKey === it.key} changed={props.changed} onOpen={props.onOpen} onToggle={props.onToggle} onTogglePrs={props.onTogglePrs} />
      ))}''', '''      {props.items.map((it) => {
        const open = props.opened.has(it.key);
        return (
          <Fragment key={it.key}>
            <Row item={it} level={it.depth - props.level} now={props.now} selected={props.selectedKey === it.key} open={open} changed={props.changed} onActivate={props.onActivate} onToggle={props.onToggle} onTogglePrs={props.onTogglePrs} />
            {open ? <Details itemKey={it.key} entry={it.entry!} now={props.now} /> : null}
          </Fragment>
        );
      })}''')
sub(V, 'import type { RepoGroup } from "../model/derive";', 'import { Fragment } from "preact";\nimport type { RepoGroup } from "../model/derive";')
sub(V, 'counts.needs + counts.stale > 0 ? " hot"', 'counts.needs > 0 ? " hot"')
sub(V, 'needs か stalled があれば', 'needs があれば')
sub(V, 'const urgent = counts.needs + counts.stale > 0;', 'const urgent = counts.needs > 0;')

H='src/ui/Header.tsx'
sub(H, '  onSettings: () => void;\n', '')
sub(H, '            <button type="button" role="menuitem" onClick={item(p.onSettings)}>Settings</button>\n', '')
sub(H, 'needs: number; stale: number; running: number;', 'needs: number; running: number;')
sub(H, '<p>{props.stale} stalled · {props.running} in progress</p>', '<p>{props.running} in progress</p>')
sub(H, '["all", "needs", "stale", "running"]', '["all", "needs", "running"]')

P='src/ui/Panels.tsx'
sub(P, 'import { DEFAULT_SETTINGS, type Settings } from "./settings";\n', '')
sub(P, 'waiting for you, in progress or stalled across', 'waiting for you or in progress across')
cut(P, 'export function SettingsDialog', 'const KEYS', '')
sub(P, '"Open details (repository rows expand or collapse)"', '"Open or close the selected row"')
sub(P, '"Close; clear search and filters"', '"Close; clear search and filters"')

A='src/ui/App.tsx'
sub(A, 'buildTrees, countByDisplayState, nodeUrl, type TreeEntry', 'buildTrees, countByState')
sub(A, 'import { IssueDialog } from "./IssueDialog";\n', '')
sub(A, 'NoRepos, SettingsDialog, Skeleton', 'NoRepos, Skeleton')
sub(A, 'applyTheme, loadSettings, loadTheme, loadView, nextTheme, saveSettings, saveTheme, saveView, toThresholds, type Settings, type ThemeChoice', 'applyTheme, loadTheme, loadView, nextTheme, saveTheme, saveView, type ThemeChoice')
sub(A, '  const [settings, setSettings] = useState<Settings>(loadSettings);\n', '')
sub(A, '"help" | "settings" | "status" | null', '"help" | "status" | null')
sub(A, '  const [dialogKey, setDialogKey] = useState<string | null>(null);\n', '  // 詳細を開いている行。\n  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set());\n')
sub(A, '  const thresholds = useMemo(() => toThresholds(settings), [settings]);\n', '')
sub(A, 'useMemo(() => buildTrees(snapshots, now, thresholds), [state, now, thresholds]);', 'useMemo(() => buildTrees(snapshots), [state]);')
sub(A, 'useMemo(() => countByDisplayState(snapshots, now, thresholds), [state, now, thresholds]);', 'useMemo(() => countByState(snapshots), [state]);')
sub(A, '    stale: counts.stale,\n', '')
cut(A, '  const lookup = useMemo(', '  // 見えている行。キー操作', '')
sub(A, 'カードは needs / stalled の無いリポを畳む', 'カードは needs の無いリポを畳む')
sub(A, 'countEntries(g.trees).needs + countEntries(g.trees).stale === 0', 'countEntries(g.trees).needs === 0')
sub(A, '  // 全体の開閉。', '''  // 行を押す: 詳細と、配下（PR も）の開閉。
  const toggleRow = (key: string) => {
    const open = !opened.has(key);
    setOpened((v) => {
      const next = new Set(v);
      if (open) next.add(key);
      else next.delete(key);
      return next;
    });
    setOpen(key, open);
    // 閉じるときは PR の上書きを消し、三角で開き直したら既定の出し方に戻るようにする。
    setPrs(({ [key]: _, ...rest }) => (open ? { ...rest, [key]: true } : rest));
  };
  // 全体の開閉。''')
sub(A, '''    const keys = [...allGroups.map((g) => repoKey(g.repo)), ...lookup.keys()];''', '''    const keys = allGroups.flatMap((g) => [repoKey(g.repo), ...flattenEntries(g.repo, g.trees, {}, true, 0, null).map((i) => i.key)]);
    if (mode === "collapse") setOpened(new Set());''')
cut(A, '  const changeSettings = ', '  const unread = useUnread(notify);', '''  // 通知の行: GitHub を新しいタブで開く（/issues/N は PR にも転送される）。
  const openEvent = (e: NotifyEvent) => openUrl(`https://github.com/${e.repo}/issues/${e.number}`);
''')
cut(A, '  const openRow = (key: string) => {', '  // キー操作。毎回', '')
sub(A, '''      if (dialogKey) setDialogKey(null);
      else if (overlay)''', '''      if (overlay)''')
sub(A, 'if (isTyping(e.target) || overlay || dialogKey) return;', 'if (isTyping(e.target) || overlay) return;')
sub(A, '''        if (cur?.entry) setDialogKey(cur.key);''', '''        if (cur?.entry) toggleRow(cur.key);''')
sub(A, '  const dialog = dialogKey ? lookup.get(dialogKey) : undefined;\n', '')
sub(A, 'changed, failedAt, onOpen: openRow,', 'changed, opened, failedAt, onActivate: toggleRow,')
sub(A, '        onSettings={() => setOverlay("settings")}\n', '')
sub(A, 'stale={counts.stale} ', '')
cut(A, '      {dialog ? (', '      {overlay === "help"', '')
sub(A, '      {overlay === "settings" ? <SettingsDialog settings={settings} onChange={changeSettings} onClose={() => setOverlay(null)} /> : null}\n', '')

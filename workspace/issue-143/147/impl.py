def load(p): return open(p).read()
def save(p,s): open(p,'w').write(s)
def sub(s,a,b,n=1):
    assert s.count(a)==n,(a[:80],s.count(a))
    return s.replace(a,b)
def cut(s,start,end,new=""):
    i=s.index(start); j=s.index(end,i) if end else len(s)
    return s[:i]+new+s[j:]

# ---- Views
save('src/ui/Views.tsx','''import { Fragment } from "preact";
import type { RepoGroup } from "../model/derive";
import type { Follows } from "./notifySettings";
import { Details, RepoHead, Row } from "./Rows";
import { countEntries, type TreeItem } from "./tree";

interface Props {
  /** カードにするリポと行（絞り込み後）。items はリポ行に続けてその中身が並ぶ。 */
  items: TreeItem[];
  /** 絞り込み前のリポ。見出しの件数はここから数える。 */
  all: RepoGroup[];
  now: number;
  selectedKey: string | null;
  changed: ReadonlySet<string>;
  /** 詳細を開いている行。 */
  opened: ReadonlySet<string>;
  /** 取得に失敗したリポ → 最後に取れた時刻。 */
  failedAt: ReadonlyMap<string, number | null>;
  onActivate: (key: string) => void;
  onToggle: (key: string) => void;
  onTogglePrs: (key: string) => void;
  follows: Follows | null;
  /** 本文がまだ届いていないリポ。 */
  loading: ReadonlySet<string>;
}

/** リポ 1 つにつき 1 枚のカード。 */
export function Cards(props: Props) {
  const cards: { head: TreeItem; body: TreeItem[] }[] = [];
  for (const it of props.items) {
    if (it.entry) cards[cards.length - 1].body.push(it);
    else cards.push({ head: it, body: [] });
  }
  return (
    <div class="cards">
      {cards.map(({ head, body }) => (
        <section key={head.key} class="card" aria-label={head.repo}>
          <RepoHead item={head} counts={countEntries(props.all.find((g) => g.repo === head.repo)!.trees)} loading={props.loading.has(head.repo)} selected={props.selectedKey === head.key} failedAt={props.failedAt.get(head.repo)} now={props.now} onToggle={props.onToggle} />
          {body.map((it) => {
            const open = props.opened.has(it.key);
            return (
              <Fragment key={it.key}>
                <Row item={it} level={it.depth - 1} now={props.now} selected={props.selectedKey === it.key} open={open} changed={props.changed} onActivate={props.onActivate} onToggle={props.onToggle} onTogglePrs={props.onTogglePrs} follows={props.follows} />
                {open ? <Details itemKey={it.key} entry={it.entry!} now={props.now} /> : null}
              </Fragment>
            );
          })}
        </section>
      ))}
    </div>
  );
}
''')

save('src/ui/RepoNav.tsx','''import { repoShort } from "./format";
import { STATE_WORD } from "./states";

export interface NavRepo {
  repo: string;
  needs: number;
}

/** リポジトリの一覧。広い画面では左の列、狭い画面ではヘッダーのボタンで開く引き出し。 */
export function RepoNav(props: {
  repos: NavRepo[];
  /** 選んでいるリポ。空なら All。 */
  picked: string[];
  open: boolean;
  onPick: (repo: string | null) => void;
  onClose: () => void;
}) {
  const all = props.repos.reduce((n, r) => n + r.needs, 0);
  const item = (repo: string | null, label: string, needs: number) => {
    const current = repo === null ? props.picked.length === 0 : props.picked.includes(repo);
    return (
      <li key={repo ?? ""}>
        <button type="button" aria-current={current ? "true" : undefined} title={repo ?? undefined} onClick={() => props.onPick(repo)}>
          <span class="name">{label}</span>
          {needs ? <em class={`pl${repo === null ? " plain" : " n"}`}>{STATE_WORD.needs} {needs}</em> : null}
        </button>
      </li>
    );
  };
  return (
    <>
      {props.open ? <div class="scrim" onClick={props.onClose} /> : null}
      <nav class={`side${props.open ? " open" : ""}`} aria-label="Repositories">
        <h2>Repositories ({props.repos.length})</h2>
        <ul>
          {item(null, "All", all)}
          {props.repos.map((r) => item(r.repo, repoShort(r.repo), r.needs))}
        </ul>
      </nav>
    </>
  );
}
''')

# ---- Rows
s=load('src/ui/Rows.tsx')
s=sub(s,'import { childCounts, countEntries, issueLabel, prLabel,','import { childCounts, countEntries, prLabel,')
s=cut(s,'/** 状態の形。','function Chevron','''/** 状態の形。色だけに頼らないよう形を状態ごとに変え、読み上げには状態の語を付ける。 */
function StateIcon({ state }: { state: State }) {
  const ring = <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8" />;
  return (
    <svg viewBox="0 0 16 16" role="img" aria-label={STATE_WORD[state]}>
      {state === "needs" ? (
        <>
          <rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" />
          <rect x="7.2" y="4.5" width="1.6" height="4.6" fill="var(--sf)" />
          <rect x="7.2" y="10.4" width="1.6" height="1.6" fill="var(--sf)" />
        </>
      ) : (
        <>
          {ring}
          {state === "running" ? <path d="M8 8V4.5" stroke="currentColor" stroke-width="1.8" /> : null}
          {state === "done" ? <path d="m5.5 8.2 1.8 1.8 3.4-3.6" fill="none" stroke="currentColor" stroke-width="1.6" /> : null}
        </>
      )}
    </svg>
  );
}

''')
s=cut(s,'/** 行の補足。','function FollowButton','''/** 行の補足。子 Issue の進み具合と、畳んでいる間は PR の件数、開いている間は作業中のエージェントと PR の開閉。 */
function Note(props: { item: TreeItem; onTogglePrs: (key: string) => void }) {
  const { item } = props;
  const e = item.entry!;
  const progress = e.progress.total ? <span>{e.progress.done}/{e.progress.total} done</span> : null;
  if (item.hasChildren && !item.expanded) {
    const { prs } = childCounts(e);
    return (
      <>
        {progress}
        {prs ? <PrTag>{prLabel(prs)}</PrTag> : null}
      </>
    );
  }
  const pressed = item.hiddenPrs === 0;
  return (
    <>
      {progress}
      {e.node.agentLive && e.node.agent ? <span>{e.node.agent} working</span> : null}
      {item.prs ? (
        <button type="button" class="prb" aria-pressed={pressed} aria-label={`${pressed ? "Hide" : "Show"} ${prLabel(item.prs)}`} onClick={(ev) => { ev.stopPropagation(); props.onTogglePrs(item.key); }}>
          <PrTag>{prLabel(item.prs)}</PrTag>
        </button>
      ) : null}
    </>
  );
}

''')
s=sub(s,'  /** 行を左へ寄せる段数（リスト表示ではリポ行の下が 1 段目なので 1 を引く）。 */','  /** 字下げの段数。カードの直下が 0。 */')
a=s.index('      <span class="mn">'); b=s.index('      <span class="rt">')
s=s[:a]+'''      <span class="lead">
        {Array.from({ length: props.level }, (_, i) => <i class="g" key={i} />)}
        <Chevron item={item} onToggle={props.onToggle} />
        <span class="ref">#{n.number}</span>
      </span>
      <span class="mn">
        <ExtLink class="t" title={n.title} href={nodeUrl(item.repo, n)} onClick={(ev) => ev.stopPropagation()}>{n.title}</ExtLink>
        {props.changed.has(changedKey(item.repo, n)) ? <span class="changed" title="Changed since you last looked" aria-label="Updated">●</span> : null}
        {n.kind === "pr" ? <PrTag /> : null}
      </span>
'''+s[b:]
s=sub(s,'<span class="st">{STATE_WORD[n.state]}</span>','{n.state === "needs" ? <span class="st">{STATE_WORD.needs}</span> : null}')
s=cut(s,'/** リポの見出し。',None,'''/** カードの見出し。件数は状態の語つきの小さなピル。 */
export function RepoHead(props: {
  item: TreeItem;
  counts: Counts;
  selected: boolean;
  /** 取得に失敗して前回のデータを出している。最後に取れた時刻（無ければ null）。 */
  failedAt?: number | null;
  /** 本文がまだ届いていない。件数の代わりに読み込み中と出す。 */
  loading: boolean;
  now: number;
  onToggle: (key: string) => void;
}) {
  const c = props.counts;
  const { item } = props;
  const { repo } = item;
  return (
    <div
      class={`rh${props.selected ? " selected" : ""}`}
      data-key={item.key}
      // リンクの click は開閉に数えない。伝播は止めず、document 側で拾う処理には届かせる。
      onClick={(ev) => (ev.target as Element).closest("a") || props.onToggle(item.key)}
    >
      <Chevron item={item} onToggle={props.onToggle} />
      <h2 class="rn" title={repo}>{repoShort(repo)}</h2>
      <span class="meta">
        <span class="pls">
          {c.needs ? <em class="pl n">{STATE_WORD.needs} {c.needs}</em> : null}
          {c.running ? <em class="pl">{STATE_WORD.running} {c.running}</em> : null}
          {props.failedAt !== undefined ? (
            <em class="pl warn">Showing data from {props.failedAt === null ? "an earlier fetch" : ago(props.now - props.failedAt)}</em>
          ) : null}
        </span>
        <span class="cnt">{props.loading ? "Loading…" : `${c.total} ${c.total === 1 ? "item" : "items"}`}</span>
      </span>
      <a class="ni" href={newIssueUrl(repo)} target="_blank" rel="noopener noreferrer" aria-label={`New Issue in ${repo}`}>+ Issue</a>
    </div>
  );
}
''')
save('src/ui/Rows.tsx',s)

# ---- tree
s=load('src/ui/tree.ts')
s=cut(s,'export const issueLabel','export interface TreeItem')
s=cut(s,'/** 連続する行を、depth が',None).rstrip()+"\n"
s=sub(s,'/** リスト表示: リポ行の下にそのツリー。 */','/** リポ行の下にそのツリー。 */')
save('src/ui/tree.ts',s)
s=load('src/ui/filter.test.ts')
s=sub(s,'import { childSummary, filterGroups,','import { filterGroups,')
s=cut(s,'  it("畳んだ行の要約は','  it("絞り込みは一致したノードと')
save('src/ui/filter.test.ts',s)
s=load('src/ui/filter.ts')
s=cut(s,'export function toggle',None).rstrip()+"\n"
save('src/ui/filter.ts',s)

# ---- settings
s=load('src/ui/settings.ts')
s=sub(s,'const VIEW_KEY = "hub.view";\n','')
s=cut(s,'export type ViewChoice',None).rstrip()+"\n"
save('src/ui/settings.ts',s)

# ---- Header
s=load('src/ui/Header.tsx')
s=sub(s,'import { type Filter, isFilterActive, type StatusFilter, toggle } from "./filter";','import { type RowCondition, type StatusFilter } from "./filter";')
s=sub(s,'import { ago } from "./format";','import { ago, clockTime } from "./format";')
s=sub(s,'import type { ThemeChoice, ViewChoice } from "./settings";','import type { ThemeChoice } from "./settings";')
s=sub(s,'export interface HeaderProps {\n  refreshing: boolean;','''export interface HeaderProps {
  refreshing: boolean;
  /** 保存してあった一覧を出している。 */
  fromCache: boolean;
  /** 選んでいるリポの短い名前か All。狭い画面でだけ出す。 */
  where: string;
  /** リポジトリの引き出し。一覧が無い間は null。 */
  nav: { open: boolean; toggle: () => void } | null;''')
s=sub(s,'  /** 通知ベル（更新状態とテーマの間）。 */','  /** 通知ベル。 */')
s=sub(s,'/** 1 行: タイトル・更新状態・通知ベル・テーマ・メニュー。取得状況はメニューの中だけ。 */','/** 1 行: タイトル・更新状態・通知ベル・New Issue・メニュー。取得状況とテーマはメニューの中。 */')
s=sub(s,'''      <b>atomaton hub</b>
      <span class="sp" />''','''      {p.nav ? (
        <button type="button" class="btn burger" aria-label="Repositories" aria-expanded={p.nav.open} onClick={p.nav.toggle}>☰</button>
      ) : null}
      <b>atomaton hub</b>
      {p.nav ? <span class="where">{p.where}</span> : null}''')
s=sub(s,'''        {p.refreshing ? (''','''        {p.refreshing && p.fromCache ? (
          `Saved ${p.lastSyncAt === null ? "list" : clockTime(p.lastSyncAt)} · checking for updates`
        ) : p.refreshing ? (''')
s=sub(s,'''      </span>
      {p.stale.length ? (''','''      </span>
      <span class="sp" />
      {p.stale.length ? (''')
a=s.index('      <button type="button" class="btn" onClick={p.onTheme}'); b=s.index('      <button type="button" class="btn" aria-haspopup="dialog" onClick={p.onNewIssue}>')
s=s[:a]+s[b:]
s=sub(s,'class="btn" aria-haspopup="dialog" onClick={p.onNewIssue}','class="btn new-issue" aria-haspopup="dialog" onClick={p.onNewIssue}')
s=sub(s,'            {p.push ? (\n','''            <button type="button" role="menuitem" onClick={item(p.onTheme)} title="Theme (t)">Theme: {THEME_LABEL[p.theme]}</button>
            {p.push ? (
''')
s=cut(s,'/** 見出し「N items',None,'''const STATUS_OPTIONS: StatusFilter[] = ["all", "needs", "running", "open", "done"];
const KIND_OPTIONS: [RowCondition["kind"], string][] = [["all", "Issues & PRs"], ["issue", "Issues"], ["pr", "PRs"]];

/** 行の絞り込み（状態・種類・完了を隠す）と検索。リポジトリは左の一覧で選ぶ。 */
export function FilterBar(props: {
  q: string;
  condition: RowCondition;
  counts: Record<StatusFilter, number>;
  onQuery: (q: string) => void;
  onCondition: (c: RowCondition) => void;
  /** 何も絞っていなければ null。 */
  onClear: (() => void) | null;
  searchRef: Ref<HTMLInputElement>;
}) {
  const c = props.condition;
  const chip = (key: string, on: boolean, label: string, next: Partial<RowCondition>) => (
    <button key={key} type="button" class="chip" aria-pressed={on} onClick={() => props.onCondition({ ...c, ...next })}>
      {label}
    </button>
  );
  return (
    <div class="fl" role="group" aria-label="Filters">
      <div class="chips" role="group" aria-label="Status">
        <span aria-hidden="true">Status</span>
        {STATUS_OPTIONS.map((s) => chip(s, c.status === s, `${s === "all" ? "All" : STATE_WORD[s]} ${props.counts[s]}`, { status: s }))}
      </div>
      <div class="chips" role="group" aria-label="Type">
        <span aria-hidden="true">Type</span>
        {KIND_OPTIONS.map(([kind, label]) => chip(kind, c.kind === kind, label, { kind }))}
      </div>
      {chip("hideDone", c.hideDone, "Hide done", { hideDone: !c.hideDone })}
      <input
        ref={props.searchRef}
        class="q"
        type="search"
        name="q"
        placeholder="Search title, #number, repo, agent, author"
        aria-label="Search"
        value={props.q}
        onInput={(e) => props.onQuery((e.currentTarget as HTMLInputElement).value)}
      />
      {props.onClear ? <button type="button" class="btn" onClick={props.onClear}>Clear</button> : null}
    </div>
  );
}
''')
save('src/ui/Header.tsx',s)

s=load('src/ui/format.ts')
s=sub(s,'export const repoShort','''/** 時刻を 12:04 の形で。 */
export const clockTime = (ms: number): string => new Date(ms).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export const repoShort''')
save('src/ui/format.ts',s)

# ---- App
s=load('src/ui/App.tsx')
s=sub(s,'import { buildTrees, countByState, newIssueUrl,','import { buildTrees, countByState, newIssueUrl,') 
s=sub(s,'import { ANY_ROW, type Filter, isFilterActive, parseHash, serializeHash, type StatusFilter } from "./filter";','import { ANY_ROW, type Filter, parseHash, type RowCondition, serializeHash, type StatusFilter } from "./filter";')
s=sub(s,'import { FilterBar, Header, Hero, type Bulk, Tools } from "./Header";','import { FilterBar, Header } from "./Header";\nimport { repoShort } from "./format";')
s=sub(s,'applyTheme, loadTheme, loadView, nextTheme, saveTheme, saveView, type ThemeChoice, type ViewChoice','applyTheme, loadTheme, nextTheme, saveTheme, type ThemeChoice')
s=sub(s,'import { countEntries, filterGroups, flattenEntries, flattenTree, nodeKey, repoKey, type TreeItem } from "./tree";','import { RepoNav } from "./RepoNav";\nimport { countEntries, filterGroups, flattenTree, repoKey, type TreeItem } from "./tree";')
s=sub(s,'import { CardView, ListView } from "./Views";','import { Cards } from "./Views";')
s=sub(s,'''  const [status, setStatus] = useState<StatusFilter>("needs");
  const [view, setViewState] = useState<ViewChoice>(loadView);
''','''  const [condition, setCondition] = useState<RowCondition>(ANY_ROW);
  const [navOpen, setNavOpen] = useState(false);
''')
s=sub(s,'  const [bulk, setBulk] = useState<Bulk | null>(null);\n','')
s=cut(s,'  const statusCounts','  const setOpen = (key: string','''  const statusCounts: Record<StatusFilter, number> = {
    all: countEntries(allGroups.flatMap((g) => g.trees)).total,
    ...counts,
  };
  // 行を絞っている間は結果が見えるよう全部開く。リポジトリを選ぶのは絞り込みに数えない。
  const narrowed = condition.status !== "all" || condition.kind !== "all" || condition.hideDone || filter.q !== "";
  const groups = useMemo(() => {
    const found = filterGroups(allGroups, filter, condition);
    if (!state.partial) return found;
    // 読み込み中は、状態の絞り込みで中身が空になるリポも見出しを残す（行を動かさない）。
    return allGroups
      .filter((g) => !filter.repos.length || filter.repos.includes(g.repo))
      .map((g) => found.find((f) => f.repo === g.repo) ?? { ...g, trees: [] });
  }, [allGroups, filter, condition]);
  // 見えている行。キー操作の移動先。選んだリポのカードは、needs が無くても開く。
  const items: TreeItem[] = useMemo(
    () => flattenTree(groups, { ...Object.fromEntries(filter.repos.map((r) => [repoKey(r), true])), ...overrides }, narrowed, prs),
    [groups, overrides, narrowed, prs],
  );

''')
s=sub(s,'''    setBulk(null);
    setOverrides((v) => ({ ...v, [key]: o }));''','''    setOverrides((v) => ({ ...v, [key]: o }));''')
s=sub(s,'''  const togglePrs = (key: string) => {
    setBulk(null);
''','''  const togglePrs = (key: string) => {
''')
s=cut(s,'  // 全体の開閉。','  const cycleTheme','''  // 前に畳んだカードでも、選び直したら開いて見せる。
  const pickRepo = (repo: string | null) => {
    if (repo !== null) setOverrides(({ [repoKey(repo)]: _, ...rest }) => rest);
    setFilter({ ...filter, repos: repo === null ? [] : [repo] });
    setNavOpen(false);
  };
  const clear = () => {
    setFilter({ ...filter, q: "" });
    setCondition(ANY_ROW);
  };
''')
s=sub(s,'''      if (overlay) setOverlay(null);
      else if''','''      if (overlay) setOverlay(null);
      else if (navOpen) setNavOpen(false);
      else if''')
s=sub(s,'''        setFilter({ repos: [], q: "" });
        setStatus("all");''','''        clear();''')
s=sub(s,'const shared = { loading: loadingRepos, now, selectedKey: selected, changed, opened, failedAt, follows, onActivate: toggleRow, onToggle: toggleKey, onTogglePrs: togglePrs };','''// 一覧を出せる状態か。
  const listed = !signedOut && entries.length > 0;
  const where = filter.repos.length === 0 ? "All" : filter.repos.map(repoShort).join(", ");''')
s=sub(s,'''      <Header
        refreshing={state.refreshing}''','''      <Header
        refreshing={state.refreshing}
        fromCache={state.fromCache}
        where={where}
        nav={listed ? { open: navOpen, toggle: () => setNavOpen(!navOpen) } : null}''')
a=s.index('        <main>'); b=s.index('      {overlay === "new-issue"')
s=s[:a]+'''        <div class="body">
          {listed ? (
            <RepoNav
              repos={allGroups.map((g) => ({ repo: g.repo, needs: countEntries(g.trees).needs }))}
              picked={filter.repos}
              open={navOpen}
              onPick={pickRepo}
              onClose={() => setNavOpen(false)}
            />
          ) : null}
          <main>
            {loading ? (
              <Skeleton progress={state.progress} />
            ) : entries.length === 0 && state.lastError !== null ? null : entries.length === 0 ? (
              <NoRepos installUrl={installUrl} />
            ) : (
              <>
                <FilterBar
                  q={filter.q}
                  condition={condition}
                  counts={statusCounts}
                  onQuery={(q) => setFilter({ ...filter, q })}
                  onCondition={setCondition}
                  onClear={narrowed ? clear : null}
                  searchRef={searchRef}
                />
                {groups.length === 0 ? (
                  <p class="empty">Nothing matches the current filters.</p>
                ) : (
                  <Cards items={items} all={allGroups} loading={loadingRepos} now={now} selectedKey={selected} changed={changed} opened={opened} failedAt={failedAt} follows={follows} onActivate={toggleRow} onToggle={toggleKey} onTogglePrs={togglePrs} />
                )}
              </>
            )}
          </main>
        </div>
      )}
'''+s[b:]
save('src/ui/App.tsx',s)

# ---- CSS
s=load('src/ui/style.css')
s=sub(s,'.app { max-width: 920px; margin: 0 auto; }\n','''.body { display: flex; align-items: stretch; min-height: calc(100vh - 52px); }
main { flex: 1; min-width: 0; }

/* リポジトリの一覧 */
.side { flex: 0 0 232px; padding: 14px 10px; background: var(--sf); border-right: 1px solid var(--ln); }
.side h2 { font-size: 12px; color: var(--tx2); padding: 0 8px 10px; }
.side ul { list-style: none; margin: 0; padding: 0; }
.side li button { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 8px; width: 100%; min-height: 36px; padding: 6px 10px; border: 0; border-radius: 8px; background: none; text-align: left; }
.side li button:hover, .side li button[aria-current] { background: var(--bg2); }
.side li button[aria-current] .name { font-weight: 700; }
.side .name { min-width: 0; overflow-wrap: anywhere; }
.side .pl.plain { background: none; border-color: transparent; padding: 0; }
.burger, .where, .scrim { display: none; }
''')
s=cut(s,'/* 見出しと絞り込み */','.selected {','''/* 絞り込み */
.fl { display: flex; flex-wrap: wrap; gap: 8px 16px; padding: 18px 20px 12px; align-items: center; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.chips > span { font-size: 12px; color: var(--tx2); }
.chip { border: 1px solid var(--ln); border-radius: 15px; background: var(--sf); color: var(--tx2); font-size: 13px; padding: 3px 12px; white-space: nowrap; }
.chip[aria-pressed="true"] { background: var(--tx); border-color: var(--tx); color: var(--bg); font-weight: 700; }
.q { border: 1px solid var(--ln); border-radius: 6px; padding: 4px 12px; background: var(--sf); flex: 1 1 200px; max-width: 360px; min-width: 0; }

/* リポのカード */
.cards { display: grid; gap: 16px; padding: 0 20px 56px; }
.card { background: var(--sf); border: 1px solid var(--ln); border-radius: 12px; padding: 10px; min-width: 0; }
.rh { display: flex; align-items: center; gap: 12px; padding: 2px 6px; min-height: 36px; cursor: pointer; }
.rh:not(:last-child) { margin-bottom: 8px; }
.rn { font-size: 17px; font-weight: 700; letter-spacing: -.01em; min-width: 0; overflow-wrap: anywhere; }
.meta { flex: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-width: 0; }
.pls { display: flex; gap: 6px; flex-wrap: wrap; }
.pls:empty { display: none; }
.pl { font-style: normal; font-size: 12px; padding: 1px 9px; border-radius: 10px; background: var(--bg2); border: 1px solid var(--ln); color: var(--tx2); white-space: nowrap; }
.pl.n { background: var(--ndbg); border-color: var(--nds); color: var(--nd); font-weight: 600; }
.pl.warn { color: var(--old); border-color: var(--old); background: transparent; font-weight: 600; white-space: normal; }
.cnt { margin-left: auto; color: var(--tx2); font-size: 12px; white-space: nowrap; }
.ni { flex: none; border: 1px solid var(--tx); border-radius: 6px; padding: 2px 10px; font-size: 13px; font-weight: 700; text-decoration: none; white-space: nowrap; }
.ni:hover { background: var(--bg2); }
''')
s=cut(s,'/* グループ: 親 Issue','/* 行: 状態アイコン')
s=sub(s,'/* 行: 状態アイコン・題名・右側（状態の語・補足・経過） */','/* 行: 状態アイコン・番号（字下げと三角つき）・題名・右側（状態の語・補足・経過） */')
s=sub(s,'.row { display: grid; grid-template-columns: 20px minmax(0, 1fr) auto; align-items: center; gap: 0 8px;','.row { display: grid; grid-template-columns: 20px auto minmax(0, 1fr) auto; grid-template-areas: "ic lead mn rt"; align-items: center; gap: 0 8px;')
s=sub(s,'.ic { width: 18px; height: 18px; color: var(--tx2); }','.ic { grid-area: ic; width: 18px; height: 18px; color: var(--tx2); }')
s=sub(s,'.mn { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }\n','''.lead { grid-area: lead; display: flex; align-items: center; gap: 6px; align-self: stretch; }
.mn { grid-area: mn; display: flex; align-items: center; gap: 6px; min-width: 0; }
.t { overflow-wrap: anywhere; min-width: 0; }
''')
s=sub(s,'.row.done { color: var(--tx2); }','.row.done { color: var(--tx2); }\n.row.done .t { font-weight: 400; }')
s=sub(s,'.ref { color: var(--tx2); font-size: 12.5px; flex: none; }','.ref { color: var(--tx2); font-size: 12.5px; flex: none; min-width: 4ch; }')
s=sub(s,'.rt { display: flex;','.rt { grid-area: rt; display: flex;')
a=s.index('.st { font-size: 12px; font-weight: 700;'); b=s.index('.nt { display: inline-flex;')
s=s[:a]+'.st { font-size: 12px; font-weight: 700; white-space: nowrap; border-radius: 6px; padding: 0 7px; color: var(--nd); background: var(--sf); border: 1.5px solid var(--nd); }\n'+s[b:]
s=sub(s,'color: var(--tx2); font-size: 12.5px; white-space: nowrap; min-width: 0; }\n.ag','color: var(--tx2); font-size: 12.5px; flex-wrap: wrap; min-width: 0; }\n.ag')
# drop old card rules
import re
s=re.sub(r'\n(?:\.card[ .:][^\n]*|\.calm[^\n]*)(?=\n)','',s) if False else s
save('src/ui/style.css',s)

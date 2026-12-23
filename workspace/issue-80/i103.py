exec(open('/tmp/atomaton-workspace/t103.py').read().split("p='src/data/store.test.ts'")[0])
p='src/data/store.ts'
sub(p, "  lastSuccessAt: number | null;\n  lastError: string | null;\n}", "  /** 内容が確かな時刻。同期が成功していれば checked_at、失敗中は最後に変わった時刻。 */\n  lastSuccessAt: number | null;\n  /** Worker がこのリポの確認を最後に試みた時刻。同期が止まると進まない。 */\n  checkedAt: number | null;\n  lastError: string | null;\n}")
sub(p, "  /** repos を最後に差し替えた（キャッシュ由来ならその保存時の）時刻。 */", "  /** repos のうち最も古い checkedAt。ブラウザが読んだ時刻ではない（同期の停滞が隠れるため）。 */")
sub(p, "  changed_at: number | null;\n  last_error", "  changed_at: number | null;\n  checked_at: number;\n  last_error")
sub(p, "  const now = Date.now();\n  const before", "  const checked = Object.values(repos).flatMap((r) => r.checkedAt ?? []);\n  const lastSyncAt = checked.length ? Math.min(...checked) : null;\n  const before")
sub(p, "    lastSyncAt: now,\n", "    lastSyncAt,\n")
sub(p, "syncedAt: now, repos", "syncedAt: lastSyncAt, repos")
sub(p, "const kept = prev ?? { snapshot: null, contentHash: null, lastSuccessAt: null, lastError: null };", "// checked_at は Worker 側の事実なので、本文を読めなくても進める。\n  const kept = { ...(prev ?? { snapshot: null, contentHash: null, lastSuccessAt: null, lastError: null }), checkedAt: item.checked_at };")
sub(p, "  // Worker の同期が失敗している間、内容が確かなのは最後に変わった時刻まで。\n  const lastSuccessAt = last_error !== null ? item.changed_at : hash !== null ? Date.now() : kept.lastSuccessAt;\n  return { snapshot, contentHash, lastSuccessAt, lastError: last_error };",
 "  // checked_at は失敗した確認でも進む。失敗中に内容が確かなのは最後に変わった時刻まで。\n  const lastSuccessAt = last_error !== null ? item.changed_at : item.checked_at;\n  return { snapshot, contentHash, lastSuccessAt, checkedAt: item.checked_at, lastError: last_error };")

sub('src/data/cache.ts', '    lastError: typeof v.lastError', '    checkedAt: typeof v.checkedAt === "number" ? v.checkedAt : null,\n    lastError: typeof v.lastError')

p='src/ui/App.tsx'
s=open(p).read()
i=s.index("export ")
sub(p, "  const changed = useMemo(() => new Set(state.changed), [state.changed]);\n", "  const changed = useMemo(() => new Set(state.changed), [state.changed]);\n  const stale = entries.flatMap(([r, e]) => (e.checkedAt !== null && now - e.checkedAt > STALE_AFTER_MS ? [r] : [])).sort();\n")
sub(p, "        lastSyncAt={state.lastSyncAt}\n", "        lastSyncAt={state.lastSyncAt}\n        stale={stale}\n")
sub(p, "failed={state.failed} now={now}", "failed={state.failed} stale={stale} now={now}")

p='src/ui/Header.tsx'
sub(p, "  lastSyncAt: number | null;\n", "  lastSyncAt: number | null;\n  /** 同期が止まっているリポ。 */\n  stale: string[];\n")
sub(p, "      </span>\n      {p.bell}", '''      </span>
      {p.stale.length ? (
        <button type="button" class="btn stale" onClick={p.onStatus} title={p.stale.join(", ")} aria-label={`Not synced: ${p.stale.join(", ")}`}>
          ⚠ {p.stale.length} not synced
        </button>
      ) : null}
      {p.bell}''')

p='src/ui/Panels.tsx'
sub(p, "failed: string[]; now: number;", "failed: string[]; stale: string[]; now: number;")
sub(p, '''          return (
            <li key={repo} class={failed ? "failed" : "ok"} data-status={failed ? "failed" : "ok"}>''', '''          const stale = props.stale.includes(repo);
          const status = failed ? "failed" : stale ? "stale" : "ok";
          return (
            <li key={repo} class={status} data-status={status}>''')
sub(p, '''                  : e.snapshot
                    ? "Read"
                    : "Loading"}''', '''                  : stale
                    ? `Not synced: last checked ${ago(props.now - e.checkedAt!)}`
                    : e.snapshot
                      ? "Read"
                      : "Loading"}''')

p='src/ui/style.css'
sub(p, ".repo-list li.failed { color: var(--nd); }", ".repo-list li.failed, .repo-list li.stale, .top .stale { color: var(--nd); }")

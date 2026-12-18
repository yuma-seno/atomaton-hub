# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 136 | 11.8% | 30 | 442 | 8 | 5.0 |
| Last 30 days | 136 | 11.8% | 30 | 442 | 8 | 5.0 |
| Last year | 136 | 11.8% | 30 | 442 | 8 | 5.0 |
| All time | 136 | 11.8% | 30 | 442 | 8 | 5.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 120 |
| `failed` | 16 |

## Last 7 days

68 sessions.

**Ran to an end without a report:** 10 of 61 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**16,436,013 tokens** over 53 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 52 of 53 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 834,346 | 1,466,212 | 1,466,212 | 16,436,013 |
| messages per session | 27 | 133 | 155 | 155 | 3,172 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 27 | 39.7% |
| `engineer` | 24 | 35.3% |
| `atomaton` | 9 | 13.2% |
| `designer` | 6 | 8.8% |
| `architect` | 2 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 524 | 27 | 14 | 5.2% |
| `read` | 212 | 20 | 0 | 9.4% |
| `grep` | 48 | 2 | 1 | 4.2% |
| `create_pr` | 45 | 13 | 0 | 28.9% |
| `check_merge_readiness` | 31 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 0 | 1 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 23 | 1 | 0 | 4.3% |
| `load_skill` | 22 | 0 | 1 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `get_issue` | 15 | 4 | 0 | 26.7% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `edit` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `get_pr` | 8 | 1 | 0 | 12.5% |
| `get_pr_diff` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 326 | 62.2% |
| `edit` | 139 | 26.5% |
| `open` | 30 | 5.7% |
| `search` | 15 | 2.9% |
| `verify` | 14 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 12 | 54.5% |
| `japanese` | 7 | 31.8% |
| `invariant-shape` | 1 | 4.5% |
| `pipeline-setup` | 1 | 4.5% |
| `visual-design` | 1 | 4.5% |

## Last 30 days

68 sessions.

**Ran to an end without a report:** 10 of 61 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**16,436,013 tokens** over 53 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 52 of 53 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 834,346 | 1,466,212 | 1,466,212 | 16,436,013 |
| messages per session | 27 | 133 | 155 | 155 | 3,172 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 27 | 39.7% |
| `engineer` | 24 | 35.3% |
| `atomaton` | 9 | 13.2% |
| `designer` | 6 | 8.8% |
| `architect` | 2 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 524 | 27 | 14 | 5.2% |
| `read` | 212 | 20 | 0 | 9.4% |
| `grep` | 48 | 2 | 1 | 4.2% |
| `create_pr` | 45 | 13 | 0 | 28.9% |
| `check_merge_readiness` | 31 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 0 | 1 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 23 | 1 | 0 | 4.3% |
| `load_skill` | 22 | 0 | 1 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `get_issue` | 15 | 4 | 0 | 26.7% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `edit` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `get_pr` | 8 | 1 | 0 | 12.5% |
| `get_pr_diff` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 326 | 62.2% |
| `edit` | 139 | 26.5% |
| `open` | 30 | 5.7% |
| `search` | 15 | 2.9% |
| `verify` | 14 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 12 | 54.5% |
| `japanese` | 7 | 31.8% |
| `invariant-shape` | 1 | 4.5% |
| `pipeline-setup` | 1 | 4.5% |
| `visual-design` | 1 | 4.5% |

## Last year

68 sessions.

**Ran to an end without a report:** 10 of 61 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**16,436,013 tokens** over 53 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 52 of 53 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 834,346 | 1,466,212 | 1,466,212 | 16,436,013 |
| messages per session | 27 | 133 | 155 | 155 | 3,172 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 27 | 39.7% |
| `engineer` | 24 | 35.3% |
| `atomaton` | 9 | 13.2% |
| `designer` | 6 | 8.8% |
| `architect` | 2 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 524 | 27 | 14 | 5.2% |
| `read` | 212 | 20 | 0 | 9.4% |
| `grep` | 48 | 2 | 1 | 4.2% |
| `create_pr` | 45 | 13 | 0 | 28.9% |
| `check_merge_readiness` | 31 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 0 | 1 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 23 | 1 | 0 | 4.3% |
| `load_skill` | 22 | 0 | 1 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `get_issue` | 15 | 4 | 0 | 26.7% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `edit` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `get_pr` | 8 | 1 | 0 | 12.5% |
| `get_pr_diff` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 326 | 62.2% |
| `edit` | 139 | 26.5% |
| `open` | 30 | 5.7% |
| `search` | 15 | 2.9% |
| `verify` | 14 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 12 | 54.5% |
| `japanese` | 7 | 31.8% |
| `invariant-shape` | 1 | 4.5% |
| `pipeline-setup` | 1 | 4.5% |
| `visual-design` | 1 | 4.5% |

## All time

68 sessions.

**Ran to an end without a report:** 10 of 61 sessions whose last run the core recorded as `completed` — 16.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**16,436,013 tokens** over 53 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 52 of 53 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 834,346 | 1,466,212 | 1,466,212 | 16,436,013 |
| messages per session | 27 | 133 | 155 | 155 | 3,172 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 27 | 39.7% |
| `engineer` | 24 | 35.3% |
| `atomaton` | 9 | 13.2% |
| `designer` | 6 | 8.8% |
| `architect` | 2 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 524 | 27 | 14 | 5.2% |
| `read` | 212 | 20 | 0 | 9.4% |
| `grep` | 48 | 2 | 1 | 4.2% |
| `create_pr` | 45 | 13 | 0 | 28.9% |
| `check_merge_readiness` | 31 | 0 | 0 | 0% |
| `commit_and_push` | 31 | 0 | 1 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 23 | 1 | 0 | 4.3% |
| `load_skill` | 22 | 0 | 1 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `get_issue` | 15 | 4 | 0 | 26.7% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `edit` | 9 | 0 | 0 | 0% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `get_pr` | 8 | 1 | 0 | 12.5% |
| `get_pr_diff` | 6 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 326 | 62.2% |
| `edit` | 139 | 26.5% |
| `open` | 30 | 5.7% |
| `search` | 15 | 2.9% |
| `verify` | 14 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 12 | 54.5% |
| `japanese` | 7 | 31.8% |
| `invariant-shape` | 1 | 4.5% |
| `pipeline-setup` | 1 | 4.5% |
| `visual-design` | 1 | 4.5% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `environment`
- `explainer-video`
- `gh-actions-surface`
- `on-demand-audit`
- `reference-repos`
- `secrets-in-a-check`
- `vector-design`
- `web-search`

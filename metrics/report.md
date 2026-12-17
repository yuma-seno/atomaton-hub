# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 108 | 5.6% | 30 | 442 | 7 | 6.0 |
| Last 30 days | 108 | 5.6% | 30 | 442 | 7 | 6.0 |
| Last year | 108 | 5.6% | 30 | 442 | 7 | 6.0 |
| All time | 108 | 5.6% | 30 | 442 | 7 | 6.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 102 |
| `failed` | 6 |

## Last 7 days

59 sessions.

**Ran to an end without a report:** 8 of 56 sessions whose last run the core recorded as `completed` — 14.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**13,017,207 tokens** over 46 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 446,926 | 1,466,212 | 1,466,212 | 13,017,207 |
| messages per session | 22 | 102 | 135 | 135 | 2,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 24 | 40.7% |
| `engineer` | 18 | 30.5% |
| `atomaton` | 9 | 15.3% |
| `designer` | 6 | 10.2% |
| `architect` | 2 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 349 | 22 | 12 | 6.3% |
| `read` | 101 | 8 | 0 | 7.9% |
| `grep` | 44 | 2 | 1 | 4.5% |
| `create_pr` | 37 | 12 | 0 | 32.4% |
| `check_merge_readiness` | 27 | 0 | 0 | 0% |
| `write` | 25 | 0 | 0 | 0% |
| `commit_and_push` | 21 | 0 | 1 | 0% |
| `merge_pr` | 19 | 0 | 0 | 0% |
| `fetch` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `request_close_issue` | 17 | 0 | 0 | 0% |
| `load_skill` | 16 | 0 | 1 | 0% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `get_issue` | 14 | 3 | 0 | 21.4% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `edit` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 0 | 0 | 0% |
| `merge_base_into_branch` | 9 | 7 | 0 | 77.8% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 5 | 1 | 0 | 20% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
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
| `other` | 243 | 69.6% |
| `edit` | 73 | 20.9% |
| `open` | 19 | 5.4% |
| `verify` | 9 | 2.6% |
| `search` | 5 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 7 | 43.8% |
| `japanese` | 6 | 37.5% |
| `invariant-shape` | 1 | 6.3% |
| `pipeline-setup` | 1 | 6.3% |
| `visual-design` | 1 | 6.3% |

## Last 30 days

59 sessions.

**Ran to an end without a report:** 8 of 56 sessions whose last run the core recorded as `completed` — 14.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**13,017,207 tokens** over 46 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 446,926 | 1,466,212 | 1,466,212 | 13,017,207 |
| messages per session | 22 | 102 | 135 | 135 | 2,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 24 | 40.7% |
| `engineer` | 18 | 30.5% |
| `atomaton` | 9 | 15.3% |
| `designer` | 6 | 10.2% |
| `architect` | 2 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 349 | 22 | 12 | 6.3% |
| `read` | 101 | 8 | 0 | 7.9% |
| `grep` | 44 | 2 | 1 | 4.5% |
| `create_pr` | 37 | 12 | 0 | 32.4% |
| `check_merge_readiness` | 27 | 0 | 0 | 0% |
| `write` | 25 | 0 | 0 | 0% |
| `commit_and_push` | 21 | 0 | 1 | 0% |
| `merge_pr` | 19 | 0 | 0 | 0% |
| `fetch` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `request_close_issue` | 17 | 0 | 0 | 0% |
| `load_skill` | 16 | 0 | 1 | 0% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `get_issue` | 14 | 3 | 0 | 21.4% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `edit` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 0 | 0 | 0% |
| `merge_base_into_branch` | 9 | 7 | 0 | 77.8% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 5 | 1 | 0 | 20% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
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
| `other` | 243 | 69.6% |
| `edit` | 73 | 20.9% |
| `open` | 19 | 5.4% |
| `verify` | 9 | 2.6% |
| `search` | 5 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 7 | 43.8% |
| `japanese` | 6 | 37.5% |
| `invariant-shape` | 1 | 6.3% |
| `pipeline-setup` | 1 | 6.3% |
| `visual-design` | 1 | 6.3% |

## Last year

59 sessions.

**Ran to an end without a report:** 8 of 56 sessions whose last run the core recorded as `completed` — 14.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**13,017,207 tokens** over 46 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 446,926 | 1,466,212 | 1,466,212 | 13,017,207 |
| messages per session | 22 | 102 | 135 | 135 | 2,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 24 | 40.7% |
| `engineer` | 18 | 30.5% |
| `atomaton` | 9 | 15.3% |
| `designer` | 6 | 10.2% |
| `architect` | 2 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 349 | 22 | 12 | 6.3% |
| `read` | 101 | 8 | 0 | 7.9% |
| `grep` | 44 | 2 | 1 | 4.5% |
| `create_pr` | 37 | 12 | 0 | 32.4% |
| `check_merge_readiness` | 27 | 0 | 0 | 0% |
| `write` | 25 | 0 | 0 | 0% |
| `commit_and_push` | 21 | 0 | 1 | 0% |
| `merge_pr` | 19 | 0 | 0 | 0% |
| `fetch` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `request_close_issue` | 17 | 0 | 0 | 0% |
| `load_skill` | 16 | 0 | 1 | 0% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `get_issue` | 14 | 3 | 0 | 21.4% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `edit` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 0 | 0 | 0% |
| `merge_base_into_branch` | 9 | 7 | 0 | 77.8% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 5 | 1 | 0 | 20% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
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
| `other` | 243 | 69.6% |
| `edit` | 73 | 20.9% |
| `open` | 19 | 5.4% |
| `verify` | 9 | 2.6% |
| `search` | 5 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 7 | 43.8% |
| `japanese` | 6 | 37.5% |
| `invariant-shape` | 1 | 6.3% |
| `pipeline-setup` | 1 | 6.3% |
| `visual-design` | 1 | 6.3% |

## All time

59 sessions.

**Ran to an end without a report:** 8 of 56 sessions whose last run the core recorded as `completed` — 14.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**13,017,207 tokens** over 46 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 446,926 | 1,466,212 | 1,466,212 | 13,017,207 |
| messages per session | 22 | 102 | 135 | 135 | 2,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 24 | 40.7% |
| `engineer` | 18 | 30.5% |
| `atomaton` | 9 | 15.3% |
| `designer` | 6 | 10.2% |
| `architect` | 2 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 349 | 22 | 12 | 6.3% |
| `read` | 101 | 8 | 0 | 7.9% |
| `grep` | 44 | 2 | 1 | 4.5% |
| `create_pr` | 37 | 12 | 0 | 32.4% |
| `check_merge_readiness` | 27 | 0 | 0 | 0% |
| `write` | 25 | 0 | 0 | 0% |
| `commit_and_push` | 21 | 0 | 1 | 0% |
| `merge_pr` | 19 | 0 | 0 | 0% |
| `fetch` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `request_close_issue` | 17 | 0 | 0 | 0% |
| `load_skill` | 16 | 0 | 1 | 0% |
| `get_issue_comments` | 15 | 1 | 0 | 6.7% |
| `get_issue` | 14 | 3 | 0 | 21.4% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `edit` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 0 | 0 | 0% |
| `merge_base_into_branch` | 9 | 7 | 0 | 77.8% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 5 | 1 | 0 | 20% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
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
| `other` | 243 | 69.6% |
| `edit` | 73 | 20.9% |
| `open` | 19 | 5.4% |
| `verify` | 9 | 2.6% |
| `search` | 5 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 7 | 43.8% |
| `japanese` | 6 | 37.5% |
| `invariant-shape` | 1 | 6.3% |
| `pipeline-setup` | 1 | 6.3% |
| `visual-design` | 1 | 6.3% |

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

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 72 | 0% | 30 | 352 | 6 | 5.0 |
| Last 30 days | 72 | 0% | 30 | 352 | 6 | 5.0 |
| Last year | 72 | 0% | 30 | 352 | 6 | 5.0 |
| All time | 72 | 0% | 30 | 352 | 6 | 5.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 72 |

## Last 7 days

46 sessions.

**Ran to an end without a report:** 9 of 46 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**8,387,500 tokens** over 33 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 156,931 | 404,852 | 1,426,050 | 1,426,050 | 8,387,500 |
| messages per session | 20 | 63 | 114 | 114 | 1,370 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 19 | 41.3% |
| `engineer` | 16 | 34.8% |
| `atomaton` | 7 | 15.2% |
| `architect` | 2 | 4.3% |
| `designer` | 2 | 4.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 182 | 16 | 9 | 8.8% |
| `read` | 51 | 1 | 0 | 2% |
| `grep` | 37 | 0 | 1 | 0% |
| `create_pr` | 31 | 11 | 0 | 35.5% |
| `check_merge_readiness` | 19 | 0 | 0 | 0% |
| `commit_and_push` | 18 | 0 | 1 | 0% |
| `fetch` | 17 | 1 | 0 | 5.9% |
| `merge_pr` | 15 | 0 | 0 | 0% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 13 | 0 | 0 | 0% |
| `write` | 11 | 0 | 0 | 0% |
| `create_sub_issue` | 10 | 4 | 0 | 40% |
| `get_issue_comments` | 10 | 1 | 0 | 10% |
| `edit` | 9 | 0 | 0 | 0% |
| `get_issue` | 8 | 3 | 0 | 37.5% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 1 | 0% |
| `merge_base_into_branch` | 8 | 7 | 0 | 87.5% |
| `list` | 6 | 0 | 0 | 0% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 4 | 2 | 0 | 50% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 0 | 0 | 0% |
| `get_check_runs` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `glob` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 104 | 57.1% |
| `edit` | 48 | 26.4% |
| `open` | 18 | 9.9% |
| `verify` | 8 | 4.4% |
| `search` | 4 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 3 | 37.5% |
| `screenshot` | 2 | 25% |
| `invariant-shape` | 1 | 12.5% |
| `pipeline-setup` | 1 | 12.5% |
| `visual-design` | 1 | 12.5% |

## Last 30 days

46 sessions.

**Ran to an end without a report:** 9 of 46 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**8,387,500 tokens** over 33 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 156,931 | 404,852 | 1,426,050 | 1,426,050 | 8,387,500 |
| messages per session | 20 | 63 | 114 | 114 | 1,370 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 19 | 41.3% |
| `engineer` | 16 | 34.8% |
| `atomaton` | 7 | 15.2% |
| `architect` | 2 | 4.3% |
| `designer` | 2 | 4.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 182 | 16 | 9 | 8.8% |
| `read` | 51 | 1 | 0 | 2% |
| `grep` | 37 | 0 | 1 | 0% |
| `create_pr` | 31 | 11 | 0 | 35.5% |
| `check_merge_readiness` | 19 | 0 | 0 | 0% |
| `commit_and_push` | 18 | 0 | 1 | 0% |
| `fetch` | 17 | 1 | 0 | 5.9% |
| `merge_pr` | 15 | 0 | 0 | 0% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 13 | 0 | 0 | 0% |
| `write` | 11 | 0 | 0 | 0% |
| `create_sub_issue` | 10 | 4 | 0 | 40% |
| `get_issue_comments` | 10 | 1 | 0 | 10% |
| `edit` | 9 | 0 | 0 | 0% |
| `get_issue` | 8 | 3 | 0 | 37.5% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 1 | 0% |
| `merge_base_into_branch` | 8 | 7 | 0 | 87.5% |
| `list` | 6 | 0 | 0 | 0% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 4 | 2 | 0 | 50% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 0 | 0 | 0% |
| `get_check_runs` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `glob` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 104 | 57.1% |
| `edit` | 48 | 26.4% |
| `open` | 18 | 9.9% |
| `verify` | 8 | 4.4% |
| `search` | 4 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 3 | 37.5% |
| `screenshot` | 2 | 25% |
| `invariant-shape` | 1 | 12.5% |
| `pipeline-setup` | 1 | 12.5% |
| `visual-design` | 1 | 12.5% |

## Last year

46 sessions.

**Ran to an end without a report:** 9 of 46 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**8,387,500 tokens** over 33 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 156,931 | 404,852 | 1,426,050 | 1,426,050 | 8,387,500 |
| messages per session | 20 | 63 | 114 | 114 | 1,370 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 19 | 41.3% |
| `engineer` | 16 | 34.8% |
| `atomaton` | 7 | 15.2% |
| `architect` | 2 | 4.3% |
| `designer` | 2 | 4.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 182 | 16 | 9 | 8.8% |
| `read` | 51 | 1 | 0 | 2% |
| `grep` | 37 | 0 | 1 | 0% |
| `create_pr` | 31 | 11 | 0 | 35.5% |
| `check_merge_readiness` | 19 | 0 | 0 | 0% |
| `commit_and_push` | 18 | 0 | 1 | 0% |
| `fetch` | 17 | 1 | 0 | 5.9% |
| `merge_pr` | 15 | 0 | 0 | 0% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 13 | 0 | 0 | 0% |
| `write` | 11 | 0 | 0 | 0% |
| `create_sub_issue` | 10 | 4 | 0 | 40% |
| `get_issue_comments` | 10 | 1 | 0 | 10% |
| `edit` | 9 | 0 | 0 | 0% |
| `get_issue` | 8 | 3 | 0 | 37.5% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 1 | 0% |
| `merge_base_into_branch` | 8 | 7 | 0 | 87.5% |
| `list` | 6 | 0 | 0 | 0% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 4 | 2 | 0 | 50% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 0 | 0 | 0% |
| `get_check_runs` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `glob` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 104 | 57.1% |
| `edit` | 48 | 26.4% |
| `open` | 18 | 9.9% |
| `verify` | 8 | 4.4% |
| `search` | 4 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 3 | 37.5% |
| `screenshot` | 2 | 25% |
| `invariant-shape` | 1 | 12.5% |
| `pipeline-setup` | 1 | 12.5% |
| `visual-design` | 1 | 12.5% |

## All time

46 sessions.

**Ran to an end without a report:** 9 of 46 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**8,387,500 tokens** over 33 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 156,931 | 404,852 | 1,426,050 | 1,426,050 | 8,387,500 |
| messages per session | 20 | 63 | 114 | 114 | 1,370 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 19 | 41.3% |
| `engineer` | 16 | 34.8% |
| `atomaton` | 7 | 15.2% |
| `architect` | 2 | 4.3% |
| `designer` | 2 | 4.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 182 | 16 | 9 | 8.8% |
| `read` | 51 | 1 | 0 | 2% |
| `grep` | 37 | 0 | 1 | 0% |
| `create_pr` | 31 | 11 | 0 | 35.5% |
| `check_merge_readiness` | 19 | 0 | 0 | 0% |
| `commit_and_push` | 18 | 0 | 1 | 0% |
| `fetch` | 17 | 1 | 0 | 5.9% |
| `merge_pr` | 15 | 0 | 0 | 0% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `request_close_issue` | 13 | 0 | 0 | 0% |
| `write` | 11 | 0 | 0 | 0% |
| `create_sub_issue` | 10 | 4 | 0 | 40% |
| `get_issue_comments` | 10 | 1 | 0 | 10% |
| `edit` | 9 | 0 | 0 | 0% |
| `get_issue` | 8 | 3 | 0 | 37.5% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 1 | 0% |
| `merge_base_into_branch` | 8 | 7 | 0 | 87.5% |
| `list` | 6 | 0 | 0 | 0% |
| `sync_branch` | 6 | 5 | 0 | 83.3% |
| `get_pr` | 4 | 2 | 0 | 50% |
| `get_pr_diff` | 4 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 0 | 0 | 0% |
| `get_check_runs` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `glob` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 104 | 57.1% |
| `edit` | 48 | 26.4% |
| `open` | 18 | 9.9% |
| `verify` | 8 | 4.4% |
| `search` | 4 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 3 | 37.5% |
| `screenshot` | 2 | 25% |
| `invariant-shape` | 1 | 12.5% |
| `pipeline-setup` | 1 | 12.5% |
| `visual-design` | 1 | 12.5% |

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

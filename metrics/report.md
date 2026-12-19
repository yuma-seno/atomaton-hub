# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-19.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 156 | 16.7% | 29 | 442 | 8 | 4.8 |
| Last 30 days | 156 | 16.7% | 29 | 442 | 8 | 4.8 |
| Last year | 156 | 16.7% | 29 | 442 | 8 | 4.8 |
| All time | 156 | 16.7% | 29 | 442 | 8 | 4.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 130 |
| `failed` | 26 |

## Last 7 days

74 sessions.

**Ran to an end without a report:** 12 of 66 sessions whose last run the core recorded as `completed` — 18.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**18,228,121 tokens** over 58 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the 57 of 58 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 889,553 | 1,466,212 | 1,466,212 | 18,228,121 |
| messages per session | 26 | 133 | 160 | 160 | 3,484 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 29 | 39.2% |
| `engineer` | 26 | 35.1% |
| `atomaton` | 11 | 14.9% |
| `designer` | 6 | 8.1% |
| `architect` | 2 | 2.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 557 | 28 | 16 | 5% |
| `read` | 234 | 22 | 0 | 9.4% |
| `grep` | 49 | 2 | 1 | 4.1% |
| `create_pr` | 47 | 13 | 0 | 27.7% |
| `commit_and_push` | 35 | 0 | 2 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 24 | 1 | 0 | 4.2% |
| `load_skill` | 23 | 0 | 1 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `get_issue` | 16 | 4 | 0 | 25% |
| `get_issue_comments` | 16 | 1 | 0 | 6.3% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `get_pr` | 12 | 1 | 1 | 8.3% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `edit` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `update_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 340 | 61% |
| `edit` | 151 | 27.1% |
| `open` | 32 | 5.7% |
| `search` | 17 | 3.1% |
| `verify` | 17 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 13 | 56.5% |
| `japanese` | 7 | 30.4% |
| `invariant-shape` | 1 | 4.3% |
| `pipeline-setup` | 1 | 4.3% |
| `visual-design` | 1 | 4.3% |

## Last 30 days

74 sessions.

**Ran to an end without a report:** 12 of 66 sessions whose last run the core recorded as `completed` — 18.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**18,228,121 tokens** over 58 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the 57 of 58 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 889,553 | 1,466,212 | 1,466,212 | 18,228,121 |
| messages per session | 26 | 133 | 160 | 160 | 3,484 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 29 | 39.2% |
| `engineer` | 26 | 35.1% |
| `atomaton` | 11 | 14.9% |
| `designer` | 6 | 8.1% |
| `architect` | 2 | 2.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 557 | 28 | 16 | 5% |
| `read` | 234 | 22 | 0 | 9.4% |
| `grep` | 49 | 2 | 1 | 4.1% |
| `create_pr` | 47 | 13 | 0 | 27.7% |
| `commit_and_push` | 35 | 0 | 2 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 24 | 1 | 0 | 4.2% |
| `load_skill` | 23 | 0 | 1 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `get_issue` | 16 | 4 | 0 | 25% |
| `get_issue_comments` | 16 | 1 | 0 | 6.3% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `get_pr` | 12 | 1 | 1 | 8.3% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `edit` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `update_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 340 | 61% |
| `edit` | 151 | 27.1% |
| `open` | 32 | 5.7% |
| `search` | 17 | 3.1% |
| `verify` | 17 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 13 | 56.5% |
| `japanese` | 7 | 30.4% |
| `invariant-shape` | 1 | 4.3% |
| `pipeline-setup` | 1 | 4.3% |
| `visual-design` | 1 | 4.3% |

## Last year

74 sessions.

**Ran to an end without a report:** 12 of 66 sessions whose last run the core recorded as `completed` — 18.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**18,228,121 tokens** over 58 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the 57 of 58 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 889,553 | 1,466,212 | 1,466,212 | 18,228,121 |
| messages per session | 26 | 133 | 160 | 160 | 3,484 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 29 | 39.2% |
| `engineer` | 26 | 35.1% |
| `atomaton` | 11 | 14.9% |
| `designer` | 6 | 8.1% |
| `architect` | 2 | 2.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 557 | 28 | 16 | 5% |
| `read` | 234 | 22 | 0 | 9.4% |
| `grep` | 49 | 2 | 1 | 4.1% |
| `create_pr` | 47 | 13 | 0 | 27.7% |
| `commit_and_push` | 35 | 0 | 2 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 24 | 1 | 0 | 4.2% |
| `load_skill` | 23 | 0 | 1 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `get_issue` | 16 | 4 | 0 | 25% |
| `get_issue_comments` | 16 | 1 | 0 | 6.3% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `get_pr` | 12 | 1 | 1 | 8.3% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `edit` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `update_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 340 | 61% |
| `edit` | 151 | 27.1% |
| `open` | 32 | 5.7% |
| `search` | 17 | 3.1% |
| `verify` | 17 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 13 | 56.5% |
| `japanese` | 7 | 30.4% |
| `invariant-shape` | 1 | 4.3% |
| `pipeline-setup` | 1 | 4.3% |
| `visual-design` | 1 | 4.3% |

## All time

74 sessions.

**Ran to an end without a report:** 12 of 66 sessions whose last run the core recorded as `completed` — 18.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**18,228,121 tokens** over 58 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the 57 of 58 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 166,116 | 889,553 | 1,466,212 | 1,466,212 | 18,228,121 |
| messages per session | 26 | 133 | 160 | 160 | 3,484 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 29 | 39.2% |
| `engineer` | 26 | 35.1% |
| `atomaton` | 11 | 14.9% |
| `designer` | 6 | 8.1% |
| `architect` | 2 | 2.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 557 | 28 | 16 | 5% |
| `read` | 234 | 22 | 0 | 9.4% |
| `grep` | 49 | 2 | 1 | 4.1% |
| `create_pr` | 47 | 13 | 0 | 27.7% |
| `commit_and_push` | 35 | 0 | 2 | 0% |
| `check_merge_readiness` | 34 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `write` | 26 | 0 | 0 | 0% |
| `fetch` | 24 | 1 | 0 | 4.2% |
| `load_skill` | 23 | 0 | 1 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `get_issue` | 16 | 4 | 0 | 25% |
| `get_issue_comments` | 16 | 1 | 0 | 6.3% |
| `create_sub_issue` | 13 | 3 | 0 | 23.1% |
| `get_branch` | 13 | 0 | 0 | 0% |
| `get_pr` | 12 | 1 | 1 | 8.3% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `edit` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 10 | 0 | 0 | 0% |
| `list` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 8 | 0 | 80% |
| `get_pr_diff` | 7 | 0 | 0 | 0% |
| `list_prs` | 4 | 0 | 0 | 0% |
| `get_check_runs` | 3 | 1 | 0 | 33.3% |
| `glob` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 1 | 0 | 50% |
| `create_root_issue` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `list_workflow_runs` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `update_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 340 | 61% |
| `edit` | 151 | 27.1% |
| `open` | 32 | 5.7% |
| `search` | 17 | 3.1% |
| `verify` | 17 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `screenshot` | 13 | 56.5% |
| `japanese` | 7 | 30.4% |
| `invariant-shape` | 1 | 4.3% |
| `pipeline-setup` | 1 | 4.3% |
| `visual-design` | 1 | 4.3% |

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
- `object-design`
- `on-demand-audit`
- `project-bootstrap`
- `reference-repos`
- `secrets-in-a-check`
- `testing`
- `vector-design`
- `web-search`

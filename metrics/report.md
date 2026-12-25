# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 351 | 4.3% | 65 | 551 | 7 | 8.6 |
| Last 30 days | 497 | 7.8% | 54 | 551 | 8 | 7.4 |
| Last year | 497 | 7.8% | 54 | 551 | 8 | 7.4 |
| All time | 497 | 7.8% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 458 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

94 sessions.

**Ran to an end without a report:** 26 of 92 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**109,174,760 tokens** over 171 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 170 of 171 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,090,776 | 2,361,037 | 2,884,366 | 109,174,760 |
| messages per session | 88 | 126 | 202 | 202 | 8,016 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 41.5% |
| `engineer` | 38 | 40.4% |
| `atomaton` | 16 | 17% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 678 | 12 | 0 | 1.8% |
| `bash` | 599 | 24 | 12 | 4% |
| `grep` | 273 | 16 | 0 | 5.9% |
| `load_skill` | 160 | 2 | 0 | 1.3% |
| `check_merge_readiness` | 111 | 0 | 1 | 0% |
| `get_issue_comments` | 110 | 0 | 0 | 0% |
| `get_pr` | 92 | 0 | 1 | 0% |
| `commit_and_push` | 83 | 0 | 1 | 0% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_issue` | 64 | 4 | 0 | 6.3% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `create_pr` | 34 | 2 | 0 | 5.9% |
| `glob` | 34 | 0 | 0 | 0% |
| `edit` | 33 | 0 | 0 | 0% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `merge_pr` | 24 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 18 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `list` | 16 | 1 | 0 | 6.3% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `sync_branch` | 7 | 1 | 1 | 14.3% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 301 | 50.3% |
| `edit` | 134 | 22.4% |
| `open` | 111 | 18.5% |
| `verify` | 35 | 5.8% |
| `search` | 18 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 71 | 44.4% |
| `testing` | 51 | 31.9% |
| `object-design` | 28 | 17.5% |
| `invariant-shape` | 5 | 3.1% |
| `screenshot` | 4 | 2.5% |
| `visual-design` | 1 | 0.6% |

## Last 30 days

161 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**125,610,773 tokens** over 224 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 222 of 224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,610,773 |
| messages per session | 69 | 129 | 180 | 202 | 11,128 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 40.4% |
| `engineer` | 62 | 38.5% |
| `atomaton` | 25 | 15.5% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 51 | 26 | 4.5% |
| `read` | 886 | 32 | 0 | 3.6% |
| `grep` | 318 | 18 | 1 | 5.7% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 140 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 114 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_issue` | 79 | 8 | 0 | 10.1% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 627 | 55.8% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.6% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

161 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**125,610,773 tokens** over 224 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 222 of 224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,610,773 |
| messages per session | 69 | 129 | 180 | 202 | 11,128 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 40.4% |
| `engineer` | 62 | 38.5% |
| `atomaton` | 25 | 15.5% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 51 | 26 | 4.5% |
| `read` | 886 | 32 | 0 | 3.6% |
| `grep` | 318 | 18 | 1 | 5.7% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 140 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 114 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_issue` | 79 | 8 | 0 | 10.1% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 627 | 55.8% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.6% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

163 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**125,610,773 tokens** over 224 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 222 of 224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,610,773 |
| messages per session | 68 | 129 | 180 | 202 | 11,134 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 39.9% |
| `engineer` | 64 | 39.3% |
| `atomaton` | 25 | 15.3% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,123 | 51 | 26 | 4.5% |
| `read` | 886 | 32 | 0 | 3.6% |
| `grep` | 318 | 18 | 1 | 5.7% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 140 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 114 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_issue` | 79 | 8 | 0 | 10.1% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 627 | 55.8% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.6% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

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
- `project-bootstrap`
- `reference-repos`
- `secrets-in-a-check`
- `vector-design`
- `web-search`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/request_close_issue` | 3 | 109 | 36.3 | `api graphql` 54, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 8, `issue comment` 5, `run list` 4, `issue view` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 9 | 99 | 11.0 | `pr view` 18, `api graphql` 16, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/issues/:n/comments` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/rules/branches/main` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1 |
| `atomaton-github-mcp/merge_pr` | 2 | 72 | 36.0 | `api graphql` 22, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/issues/:n` 6, `pr view` 6, `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/pulls` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `pr merge` 2, `workflow run` 2, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1 |
| `atomaton-github-mcp/create_pr` | 4 | 57 | 14.3 | `api repos/:repo/issues/:n/comments` 13, `api graphql` 6, `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/comments/:n` 5, `api repos/:repo/collaborators` 4, `api repos/:repo/pulls/:n/files` 4, `issue comment` 4, `pr create` 4, `run list` 4, `workflow run` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/get_issue_comments` | 8 | 40 | 5.0 | `api graphql` 32, `issue view` 8 |
| `atomaton-github-mcp/commit_and_push` | 7 | 39 | 5.6 | `pr list` 7, `api graphql` 6, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/pulls/:n/files` 4, `run list` 4, `workflow run` 4, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/update_pr` | 6 | 30 | 5.0 | `api repos/:repo/collaborators` 6, `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `pr edit` 6, `pr view` 6 |
| `atomaton-github-mcp/get_issue` | 5 | 24 | 4.8 | `api graphql` 19, `issue view` 5 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_workflow_run` | 3 | 6 | 2.0 | `api repos/:repo/actions/runs/:n` 3, `api repos/:repo/actions/runs/:n/jobs` 3 |
| `atomaton-search-mcp/search_issues` | 1 | 6 | 6.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues` 1 |
| `atomaton-github-mcp/get_job_log` | 5 | 5 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 5 |
| `atomaton-github-mcp/get_pr` | 5 | 5 | 1.0 | `pr view` 5 |
| `atomaton-github-mcp/get_pr_diff` | 5 | 5 | 1.0 | `api repos/:repo/pulls/:n` 5 |
| `atomaton-github-mcp/get_check_runs` | 2 | 2 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/get_branch` | 1 | 1 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 111 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 98 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 30 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 21 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 175 |
| Atomaton Runner | `api graphql` | 47 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 40 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 26 |
| Atomaton Runner | `run list` | 17 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr view` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 106 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Patrol | `api graphql` | 23 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 16 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Entry** | (all) | 93 |
| Atomaton Entry | `api graphql` | 25 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 18 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 63 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `pr view` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 33 |
| Atomaton PR Closed | `api graphql` | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Check** | (all) | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 474 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 21 | 1648 | 365 | Atomaton Manual Comment: 610, Atomaton Patrol: 115, Atomaton New Release: 2, Atomaton Validate PR: 80, Atomaton Runner: 826, Atomaton Check: 15 |
| 2026-12-25 04:00 | 34 | 2235 | 505 | Atomaton Check: 64, Atomaton Runner: 1711, Atomaton Patrol: 265, Atomaton Validate PR: 178, Atomaton New Release: 2, Atomaton Manual Comment: 15 |
| 2026-12-25 05:00 | 11 | 483 | 108 | Atomaton Validate PR: 20, Atomaton Runner: 224, Atomaton Check: 6, Atomaton Patrol: 193, Atomaton New Release: 2, Atomaton PR Closed: 33, Atomaton Entry: 3, Atomaton Deploy: 1, Atomaton Deploy Entry: 1 |
| 2026-12-25 06:00 | 8 | 269 | 51 | Atomaton Validate PR: 63, Atomaton Check: 2, Atomaton Runner: 83, Atomaton Entry: 90, Atomaton Patrol: 31 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4652 / 5000 | 4803 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4578 / 5000 | 4781 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 05:00 | 4545 / 5000 | 4774 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 06:00 | 4897 / 5000 | 4969 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51728244226#1** |  |  | 8 | 0 |  |  |
| 51728244226 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51728244226 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51728265962#1** |  |  | 7 | 1 |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 2 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51727818940#1** |  |  | 146 | 40 | 28 | 10 |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51727818940 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 3 |  |  |  |
| 51727818940 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51728419395#1** |  |  | 20 | 4 |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51728308389#1** |  |  | 132 | 32 | 33 | 7 |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51728308389 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51728308389 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 5 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-pc.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-inbox.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-tree.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/B-pc.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51729209821#1** |  |  | 118 | 25 | 80 | 4 |
| 51729209821 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 37 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api graphql` | 15 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51729209821 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51729792013#1** |  |  | 2 | 0 |  |  |
| 51729792013 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51729792013 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51732718905#1** |  |  | 75 | 25 | 6 | 3 |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api graphql` | 15 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51735001497#1** |  |  | 33 | 2 |  |  |
| 51735001497 | Atomaton PR Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 13 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51735001636#1** |  |  | 1 | 0 |  |  |
| 51735001636 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51735031141#1** |  |  | 1 | 0 |  |  |
| 51735031141 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51735058491#1** |  |  | 92 | 20 | 18 | 12 |
| 51735058491 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51735058491 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 2 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51735058491 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51735827195#1** |  |  | 93 | 24 | 14 | 7 |
| 51735827195 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51735827195 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api graphql` | 25 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51735827195 | Atomaton Entry / run | `run list` | 12 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api rate_limit` | 2 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `issue view` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `pr list` | 1 |  |  |  |
| 51735827195 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **51736978214#1** |  |  | 8 | 1 |  |  |
| 51736978214 | Atomaton Validate PR / validate | `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` | 2 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51736978214 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51736246667#1** |  |  | 83 | 16 | -92 | -25 |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51736246667 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` | 2 |  |  |  |
| 51736246667 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51736246667 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51736246667 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51736246667 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51736246667 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51737062558#1** |  |  | 2 | 0 |  |  |
| 51737062558 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51737062558 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51737216538#1** |  |  | 31 | 0 | 24 | 3 |
| 51737216538 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |  |  |
| 51737216538 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51737216538 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51737216538 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51737216538 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51737216538 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51737216538 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51737277046#1** |  |  | 8 | 1 |  |  |
| 51737277046 | Atomaton Validate PR / validate | `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` | 2 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51737277046 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51737606531#1** |  |  | 39 | 8 |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` | 2 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51737606531 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51737883930#1** |  |  | 8 | 1 |  |  |
| 51737883930 | Atomaton Validate PR / validate | `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` | 2 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51737883930 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 227 | 11.9% | 34 | 442 | 7 | 6.0 |
| Last 30 days | 227 | 11.9% | 34 | 442 | 7 | 6.0 |
| Last year | 227 | 11.9% | 34 | 442 | 7 | 6.0 |
| All time | 227 | 11.9% | 34 | 442 | 7 | 6.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 200 |
| `failed` | 27 |

## Last 7 days

97 sessions.

**Ran to an end without a report:** 17 of 89 sessions whose last run the core recorded as `completed` — 19.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,948,364 tokens** over 96 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 95 of 96 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,948,364 |
| messages per session | 32 | 133 | 202 | 202 | 5,230 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 38.1% |
| `engineer` | 35 | 36.1% |
| `atomaton` | 16 | 16.5% |
| `designer` | 6 | 6.2% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 725 | 33 | 23 | 4.6% |
| `read` | 329 | 23 | 0 | 7% |
| `grep` | 85 | 5 | 1 | 5.9% |
| `load_skill` | 71 | 0 | 1 | 0% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 54 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 29 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `get_job_log` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 452 | 62.3% |
| `edit` | 187 | 25.8% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 31 | 43.7% |
| `testing` | 15 | 21.1% |
| `screenshot` | 13 | 18.3% |
| `object-design` | 7 | 9.9% |
| `invariant-shape` | 3 | 4.2% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## Last 30 days

97 sessions.

**Ran to an end without a report:** 17 of 89 sessions whose last run the core recorded as `completed` — 19.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,948,364 tokens** over 96 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 95 of 96 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,948,364 |
| messages per session | 32 | 133 | 202 | 202 | 5,230 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 38.1% |
| `engineer` | 35 | 36.1% |
| `atomaton` | 16 | 16.5% |
| `designer` | 6 | 6.2% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 725 | 33 | 23 | 4.6% |
| `read` | 329 | 23 | 0 | 7% |
| `grep` | 85 | 5 | 1 | 5.9% |
| `load_skill` | 71 | 0 | 1 | 0% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 54 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 29 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `get_job_log` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 452 | 62.3% |
| `edit` | 187 | 25.8% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 31 | 43.7% |
| `testing` | 15 | 21.1% |
| `screenshot` | 13 | 18.3% |
| `object-design` | 7 | 9.9% |
| `invariant-shape` | 3 | 4.2% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## Last year

97 sessions.

**Ran to an end without a report:** 17 of 89 sessions whose last run the core recorded as `completed` — 19.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,948,364 tokens** over 96 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 95 of 96 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,948,364 |
| messages per session | 32 | 133 | 202 | 202 | 5,230 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 38.1% |
| `engineer` | 35 | 36.1% |
| `atomaton` | 16 | 16.5% |
| `designer` | 6 | 6.2% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 725 | 33 | 23 | 4.6% |
| `read` | 329 | 23 | 0 | 7% |
| `grep` | 85 | 5 | 1 | 5.9% |
| `load_skill` | 71 | 0 | 1 | 0% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 54 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 29 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `get_job_log` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 452 | 62.3% |
| `edit` | 187 | 25.8% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 31 | 43.7% |
| `testing` | 15 | 21.1% |
| `screenshot` | 13 | 18.3% |
| `object-design` | 7 | 9.9% |
| `invariant-shape` | 3 | 4.2% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## All time

98 sessions.

**Ran to an end without a report:** 17 of 89 sessions whose last run the core recorded as `completed` — 19.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**41,948,364 tokens** over 96 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 95 of 96 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,948,364 |
| messages per session | 32 | 133 | 202 | 202 | 5,233 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 37.8% |
| `engineer` | 36 | 36.7% |
| `atomaton` | 16 | 16.3% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 725 | 33 | 23 | 4.6% |
| `read` | 329 | 23 | 0 | 7% |
| `grep` | 85 | 5 | 1 | 5.9% |
| `load_skill` | 71 | 0 | 1 | 0% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 54 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 29 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `get_job_log` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 452 | 62.3% |
| `edit` | 187 | 25.8% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 31 | 43.7% |
| `testing` | 15 | 21.1% |
| `screenshot` | 13 | 18.3% |
| `object-design` | 7 | 9.9% |
| `invariant-shape` | 3 | 4.2% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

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

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1138 |
| Atomaton Runner | `api graphql` | 343 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 188 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 160 |
| Atomaton Runner | `run list` | 98 |
| Atomaton Runner | `pr view` | 56 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 29 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 26 |
| Atomaton Runner | `api repos/:repo/pulls` | 21 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/merges` | 17 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 16 |
| Atomaton Runner | `label create` | 16 |
| Atomaton Runner | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...c680a5d67a0622dc9f8423def964c455c8f68e7f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-100` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-87` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 304 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 86 |
| Atomaton Patrol | `api graphql` | 76 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 63 |
| Atomaton Patrol | `api rate_limit` | 18 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 12 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 156 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 27 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 1 |
| **Atomaton Check** | (all) | 63 |
| Atomaton Check | `api graphql` | 24 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton Check | `api repos/:repo/issues/:n` | 11 |
| Atomaton Check | `issue edit` | 2 |
| Atomaton Check | `label create` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-81` | 1 |
| Atomaton Check | `issue comment` | 1 |
| **Atomaton Run Watch** | (all) | 50 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Run Watch | `api graphql` | 4 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| **Atomaton Manual Comment** | (all) | 32 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1745 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 08:00 | 7 | 38 | Atomaton PR Closed: 14, Atomaton Manual Comment: 5, Atomaton Run Watch: 17, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-23 09:00 | 10 | 675 | Atomaton Patrol: 249, Atomaton Manual Comment: 16, Atomaton Validate PR: 95, Atomaton Run Watch: 25, Atomaton Check: 2, Atomaton Runner: 286, Atomaton New Release: 2 |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 17 | 1109 | Atomaton Patrol: 168, Atomaton Manual Comment: 16, Atomaton Validate PR: 97, Atomaton Run Watch: 25, Atomaton Runner: 739, Atomaton Check: 62, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51336325460#1** |  |  | 25 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51336325460 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51336325460 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51336385747#1** |  |  | 25 | 4 |
| 51336385747 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51336385747 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51336385747 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51336912972#1** |  |  | 125 | 38 |
| 51336912972 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51336912972 | Atomaton Runner / run | `run list` | 12 |  |
| 51336912972 | Atomaton Runner / run | `pr view` | 11 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 5 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51336912972 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51336912972 | Atomaton Runner / run | `label create` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51336912972 | Atomaton Runner / run | `pr list` | 1 |  |
| **51339447819#1** |  |  | 131 | 28 |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 11 |  |
| 51339447819 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 42 |  |
| 51339447819 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51339447819 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51339447819 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51339447819 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51339447819 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 1 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51339447819 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51339447819 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51339447819 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51340250140#1** |  |  | 2 |  |
| 51340250140 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51340250140 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51340799574#1** |  |  | 16 |  |
| 51340799574 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51340864132#1** |  |  | 25 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51340864132 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51340864132 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51340926352#1** |  |  | 25 | 4 |
| 51340926352 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51340926352 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51340926352 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51341125331#1** |  |  | 128 | 51 |
| 51341125331 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51341125331 | Atomaton Runner / run | `pr view` | 12 |  |
| 51341125331 | Atomaton Runner / run | `run list` | 12 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 6 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |  |
| 51341125331 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51341125331 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51341125331 | Atomaton Runner / run | `label create` | 1 |  |
| 51341125331 | Atomaton Runner / run | `pr list` | 1 |  |
| **51341621460#1** |  |  | 104 | 33 |
| 51341621460 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51341621460 | Atomaton Runner / run | `run list` | 8 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51341621460 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-87` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51341621460 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51341621460 | Atomaton Runner / run | `label create` | 1 |  |
| 51341621460 | Atomaton Runner / run | `pr list` | 1 |  |
| **51342625805#1** |  |  | 60 |  |
| 51342625805 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51342625805 | Atomaton Check / launch-gate | `api graphql` | 24 |  |
| 51342625805 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51342625805 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 11 |  |
| 51342625805 | Atomaton Check / launch-gate | `issue edit` | 2 |  |
| 51342625805 | Atomaton Check / launch-gate | `label create` | 2 |  |
| 51342625805 | Atomaton Check / launch-gate | `workflow run` | 2 |  |
| 51342625805 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-81` | 1 |  |
| 51342625805 | Atomaton Check / launch-gate | `issue comment` | 1 |  |
| **51342166678#1** |  |  | 162 | 33 |
| 51342166678 | Atomaton Runner / run | `api graphql` | 78 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 39 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51342166678 | Atomaton Runner / run | `run list` | 12 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51342166678 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51342166678 | Atomaton Runner / run | `label create` | 2 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51342166678 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51342166678 | Atomaton Runner / run | `pr list` | 1 |  |
| **51343681382#1** |  |  | 37 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51343681382 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51343681382 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51343681382 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51343063735#1** |  |  | 100 | 31 |
| 51343063735 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51343063735 | Atomaton Runner / run | `run list` | 8 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51343063735 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51343063735 | Atomaton Runner / run | `label create` | 2 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-100` | 1 |  |
| 51343063735 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51343063735 | Atomaton Runner / run | `pr list` | 1 |  |
| **51343820589#1** |  |  | 1 |  |
| 51343820589 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51344088440#1** |  |  | 35 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51344088440 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51344088440 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51344088440 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/commits/6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b/check-runs` | 1 |  |
| 51344088440 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51344088440 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51344088440 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51343009926#1** |  |  | 100 | 58 |
| 51343009926 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51343009926 | Atomaton Runner / run | `run list` | 8 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51343009926 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51343009926 | Atomaton Runner / run | `label create` | 2 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51343009926 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |  |
| 51343009926 | Atomaton Runner / run | `pr list` | 1 |  |
| **51344283920#1** |  |  | 1 |  |
| 51344283920 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51344141054#1** |  |  | 145 | 61 |
| 51344141054 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51344141054 | Atomaton Runner / run | `run list` | 12 |  |
| 51344141054 | Atomaton Runner / run | `pr view` | 11 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 5 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344141054 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...c680a5d67a0622dc9f8423def964c455c8f68e7f` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51344141054 | Atomaton Runner / run | `label create` | 2 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51344141054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51344141054 | Atomaton Runner / run | `pr list` | 1 |  |
| 51344141054 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51345006735#1** |  |  | 37 | 35 |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 30 |  |
| 51345006735 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51345006735 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |

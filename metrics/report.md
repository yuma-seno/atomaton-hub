# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 554 | 2.3% | 67 | 1,119 | 8 | 9.3 |
| Last 30 days | 710 | 5.5% | 61 | 1,119 | 8 | 8.4 |
| Last year | 710 | 5.5% | 61 | 1,119 | 8 | 8.4 |
| All time | 710 | 5.5% | 61 | 1,119 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 671 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

138 sessions.

**Ran to an end without a report:** 41 of 137 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**158,140,928 tokens** over 240 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 238 of 240 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 532,072 | 1,188,998 | 2,430,040 | 4,894,851 | 158,140,928 |
| messages per session | 94 | 128 | 180 | 202 | 12,128 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 41.3% |
| `reviewer` | 54 | 39.1% |
| `atomaton` | 22 | 15.9% |
| `designer` | 3 | 2.2% |
| `architect` | 2 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 1,149 | 20 | 0 | 1.7% |
| `bash` | 993 | 46 | 22 | 4.6% |
| `grep` | 389 | 16 | 0 | 4.1% |
| `load_skill` | 258 | 2 | 0 | 0.8% |
| `check_merge_readiness` | 165 | 0 | 1 | 0% |
| `get_issue_comments` | 130 | 0 | 1 | 0% |
| `commit_and_push` | 127 | 0 | 0 | 0% |
| `fetch` | 113 | 3 | 0 | 2.7% |
| `get_pr` | 112 | 0 | 0 | 0% |
| `get_pr_diff` | 108 | 0 | 0 | 0% |
| `get_job_log` | 100 | 0 | 0 | 0% |
| `update_pr` | 76 | 3 | 0 | 3.9% |
| `write` | 73 | 1 | 0 | 1.4% |
| `get_issue` | 72 | 4 | 0 | 5.6% |
| `get_workflow_run` | 63 | 1 | 1 | 1.6% |
| `create_pr` | 55 | 2 | 0 | 3.6% |
| `edit` | 51 | 0 | 0 | 0% |
| `glob` | 47 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 47 | 0 | 0 | 0% |
| `merge_base_into_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `get_branch` | 39 | 2 | 0 | 5.1% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `list` | 32 | 1 | 0 | 3.1% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `search_issues` | 23 | 1 | 0 | 4.3% |
| `publish_draft` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 21 | 0 | 0 | 0% |
| `search_public_issues` | 20 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 550 | 55.4% |
| `edit` | 234 | 23.6% |
| `open` | 137 | 13.8% |
| `verify` | 49 | 4.9% |
| `search` | 23 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 109 | 42.2% |
| `testing` | 78 | 30.2% |
| `object-design` | 50 | 19.4% |
| `invariant-shape` | 10 | 3.9% |
| `screenshot` | 7 | 2.7% |
| `environment` | 2 | 0.8% |
| `visual-design` | 2 | 0.8% |

## Last 30 days

212 sessions.

**Ran to an end without a report:** 53 of 203 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**176,369,049 tokens** over 298 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 295 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,100,488 | 2,430,040 | 4,894,851 | 176,369,049 |
| messages per session | 78 | 129 | 160 | 202 | 15,612 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 83 | 39.2% |
| `reviewer` | 83 | 39.2% |
| `atomaton` | 33 | 15.6% |
| `designer` | 9 | 4.2% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,550 | 74 | 38 | 4.8% |
| `read` | 1,383 | 42 | 0 | 3% |
| `grep` | 438 | 18 | 1 | 4.1% |
| `load_skill` | 281 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 199 | 0 | 1 | 0% |
| `commit_and_push` | 162 | 0 | 2 | 0% |
| `get_issue_comments` | 146 | 1 | 1 | 0.7% |
| `fetch` | 137 | 4 | 0 | 2.9% |
| `get_pr` | 124 | 1 | 1 | 0.8% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `create_pr` | 102 | 15 | 0 | 14.7% |
| `get_job_log` | 100 | 0 | 0 | 0% |
| `write` | 99 | 1 | 0 | 1% |
| `get_issue` | 88 | 8 | 0 | 9.1% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `get_workflow_run` | 63 | 1 | 1 | 1.6% |
| `merge_pr` | 63 | 0 | 0 | 0% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 54 | 10 | 0 | 18.5% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `list` | 42 | 1 | 0 | 2.4% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `search_issues` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_public_issues` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 890 | 57.4% |
| `edit` | 385 | 24.8% |
| `open` | 169 | 10.9% |
| `verify` | 66 | 4.3% |
| `search` | 40 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 41.3% |
| `testing` | 78 | 27.8% |
| `object-design` | 50 | 17.8% |
| `screenshot` | 20 | 7.1% |
| `invariant-shape` | 11 | 3.9% |
| `visual-design` | 3 | 1.1% |
| `environment` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.4% |

## Last year

212 sessions.

**Ran to an end without a report:** 53 of 203 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**176,369,049 tokens** over 298 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 295 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,100,488 | 2,430,040 | 4,894,851 | 176,369,049 |
| messages per session | 78 | 129 | 160 | 202 | 15,612 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 83 | 39.2% |
| `reviewer` | 83 | 39.2% |
| `atomaton` | 33 | 15.6% |
| `designer` | 9 | 4.2% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,550 | 74 | 38 | 4.8% |
| `read` | 1,383 | 42 | 0 | 3% |
| `grep` | 438 | 18 | 1 | 4.1% |
| `load_skill` | 281 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 199 | 0 | 1 | 0% |
| `commit_and_push` | 162 | 0 | 2 | 0% |
| `get_issue_comments` | 146 | 1 | 1 | 0.7% |
| `fetch` | 137 | 4 | 0 | 2.9% |
| `get_pr` | 124 | 1 | 1 | 0.8% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `create_pr` | 102 | 15 | 0 | 14.7% |
| `get_job_log` | 100 | 0 | 0 | 0% |
| `write` | 99 | 1 | 0 | 1% |
| `get_issue` | 88 | 8 | 0 | 9.1% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `get_workflow_run` | 63 | 1 | 1 | 1.6% |
| `merge_pr` | 63 | 0 | 0 | 0% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 54 | 10 | 0 | 18.5% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `list` | 42 | 1 | 0 | 2.4% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `search_issues` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_public_issues` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 890 | 57.4% |
| `edit` | 385 | 24.8% |
| `open` | 169 | 10.9% |
| `verify` | 66 | 4.3% |
| `search` | 40 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 41.3% |
| `testing` | 78 | 27.8% |
| `object-design` | 50 | 17.8% |
| `screenshot` | 20 | 7.1% |
| `invariant-shape` | 11 | 3.9% |
| `visual-design` | 3 | 1.1% |
| `environment` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.4% |

## All time

216 sessions.

**Ran to an end without a report:** 53 of 203 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**176,369,049 tokens** over 298 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 295 of 298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,100,488 | 2,430,040 | 4,894,851 | 176,369,049 |
| messages per session | 74 | 129 | 160 | 202 | 15,634 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 87 | 40.3% |
| `reviewer` | 83 | 38.4% |
| `atomaton` | 33 | 15.3% |
| `designer` | 9 | 4.2% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,550 | 74 | 38 | 4.8% |
| `read` | 1,383 | 42 | 0 | 3% |
| `grep` | 438 | 18 | 1 | 4.1% |
| `load_skill` | 281 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 199 | 0 | 1 | 0% |
| `commit_and_push` | 162 | 0 | 2 | 0% |
| `get_issue_comments` | 146 | 1 | 1 | 0.7% |
| `fetch` | 137 | 4 | 0 | 2.9% |
| `get_pr` | 124 | 1 | 1 | 0.8% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `create_pr` | 102 | 15 | 0 | 14.7% |
| `get_job_log` | 100 | 0 | 0 | 0% |
| `write` | 99 | 1 | 0 | 1% |
| `get_issue` | 88 | 8 | 0 | 9.1% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `get_workflow_run` | 63 | 1 | 1 | 1.6% |
| `merge_pr` | 63 | 0 | 0 | 0% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 54 | 10 | 0 | 18.5% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `publish_draft` | 49 | 0 | 0 | 0% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `list` | 42 | 1 | 0 | 2.4% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `search_issues` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_public_issues` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 890 | 57.4% |
| `edit` | 385 | 24.8% |
| `open` | 169 | 10.9% |
| `verify` | 66 | 4.3% |
| `search` | 40 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 116 | 41.3% |
| `testing` | 78 | 27.8% |
| `object-design` | 50 | 17.8% |
| `screenshot` | 20 | 7.1% |
| `invariant-shape` | 11 | 3.9% |
| `visual-design` | 3 | 1.1% |
| `environment` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.4% |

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
| `atomaton-github-mcp/check_merge_readiness` | 56 | 527 | 9.4 | `pr view` 69, `api graphql` 63, `api repos/:repo/actions/runs` 56, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 56, `api repos/:repo/issues/:n/comments` 56, `api repos/:repo/pulls/:n/files` 56, `api repos/:repo/rules/branches/main` 49, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 16 | 374 | 23.4 | `api repos/:repo/issues/:n/comments` 87, `api graphql` 67, `api repos/:repo/issues/:n` 26, `workflow run` 25, `pr view` 21, `api repos/:repo/actions/runs` 15, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 15, `api repos/:repo/pulls/:n/files` 15, `api repos/:repo/rules/branches/main` 13, `api repos/:repo/pulls` 12, `pr merge` 12, `workflow view` 10, `api repos/:repo/collaborators/yuma-seno/permission` 9, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-189` 1 |
| `atomaton-github-mcp/create_pr` | 18 | 233 | 12.9 | `api repos/:repo/issues/:n/comments` 55, `api graphql` 20, `api repos/:repo/issues/:n` 19, `api repos/:repo/issues/comments/:n` 19, `api repos/:repo/collaborators` 18, `api repos/:repo/pulls/:n/files` 18, `issue comment` 18, `pr create` 18, `run list` 18, `workflow run` 18, `api repos/:repo/actions/runs/:n/jobs` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 14 | 202 | 14.4 | `api graphql` 80, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 32, `issue comment` 16, `issue view` 14, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1 |
| `atomaton-github-mcp/commit_and_push` | 38 | 170 | 4.5 | `pr list` 38, `api graphql` 20, `api repos/:repo/issues/:n/comments` 20, `api repos/:repo/pulls/:n/files` 20, `run list` 20, `workflow run` 20, `api repos/:repo/actions/runs/:n/jobs` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/update_pr` | 22 | 105 | 4.8 | `api repos/:repo/collaborators` 21, `api repos/:repo/issues/:n` 21, `api repos/:repo/issues/:n/comments` 21, `pr edit` 21, `pr view` 21 |
| `atomaton-github-mcp/get_issue_comments` | 25 | 101 | 4.0 | `api graphql` 76, `issue view` 25 |
| `atomaton-github-mcp/merge_base_into_branch` | 13 | 79 | 6.1 | `pr list` 12, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/pulls/:n/files` 11, `pr view` 11, `run list` 11, `workflow run` 11, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 3 |
| `atomaton-github-mcp/get_issue` | 15 | 62 | 4.1 | `api graphql` 47, `issue view` 15 |
| `atomaton-search-mcp/search_issues` | 8 | 47 | 5.9 | `api repos/:repo/issues/:n/comments` 36, `api repos/:repo/issues` 10, `api rate_limit` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_workflow_run` | 18 | 36 | 2.0 | `api repos/:repo/actions/runs/:n` 18, `api repos/:repo/actions/runs/:n/jobs` 18 |
| `atomaton-github-mcp/get_pr_diff` | 30 | 30 | 1.0 | `api repos/:repo/pulls/:n` 30 |
| `atomaton-github-mcp/create_root_issue` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 6, `api repos/:repo/issues/:n` 4, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `issue comment` 1 |
| `atomaton-github-mcp/get_job_log` | 28 | 28 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 28 |
| `atomaton-github-public-mcp/search_public_issues` | 14 | 28 | 2.0 | `api rate_limit` 14, `api search/issues` 14 |
| `atomaton-github-mcp/get_pr` | 26 | 26 | 1.0 | `pr view` 26 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 16 | 16 | 1.0 | `pr view` 16 |
| `atomaton-github-public-mcp/read_public_thread` | 6 | 14 | 2.3 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 5 | 5 | 1.0 | `api repos/:repo/actions/runs` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1 |
| `atomaton-github-mcp/get_check_runs` | 4 | 4 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 595 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 436 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 134 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 69 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 25 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 23 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 18 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 15 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 14 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 5 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1911 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 384 |
| Atomaton Runner | `run list` | 239 |
| Atomaton Runner | `api graphql` | 231 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 217 |
| Atomaton Runner | `pr view` | 84 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 68 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 61 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 49 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api rate_limit` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 31 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 30 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 28 |
| Atomaton Runner | `workflow run` | 27 |
| Atomaton Runner | `pr list` | 20 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/before-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/before-mobile.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/rows-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/rows-mobile.png` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `api search/issues` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `workflow view` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl4/desktop-rest.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl4/desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl4/mobile-rest.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl4/mobile.png` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-189` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-179` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-189` | 1 |
| **Atomaton Validate PR** | (all) | 403 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Validate PR | `pr view` | 44 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 29 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 26 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `release download` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Validate PR | `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` | 15 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `workflow run` | 14 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `issue list` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` | 1 |
| Atomaton Validate PR | `run view` | 1 |
| **Atomaton Patrol** | (all) | 266 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 132 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Patrol | `api graphql` | 26 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Manual Comment** | (all) | 150 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Manual Comment | `api graphql` | 22 |
| Atomaton Manual Comment | `run list` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/before-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/before-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/rows-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v3/rows-mobile.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 98 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 16 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` | 1 |
| Atomaton Entry | `api repos/:repo/issues` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Check** | (all) | 63 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Check | `pr view` | 9 |
| Atomaton Check | `run list` | 9 |
| Atomaton Check | `workflow run` | 9 |
| Atomaton Check | `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 39 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Sub-Issue Closed | `api graphql` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 2953 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 63 | 2933 | 618 | Atomaton Validate PR: 346, Atomaton Check: 62, Atomaton Runner: 1935, Atomaton Deploy: 4, Atomaton Patrol: 253, Atomaton Entry: 1, Atomaton Manual Comment: 281, Atomaton PR Closed: 28, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 112 | 5245 | 1166 | Atomaton Validate PR: 766, Atomaton Manual Comment: 461, Atomaton Deploy: 3, Atomaton Runner: 3191, Atomaton Check: 111, Atomaton Patrol: 398, Atomaton Entry: 291, Atomaton New Release: 2, Atomaton Merge Queue: 22 |
| 2026-12-26 17:00 | 108 | 4822 | 1023 | Atomaton Validate PR: 592, Atomaton Merge Queue: 210, Atomaton Check: 109, Atomaton Deploy: 5, Atomaton Runner: 2804, Atomaton Patrol: 582, Atomaton Sub-Issue Closed: 54, Atomaton Manual Comment: 334, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 19, Atomaton Entry: 101 |
| 2026-12-26 18:00 | 32 | 1499 | 285 | Atomaton Validate PR: 176, Atomaton Patrol: 266, Atomaton Check: 26, Atomaton Runner: 967, Atomaton Deploy: 2, Atomaton Manual Comment: 3, Atomaton Sub-Issue Closed: 39, Atomaton Update: 18, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4433 / 5000 | 4810 / 5000 | 22 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |
| 2026-12-26 16:00 | 4102 / 5000 | 4647 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 17:00 | 3823 / 5000 | 4534 / 5000 | 30 / 30 | 10 / 10 | 4753 / 5000 | 4874 / 5000 |
| 2026-12-26 18:00 | 3883 / 5000 | 4647 / 5000 | 27 / 30 | 10 / 10 | 4980 / 5000 | 4970 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51987729815#1** |  |  | 2 | 0 |  |  |
| 51987729815 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51987729815 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51987857657#1** |  |  | 8 | 1 |  |  |
| 51987857657 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 2 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51987857657 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51987917815#1** |  |  | 7 | 1 |  |  |
| 51987917815 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 2 |  |  |  |
| 51987917815 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51987917815 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51987917815 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51987917815 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51987917815 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51987958746#1** |  |  | 7 | 0 |  |  |
| 51987958746 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51987958746 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51987958746 | Atomaton Check / signal-validation | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 1 |  |  |  |
| 51987958746 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51987958746 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51987958746 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51987958746 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51988102020#1** |  |  | 16 | 4 |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 3 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51988102020 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51987351855#1** |  |  | 126 | 29 | -1097 | 16 |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51987351855 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51987351855 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51987351855 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 3 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51987351855 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` | 1 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51987351855 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51987351855 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51988177813#1** |  |  | 13 | 3 |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 2 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51988177813 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51988442374#1** |  |  | 1 | 0 |  |  |
| 51988442374 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51988143481#1** |  |  | 126 | 26 | 39 | 18 |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51988143481 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51988143481 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` | 7 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` | 4 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51988143481 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-189` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51988143481 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51988452856#1** |  |  | 85 | 21 | 25 | 11 |
| 51988452856 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51988452856 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51988452856 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51988880853#1** |  |  | 3 | 0 |  |  |
| 51988880853 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51988880853 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51988880853 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51988884612#1** |  |  | 39 | 8 |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51988884612 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51989913224#1** |  |  | 18 | 0 |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51989913224 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51989913224 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51989913224 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `api repos/:repo/statuses/6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51989913224 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51989948548#1** |  |  | 0 | 0 |  |  |
| **51989958383#1** |  |  | 18 | 1 |  |  |
| 51989958383 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51989958383 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 2 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51989958383 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51990141295#1** |  |  | 7 | 0 |  |  |
| 51990141295 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51990141295 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51990353076#1** |  |  | 33 | 6 |  |  |
| 51990353076 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51990353076 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 2 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `run view` | 1 |  |  |  |
| 51990353076 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51990532217#1** |  |  | 44 | 0 | 47 | 3 |
| 51990532217 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51990532217 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 33 |  |  |  |
| 51990532217 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51990532217 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51990532217 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51990532217 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51990623702#1** |  |  | 14 | 1 |  |  |
| 51990623702 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d31a5a3efc4f223f7174ea5e90ee525e4334cef/check-runs` | 2 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...6d31a5a3efc4f223f7174ea5e90ee525e4334cef` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51990623702 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51990725054#1** |  |  | 14 | 1 |  |  |
| 51990725054 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` | 2 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `api repos/:repo/compare/f1831a597cf8f58834459bb90dec66a6ac48d593...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51990725054 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

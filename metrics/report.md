# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 381 | 3.4% | 67 | 551 | 8 | 8.8 |
| Last 30 days | 533 | 7.3% | 56 | 551 | 8 | 7.8 |
| Last year | 533 | 7.3% | 56 | 551 | 8 | 7.8 |
| All time | 533 | 7.3% | 56 | 551 | 8 | 7.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 494 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

108 sessions.

**Ran to an end without a report:** 32 of 107 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**123,574,951 tokens** over 185 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 183 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,100,488 | 2,884,366 | 4,894,851 | 123,574,951 |
| messages per session | 88 | 128 | 180 | 202 | 9,091 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 43 | 39.8% |
| `engineer` | 42 | 38.9% |
| `atomaton` | 19 | 17.6% |
| `architect` | 2 | 1.9% |
| `designer` | 2 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 895 | 20 | 0 | 2.2% |
| `bash` | 674 | 31 | 11 | 4.6% |
| `grep` | 306 | 16 | 0 | 5.2% |
| `load_skill` | 187 | 2 | 0 | 1.1% |
| `check_merge_readiness` | 115 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 0 | 0 | 0% |
| `get_pr` | 93 | 0 | 0 | 0% |
| `commit_and_push` | 90 | 0 | 0 | 0% |
| `get_pr_diff` | 85 | 0 | 0 | 0% |
| `fetch` | 75 | 2 | 0 | 2.7% |
| `get_job_log` | 73 | 0 | 0 | 0% |
| `get_issue` | 67 | 4 | 0 | 6% |
| `update_pr` | 57 | 1 | 0 | 1.8% |
| `write` | 54 | 1 | 0 | 1.9% |
| `get_workflow_run` | 47 | 1 | 1 | 2.1% |
| `edit` | 45 | 0 | 0 | 0% |
| `glob` | 43 | 2 | 0 | 4.7% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `create_pr` | 38 | 2 | 0 | 5.3% |
| `get_branch` | 34 | 2 | 0 | 5.9% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `list` | 29 | 1 | 0 | 3.4% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 0 | 0 | 0% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `publish_draft` | 15 | 0 | 0 | 0% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `get_pr_reviews` | 14 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_code` | 7 | 1 | 0 | 14.3% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `sync_branch` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 353 | 52.4% |
| `edit` | 146 | 21.7% |
| `open` | 121 | 18% |
| `verify` | 37 | 5.5% |
| `search` | 17 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 84 | 44.9% |
| `testing` | 56 | 29.9% |
| `object-design` | 32 | 17.1% |
| `invariant-shape` | 7 | 3.7% |
| `screenshot` | 4 | 2.1% |
| `environment` | 2 | 1.1% |
| `visual-design` | 2 | 1.1% |

## Last 30 days

179 sessions.

**Ran to an end without a report:** 43 of 170 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**141,617,303 tokens** over 241 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 238 of 241 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,069,460 | 2,361,037 | 4,894,851 | 141,617,303 |
| messages per session | 69 | 129 | 180 | 202 | 12,539 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 71 | 39.7% |
| `engineer` | 68 | 38% |
| `atomaton` | 28 | 15.6% |
| `designer` | 8 | 4.5% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,231 | 59 | 27 | 4.8% |
| `read` | 1,126 | 42 | 0 | 3.7% |
| `grep` | 355 | 18 | 1 | 5.1% |
| `load_skill` | 210 | 2 | 1 | 1% |
| `check_merge_readiness` | 148 | 0 | 1 | 0% |
| `get_issue_comments` | 131 | 1 | 0 | 0.8% |
| `commit_and_push` | 124 | 0 | 2 | 0% |
| `get_pr` | 105 | 1 | 1 | 1% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 84 | 15 | 0 | 17.9% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 73 | 0 | 0 | 0% |
| `update_pr` | 58 | 1 | 0 | 1.7% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 47 | 1 | 1 | 2.1% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `request_close_issue` | 46 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `get_pr_reviews` | 14 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 693 | 56.3% |
| `edit` | 297 | 24.1% |
| `open` | 153 | 12.4% |
| `verify` | 54 | 4.4% |
| `search` | 34 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 43.3% |
| `testing` | 56 | 26.7% |
| `object-design` | 32 | 15.2% |
| `screenshot` | 17 | 8.1% |
| `invariant-shape` | 8 | 3.8% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

179 sessions.

**Ran to an end without a report:** 43 of 170 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**141,617,303 tokens** over 241 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 238 of 241 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,069,460 | 2,361,037 | 4,894,851 | 141,617,303 |
| messages per session | 69 | 129 | 180 | 202 | 12,539 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 71 | 39.7% |
| `engineer` | 68 | 38% |
| `atomaton` | 28 | 15.6% |
| `designer` | 8 | 4.5% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,231 | 59 | 27 | 4.8% |
| `read` | 1,126 | 42 | 0 | 3.7% |
| `grep` | 355 | 18 | 1 | 5.1% |
| `load_skill` | 210 | 2 | 1 | 1% |
| `check_merge_readiness` | 148 | 0 | 1 | 0% |
| `get_issue_comments` | 131 | 1 | 0 | 0.8% |
| `commit_and_push` | 124 | 0 | 2 | 0% |
| `get_pr` | 105 | 1 | 1 | 1% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 84 | 15 | 0 | 17.9% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 73 | 0 | 0 | 0% |
| `update_pr` | 58 | 1 | 0 | 1.7% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 47 | 1 | 1 | 2.1% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `request_close_issue` | 46 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `get_pr_reviews` | 14 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 693 | 56.3% |
| `edit` | 297 | 24.1% |
| `open` | 153 | 12.4% |
| `verify` | 54 | 4.4% |
| `search` | 34 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 43.3% |
| `testing` | 56 | 26.7% |
| `object-design` | 32 | 15.2% |
| `screenshot` | 17 | 8.1% |
| `invariant-shape` | 8 | 3.8% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

183 sessions.

**Ran to an end without a report:** 43 of 170 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**141,617,303 tokens** over 241 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 238 of 241 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,069,460 | 2,361,037 | 4,894,851 | 141,617,303 |
| messages per session | 66 | 129 | 180 | 202 | 12,561 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 39.3% |
| `reviewer` | 71 | 38.8% |
| `atomaton` | 28 | 15.3% |
| `designer` | 8 | 4.4% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,231 | 59 | 27 | 4.8% |
| `read` | 1,126 | 42 | 0 | 3.7% |
| `grep` | 355 | 18 | 1 | 5.1% |
| `load_skill` | 210 | 2 | 1 | 1% |
| `check_merge_readiness` | 148 | 0 | 1 | 0% |
| `get_issue_comments` | 131 | 1 | 0 | 0.8% |
| `commit_and_push` | 124 | 0 | 2 | 0% |
| `get_pr` | 105 | 1 | 1 | 1% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 84 | 15 | 0 | 17.9% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 73 | 0 | 0 | 0% |
| `update_pr` | 58 | 1 | 0 | 1.7% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 47 | 1 | 1 | 2.1% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `request_close_issue` | 46 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `get_pr_reviews` | 14 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 693 | 56.3% |
| `edit` | 297 | 24.1% |
| `open` | 153 | 12.4% |
| `verify` | 54 | 4.4% |
| `search` | 34 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 43.3% |
| `testing` | 56 | 26.7% |
| `object-design` | 32 | 15.2% |
| `screenshot` | 17 | 8.1% |
| `invariant-shape` | 8 | 3.8% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 1% |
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
| `atomaton-github-mcp/check_merge_readiness` | 18 | 182 | 10.1 | `pr view` 29, `api graphql` 25, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/issues/:n/comments` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/rules/branches/main` 11, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 5 | 154 | 30.8 | `api graphql` 36, `api repos/:repo/issues/:n/comments` 35, `api repos/:repo/issues/:n` 12, `pr view` 11, `workflow run` 8, `api repos/:repo/actions/runs` 5, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/pulls` 5, `api repos/:repo/pulls/:n/files` 5, `pr merge` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/rules/branches/main` 3, `workflow view` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-169` 1 |
| `atomaton-github-mcp/request_close_issue` | 5 | 124 | 24.8 | `api graphql` 59, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 12, `issue comment` 7, `issue view` 5, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/create_pr` | 7 | 94 | 13.4 | `api repos/:repo/issues/:n/comments` 22, `api graphql` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/comments/:n` 8, `api repos/:repo/collaborators` 7, `api repos/:repo/pulls/:n/files` 7, `issue comment` 7, `pr create` 7, `run list` 7, `workflow run` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/commit_and_push` | 14 | 68 | 4.9 | `pr list` 14, `api graphql` 9, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `run list` 8, `workflow run` 8, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 13 | 57 | 4.4 | `api graphql` 44, `issue view` 13 |
| `atomaton-github-mcp/update_pr` | 10 | 50 | 5.0 | `api repos/:repo/collaborators` 10, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/:n/comments` 10, `pr edit` 10, `pr view` 10 |
| `atomaton-github-mcp/get_issue` | 9 | 39 | 4.3 | `api graphql` 30, `issue view` 9 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 2 | 22 | 11.0 | `api repos/:repo/issues/:n/comments` 17, `api repos/:repo/issues` 4, `api rate_limit` 1 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 15 | 15.0 | `api repos/:repo/issues/:n/comments` 5, `api graphql` 3, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_workflow_run` | 6 | 12 | 2.0 | `api repos/:repo/actions/runs/:n` 6, `api repos/:repo/actions/runs/:n/jobs` 6 |
| `atomaton-github-mcp/get_pr_diff` | 11 | 11 | 1.0 | `api repos/:repo/pulls/:n` 11 |
| `atomaton-github-mcp/get_pr` | 10 | 10 | 1.0 | `pr view` 10 |
| `atomaton-github-mcp/get_job_log` | 9 | 9 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 9 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 4 | 4 | 1.0 | `pr view` 4 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 363 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 208 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 54 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 32 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 18 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 11 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 9 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 5 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 835 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 187 |
| Atomaton Runner | `run list` | 98 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 95 |
| Atomaton Runner | `api graphql` | 88 |
| Atomaton Runner | `pr view` | 46 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 25 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 22 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 21 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 13 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 6 |
| Atomaton Runner | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 236 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 40 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `pr view` | 25 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 6 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/a9229e125d64f3c53e8e8ee9cd3ee65830660c5a...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 169 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 60 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 37 |
| Atomaton Patrol | `api graphql` | 23 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Manual Comment** | (all) | 136 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Manual Comment | `run list` | 28 |
| Atomaton Manual Comment | `api graphql` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 18 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 12 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 36 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 5 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Check | `pr view` | 5 |
| Atomaton Check | `run list` | 5 |
| Atomaton Check | `workflow run` | 5 |
| Atomaton Check | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 1421 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 10:00 | 7 | 300 | 175 | Atomaton Patrol: 69, Atomaton Sub-Issue Closed: 224, Atomaton Manual Comment: 5, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 12 | 333 | 45 | Atomaton Validate PR: 85, Atomaton Check: 7, Atomaton Runner: 149, Atomaton Deploy: 1, Atomaton Patrol: 63, Atomaton Entry: 1, Atomaton Manual Comment: 20, Atomaton PR Closed: 7 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 10:00 | 4968 / 5000 | 4985 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4662 / 5000 | 4889 / 5000 | 30 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51963456515#1** |  |  | 8 | 1 |  |  |
| 51963456515 | Atomaton Validate PR / validate | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 2 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51963456515 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51963542945#1** |  |  | 8 | 0 |  |  |
| 51963542945 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51963542945 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51963542945 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51963599204#1** |  |  | 7 | 1 |  |  |
| 51963599204 | Atomaton Validate PR / validate | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 2 |  |  |  |
| 51963599204 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51963599204 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51963599204 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51963599204 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51963599204 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51962295393#1** |  |  | 149 | 31 | 37 | 19 |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 43 |  |  |  |
| 51962295393 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51962295393 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51962295393 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 3 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51962295393 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51963719630#1** |  |  | 19 | 4 |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 2 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51963719630 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51963643252#1** |  |  | 142 | 33 | 29 | 9 |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51963643252 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51963643252 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 6 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` | 4 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51963643252 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51964656796#1** |  |  | 8 | 1 |  |  |
| 51964656796 | Atomaton Validate PR / validate | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 2 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51964656796 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51964760774#1** |  |  | 7 | 0 |  |  |
| 51964760774 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51964760774 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51964760774 | Atomaton Check / signal-validation | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 1 |  |  |  |
| 51964760774 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51964760774 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51964760774 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51964760774 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51964306850#1** |  |  | 133 | 32 | 29 | 13 |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51964306850 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51964306850 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 3 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51964306850 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51964945565#1** |  |  | 18 | 4 |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 2 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51964945565 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51964999221#1** |  |  | 18 | 3 |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 2 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51964999221 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51965113097#1** |  |  | 1 | 0 |  |  |
| 51965113097 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51964781504#1** |  |  | 149 | 28 | 49 | 18 |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51964781504 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51964781504 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 7 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` | 4 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51964781504 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51964781504 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51965414915#1** |  |  | 63 | 0 | 61 | 7 |
| 51965414915 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51965414915 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 47 |  |  |  |
| 51965414915 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51965414915 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51965414915 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51965414915 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51965414915 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51966117528#1** |  |  | 1 | 0 |  |  |
| 51966117528 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51966132428#1** |  |  | 10 | 2 |  |  |
| 51966132428 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51966132428 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51966132428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51966132428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51966132428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51965959281#1** |  |  | 14 | 1 |  |  |
| 51965959281 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 2 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `api repos/:repo/compare/a9229e125d64f3c53e8e8ee9cd3ee65830660c5a...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51965959281 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51966332541#1** |  |  | 10 | 2 |  |  |
| 51966332541 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51966332541 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51966332541 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51966332541 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51966332541 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51966668920#1** |  |  | 35 | 5 |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 2 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/statuses` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/compare/a9229e125d64f3c53e8e8ee9cd3ee65830660c5a...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api rate_limit` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/statuses` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51966668920 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51967035685#1** |  |  | 7 | 0 |  |  |
| 51967035685 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51967035685 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |

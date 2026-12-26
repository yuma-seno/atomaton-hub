# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 408 | 3.2% | 67 | 551 | 8 | 9.0 |
| Last 30 days | 561 | 7% | 58 | 551 | 8 | 8.0 |
| Last year | 561 | 7% | 58 | 551 | 8 | 8.0 |
| All time | 561 | 7% | 58 | 551 | 8 | 8.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 522 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

114 sessions.

**Ran to an end without a report:** 34 of 113 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**132,094,293 tokens** over 196 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 194 of 196 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,177,801 | 2,884,366 | 4,894,851 | 132,094,293 |
| messages per session | 91 | 126 | 180 | 202 | 9,696 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 45 | 39.5% |
| `reviewer` | 45 | 39.5% |
| `atomaton` | 20 | 17.5% |
| `architect` | 2 | 1.8% |
| `designer` | 2 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 939 | 20 | 0 | 2.1% |
| `bash` | 760 | 36 | 16 | 4.7% |
| `grep` | 321 | 16 | 0 | 5% |
| `load_skill` | 202 | 2 | 0 | 1% |
| `check_merge_readiness` | 122 | 0 | 1 | 0% |
| `get_issue_comments` | 119 | 0 | 1 | 0% |
| `commit_and_push` | 100 | 0 | 0 | 0% |
| `get_pr` | 98 | 0 | 0 | 0% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `fetch` | 77 | 3 | 0 | 3.9% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `get_issue` | 69 | 4 | 0 | 5.8% |
| `write` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 61 | 1 | 0 | 1.6% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `edit` | 46 | 0 | 0 | 0% |
| `glob` | 44 | 2 | 0 | 4.5% |
| `create_pr` | 43 | 2 | 0 | 4.7% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `get_branch` | 34 | 2 | 0 | 5.9% |
| `merge_base_into_branch` | 33 | 1 | 0 | 3% |
| `list` | 29 | 1 | 0 | 3.4% |
| `request_close_issue` | 29 | 1 | 0 | 3.4% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 0 | 0 | 0% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `get_pr_reviews` | 17 | 0 | 0 | 0% |
| `publish_draft` | 17 | 0 | 0 | 0% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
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
| `other` | 419 | 55.1% |
| `edit` | 159 | 20.9% |
| `open` | 122 | 16.1% |
| `verify` | 42 | 5.5% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 89 | 44.1% |
| `testing` | 61 | 30.2% |
| `object-design` | 35 | 17.3% |
| `invariant-shape` | 7 | 3.5% |
| `screenshot` | 6 | 3% |
| `environment` | 2 | 1% |
| `visual-design` | 2 | 1% |

## Last 30 days

185 sessions.

**Ran to an end without a report:** 45 of 176 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**150,136,645 tokens** over 252 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 249 of 252 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 481,612 | 1,090,776 | 2,430,040 | 4,894,851 | 150,136,645 |
| messages per session | 70 | 129 | 180 | 202 | 13,144 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 73 | 39.5% |
| `engineer` | 71 | 38.4% |
| `atomaton` | 29 | 15.7% |
| `designer` | 8 | 4.3% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,317 | 64 | 32 | 4.9% |
| `read` | 1,170 | 42 | 0 | 3.6% |
| `grep` | 370 | 18 | 1 | 4.9% |
| `load_skill` | 225 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 155 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 1 | 0.7% |
| `commit_and_push` | 134 | 0 | 2 | 0% |
| `get_pr` | 110 | 1 | 1 | 0.9% |
| `fetch` | 101 | 4 | 0 | 4% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `write` | 91 | 1 | 0 | 1.1% |
| `create_pr` | 89 | 15 | 0 | 16.9% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 62 | 1 | 0 | 1.6% |
| `edit` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 17 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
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
| `other` | 759 | 57.6% |
| `edit` | 310 | 23.5% |
| `open` | 154 | 11.7% |
| `verify` | 59 | 4.5% |
| `search` | 35 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 96 | 42.7% |
| `testing` | 61 | 27.1% |
| `object-design` | 35 | 15.6% |
| `screenshot` | 19 | 8.4% |
| `invariant-shape` | 8 | 3.6% |
| `visual-design` | 3 | 1.3% |
| `environment` | 2 | 0.9% |
| `pipeline-setup` | 1 | 0.4% |

## Last year

185 sessions.

**Ran to an end without a report:** 45 of 176 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**150,136,645 tokens** over 252 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 249 of 252 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 481,612 | 1,090,776 | 2,430,040 | 4,894,851 | 150,136,645 |
| messages per session | 70 | 129 | 180 | 202 | 13,144 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 73 | 39.5% |
| `engineer` | 71 | 38.4% |
| `atomaton` | 29 | 15.7% |
| `designer` | 8 | 4.3% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,317 | 64 | 32 | 4.9% |
| `read` | 1,170 | 42 | 0 | 3.6% |
| `grep` | 370 | 18 | 1 | 4.9% |
| `load_skill` | 225 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 155 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 1 | 0.7% |
| `commit_and_push` | 134 | 0 | 2 | 0% |
| `get_pr` | 110 | 1 | 1 | 0.9% |
| `fetch` | 101 | 4 | 0 | 4% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `write` | 91 | 1 | 0 | 1.1% |
| `create_pr` | 89 | 15 | 0 | 16.9% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 62 | 1 | 0 | 1.6% |
| `edit` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 17 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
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
| `other` | 759 | 57.6% |
| `edit` | 310 | 23.5% |
| `open` | 154 | 11.7% |
| `verify` | 59 | 4.5% |
| `search` | 35 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 96 | 42.7% |
| `testing` | 61 | 27.1% |
| `object-design` | 35 | 15.6% |
| `screenshot` | 19 | 8.4% |
| `invariant-shape` | 8 | 3.6% |
| `visual-design` | 3 | 1.3% |
| `environment` | 2 | 0.9% |
| `pipeline-setup` | 1 | 0.4% |

## All time

189 sessions.

**Ran to an end without a report:** 45 of 176 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**150,136,645 tokens** over 252 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 249 of 252 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 481,612 | 1,090,776 | 2,430,040 | 4,894,851 | 150,136,645 |
| messages per session | 69 | 129 | 180 | 202 | 13,166 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 75 | 39.7% |
| `reviewer` | 73 | 38.6% |
| `atomaton` | 29 | 15.3% |
| `designer` | 8 | 4.2% |
| `architect` | 4 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,317 | 64 | 32 | 4.9% |
| `read` | 1,170 | 42 | 0 | 3.6% |
| `grep` | 370 | 18 | 1 | 4.9% |
| `load_skill` | 225 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 155 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 1 | 0.7% |
| `commit_and_push` | 134 | 0 | 2 | 0% |
| `get_pr` | 110 | 1 | 1 | 0.9% |
| `fetch` | 101 | 4 | 0 | 4% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `write` | 91 | 1 | 0 | 1.1% |
| `create_pr` | 89 | 15 | 0 | 16.9% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 62 | 1 | 0 | 1.6% |
| `edit` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `merge_pr` | 49 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 17 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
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
| `other` | 759 | 57.6% |
| `edit` | 310 | 23.5% |
| `open` | 154 | 11.7% |
| `verify` | 59 | 4.5% |
| `search` | 35 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 96 | 42.7% |
| `testing` | 61 | 27.1% |
| `object-design` | 35 | 15.6% |
| `screenshot` | 19 | 8.4% |
| `invariant-shape` | 8 | 3.6% |
| `visual-design` | 3 | 1.3% |
| `environment` | 2 | 0.9% |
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
| `atomaton-github-mcp/check_merge_readiness` | 25 | 245 | 9.8 | `pr view` 36, `api graphql` 32, `api repos/:repo/actions/runs` 25, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 25, `api repos/:repo/issues/:n/comments` 25, `api repos/:repo/pulls/:n/files` 25, `api repos/:repo/rules/branches/main` 18, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 7 | 206 | 29.4 | `api repos/:repo/issues/:n/comments` 47, `api graphql` 44, `api repos/:repo/issues/:n` 16, `pr view` 13, `workflow run` 12, `api repos/:repo/actions/runs` 7, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 7, `api repos/:repo/pulls` 7, `api repos/:repo/pulls/:n/files` 7, `pr merge` 7, `api repos/:repo/collaborators/yuma-seno/permission` 6, `api repos/:repo/rules/branches/main` 5, `workflow view` 5, `api repos/:repo/git/refs/heads/atomaton/issue-169` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1 |
| `atomaton-github-mcp/request_close_issue` | 8 | 160 | 20.0 | `api graphql` 68, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 20, `issue comment` 10, `issue view` 8, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1 |
| `atomaton-github-mcp/create_pr` | 10 | 132 | 13.2 | `api repos/:repo/issues/:n/comments` 31, `api graphql` 12, `api repos/:repo/issues/:n` 11, `api repos/:repo/issues/comments/:n` 11, `api repos/:repo/collaborators` 10, `api repos/:repo/pulls/:n/files` 10, `issue comment` 10, `pr create` 10, `run list` 10, `workflow run` 10, `api repos/:repo/actions/runs/:n/jobs` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 20 | 90 | 4.5 | `pr list` 20, `api graphql` 12, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/pulls/:n/files` 10, `run list` 10, `workflow run` 10, `api repos/:repo/actions/runs/:n/jobs` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 17 | 70 | 4.1 | `api graphql` 53, `issue view` 17 |
| `atomaton-github-mcp/update_pr` | 12 | 60 | 5.0 | `api repos/:repo/collaborators` 12, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/:n/comments` 12, `pr edit` 12, `pr view` 12 |
| `atomaton-github-mcp/get_issue` | 11 | 47 | 4.3 | `api graphql` 36, `issue view` 11 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_root_issue` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 6, `api repos/:repo/issues/:n` 4, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `issue comment` 1 |
| `atomaton-search-mcp/search_issues` | 4 | 28 | 7.0 | `api repos/:repo/issues/:n/comments` 21, `api repos/:repo/issues` 6, `api rate_limit` 1 |
| `atomaton-github-public-mcp/search_public_issues` | 9 | 18 | 2.0 | `api rate_limit` 9, `api search/issues` 9 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 3 | 16 | 5.3 | `pr list` 3, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api graphql` 1 |
| `atomaton-github-mcp/get_pr` | 15 | 15 | 1.0 | `pr view` 15 |
| `atomaton-github-mcp/get_pr_diff` | 15 | 15 | 1.0 | `api repos/:repo/pulls/:n` 15 |
| `atomaton-github-mcp/get_workflow_run` | 7 | 14 | 2.0 | `api repos/:repo/actions/runs/:n` 7, `api repos/:repo/actions/runs/:n/jobs` 7 |
| `atomaton-github-public-mcp/read_public_thread` | 6 | 14 | 2.3 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/get_job_log` | 11 | 11 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 11 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 7 | 7 | 1.0 | `pr view` 7 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 424 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 268 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 84 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 23 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 19 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 15 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1799 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 368 |
| Atomaton Runner | `api graphql` | 255 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 230 |
| Atomaton Runner | `run list` | 224 |
| Atomaton Runner | `pr view` | 80 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 61 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 53 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 44 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Runner | `api rate_limit` | 30 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 25 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 25 |
| Atomaton Runner | `pr list` | 23 |
| Atomaton Runner | `workflow run` | 23 |
| Atomaton Runner | `api repos/:repo/collaborators` | 21 |
| Atomaton Runner | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` | 10 |
| Atomaton Runner | `issue view` | 7 |
| Atomaton Runner | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` | 6 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `workflow view` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-174` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue create` | 1 |
| **Atomaton Validate PR** | (all) | 368 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 58 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `pr view` | 41 |
| Atomaton Validate PR | `api graphql` | 30 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Validate PR | `workflow run` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Validate PR | `release download` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 10 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/a9229e125d64f3c53e8e8ee9cd3ee65830660c5a...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 291 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 72 |
| Atomaton Manual Comment | `api graphql` | 44 |
| Atomaton Manual Comment | `run list` | 44 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 41 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Manual Comment | `api rate_limit` | 13 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api search/issues` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| **Atomaton Patrol** | (all) | 232 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 124 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 41 |
| Atomaton Patrol | `api graphql` | 22 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Check** | (all) | 56 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `pr view` | 8 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Check | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 28 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `api graphql` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 2783 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 63 | 2933 | 618 | Atomaton Validate PR: 346, Atomaton Check: 62, Atomaton Runner: 1935, Atomaton Deploy: 4, Atomaton Patrol: 253, Atomaton Entry: 1, Atomaton Manual Comment: 281, Atomaton PR Closed: 28, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 8 | 286 | 45 | Atomaton Validate PR: 62, Atomaton Manual Comment: 10, Atomaton Deploy: 1, Atomaton Runner: 131, Atomaton Check: 1, Atomaton Patrol: 78, Atomaton Entry: 3 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4433 / 5000 | 4810 / 5000 | 22 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |
| 2026-12-26 16:00 | 4273 / 5000 | 4767 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51969335568#1** |  |  | 155 | 28 | 52 | 15 |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51969335568 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51969335568 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 7 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` | 4 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51969335568 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51969335568 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51969847507#1** |  |  | 8 | 1 |  |  |
| 51969847507 | Atomaton Validate PR / validate | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 2 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51969847507 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51968992335#1** |  |  | 99 | 23 | 88 | 31 |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51968992335 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51968992335 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 2 |  |  |  |
| 51968992335 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51968992335 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51968992335 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51968992335 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51969936464#1** |  |  | 8 | 0 |  |  |
| 51969936464 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51969936464 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51969936464 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51969728844#1** |  |  | 129 | 27 | 41 | 13 |
| 51969728844 | Atomaton Runner / run | `run list` | 24 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 8 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51969728844 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51970183849#1** |  |  | 38 | 9 |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 2 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51970183849 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51970335722#1** |  |  | 118 | 33 | 28 | 14 |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51970335722 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51970335722 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 5 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51970335722 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51971110161#1** |  |  | 8 | 1 |  |  |
| 51971110161 | Atomaton Validate PR / validate | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 2 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51971110161 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51971222058#1** |  |  | 3 | 0 |  |  |
| 51971222058 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51971222058 | Atomaton Check / signal-validation | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 1 |  |  |  |
| 51971222058 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| **51971316911#1** |  |  | 8 | 1 |  |  |
| 51971316911 | Atomaton Validate PR / validate | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 2 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51971316911 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51970821658#1** |  |  | 130 | 32 | 31 | 13 |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51970821658 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51970821658 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 3 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51970821658 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51970821658 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 1 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51970821658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51970821658 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51971504001#1** |  |  | 3 | 0 |  |  |
| 51971504001 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51971504001 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51971504001 | Atomaton Check / signal-validation | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 1 |  |  |  |
| **51971607034#1** |  |  | 42 | 10 |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 3 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51971607034 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51971453680#1** |  |  | 122 | 31 | 25 | 6 |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51971453680 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51971453680 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 6 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` | 4 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51971453680 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51971453680 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51971453680 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51971831450#1** |  |  | 20 | 5 |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 2 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51971831450 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51972230737#1** |  |  | 1 | 0 |  |  |
| 51972230737 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51972199151#1** |  |  | 10 | 2 |  |  |
| 51972199151 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51972199151 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51972199151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51972199151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51972199151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51971944347#1** |  |  | 131 | 28 | 36 | 14 |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51971944347 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51971944347 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 7 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` | 4 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51971944347 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-174` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51971944347 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51972586851#1** |  |  | 78 | 0 | 92 | 14 |
| 51972586851 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 59 |  |  |  |
| 51972586851 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51972586851 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51972586851 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51972586851 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51972586851 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 51972586851 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51973097722#1** |  |  | 3 | 0 |  |  |
| 51973097722 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51973097722 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |

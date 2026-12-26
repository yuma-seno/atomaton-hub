# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 363 | 3.6% | 67 | 551 | 8 | 8.7 |
| Last 30 days | 515 | 7.6% | 56 | 551 | 8 | 7.4 |
| Last year | 515 | 7.6% | 56 | 551 | 8 | 7.4 |
| All time | 515 | 7.6% | 56 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 476 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

99 sessions.

**Ran to an end without a report:** 28 of 98 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**116,044,069 tokens** over 180 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 178 of 180 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,100,488 | 2,361,037 | 2,884,366 | 116,044,069 |
| messages per session | 89 | 126 | 202 | 202 | 8,402 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 40 | 40.4% |
| `engineer` | 38 | 38.4% |
| `atomaton` | 18 | 18.2% |
| `designer` | 2 | 2% |
| `architect` | 1 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 786 | 14 | 0 | 1.8% |
| `bash` | 620 | 26 | 11 | 4.2% |
| `grep` | 282 | 16 | 0 | 5.7% |
| `load_skill` | 178 | 2 | 0 | 1.1% |
| `get_issue_comments` | 114 | 0 | 0 | 0% |
| `check_merge_readiness` | 112 | 0 | 1 | 0% |
| `get_pr` | 92 | 0 | 0 | 0% |
| `commit_and_push` | 85 | 0 | 0 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `get_job_log` | 71 | 0 | 0 | 0% |
| `fetch` | 69 | 2 | 0 | 2.9% |
| `get_issue` | 67 | 4 | 0 | 6% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_workflow_run` | 46 | 1 | 1 | 2.2% |
| `write` | 46 | 1 | 0 | 2.2% |
| `edit` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `glob` | 37 | 0 | 0 | 0% |
| `create_pr` | 36 | 2 | 0 | 5.6% |
| `get_branch` | 34 | 2 | 0 | 5.9% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `merge_pr` | 24 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `get_check_runs` | 19 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 3 | 0 | 23.1% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `get_pr_reviews` | 12 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `sync_branch` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 317 | 51.1% |
| `edit` | 136 | 21.9% |
| `open` | 113 | 18.2% |
| `verify` | 37 | 6% |
| `search` | 17 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 43.8% |
| `testing` | 54 | 30.3% |
| `object-design` | 31 | 17.4% |
| `invariant-shape` | 7 | 3.9% |
| `screenshot` | 4 | 2.2% |
| `environment` | 2 | 1.1% |
| `visual-design` | 2 | 1.1% |

## Last 30 days

170 sessions.

**Ran to an end without a report:** 39 of 161 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**134,086,421 tokens** over 236 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 233 of 236 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,069,460 | 2,265,685 | 2,884,366 | 134,086,421 |
| messages per session | 69 | 129 | 180 | 202 | 11,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 68 | 40% |
| `engineer` | 64 | 37.6% |
| `atomaton` | 27 | 15.9% |
| `designer` | 8 | 4.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,177 | 54 | 27 | 4.6% |
| `read` | 1,017 | 36 | 0 | 3.5% |
| `grep` | 331 | 18 | 1 | 5.4% |
| `load_skill` | 201 | 2 | 1 | 1% |
| `check_merge_readiness` | 145 | 0 | 1 | 0% |
| `get_issue_comments` | 130 | 1 | 0 | 0.8% |
| `commit_and_push` | 119 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 93 | 3 | 0 | 3.2% |
| `get_pr_diff` | 90 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 82 | 15 | 0 | 18.3% |
| `write` | 72 | 1 | 0 | 1.4% |
| `get_job_log` | 71 | 0 | 0 | 0% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 46 | 1 | 1 | 2.2% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `glob` | 39 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `get_pr_reviews` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_code` | 6 | 1 | 0 | 16.7% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 657 | 55.8% |
| `edit` | 287 | 24.4% |
| `open` | 145 | 12.3% |
| `verify` | 54 | 4.6% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 85 | 42.3% |
| `testing` | 54 | 26.9% |
| `object-design` | 31 | 15.4% |
| `screenshot` | 17 | 8.5% |
| `invariant-shape` | 8 | 4% |
| `visual-design` | 3 | 1.5% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

170 sessions.

**Ran to an end without a report:** 39 of 161 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**134,086,421 tokens** over 236 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 233 of 236 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,069,460 | 2,265,685 | 2,884,366 | 134,086,421 |
| messages per session | 69 | 129 | 180 | 202 | 11,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 68 | 40% |
| `engineer` | 64 | 37.6% |
| `atomaton` | 27 | 15.9% |
| `designer` | 8 | 4.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,177 | 54 | 27 | 4.6% |
| `read` | 1,017 | 36 | 0 | 3.5% |
| `grep` | 331 | 18 | 1 | 5.4% |
| `load_skill` | 201 | 2 | 1 | 1% |
| `check_merge_readiness` | 145 | 0 | 1 | 0% |
| `get_issue_comments` | 130 | 1 | 0 | 0.8% |
| `commit_and_push` | 119 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 93 | 3 | 0 | 3.2% |
| `get_pr_diff` | 90 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 82 | 15 | 0 | 18.3% |
| `write` | 72 | 1 | 0 | 1.4% |
| `get_job_log` | 71 | 0 | 0 | 0% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 46 | 1 | 1 | 2.2% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `glob` | 39 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `get_pr_reviews` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_code` | 6 | 1 | 0 | 16.7% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 657 | 55.8% |
| `edit` | 287 | 24.4% |
| `open` | 145 | 12.3% |
| `verify` | 54 | 4.6% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 85 | 42.3% |
| `testing` | 54 | 26.9% |
| `object-design` | 31 | 15.4% |
| `screenshot` | 17 | 8.5% |
| `invariant-shape` | 8 | 4% |
| `visual-design` | 3 | 1.5% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

174 sessions.

**Ran to an end without a report:** 39 of 161 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**134,086,421 tokens** over 236 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 233 of 236 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,069,460 | 2,265,685 | 2,884,366 | 134,086,421 |
| messages per session | 68 | 129 | 180 | 202 | 11,872 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 68 | 39.1% |
| `reviewer` | 68 | 39.1% |
| `atomaton` | 27 | 15.5% |
| `designer` | 8 | 4.6% |
| `architect` | 3 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,177 | 54 | 27 | 4.6% |
| `read` | 1,017 | 36 | 0 | 3.5% |
| `grep` | 331 | 18 | 1 | 5.4% |
| `load_skill` | 201 | 2 | 1 | 1% |
| `check_merge_readiness` | 145 | 0 | 1 | 0% |
| `get_issue_comments` | 130 | 1 | 0 | 0.8% |
| `commit_and_push` | 119 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 93 | 3 | 0 | 3.2% |
| `get_pr_diff` | 90 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 82 | 15 | 0 | 18.3% |
| `write` | 72 | 1 | 0 | 1.4% |
| `get_job_log` | 71 | 0 | 0 | 0% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `get_workflow_run` | 46 | 1 | 1 | 2.2% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `glob` | 39 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `get_pr_reviews` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_code` | 6 | 1 | 0 | 16.7% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 657 | 55.8% |
| `edit` | 287 | 24.4% |
| `open` | 145 | 12.3% |
| `verify` | 54 | 4.6% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 85 | 42.3% |
| `testing` | 54 | 26.9% |
| `object-design` | 31 | 15.4% |
| `screenshot` | 17 | 8.5% |
| `invariant-shape` | 8 | 4% |
| `visual-design` | 3 | 1.5% |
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
| `atomaton-github-mcp/check_merge_readiness` | 14 | 146 | 10.4 | `pr view` 25, `api graphql` 21, `api repos/:repo/actions/runs` 14, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 14, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 14, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/rules/branches/main` 7, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 4 | 128 | 32.0 | `api graphql` 32, `api repos/:repo/issues/:n/comments` 29, `api repos/:repo/issues/:n` 10, `pr view` 10, `workflow run` 6, `api repos/:repo/actions/runs` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 4, `api repos/:repo/pulls` 4, `api repos/:repo/pulls/:n/files` 4, `pr merge` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/rules/branches/main` 2, `workflow view` 2, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/request_close_issue` | 5 | 124 | 24.8 | `api graphql` 59, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 12, `issue comment` 7, `issue view` 5, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/create_pr` | 7 | 94 | 13.4 | `api repos/:repo/issues/:n/comments` 22, `api graphql` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/comments/:n` 8, `api repos/:repo/collaborators` 7, `api repos/:repo/pulls/:n/files` 7, `issue comment` 7, `pr create` 7, `run list` 7, `workflow run` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/commit_and_push` | 12 | 58 | 4.8 | `pr list` 12, `api graphql` 9, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 13 | 57 | 4.4 | `api graphql` 44, `issue view` 13 |
| `atomaton-github-mcp/update_pr` | 8 | 40 | 5.0 | `api repos/:repo/collaborators` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `pr edit` 8, `pr view` 8 |
| `atomaton-github-mcp/get_issue` | 9 | 39 | 4.3 | `api graphql` 30, `issue view` 9 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 2 | 22 | 11.0 | `api repos/:repo/issues/:n/comments` 17, `api repos/:repo/issues` 4, `api rate_limit` 1 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 15 | 15.0 | `api repos/:repo/issues/:n/comments` 5, `api graphql` 3, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_workflow_run` | 5 | 10 | 2.0 | `api repos/:repo/actions/runs/:n` 5, `api repos/:repo/actions/runs/:n/jobs` 5 |
| `atomaton-github-mcp/get_pr` | 9 | 9 | 1.0 | `pr view` 9 |
| `atomaton-github-mcp/get_pr_diff` | 8 | 8 | 1.0 | `api repos/:repo/pulls/:n` 8 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_job_log` | 7 | 7 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 7 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 2 | 2 | 1.0 | `pr view` 2 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 246 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 157 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 44 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 30 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 18 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 10 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Manual Comment** | (all) | 261 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 60 |
| Atomaton Manual Comment | `api graphql` | 48 |
| Atomaton Manual Comment | `run list` | 40 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 37 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Runner** | (all) | 123 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Runner | `run list` | 21 |
| Atomaton Runner | `api graphql` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 12 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Runner | `api rate_limit` | 2 |
| Atomaton Runner | `api repos/:repo/collaborators` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |
| Atomaton Runner | `pr list` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 70 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 15 |
| Atomaton Patrol | `api graphql` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Validate PR** | (all) | 56 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api graphql` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 531 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 09:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-26 10:00 | 7 | 300 | 175 | Atomaton Patrol: 69, Atomaton Sub-Issue Closed: 224, Atomaton Manual Comment: 5, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 11 | 481 | 108 | Atomaton Patrol: 70, Atomaton Manual Comment: 223, Atomaton Validate PR: 56, Atomaton Check: 7, Atomaton Runner: 123, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 09:00 | 4990 / 5000 | 4989 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 10:00 | 4968 / 5000 | 4985 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4826 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51954157029#1** |  |  | 8 | 1 |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 2 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51953890472#1** |  |  | 100 | 16 | 30 | 18 |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51953890472 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api rate_limit` | 3 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/issues` | 3 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` | 2 |  |  |  |
| 51953890472 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51953890472 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51954236253#1** |  |  | 7 | 0 |  |  |
| 51954236253 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51954236253 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51954236253 | Atomaton Check / signal-validation | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 1 |  |  |  |
| 51954236253 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51954236253 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51954236253 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51954236253 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51954453191#1** |  |  | 37 | 9 |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 2 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51954453191 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51954543442#1** |  |  | 104 | 26 | 25 | 14 |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51954543442 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51954543442 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 5 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` | 3 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51954543442 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51954543442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51954543442 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51954979966#1** |  |  | 81 | 25 | 32 | 9 |
| 51954979966 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51954979966 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |  |  |
| 51954979966 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51954979966 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51954979966 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api graphql` | 11 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 1 |  |  |  |
| 51954979966 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51954979966 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51957041726#1** |  |  | 12 | 0 |  |  |
| 51957041726 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51957041726 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |  |  |
| 51957041726 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |  |  |
| **51957040531#1** |  |  | 2 | 0 |  |  |
| 51957040531 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51957040531 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51957056652#1** |  |  | 26 | 4 |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `issue comment` | 2 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `label create` | 1 |  |  |  |
| 51957056652 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51957548470#1** |  |  | 102 | 28 | 27 | 11 |
| 51957548470 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51957548470 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api graphql` | 22 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `issue view` | 1 |  |  |  |
| 51957548470 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51958510861#1** |  |  | 49 | 8 | 11 | 9 |
| 51958510861 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51958510861 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51958510861 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51958510861 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51958510861 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51958510861 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51958510861 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51958510861 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51958952794#1** |  |  | 2 | 0 |  |  |
| 51958952794 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51958952794 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51958974706#1** |  |  | 5 | 1 |  |  |
| 51958974706 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51958974706 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51958974706 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51958974706 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51960131286#1** |  |  | 126 | 36 | 27 | 8 |
| 51960131286 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51960131286 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51960131286 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51960131286 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api graphql` | 22 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `run list` | 20 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51960131286 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51961433202#1** |  |  | 8 | 1 |  |  |
| 51961433202 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 2 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51961433202 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51960527598#1** |  |  | 123 | 27 | 24 | 12 |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51960527598 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 8 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |  |  |  |
| 51960527598 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51960527598 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51961523376#1** |  |  | 7 | 0 |  |  |
| 51961523376 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51961523376 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51961523376 | Atomaton Check / signal-validation | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 1 |  |  |  |
| 51961523376 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51961523376 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51961523376 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51961523376 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51961731631#1** |  |  | 40 | 8 |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 2 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51961731631 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51961820342#1** |  |  | 21 | 0 | 16 | 0 |
| 51961820342 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51961820342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 13 |  |  |  |
| 51961820342 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51961820342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51961820342 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51961820342 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51961967048#1** |  |  | 8 | 1 |  |  |
| 51961967048 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 2 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51961967048 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

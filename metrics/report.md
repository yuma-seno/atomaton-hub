# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 358 | 3.6% | 67 | 551 | 7 | 8.7 |
| Last 30 days | 510 | 7.6% | 54 | 551 | 8 | 7.4 |
| Last year | 510 | 7.6% | 54 | 551 | 8 | 7.4 |
| All time | 510 | 7.6% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 471 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

95 sessions.

**Ran to an end without a report:** 27 of 94 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**112,100,981 tokens** over 176 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 174 of 176 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,090,776 | 2,361,037 | 2,884,366 | 112,100,981 |
| messages per session | 92 | 126 | 202 | 202 | 8,205 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 41.1% |
| `engineer` | 37 | 38.9% |
| `atomaton` | 17 | 17.9% |
| `architect` | 1 | 1.1% |
| `designer` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 752 | 14 | 0 | 1.9% |
| `bash` | 601 | 25 | 10 | 4.2% |
| `grep` | 281 | 16 | 0 | 5.7% |
| `load_skill` | 173 | 2 | 0 | 1.2% |
| `get_issue_comments` | 113 | 0 | 0 | 0% |
| `check_merge_readiness` | 111 | 0 | 1 | 0% |
| `get_pr` | 92 | 0 | 0 | 0% |
| `commit_and_push` | 84 | 0 | 0 | 0% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `get_issue` | 67 | 4 | 0 | 6% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `edit` | 45 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `write` | 41 | 1 | 0 | 2.4% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_pr` | 35 | 2 | 0 | 5.7% |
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
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `get_pr_reviews` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 308 | 51.2% |
| `edit` | 128 | 21.3% |
| `open` | 111 | 18.5% |
| `verify` | 37 | 6.2% |
| `search` | 17 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 43.4% |
| `testing` | 53 | 30.6% |
| `object-design` | 30 | 17.3% |
| `invariant-shape` | 7 | 4% |
| `screenshot` | 4 | 2.3% |
| `environment` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |

## Last 30 days

166 sessions.

**Ran to an end without a report:** 38 of 157 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**130,143,333 tokens** over 232 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 229 of 232 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,052,609 | 2,133,107 | 2,884,366 | 130,143,333 |
| messages per session | 70 | 129 | 180 | 202 | 11,653 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 67 | 40.4% |
| `engineer` | 63 | 38% |
| `atomaton` | 26 | 15.7% |
| `designer` | 7 | 4.2% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,158 | 53 | 26 | 4.6% |
| `read` | 983 | 36 | 0 | 3.7% |
| `grep` | 330 | 18 | 1 | 5.5% |
| `load_skill` | 196 | 2 | 1 | 1% |
| `check_merge_readiness` | 144 | 0 | 1 | 0% |
| `get_issue_comments` | 129 | 1 | 0 | 0.8% |
| `commit_and_push` | 118 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 81 | 15 | 0 | 18.5% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 67 | 1 | 0 | 1.5% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 3 | 0 | 23.1% |
| `get_pr_reviews` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 648 | 56% |
| `edit` | 279 | 24.1% |
| `open` | 143 | 12.3% |
| `verify` | 54 | 4.7% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 41.8% |
| `testing` | 53 | 27% |
| `object-design` | 30 | 15.3% |
| `screenshot` | 17 | 8.7% |
| `invariant-shape` | 8 | 4.1% |
| `visual-design` | 3 | 1.5% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

166 sessions.

**Ran to an end without a report:** 38 of 157 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**130,143,333 tokens** over 232 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 229 of 232 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,052,609 | 2,133,107 | 2,884,366 | 130,143,333 |
| messages per session | 70 | 129 | 180 | 202 | 11,653 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 67 | 40.4% |
| `engineer` | 63 | 38% |
| `atomaton` | 26 | 15.7% |
| `designer` | 7 | 4.2% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,158 | 53 | 26 | 4.6% |
| `read` | 983 | 36 | 0 | 3.7% |
| `grep` | 330 | 18 | 1 | 5.5% |
| `load_skill` | 196 | 2 | 1 | 1% |
| `check_merge_readiness` | 144 | 0 | 1 | 0% |
| `get_issue_comments` | 129 | 1 | 0 | 0.8% |
| `commit_and_push` | 118 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 81 | 15 | 0 | 18.5% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 67 | 1 | 0 | 1.5% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 3 | 0 | 23.1% |
| `get_pr_reviews` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 648 | 56% |
| `edit` | 279 | 24.1% |
| `open` | 143 | 12.3% |
| `verify` | 54 | 4.7% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 41.8% |
| `testing` | 53 | 27% |
| `object-design` | 30 | 15.3% |
| `screenshot` | 17 | 8.7% |
| `invariant-shape` | 8 | 4.1% |
| `visual-design` | 3 | 1.5% |
| `environment` | 2 | 1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

168 sessions.

**Ran to an end without a report:** 38 of 157 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**130,143,333 tokens** over 232 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 229 of 232 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,052,609 | 2,133,107 | 2,884,366 | 130,143,333 |
| messages per session | 69 | 129 | 180 | 202 | 11,659 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 67 | 39.9% |
| `engineer` | 65 | 38.7% |
| `atomaton` | 26 | 15.5% |
| `designer` | 7 | 4.2% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,158 | 53 | 26 | 4.6% |
| `read` | 983 | 36 | 0 | 3.7% |
| `grep` | 330 | 18 | 1 | 5.5% |
| `load_skill` | 196 | 2 | 1 | 1% |
| `check_merge_readiness` | 144 | 0 | 1 | 0% |
| `get_issue_comments` | 129 | 1 | 0 | 0.8% |
| `commit_and_push` | 118 | 0 | 2 | 0% |
| `get_pr` | 104 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_issue` | 83 | 8 | 0 | 9.6% |
| `create_pr` | 81 | 15 | 0 | 18.5% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 67 | 1 | 0 | 1.5% |
| `update_pr` | 55 | 1 | 0 | 1.8% |
| `edit` | 54 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `request_close_issue` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 38 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 3 | 0 | 23.1% |
| `get_pr_reviews` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 648 | 56% |
| `edit` | 279 | 24.1% |
| `open` | 143 | 12.3% |
| `verify` | 54 | 4.7% |
| `search` | 34 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 82 | 41.8% |
| `testing` | 53 | 27% |
| `object-design` | 30 | 15.3% |
| `screenshot` | 17 | 8.7% |
| `invariant-shape` | 8 | 4.1% |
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
| `atomaton-github-mcp/check_merge_readiness` | 13 | 137 | 10.5 | `pr view` 24, `api graphql` 20, `api repos/:repo/actions/runs` 13, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 13, `api repos/:repo/issues/:n/comments` 13, `api repos/:repo/pulls/:n/files` 13, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/rules/branches/main` 6, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 4 | 128 | 32.0 | `api graphql` 32, `api repos/:repo/issues/:n/comments` 29, `api repos/:repo/issues/:n` 10, `pr view` 10, `workflow run` 6, `api repos/:repo/actions/runs` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 4, `api repos/:repo/pulls` 4, `api repos/:repo/pulls/:n/files` 4, `pr merge` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/rules/branches/main` 2, `workflow view` 2, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/request_close_issue` | 5 | 124 | 24.8 | `api graphql` 59, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 12, `issue comment` 7, `issue view` 5, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/create_pr` | 5 | 69 | 13.8 | `api repos/:repo/issues/:n/comments` 16, `api graphql` 7, `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/comments/:n` 6, `api repos/:repo/collaborators` 5, `api repos/:repo/pulls/:n/files` 5, `issue comment` 5, `pr create` 5, `run list` 5, `workflow run` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 10 | 52 | 5.2 | `pr list` 10, `api graphql` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 11 | 49 | 4.5 | `api graphql` 38, `issue view` 11 |
| `atomaton-github-mcp/update_pr` | 8 | 40 | 5.0 | `api repos/:repo/collaborators` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `pr edit` 8, `pr view` 8 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_issue` | 7 | 31 | 4.4 | `api graphql` 24, `issue view` 7 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_workflow_run` | 5 | 10 | 2.0 | `api repos/:repo/actions/runs/:n` 5, `api repos/:repo/actions/runs/:n/jobs` 5 |
| `atomaton-github-mcp/get_pr` | 9 | 9 | 1.0 | `pr view` 9 |
| `atomaton-github-mcp/get_pr_diff` | 8 | 8 | 1.0 | `api repos/:repo/pulls/:n` 8 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_job_log` | 7 | 7 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 7 |
| `atomaton-search-mcp/search_issues` | 1 | 6 | 6.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues` 1 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 2 | 2 | 1.0 | `pr view` 2 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 184 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 108 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 38 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 22 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 17 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 4 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 45 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `pr view` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 37 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api graphql` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |

Total: 85 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 08:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-26 09:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-26 10:00 | 7 | 300 | 175 | Atomaton Patrol: 69, Atomaton Sub-Issue Closed: 224, Atomaton Manual Comment: 5, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 4 | 65 | 10 | Atomaton Patrol: 17, Atomaton Entry: 3, Atomaton Validate PR: 45 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 08:00 | 4990 / 5000 | 4993 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 09:00 | 4990 / 5000 | 4989 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 10:00 | 4968 / 5000 | 4985 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4986 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51925747407#1** |  |  | 49 | 8 | 7 | 4 |
| 51925747407 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51925747407 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51925747407 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51925747407 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51925747407 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api graphql` | 5 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51925747407 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51925747407 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51925747407 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51926245229#1** |  |  | 2 | 0 |  |  |
| 51926245229 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51926245229 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51928796057#1** |  |  | 42 | 8 | 10 | 1 |
| 51928796057 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51928796057 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51928796057 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51928796057 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51928796057 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api graphql` | 5 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51928796057 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51928796057 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51932162163#1** |  |  | 49 | 8 | 7 | 7 |
| 51932162163 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51932162163 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51932162163 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51932162163 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51932162163 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api graphql` | 5 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51932162163 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51932162163 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51932162163 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51932598933#1** |  |  | 2 | 0 |  |  |
| 51932598933 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51932598933 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51934071802#1** |  |  | 105 | 83 |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 87 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51934071802 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51934067033#1** |  |  | 119 | 84 |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 3 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 87 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51934067033 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51934067373#1** |  |  | 3 | 0 |  |  |
| 51934067373 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51934067373 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51934067373 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51934070784#1** |  |  | 2 | 0 |  |  |
| 51934070784 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51934070784 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51935254662#1** |  |  | 20 | 0 | 6 | 0 |
| 51935254662 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51935254662 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51935254662 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51935254662 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51935254662 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51935254662 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51935254662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51935254662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51935254662 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51935254662 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51938601215#1** |  |  | 28 | 0 | 4 | 2 |
| 51938601215 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51938601215 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51938601215 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51938601215 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51938601215 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51938601215 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51938601215 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51938601215 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51938601215 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51938601215 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51938601215 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51939023591#1** |  |  | 2 | 0 |  |  |
| 51939023591 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51939023591 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51941722553#1** |  |  | 20 | 0 | 7 | 1 |
| 51941722553 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51941722553 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51941722553 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51941722553 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51941722553 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51941722553 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 51941722553 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51941722553 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51941722553 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51941722553 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51945342040#1** |  |  | 26 | 0 | 2 | 3 |
| 51945342040 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51945342040 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51945342040 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51945342040 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51945342040 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51945342040 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51945342040 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51945342040 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51945342040 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51945342040 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51945973931#1** |  |  | 2 | 0 |  |  |
| 51945973931 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51945973931 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51948289215#1** |  |  | 20 | 0 | 6 | 4 |
| 51948289215 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51948289215 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51948289215 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51948289215 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51948289215 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51948289215 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51948289215 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51948289215 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51948289215 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51948289215 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51951762612#1** |  |  | 17 | 0 | 3 | 3 |
| 51951762612 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51951762612 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51951762612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51951762612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51951762612 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51951762612 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51951762612 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51953269691#1** |  |  | 3 | 0 |  |  |
| 51953269691 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51953269691 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51954157029#1** |  |  | 8 | 1 |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` | 2 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51954157029 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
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

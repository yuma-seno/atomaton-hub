# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 221 | 14.5% | 40 | 442 | 7 | 6.5 |
| Last 30 days | 258 | 12.4% | 39 | 442 | 7 | 6.4 |
| Last year | 258 | 12.4% | 39 | 442 | 7 | 6.4 |
| All time | 258 | 12.4% | 39 | 442 | 7 | 6.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 226 |
| `failed` | 32 |

## Last 7 days

93 sessions.

**Ran to an end without a report:** 20 of 80 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**48,193,895 tokens** over 96 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88% of that prompt was served from cache**, over the 95 of 96 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,909 | 1,100,488 | 1,871,591 | 1,871,591 | 48,193,895 |
| messages per session | 40 | 135 | 202 | 202 | 5,469 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 39.8% |
| `engineer` | 34 | 36.6% |
| `atomaton` | 14 | 15.1% |
| `designer` | 6 | 6.5% |
| `architect` | 2 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 695 | 25 | 16 | 3.6% |
| `read` | 430 | 23 | 0 | 5.3% |
| `grep` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 96 | 0 | 0 | 0% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 1 | 0% |
| `get_issue` | 53 | 2 | 0 | 3.8% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `write` | 42 | 0 | 0 | 0% |
| `get_pr` | 39 | 0 | 1 | 0% |
| `fetch` | 35 | 2 | 0 | 5.7% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `get_job_log` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `edit` | 20 | 0 | 0 | 0% |
| `update_pr` | 18 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 1 | 0 | 7.1% |
| `get_workflow_run` | 12 | 0 | 0 | 0% |
| `list_workflow_runs` | 12 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `list_prs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 9 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 431 | 62% |
| `edit` | 168 | 24.2% |
| `open` | 58 | 8.3% |
| `verify` | 21 | 3% |
| `search` | 17 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 40 | 41.7% |
| `testing` | 27 | 28.1% |
| `object-design` | 14 | 14.6% |
| `screenshot` | 12 | 12.5% |
| `invariant-shape` | 3 | 3.1% |

## Last 30 days

114 sessions.

**Ran to an end without a report:** 24 of 101 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**51,318,109 tokens** over 111 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 110 of 111 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 337,883 | 1,052,609 | 1,495,836 | 1,871,591 | 51,318,109 |
| messages per session | 39 | 132 | 180 | 202 | 6,239 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40.4% |
| `engineer` | 42 | 36.8% |
| `atomaton` | 17 | 14.9% |
| `designer` | 6 | 5.3% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 797 | 37 | 24 | 4.6% |
| `read` | 446 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 101 | 0 | 1 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 67 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 23 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 12 | 0 | 0 | 0% |
| `list_workflow_runs` | 12 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 482 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 74 | 9.3% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 41 | 40.6% |
| `testing` | 27 | 26.7% |
| `object-design` | 14 | 13.9% |
| `screenshot` | 13 | 12.9% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

## Last year

114 sessions.

**Ran to an end without a report:** 24 of 101 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**51,318,109 tokens** over 111 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 110 of 111 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 337,883 | 1,052,609 | 1,495,836 | 1,871,591 | 51,318,109 |
| messages per session | 39 | 132 | 180 | 202 | 6,239 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40.4% |
| `engineer` | 42 | 36.8% |
| `atomaton` | 17 | 14.9% |
| `designer` | 6 | 5.3% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 797 | 37 | 24 | 4.6% |
| `read` | 446 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 101 | 0 | 1 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 67 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 23 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 12 | 0 | 0 | 0% |
| `list_workflow_runs` | 12 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 482 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 74 | 9.3% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 41 | 40.6% |
| `testing` | 27 | 26.7% |
| `object-design` | 14 | 13.9% |
| `screenshot` | 13 | 12.9% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

## All time

115 sessions.

**Ran to an end without a report:** 24 of 101 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**51,318,109 tokens** over 111 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 110 of 111 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 337,883 | 1,052,609 | 1,495,836 | 1,871,591 | 51,318,109 |
| messages per session | 37 | 132 | 180 | 202 | 6,242 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40% |
| `engineer` | 43 | 37.4% |
| `atomaton` | 17 | 14.8% |
| `designer` | 6 | 5.2% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 797 | 37 | 24 | 4.6% |
| `read` | 446 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 101 | 0 | 1 | 0% |
| `check_merge_readiness` | 71 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 67 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 23 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 12 | 0 | 0 | 0% |
| `list_workflow_runs` | 12 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 482 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 74 | 9.3% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 41 | 40.6% |
| `testing` | 27 | 26.7% |
| `object-design` | 14 | 13.9% |
| `screenshot` | 13 | 12.9% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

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
| **Atomaton Validate PR** | (all) | 1159 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 983 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 42 |
| Atomaton Validate PR | `api graphql` | 28 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `workflow run` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1032 |
| Atomaton Runner | `api graphql` | 373 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 175 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 142 |
| Atomaton Runner | `run list` | 86 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 33 |
| Atomaton Runner | `api repos/:repo/pulls` | 24 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 18 |
| Atomaton Runner | `label create` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 14 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 11 |
| Atomaton Runner | `api repos/:repo/merges` | 11 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...95fc79dce836ad715918ecb1069c228b3fcd7c18` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-104` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-107` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-108` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-110` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-111` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 186 |
| Atomaton Manual Comment | `api graphql` | 85 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 39 |
| Atomaton Manual Comment | `run list` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Run Watch** | (all) | 158 |
| Atomaton Run Watch | `api graphql` | 78 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 46 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| **Atomaton Patrol** | (all) | 149 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 50 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Patrol | `api graphql` | 31 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| **Atomaton Check** | (all) | 51 |
| Atomaton Check | `api graphql` | 18 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Check | `api repos/:repo/issues/:n` | 9 |
| Atomaton Check | `issue edit` | 2 |
| Atomaton Check | `label create` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-80` | 1 |
| Atomaton Check | `issue comment` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 2737 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 29 | 2737 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 51, Atomaton Patrol: 149, Atomaton Validate PR: 1159, Atomaton Runner: 1032, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51377827324#1** |  |  | 103 | 88 |
| 51377827324 | Atomaton Runner / run | `api graphql` | 42 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51377827324 | Atomaton Runner / run | `run list` | 8 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/pulls` | 4 |  |
| 51377827324 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51377827324 | Atomaton Runner / run | `label create` | 2 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-108` | 1 |  |
| 51377827324 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51377827324 | Atomaton Runner / run | `pr list` | 1 |  |
| **51378603749#1** |  |  | 163 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 135 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51378603749 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51378603749 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51378603749 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |  |
| 51378603749 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51378603749 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51378603749 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51377783511#1** |  |  | 103 | 131 |
| 51377783511 | Atomaton Runner / run | `api graphql` | 42 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51377783511 | Atomaton Runner / run | `run list` | 8 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/pulls` | 4 |  |
| 51377783511 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51377783511 | Atomaton Runner / run | `label create` | 2 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-107` | 1 |  |
| 51377783511 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51377783511 | Atomaton Runner / run | `pr list` | 1 |  |
| **51377868024#1** |  |  | 103 | 96 |
| 51377868024 | Atomaton Runner / run | `api graphql` | 42 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51377868024 | Atomaton Runner / run | `run list` | 8 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/pulls` | 4 |  |
| 51377868024 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51377868024 | Atomaton Runner / run | `label create` | 2 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-109` | 1 |  |
| 51377868024 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51377868024 | Atomaton Runner / run | `pr list` | 1 |  |
| **51378877152#1** |  |  | 196 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 168 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51378877152 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51378877152 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51378877152 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |  |
| 51378877152 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51378877152 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51378877152 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51377909007#1** |  |  | 100 | 101 |
| 51377909007 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51377909007 | Atomaton Runner / run | `run list` | 8 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51377909007 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51377909007 | Atomaton Runner / run | `label create` | 2 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-110` | 1 |  |
| 51377909007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51377909007 | Atomaton Runner / run | `pr list` | 1 |  |
| **51378978405#1** |  |  | 189 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 161 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51378978405 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51378978405 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51378978405 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51378978405 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51378978405 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51378978405 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51377953728#1** |  |  | 100 | 81 |
| 51377953728 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51377953728 | Atomaton Runner / run | `run list` | 8 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51377953728 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51377953728 | Atomaton Runner / run | `label create` | 2 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-111` | 1 |  |
| 51377953728 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51377953728 | Atomaton Runner / run | `pr list` | 1 |  |
| **51379526999#1** |  |  | 191 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 163 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51379526999 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51379526999 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51379526999 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |  |
| 51379526999 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51379526999 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51379526999 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51380071253#1** |  |  | 24 |  |
| 51380071253 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51380071253 | Atomaton Manual Comment / parse | `api graphql` | 6 |  |
| 51380071253 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51380071253 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51380071253 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51380071253 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51380071253 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51379629145#1** |  |  | 196 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 168 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51379629145 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51379629145 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51379629145 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |  |
| 51379629145 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51379629145 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51379629145 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51379806315#1** |  |  | 0 |  |
| **51380570306#1** |  |  | 80 | 15 |
| 51380570306 | Atomaton Run Watch / watch | `api graphql` | 40 |  |
| 51380570306 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51380570306 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51380570306 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51380570306 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51380570306 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51380570306 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51380570306 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51379623850#1** |  |  | 130 | 55 |
| 51379623850 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51379623850 | Atomaton Runner / run | `run list` | 12 |  |
| 51379623850 | Atomaton Runner / run | `pr view` | 11 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 5 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51379623850 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...95fc79dce836ad715918ecb1069c228b3fcd7c18` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51379623850 | Atomaton Runner / run | `label create` | 2 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51379623850 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51379623850 | Atomaton Runner / run | `pr list` | 1 |  |
| 51379623850 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51379988855#1** |  |  | 0 |  |
| **51380836569#1** |  |  | 0 |  |
| **51380871877#1** |  |  | 0 |  |
| **51380894143#1** |  |  | 118 | 35 |
| 51380894143 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51380894143 | Atomaton Runner / run | `run list` | 14 |  |
| 51380894143 | Atomaton Runner / run | `pr view` | 11 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 4 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51380894143 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51380894143 | Atomaton Runner / run | `label create` | 2 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51380894143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51380894143 | Atomaton Runner / run | `pr list` | 1 |  |
| **51381535903#1** |  |  | 156 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 144 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51381535903 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51381535903 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51381535903 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51381535903 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51383008230#1** |  |  | 45 | 40 |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 37 |  |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51383008230 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51383008230 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 221 | 14.5% | 40 | 442 | 7 | 6.5 |
| Last 30 days | 261 | 12.3% | 39 | 442 | 7 | 6.4 |
| Last year | 261 | 12.3% | 39 | 442 | 7 | 6.4 |
| All time | 261 | 12.3% | 39 | 442 | 7 | 6.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 229 |
| `failed` | 32 |

## Last 7 days

91 sessions.

**Ran to an end without a report:** 19 of 78 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**48,058,080 tokens** over 95 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 94 of 95 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,909 | 1,100,488 | 1,871,591 | 1,871,591 | 48,058,080 |
| messages per session | 43 | 135 | 202 | 202 | 5,478 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 36 | 39.6% |
| `engineer` | 34 | 37.4% |
| `atomaton` | 13 | 14.3% |
| `designer` | 6 | 6.6% |
| `architect` | 2 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 697 | 25 | 19 | 3.6% |
| `read` | 437 | 23 | 0 | 5.3% |
| `grep` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 97 | 0 | 0 | 0% |
| `check_merge_readiness` | 62 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 1 | 0% |
| `get_issue` | 53 | 2 | 0 | 3.8% |
| `create_pr` | 44 | 8 | 0 | 18.2% |
| `write` | 42 | 0 | 0 | 0% |
| `get_pr` | 40 | 0 | 1 | 0% |
| `get_pr_diff` | 36 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `get_job_log` | 23 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `edit` | 18 | 0 | 0 | 0% |
| `update_pr` | 18 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 1 | 0 | 7.1% |
| `get_workflow_run` | 12 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `list_prs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 9 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `other` | 431 | 61.8% |
| `edit` | 169 | 24.2% |
| `open` | 59 | 8.5% |
| `verify` | 21 | 3% |
| `search` | 17 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 41 | 42.3% |
| `testing` | 27 | 27.8% |
| `object-design` | 14 | 14.4% |
| `screenshot` | 12 | 12.4% |
| `invariant-shape` | 3 | 3.1% |

## Last 30 days

114 sessions.

**Ran to an end without a report:** 24 of 101 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**51,318,109 tokens** over 111 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 110 of 111 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 337,883 | 1,052,609 | 1,495,836 | 1,871,591 | 51,318,109 |
| messages per session | 39 | 132 | 180 | 202 | 6,290 |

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
| `bash` | 799 | 37 | 27 | 4.6% |
| `read` | 453 | 23 | 0 | 5.1% |
| `grep` | 128 | 7 | 1 | 5.5% |
| `load_skill` | 102 | 0 | 1 | 0% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 68 | 0 | 2 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 42 | 1 | 1 | 2.4% |
| `get_pr_diff` | 39 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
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
| `delegate_readonly` | 6 | 0 | 0 | 0% |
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
| `other` | 482 | 60.3% |
| `edit` | 196 | 24.5% |
| `open` | 75 | 9.4% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 42 | 41.2% |
| `testing` | 27 | 26.5% |
| `object-design` | 14 | 13.7% |
| `screenshot` | 13 | 12.7% |
| `invariant-shape` | 4 | 3.9% |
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
| messages per session | 39 | 132 | 180 | 202 | 6,290 |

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
| `bash` | 799 | 37 | 27 | 4.6% |
| `read` | 453 | 23 | 0 | 5.1% |
| `grep` | 128 | 7 | 1 | 5.5% |
| `load_skill` | 102 | 0 | 1 | 0% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 68 | 0 | 2 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 42 | 1 | 1 | 2.4% |
| `get_pr_diff` | 39 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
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
| `delegate_readonly` | 6 | 0 | 0 | 0% |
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
| `other` | 482 | 60.3% |
| `edit` | 196 | 24.5% |
| `open` | 75 | 9.4% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 42 | 41.2% |
| `testing` | 27 | 26.5% |
| `object-design` | 14 | 13.7% |
| `screenshot` | 13 | 12.7% |
| `invariant-shape` | 4 | 3.9% |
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
| messages per session | 39 | 132 | 180 | 202 | 6,293 |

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
| `bash` | 799 | 37 | 27 | 4.6% |
| `read` | 453 | 23 | 0 | 5.1% |
| `grep` | 128 | 7 | 1 | 5.5% |
| `load_skill` | 102 | 0 | 1 | 0% |
| `check_merge_readiness` | 73 | 0 | 0 | 0% |
| `commit_and_push` | 68 | 0 | 2 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 42 | 1 | 1 | 2.4% |
| `get_pr_diff` | 39 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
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
| `delegate_readonly` | 6 | 0 | 0 | 0% |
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
| `other` | 482 | 60.3% |
| `edit` | 196 | 24.5% |
| `open` | 75 | 9.4% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 42 | 41.2% |
| `testing` | 27 | 26.5% |
| `object-design` | 14 | 13.7% |
| `screenshot` | 13 | 12.7% |
| `invariant-shape` | 4 | 3.9% |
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
| **Atomaton Patrol** | (all) | 223 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Patrol | `api graphql` | 71 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| **Atomaton Validate PR** | (all) | 45 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 10 |
| Atomaton Validate PR | `api graphql` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 30 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| **Atomaton Run Watch** | (all) | 25 |
| Atomaton Run Watch | `run list` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Run Watch | `api graphql` | 2 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| Atomaton Run Watch | `pr view` | 1 |

Total: 323 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 7 | 112 | Atomaton Patrol: 12, Atomaton Manual Comment: 30, Atomaton Validate PR: 45, Atomaton Run Watch: 25 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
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
| **51383008230#1** |  |  | 316 | 136 |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 37 |  |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51383008230 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51383008230 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 97 |  |
| 51383008230 | Atomaton Patrol / patrol | `api graphql` | 65 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 37 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 11 |  |
| 51383008230 | Atomaton Patrol / patrol | `label create` | 11 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 8 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |  |
| 51383008230 | Atomaton Patrol / patrol | `run list` | 6 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51383008230 | Atomaton Patrol / patrol | `pr view` | 5 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51383008230 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51383008230 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |  |
| 51383008230 | Atomaton Patrol / patrol | `issue create` | 1 |  |
| 51383008230 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51381095744#1** |  |  | 1 |  |
| 51381095744 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51382360274#1** |  |  | 1 |  |
| 51382360274 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51385402054#1** |  |  | 128 | 21 |
| 51385402054 | Atomaton Runner / run | `api graphql` | 28 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51385402054 | Atomaton Runner / run | `run list` | 12 |  |
| 51385402054 | Atomaton Runner / run | `pr view` | 11 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 5 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51385402054 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...5a8c03f6594113cb6f15d8db72fe72e1005434f7` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51385402054 | Atomaton Runner / run | `label create` | 2 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51385402054 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51385402054 | Atomaton Runner / run | `pr list` | 1 |  |
| **51386839532#1** |  |  | 127 | 40 |
| 51386839532 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51386839532 | Atomaton Runner / run | `run list` | 12 |  |
| 51386839532 | Atomaton Runner / run | `pr view` | 11 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 5 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51386839532 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51386839532 | Atomaton Runner / run | `label create` | 2 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51386839532 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51386839532 | Atomaton Runner / run | `pr list` | 1 |  |
| **51387366149#1** |  |  | 128 | 76 |
| 51387366149 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51387366149 | Atomaton Runner / run | `run list` | 12 |  |
| 51387366149 | Atomaton Runner / run | `pr view` | 11 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 5 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51387366149 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...0795173c69db228e89bc6aa14d457ad3f4f6548c` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51387366149 | Atomaton Runner / run | `label create` | 2 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51387366149 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51387366149 | Atomaton Runner / run | `pr list` | 1 |  |
| **51387570613#1** |  |  | 127 | 82 |
| 51387570613 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51387570613 | Atomaton Runner / run | `run list` | 12 |  |
| 51387570613 | Atomaton Runner / run | `pr view` | 11 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 5 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51387570613 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...a81631cf0c5cac93a0bfced34a6410104378c9f0` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51387570613 | Atomaton Runner / run | `label create` | 2 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51387570613 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51387570613 | Atomaton Runner / run | `pr list` | 1 |  |
| **51387892833#1** |  |  | 127 | 51 |
| 51387892833 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51387892833 | Atomaton Runner / run | `run list` | 12 |  |
| 51387892833 | Atomaton Runner / run | `pr view` | 11 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 5 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51387892833 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51387892833 | Atomaton Runner / run | `label create` | 2 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51387892833 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51387892833 | Atomaton Runner / run | `pr list` | 1 |  |
| **51389643911#1** |  |  | 247 | -693 |
| 51389643911 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 29 |  |
| 51389643911 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51389643911 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51389643911 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 93 |  |
| 51389643911 | Atomaton Patrol / patrol | `api graphql` | 67 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 8 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51389643911 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51389643911 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51389643911 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51389643911 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51389643911 | Atomaton Patrol / patrol | `issue close` | 1 |  |
| 51389643911 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51389643911 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51390465789#1** |  |  | 2 |  |
| 51390465789 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51390465789 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51395678968#1** |  |  | 211 | 9 |
| 51395678968 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51395678968 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51395678968 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |
| 51395678968 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 90 |  |
| 51395678968 | Atomaton Patrol / patrol | `api graphql` | 67 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 8 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51395678968 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51395678968 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51395678968 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51395678968 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 1 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51395678968 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51395678968 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51402426681#1** |  |  | 12 | 3 |
| 51402426681 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51402426681 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51402426681 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |
| 51402426681 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51402426681 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51402426681 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51404046449#1** |  |  | 15 |  |
| 51404046449 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51404046449 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51404046449 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51404046449 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51404046449 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51404046449 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51404046449 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51404046449 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51404247571#1** |  |  | 25 | 6 |
| 51404247571 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51404247571 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51404247571 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51404247571 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51404247571 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51404247571 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51404177266#1** |  |  | 21 |  |
| 51404177266 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51404177266 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51404177266 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51404177266 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51404177266 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51404177266 | Atomaton Validate PR / validate | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51404177266 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51404177266 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51405501102#1** |  |  | 0 |  |
| **51405718970#1** |  |  | 24 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51405718970 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |
| 51405718970 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51406151524#1** |  |  | 15 |  |
| 51406151524 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |

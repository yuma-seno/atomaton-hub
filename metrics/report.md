# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 258 | 12.4% | 44 | 551 | 7 | 6.9 |
| Last 30 days | 298 | 10.7% | 41 | 551 | 7 | 6.5 |
| Last year | 298 | 10.7% | 41 | 551 | 7 | 6.5 |
| All time | 298 | 10.7% | 41 | 551 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 266 |
| `failed` | 32 |

## Last 7 days

94 sessions.

**Ran to an end without a report:** 20 of 86 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**64,718,293 tokens** over 124 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 123 of 124 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 442,557 | 1,072,060 | 1,495,836 | 1,871,591 | 64,718,293 |
| messages per session | 66 | 142 | 202 | 202 | 6,449 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 39.4% |
| `engineer` | 35 | 37.2% |
| `atomaton` | 14 | 14.9% |
| `designer` | 6 | 6.4% |
| `architect` | 2 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 749 | 24 | 16 | 3.2% |
| `read` | 491 | 23 | 0 | 4.7% |
| `grep` | 143 | 9 | 0 | 6.3% |
| `load_skill` | 116 | 0 | 0 | 0% |
| `check_merge_readiness` | 83 | 0 | 0 | 0% |
| `get_issue_comments` | 78 | 0 | 0 | 0% |
| `commit_and_push` | 72 | 0 | 1 | 0% |
| `get_pr` | 61 | 0 | 1 | 0% |
| `write` | 56 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `get_pr_diff` | 52 | 0 | 0 | 0% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `update_pr` | 30 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 1 | 0 | 3.7% |
| `list_workflow_runs` | 26 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 26 | 0 | 0 | 0% |
| `get_branch` | 25 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `get_workflow_run` | 23 | 1 | 0 | 4.3% |
| `edit` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `glob` | 21 | 0 | 0 | 0% |
| `list` | 20 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 1 | 0 | 6.3% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 463 | 61.8% |
| `edit` | 180 | 24% |
| `open` | 61 | 8.1% |
| `verify` | 28 | 3.7% |
| `search` | 17 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 43.1% |
| `testing` | 32 | 27.6% |
| `object-design` | 18 | 15.5% |
| `screenshot` | 12 | 10.3% |
| `invariant-shape` | 4 | 3.4% |

## Last 30 days

117 sessions.

**Ran to an end without a report:** 25 of 109 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**67,978,322 tokens** over 140 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 139 of 140 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 404,852 | 1,056,928 | 1,495,836 | 1,871,591 | 67,978,322 |
| messages per session | 52 | 133 | 180 | 202 | 7,261 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 47 | 40.2% |
| `engineer` | 43 | 36.8% |
| `atomaton` | 18 | 15.4% |
| `designer` | 6 | 5.1% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 851 | 36 | 24 | 4.2% |
| `read` | 507 | 23 | 0 | 4.5% |
| `grep` | 166 | 9 | 1 | 5.4% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 1 | 0 | 1.1% |
| `commit_and_push` | 82 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 63 | 1 | 1 | 1.6% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 23 | 1 | 0 | 4.3% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 514 | 60.4% |
| `edit` | 207 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 34 | 4% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.1% |
| `testing` | 32 | 26.4% |
| `object-design` | 18 | 14.9% |
| `screenshot` | 13 | 10.7% |
| `invariant-shape` | 5 | 4.1% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## Last year

117 sessions.

**Ran to an end without a report:** 25 of 109 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**67,978,322 tokens** over 140 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 139 of 140 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 404,852 | 1,056,928 | 1,495,836 | 1,871,591 | 67,978,322 |
| messages per session | 52 | 133 | 180 | 202 | 7,261 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 47 | 40.2% |
| `engineer` | 43 | 36.8% |
| `atomaton` | 18 | 15.4% |
| `designer` | 6 | 5.1% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 851 | 36 | 24 | 4.2% |
| `read` | 507 | 23 | 0 | 4.5% |
| `grep` | 166 | 9 | 1 | 5.4% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 1 | 0 | 1.1% |
| `commit_and_push` | 82 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 63 | 1 | 1 | 1.6% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 23 | 1 | 0 | 4.3% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 514 | 60.4% |
| `edit` | 207 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 34 | 4% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.1% |
| `testing` | 32 | 26.4% |
| `object-design` | 18 | 14.9% |
| `screenshot` | 13 | 10.7% |
| `invariant-shape` | 5 | 4.1% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## All time

118 sessions.

**Ran to an end without a report:** 25 of 109 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**67,978,322 tokens** over 140 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 139 of 140 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 404,852 | 1,056,928 | 1,495,836 | 1,871,591 | 67,978,322 |
| messages per session | 52 | 133 | 180 | 202 | 7,264 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 47 | 39.8% |
| `engineer` | 44 | 37.3% |
| `atomaton` | 18 | 15.3% |
| `designer` | 6 | 5.1% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 851 | 36 | 24 | 4.2% |
| `read` | 507 | 23 | 0 | 4.5% |
| `grep` | 166 | 9 | 1 | 5.4% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 94 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 1 | 0 | 1.1% |
| `commit_and_push` | 82 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 63 | 1 | 1 | 1.6% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 23 | 1 | 0 | 4.3% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 514 | 60.4% |
| `edit` | 207 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 34 | 4% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.1% |
| `testing` | 32 | 26.4% |
| `object-design` | 18 | 14.9% |
| `screenshot` | 13 | 10.7% |
| `invariant-shape` | 5 | 4.1% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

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
| **Atomaton Runner** | (all) | 1039 |
| Atomaton Runner | `api graphql` | 258 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 176 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 136 |
| Atomaton Runner | `run list` | 96 |
| Atomaton Runner | `pr view` | 74 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 34 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 26 |
| Atomaton Runner | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 16 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 9 |
| Atomaton Runner | `api repos/:repo/pulls` | 9 |
| Atomaton Runner | `api repos/:repo/merges` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 5 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-109` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...602fb6e4738963a37b56e6ee87ffcb4ceb8f9065` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-109` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-105` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-109` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Validate PR** | (all) | 417 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 131 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 49 |
| Atomaton Validate PR | `pr view` | 41 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 33 |
| Atomaton Validate PR | `api graphql` | 29 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 13 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 7 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/838fb99c485cabb11d90f40029e3e7ae5f4378a7/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/7b430bfbffdfadfdc57c36f9646ae71422f3e71c...838fb99c485cabb11d90f40029e3e7ae5f4378a7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/7cebed4fcc7e2aa206e71e8fbf91c9f6bd2e5058...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/838fb99c485cabb11d90f40029e3e7ae5f4378a7/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...a26502d36374641c71ab0dffed6b8e50ccde2593` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...838fb99c485cabb11d90f40029e3e7ae5f4378a7` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 357 |
| Atomaton Patrol | `api graphql` | 98 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Patrol | `run list` | 60 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 59 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 31 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Check** | (all) | 18 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/838fb99c485cabb11d90f40029e3e7ae5f4378a7` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/838fb99c485cabb11d90f40029e3e7ae5f4378a7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1890 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 62 | 3338 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 34 | 2029 | Atomaton Manual Comment: 16, Atomaton Check: 19, Atomaton Validate PR: 375, Atomaton Patrol: 537, Atomaton Run Watch: 24, Atomaton PR Closed: 8, Atomaton Runner: 1027, Atomaton Deploy Entry: 1, Atomaton Update: 18, Atomaton New Release: 3, Atomaton Deploy: 1 |
| 2026-12-23 21:00 | 9 | 327 | Atomaton Runner: 163, Atomaton Patrol: 37, Atomaton Manual Comment: 31, Atomaton Validate PR: 96 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- |
| **51431722004#1** |  |  | 1 |  |  |
| 51431722004 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |
| **51431877255#1** |  |  | 320 | 78 | 21 |
| 51431877255 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 36 |  |  |
| 51431877255 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |
| 51431877255 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |
| 51431877255 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api graphql` | 92 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 73 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `run list` | 60 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 21 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 11 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `pr view` | 4 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / patrol | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |  |  |
| 51431877255 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |
| **51432113401#1** |  |  | 1 |  |  |
| 51432113401 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |
| **51430726199#1** |  |  | 151 | 131 |  |
| 51430726199 | Atomaton Runner / run | `api graphql` | 32 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |  |
| 51430726199 | Atomaton Runner / run | `run list` | 14 |  |  |
| 51430726199 | Atomaton Runner / run | `pr view` | 11 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 4 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51430726199 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `pr list` | 1 |  |  |
| 51430726199 | Atomaton Runner / run | `workflow run` | 1 |  |  |
| **51432798085#1** |  |  | 13 |  |  |
| 51432798085 | Atomaton Validate PR / machinery | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 2 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51432798085 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51433947723#1** |  |  | 8 |  |  |
| 51433947723 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |
| 51433947723 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `run list` | 1 |  |  |
| 51433947723 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |
| **51433876852#1** |  |  | 18 |  |  |
| 51433876852 | Atomaton Validate PR / machinery | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 2 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51433876852 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51433099521#1** |  |  | 145 | 27 | 13 |
| 51433099521 | Atomaton Runner / run | `api graphql` | 24 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |
| 51433099521 | Atomaton Runner / run | `run list` | 18 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |
| 51433099521 | Atomaton Runner / run | `pr view` | 13 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 7 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 3 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |
| 51433099521 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51433099521 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-109` | 1 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51433099521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51433099521 | Atomaton Runner / run | `pr list` | 1 |  |  |
| 51433099521 | Atomaton Runner / run | `workflow run` | 1 |  |  |
| **51434100305#1** |  |  | 12 |  |  |
| 51434100305 | Atomaton Validate PR / machinery | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 2 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51434100305 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51435685664#1** |  |  | 47 |  |  |
| 51435685664 | Atomaton Validate PR / machinery | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api graphql` | 9 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `run list` | 8 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 2 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51435685664 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51436082950#1** |  |  | 172 | 20 | 16 |
| 51436082950 | Atomaton Runner / run | `api graphql` | 36 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |  |
| 51436082950 | Atomaton Runner / run | `pr view` | 16 |  |  |
| 51436082950 | Atomaton Runner / run | `run list` | 16 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 8 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 8 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 4 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51436082950 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-109` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-109` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `pr list` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `pr merge` | 1 |  |  |
| 51436082950 | Atomaton Runner / run | `workflow run` | 1 |  |  |
| **51436622883#1** |  |  | 163 | 28 | 29 |
| 51436622883 | Atomaton Runner / run | `api graphql` | 80 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |
| 51436622883 | Atomaton Runner / run | `run list` | 8 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51436622883 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-109` | 2 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51436622883 | Atomaton Runner / run | `issue comment` | 2 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-105` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `issue close` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `issue view` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `pr list` | 1 |  |  |
| 51436622883 | Atomaton Runner / run | `pr view` | 1 |  |  |
| **51437841006#1** |  |  | 37 | 27 | 2 |
| 51437841006 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 23 |  |  |
| 51437841006 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |
| 51437841006 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |
| 51437841006 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |
| 51437841006 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |
| 51437841006 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |
| **51438135948#1** |  |  | 15 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |
| 51438135948 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |
| **51438207812#1** |  |  | 16 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |
| 51438207812 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |
| **51438199640#1** |  |  | 29 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 2 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 1 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51438199640 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51438275614#1** |  |  | 12 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 2 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `api repos/:repo/compare/7cebed4fcc7e2aa206e71e8fbf91c9f6bd2e5058...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51438275614 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51438770954#1** |  |  | 33 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 2 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/compare/7cebed4fcc7e2aa206e71e8fbf91c9f6bd2e5058...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51439339209#1** |  |  | 11 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51439432297#1** |  |  | 11 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 2 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...a26502d36374641c71ab0dffed6b8e50ccde2593` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |

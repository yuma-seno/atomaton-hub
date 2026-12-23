# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 229 | 14% | 40 | 442 | 7 | 6.5 |
| Last 30 days | 269 | 11.9% | 40 | 442 | 7 | 6.4 |
| Last year | 269 | 11.9% | 40 | 442 | 7 | 6.4 |
| All time | 269 | 11.9% | 40 | 442 | 7 | 6.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 237 |
| `failed` | 32 |

## Last 7 days

91 sessions.

**Ran to an end without a report:** 18 of 82 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**51,971,187 tokens** over 104 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 103 of 104 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,056,928 | 1,495,836 | 1,871,591 | 51,971,187 |
| messages per session | 54 | 135 | 202 | 202 | 5,713 |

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
| `bash` | 705 | 24 | 16 | 3.4% |
| `read` | 450 | 23 | 0 | 5.1% |
| `grep` | 110 | 7 | 0 | 6.4% |
| `load_skill` | 107 | 0 | 0 | 0% |
| `check_merge_readiness` | 67 | 0 | 0 | 0% |
| `get_issue_comments` | 62 | 0 | 0 | 0% |
| `commit_and_push` | 61 | 0 | 1 | 0% |
| `get_issue` | 53 | 2 | 0 | 3.8% |
| `get_pr` | 45 | 0 | 1 | 0% |
| `write` | 45 | 0 | 0 | 0% |
| `create_pr` | 44 | 8 | 0 | 18.2% |
| `get_pr_diff` | 40 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `get_job_log` | 33 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `update_pr` | 21 | 0 | 0 | 0% |
| `list` | 19 | 0 | 0 | 0% |
| `edit` | 18 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `get_workflow_run` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 1 | 0 | 5.9% |
| `glob` | 15 | 0 | 0 | 0% |
| `list_workflow_runs` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `list_prs` | 10 | 0 | 0 | 0% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 8 | 1 | 0 | 12.5% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 434 | 61.6% |
| `edit` | 171 | 24.3% |
| `open` | 60 | 8.5% |
| `verify` | 23 | 3.3% |
| `search` | 17 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 46 | 43% |
| `testing` | 31 | 29% |
| `object-design` | 15 | 14% |
| `screenshot` | 12 | 11.2% |
| `invariant-shape` | 3 | 2.8% |

## Last 30 days

114 sessions.

**Ran to an end without a report:** 23 of 105 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**55,231,216 tokens** over 120 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 119 of 120 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 356,940 | 1,052,609 | 1,495,836 | 1,871,591 | 55,231,216 |
| messages per session | 43 | 132 | 180 | 202 | 6,525 |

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
| `bash` | 807 | 36 | 24 | 4.5% |
| `read` | 466 | 23 | 0 | 4.9% |
| `grep` | 133 | 7 | 1 | 5.3% |
| `load_skill` | 112 | 0 | 1 | 0% |
| `check_merge_readiness` | 78 | 0 | 0 | 0% |
| `commit_and_push` | 71 | 0 | 2 | 0% |
| `get_issue_comments` | 71 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 47 | 1 | 1 | 2.1% |
| `get_pr_diff` | 43 | 0 | 0 | 0% |
| `get_job_log` | 33 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 25 | 8 | 0 | 32% |
| `edit` | 24 | 0 | 0 | 0% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 17 | 0 | 0 | 0% |
| `glob` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_workflow_runs` | 16 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 485 | 60.1% |
| `edit` | 198 | 24.5% |
| `open` | 76 | 9.4% |
| `verify` | 29 | 3.6% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 47 | 42% |
| `testing` | 31 | 27.7% |
| `object-design` | 15 | 13.4% |
| `screenshot` | 13 | 11.6% |
| `invariant-shape` | 4 | 3.6% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## Last year

114 sessions.

**Ran to an end without a report:** 23 of 105 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**55,231,216 tokens** over 120 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 119 of 120 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 356,940 | 1,052,609 | 1,495,836 | 1,871,591 | 55,231,216 |
| messages per session | 43 | 132 | 180 | 202 | 6,525 |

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
| `bash` | 807 | 36 | 24 | 4.5% |
| `read` | 466 | 23 | 0 | 4.9% |
| `grep` | 133 | 7 | 1 | 5.3% |
| `load_skill` | 112 | 0 | 1 | 0% |
| `check_merge_readiness` | 78 | 0 | 0 | 0% |
| `commit_and_push` | 71 | 0 | 2 | 0% |
| `get_issue_comments` | 71 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 47 | 1 | 1 | 2.1% |
| `get_pr_diff` | 43 | 0 | 0 | 0% |
| `get_job_log` | 33 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 25 | 8 | 0 | 32% |
| `edit` | 24 | 0 | 0 | 0% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 17 | 0 | 0 | 0% |
| `glob` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_workflow_runs` | 16 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 485 | 60.1% |
| `edit` | 198 | 24.5% |
| `open` | 76 | 9.4% |
| `verify` | 29 | 3.6% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 47 | 42% |
| `testing` | 31 | 27.7% |
| `object-design` | 15 | 13.4% |
| `screenshot` | 13 | 11.6% |
| `invariant-shape` | 4 | 3.6% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## All time

115 sessions.

**Ran to an end without a report:** 23 of 105 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**55,231,216 tokens** over 120 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 119 of 120 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 356,940 | 1,052,609 | 1,495,836 | 1,871,591 | 55,231,216 |
| messages per session | 41 | 132 | 180 | 202 | 6,528 |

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
| `bash` | 807 | 36 | 24 | 4.5% |
| `read` | 466 | 23 | 0 | 4.9% |
| `grep` | 133 | 7 | 1 | 5.3% |
| `load_skill` | 112 | 0 | 1 | 0% |
| `check_merge_readiness` | 78 | 0 | 0 | 0% |
| `commit_and_push` | 71 | 0 | 2 | 0% |
| `get_issue_comments` | 71 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 47 | 1 | 1 | 2.1% |
| `get_pr_diff` | 43 | 0 | 0 | 0% |
| `get_job_log` | 33 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 25 | 8 | 0 | 32% |
| `edit` | 24 | 0 | 0 | 0% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 17 | 0 | 0 | 0% |
| `glob` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_workflow_runs` | 16 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 485 | 60.1% |
| `edit` | 198 | 24.5% |
| `open` | 76 | 9.4% |
| `verify` | 29 | 3.6% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 47 | 42% |
| `testing` | 31 | 27.7% |
| `object-design` | 15 | 13.4% |
| `screenshot` | 13 | 11.6% |
| `invariant-shape` | 4 | 3.6% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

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
| **Atomaton Runner** | (all) | 1281 |
| Atomaton Runner | `api graphql` | 277 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 207 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 190 |
| Atomaton Runner | `run list` | 124 |
| Atomaton Runner | `pr view` | 100 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 30 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 30 |
| Atomaton Runner | `api rate_limit` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 18 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 18 |
| Atomaton Runner | `label create` | 18 |
| Atomaton Runner | `api repos/:repo/pulls` | 17 |
| Atomaton Runner | `api repos/:repo/merges` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 16 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 11 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Runner | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...35ecf6437ef454f6954fd6f176e05f922abab8b6` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...0795173c69db228e89bc6aa14d457ad3f4f6548c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...5a8c03f6594113cb6f15d8db72fe72e1005434f7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-104` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 479 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 172 |
| Atomaton Patrol | `api graphql` | 132 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 74 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 30 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 337 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 137 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 60 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 37 |
| Atomaton Validate PR | `api graphql` | 26 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 7 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 124 |
| Atomaton Run Watch | `run list` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 20 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Run Watch | `api graphql` | 10 |
| Atomaton Run Watch | `api rate_limit` | 10 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Run Watch | `label create` | 5 |
| Atomaton Run Watch | `pr view` | 5 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| **Atomaton Manual Comment** | (all) | 78 |
| Atomaton Manual Comment | `run list` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| **Atomaton Check** | (all) | 8 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 8 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 2309 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 8 | 175 | Atomaton Validate PR: 119, Atomaton Check: 3, Atomaton Patrol: 53 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51409276308#1** |  |  | 1 |  |
| 51409276308 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51410251702#1** |  |  | 16 |  |
| 51410251702 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51410344230#1** |  |  | 50 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51410344230 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51410344230 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51410344230 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51409997029#1** |  |  | 143 | 32 |
| 51409997029 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51409997029 | Atomaton Runner / run | `run list` | 12 |  |
| 51409997029 | Atomaton Runner / run | `pr view` | 11 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 5 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51409997029 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51409997029 | Atomaton Runner / run | `label create` | 2 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51409997029 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51409997029 | Atomaton Runner / run | `pr list` | 1 |  |
| 51409997029 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51410626832#1** |  |  | 1 |  |
| 51410626832 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51410416009#1** |  |  | 25 | 4 |
| 51410416009 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51410416009 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51410416009 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51411391404#1** |  |  | 0 |  |
| **51410732212#1** |  |  | 131 | 53 |
| 51410732212 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51410732212 | Atomaton Runner / run | `run list` | 14 |  |
| 51410732212 | Atomaton Runner / run | `pr view` | 11 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 4 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51410732212 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51410732212 | Atomaton Runner / run | `label create` | 2 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51410732212 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51410732212 | Atomaton Runner / run | `pr list` | 1 |  |
| **51411658137#1** |  |  | 46 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51411658137 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51411658137 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51411658137 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| **51411446524#1** |  |  | 143 | 48 |
| 51411446524 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51411446524 | Atomaton Runner / run | `run list` | 12 |  |
| 51411446524 | Atomaton Runner / run | `pr view` | 11 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 5 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51411446524 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...0795173c69db228e89bc6aa14d457ad3f4f6548c` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51411446524 | Atomaton Runner / run | `label create` | 2 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51411446524 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51411446524 | Atomaton Runner / run | `pr list` | 1 |  |
| 51411446524 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51411973775#1** |  |  | 1 |  |
| 51411973775 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51412274498#1** |  |  | 16 |  |
| 51412274498 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51412274498 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51412274498 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51412274498 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51412702553#1** |  |  | 44 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51412702553 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51412702553 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51412702553 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51412702553 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51412702553 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51412702553 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51412131739#1** |  |  | 131 | 49 |
| 51412131739 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51412131739 | Atomaton Runner / run | `run list` | 14 |  |
| 51412131739 | Atomaton Runner / run | `pr view` | 11 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 4 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51412131739 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51412131739 | Atomaton Runner / run | `label create` | 2 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51412131739 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51412131739 | Atomaton Runner / run | `pr list` | 1 |  |
| **51412764177#1** |  |  | 25 | 6 |
| 51412764177 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51412764177 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51412764177 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51412764177 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51412764177 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51412764177 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51412711167#1** |  |  | 0 |  |
| **51412813437#1** |  |  | 29 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51412813437 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51412813437 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51413525329#1** |  |  | 1 |  |
| 51413525329 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51413594482#1** |  |  | 1 |  |
| 51413594482 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414267571#1** |  |  | 53 | 64 |
| 51414267571 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 48 |  |
| 51414267571 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51414267571 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51414267571 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |

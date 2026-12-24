# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 292 | 11.3% | 45 | 551 | 7 | 7.1 |
| Last 30 days | 338 | 9.8% | 43 | 551 | 7 | 6.7 |
| Last year | 338 | 9.8% | 43 | 551 | 7 | 6.7 |
| All time | 338 | 9.8% | 43 | 551 | 7 | 6.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 305 |
| `failed` | 33 |

## Last 7 days

99 sessions.

**Ran to an end without a report:** 23 of 91 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**78,981,087 tokens** over 145 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 143 of 145 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 451,405 | 1,072,060 | 1,583,748 | 1,871,591 | 78,981,087 |
| messages per session | 71 | 142 | 202 | 202 | 7,335 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 41 | 41.4% |
| `engineer` | 36 | 36.4% |
| `atomaton` | 14 | 14.1% |
| `designer` | 6 | 6.1% |
| `architect` | 2 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 773 | 23 | 16 | 3% |
| `read` | 611 | 23 | 0 | 3.8% |
| `grep` | 194 | 10 | 0 | 5.2% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `check_merge_readiness` | 96 | 0 | 0 | 0% |
| `get_issue_comments` | 93 | 0 | 0 | 0% |
| `commit_and_push` | 77 | 0 | 1 | 0% |
| `get_pr` | 71 | 0 | 1 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `get_issue` | 59 | 2 | 0 | 3.4% |
| `write` | 58 | 0 | 0 | 0% |
| `create_pr` | 50 | 8 | 0 | 16% |
| `get_job_log` | 44 | 0 | 0 | 0% |
| `fetch` | 39 | 2 | 0 | 5.1% |
| `update_pr` | 35 | 0 | 0 | 0% |
| `merge_base_into_branch` | 30 | 1 | 0 | 3.3% |
| `get_branch` | 29 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `get_workflow_run` | 25 | 1 | 0 | 4% |
| `create_sub_issue` | 22 | 0 | 0 | 0% |
| `list` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `launch_sub_agent` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 478 | 61.8% |
| `edit` | 185 | 23.9% |
| `open` | 63 | 8.2% |
| `verify` | 30 | 3.9% |
| `search` | 17 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 56 | 41.5% |
| `testing` | 39 | 28.9% |
| `object-design` | 23 | 17% |
| `screenshot` | 12 | 8.9% |
| `invariant-shape` | 5 | 3.7% |

## Last 30 days

127 sessions.

**Ran to an end without a report:** 28 of 119 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**82,785,968 tokens** over 165 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 163 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,052,609 | 1,583,748 | 1,871,591 | 82,785,968 |
| messages per session | 55 | 133 | 180 | 202 | 8,223 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 53 | 41.7% |
| `engineer` | 46 | 36.2% |
| `atomaton` | 19 | 15% |
| `designer` | 6 | 4.7% |
| `architect` | 3 | 2.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 886 | 37 | 24 | 4.2% |
| `read` | 627 | 23 | 0 | 3.7% |
| `grep` | 219 | 10 | 1 | 4.6% |
| `load_skill` | 140 | 0 | 1 | 0% |
| `check_merge_readiness` | 108 | 0 | 0 | 0% |
| `get_issue_comments` | 102 | 1 | 0 | 1% |
| `commit_and_push` | 89 | 0 | 2 | 0% |
| `get_pr` | 74 | 1 | 1 | 1.4% |
| `create_pr` | 70 | 14 | 0 | 20% |
| `get_issue` | 66 | 5 | 0 | 7.6% |
| `get_pr_diff` | 66 | 0 | 0 | 0% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 54 | 2 | 0 | 3.7% |
| `get_job_log` | 44 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_pr` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 8 | 0 | 21.1% |
| `request_close_issue` | 37 | 0 | 0 | 0% |
| `update_pr` | 35 | 0 | 0 | 0% |
| `edit` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 3 | 0 | 10.3% |
| `glob` | 29 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 25 | 1 | 0 | 4% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 537 | 60.6% |
| `edit` | 215 | 24.3% |
| `open` | 79 | 8.9% |
| `verify` | 36 | 4.1% |
| `search` | 19 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 57 | 40.7% |
| `testing` | 39 | 27.9% |
| `object-design` | 23 | 16.4% |
| `screenshot` | 13 | 9.3% |
| `invariant-shape` | 6 | 4.3% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

127 sessions.

**Ran to an end without a report:** 28 of 119 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**82,785,968 tokens** over 165 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 163 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,052,609 | 1,583,748 | 1,871,591 | 82,785,968 |
| messages per session | 55 | 133 | 180 | 202 | 8,223 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 53 | 41.7% |
| `engineer` | 46 | 36.2% |
| `atomaton` | 19 | 15% |
| `designer` | 6 | 4.7% |
| `architect` | 3 | 2.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 886 | 37 | 24 | 4.2% |
| `read` | 627 | 23 | 0 | 3.7% |
| `grep` | 219 | 10 | 1 | 4.6% |
| `load_skill` | 140 | 0 | 1 | 0% |
| `check_merge_readiness` | 108 | 0 | 0 | 0% |
| `get_issue_comments` | 102 | 1 | 0 | 1% |
| `commit_and_push` | 89 | 0 | 2 | 0% |
| `get_pr` | 74 | 1 | 1 | 1.4% |
| `create_pr` | 70 | 14 | 0 | 20% |
| `get_issue` | 66 | 5 | 0 | 7.6% |
| `get_pr_diff` | 66 | 0 | 0 | 0% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 54 | 2 | 0 | 3.7% |
| `get_job_log` | 44 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_pr` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 8 | 0 | 21.1% |
| `request_close_issue` | 37 | 0 | 0 | 0% |
| `update_pr` | 35 | 0 | 0 | 0% |
| `edit` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 3 | 0 | 10.3% |
| `glob` | 29 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 25 | 1 | 0 | 4% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 537 | 60.6% |
| `edit` | 215 | 24.3% |
| `open` | 79 | 8.9% |
| `verify` | 36 | 4.1% |
| `search` | 19 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 57 | 40.7% |
| `testing` | 39 | 27.9% |
| `object-design` | 23 | 16.4% |
| `screenshot` | 13 | 9.3% |
| `invariant-shape` | 6 | 4.3% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

128 sessions.

**Ran to an end without a report:** 28 of 119 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**82,785,968 tokens** over 165 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 163 of 165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,052,609 | 1,583,748 | 1,871,591 | 82,785,968 |
| messages per session | 55 | 133 | 180 | 202 | 8,226 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 53 | 41.4% |
| `engineer` | 47 | 36.7% |
| `atomaton` | 19 | 14.8% |
| `designer` | 6 | 4.7% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 886 | 37 | 24 | 4.2% |
| `read` | 627 | 23 | 0 | 3.7% |
| `grep` | 219 | 10 | 1 | 4.6% |
| `load_skill` | 140 | 0 | 1 | 0% |
| `check_merge_readiness` | 108 | 0 | 0 | 0% |
| `get_issue_comments` | 102 | 1 | 0 | 1% |
| `commit_and_push` | 89 | 0 | 2 | 0% |
| `get_pr` | 74 | 1 | 1 | 1.4% |
| `create_pr` | 70 | 14 | 0 | 20% |
| `get_issue` | 66 | 5 | 0 | 7.6% |
| `get_pr_diff` | 66 | 0 | 0 | 0% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 54 | 2 | 0 | 3.7% |
| `get_job_log` | 44 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_pr` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 8 | 0 | 21.1% |
| `request_close_issue` | 37 | 0 | 0 | 0% |
| `update_pr` | 35 | 0 | 0 | 0% |
| `edit` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 3 | 0 | 10.3% |
| `glob` | 29 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 25 | 1 | 0 | 4% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 1 | 0 | 5.9% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 537 | 60.6% |
| `edit` | 215 | 24.3% |
| `open` | 79 | 8.9% |
| `verify` | 36 | 4.1% |
| `search` | 19 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 57 | 40.7% |
| `testing` | 39 | 27.9% |
| `object-design` | 23 | 16.4% |
| `screenshot` | 13 | 9.3% |
| `invariant-shape` | 6 | 4.3% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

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
| **Atomaton Runner** | (all) | 319 |
| Atomaton Runner | `api graphql` | 157 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 65 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 29 |
| Atomaton Runner | `run list` | 21 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-129` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 225 |
| Atomaton Manual Comment | `api graphql` | 120 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 17 |
| Atomaton Manual Comment | `run list` | 12 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue create` | 1 |
| Atomaton Manual Comment | `issue edit` | 1 |
| Atomaton Manual Comment | `issue list` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 121 |
| Atomaton Patrol | `api graphql` | 37 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 18 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 90 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `api graphql` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 10 |
| Atomaton Validate PR | `pr view` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8dc2bd52e121e9de5792692f422ccd687fd190e8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 71 |
| Atomaton PR Closed | `api graphql` | 55 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 835 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 21:00 | 36 | 2003 | 0 | Atomaton Runner: 1015, Atomaton Patrol: 576, Atomaton Manual Comment: 62, Atomaton Validate PR: 309, Atomaton Check: 39, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 34 | 1533 | 118 | Atomaton Validate PR: 172, Atomaton Check: 24, Atomaton Runner: 784, Atomaton Deploy Entry: 2, Atomaton PR Entry: 4, Atomaton Patrol: 469, Atomaton PR Closed: 29, Atomaton Manual Comment: 20, Atomaton Deploy: 2, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 5 |
| 2026-12-23 23:00 | 25 | 1422 | 259 | Atomaton Patrol: 409, Atomaton Validate PR: 109, Atomaton PR Closed: 7, Atomaton Check: 15, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 17, Atomaton Runner: 840 |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 10 | 450 | 60 | Atomaton Validate PR: 90, Atomaton Check: 7, Atomaton Manual Comment: 216, Atomaton Runner: 107, Atomaton Patrol: 30 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51478103735#1** |  |  | 39 | 7 |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 3 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51478103735 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51477432178#1** |  |  | 134 | 27 | 28 | 6 |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51477432178 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51477432178 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 3 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51477432178 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/compare/main...872d589812bbe90992861f240ead87e138b0f58d` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/commits/fd6d72b3a71b37b495684d8f276bc1850fcd7d23/check-runs` | 1 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51477432178 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51477432178 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51478246275#1** |  |  | 118 | 26 | 20 | 10 |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51478246275 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51478246275 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 6 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/compare/main...872d589812bbe90992861f240ead87e138b0f58d` | 4 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51478246275 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51479220836#1** |  |  | 120 | 20 | 56 | 17 |
| 51479220836 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 25 |  |  |  |
| 51479220836 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51479220836 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51479220836 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api graphql` | 31 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 1 |  |  |  |
| 51479220836 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51479220836 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51479220836 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51479939584#1** |  |  | 2 | 0 |  |  |
| 51479939584 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51479939584 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51483682155#1** |  |  | 91 | 20 | 9 | 8 |
| 51483682155 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51483682155 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51483682155 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51483682155 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api graphql` | 31 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 1 |  |  |  |
| 51483682155 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51483682155 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51486214309#1** |  |  | 71 | 2 |  |  |
| 51486214309 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51486214309 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/872d589812bbe90992861f240ead87e138b0f58d/check-runs` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 54 |  |  |  |
| 51486214309 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51486214309 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51486214309 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51486214309 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| **51486218626#1** |  |  | 1 | 0 |  |  |
| 51486218626 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51486246325#1** |  |  | 1 | 0 |  |  |
| 51486246325 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51486315823#1** |  |  | 212 | 42 | 23 | 40 |
| 51486315823 | Atomaton Runner / run | `api graphql` | 121 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 45 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51486315823 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51486315823 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51486315823 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51487099055#1** |  |  | 225 | 32 | 36 | 53 |
| 51487099055 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51487099055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51487099055 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api graphql` | 120 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 46 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `label create` | 3 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/git/ref/heads/atomaton/issue-80` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `issue create` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `issue edit` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `issue list` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51487099055 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51488042335#1** |  |  | 8 | 1 |  |  |
| 51488042335 | Atomaton Validate PR / validate | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 2 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51488042335 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51487525903#1** |  |  | 107 | 14 | 19 | 37 |
| 51487525903 | Atomaton Runner / run | `api graphql` | 36 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51487525903 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 3 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-129` | 2 |  |  |  |
| 51487525903 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51487525903 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51488142285#1** |  |  | 7 | 0 |  |  |
| 51488142285 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51488142285 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51488142285 | Atomaton Check / signal-validation | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 1 |  |  |  |
| 51488142285 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51488142285 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51488142285 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51488142285 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51488353756#1** |  |  | 28 | 4 |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 2 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51488353756 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51488600725#1** |  |  | 30 | 0 | 29 | 3 |
| 51488600725 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 16 |  |  |  |
| 51488600725 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51488600725 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51488600725 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51488600725 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51488600725 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51488670059#1** |  |  | 8 | 1 |  |  |
| 51488670059 | Atomaton Validate PR / validate | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 2 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51488670059 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51488991153#1** |  |  | 30 | 7 |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 2 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51488991153 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51489232866#1** |  |  | 8 | 1 |  |  |
| 51489232866 | Atomaton Validate PR / validate | `api repos/:repo/commits/d8d4eb8fcbd43a49944c50164b0f146fc866d1ca/check-runs` | 2 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51489232866 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51489418757#1** |  |  | 8 | 1 |  |  |
| 51489418757 | Atomaton Validate PR / validate | `api repos/:repo/commits/8dc2bd52e121e9de5792692f422ccd687fd190e8/check-runs` | 2 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51489418757 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

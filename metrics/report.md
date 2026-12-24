# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 302 | 10.9% | 45 | 551 | 7 | 7.1 |
| Last 30 days | 349 | 9.5% | 43 | 551 | 7 | 6.7 |
| Last year | 349 | 9.5% | 43 | 551 | 7 | 6.7 |
| All time | 349 | 9.5% | 43 | 551 | 7 | 6.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 316 |
| `failed` | 33 |

## Last 7 days

99 sessions.

**Ran to an end without a report:** 24 of 91 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**81,145,734 tokens** over 149 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 147 of 149 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,072,060 | 1,583,748 | 1,871,591 | 81,145,734 |
| messages per session | 79 | 142 | 202 | 202 | 7,503 |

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
| `bash` | 786 | 23 | 16 | 2.9% |
| `read` | 623 | 25 | 0 | 4% |
| `grep` | 196 | 12 | 0 | 6.1% |
| `load_skill` | 137 | 0 | 0 | 0% |
| `check_merge_readiness` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 94 | 0 | 0 | 0% |
| `commit_and_push` | 78 | 0 | 1 | 0% |
| `get_pr` | 75 | 0 | 1 | 0% |
| `get_pr_diff` | 66 | 0 | 0 | 0% |
| `get_issue` | 60 | 3 | 0 | 5% |
| `write` | 58 | 0 | 0 | 0% |
| `create_pr` | 51 | 9 | 0 | 17.6% |
| `get_job_log` | 46 | 0 | 0 | 0% |
| `fetch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `merge_base_into_branch` | 31 | 1 | 0 | 3.2% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `list_workflow_runs` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `edit` | 28 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `get_workflow_run` | 27 | 1 | 0 | 3.7% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 22 | 2 | 0 | 9.1% |
| `list` | 21 | 1 | 0 | 4.8% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `launch_sub_agent` | 12 | 2 | 0 | 16.7% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 485 | 61.7% |
| `edit` | 186 | 23.7% |
| `open` | 66 | 8.4% |
| `verify` | 30 | 3.8% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 57 | 41.6% |
| `testing` | 40 | 29.2% |
| `object-design` | 23 | 16.8% |
| `screenshot` | 12 | 8.8% |
| `invariant-shape` | 5 | 3.6% |

## Last 30 days

128 sessions.

**Ran to an end without a report:** 29 of 120 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**85,116,731 tokens** over 170 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 168 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 423,125 | 1,052,609 | 1,583,748 | 1,871,591 | 85,116,731 |
| messages per session | 59 | 133 | 180 | 202 | 8,404 |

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
| `bash` | 901 | 37 | 24 | 4.1% |
| `read` | 639 | 25 | 0 | 3.9% |
| `grep` | 221 | 12 | 1 | 5.4% |
| `load_skill` | 142 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 103 | 1 | 0 | 1% |
| `commit_and_push` | 91 | 0 | 2 | 0% |
| `get_pr` | 78 | 1 | 1 | 1.3% |
| `create_pr` | 71 | 15 | 0 | 21.1% |
| `get_pr_diff` | 69 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 46 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 27 | 1 | 0 | 3.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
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
| `other` | 544 | 60.4% |
| `edit` | 218 | 24.2% |
| `open` | 82 | 9.1% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 58 | 40.8% |
| `testing` | 40 | 28.2% |
| `object-design` | 23 | 16.2% |
| `screenshot` | 13 | 9.2% |
| `invariant-shape` | 6 | 4.2% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

128 sessions.

**Ran to an end without a report:** 29 of 120 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**85,116,731 tokens** over 170 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 168 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 423,125 | 1,052,609 | 1,583,748 | 1,871,591 | 85,116,731 |
| messages per session | 59 | 133 | 180 | 202 | 8,404 |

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
| `bash` | 901 | 37 | 24 | 4.1% |
| `read` | 639 | 25 | 0 | 3.9% |
| `grep` | 221 | 12 | 1 | 5.4% |
| `load_skill` | 142 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 103 | 1 | 0 | 1% |
| `commit_and_push` | 91 | 0 | 2 | 0% |
| `get_pr` | 78 | 1 | 1 | 1.3% |
| `create_pr` | 71 | 15 | 0 | 21.1% |
| `get_pr_diff` | 69 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 46 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 27 | 1 | 0 | 3.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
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
| `other` | 544 | 60.4% |
| `edit` | 218 | 24.2% |
| `open` | 82 | 9.1% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 58 | 40.8% |
| `testing` | 40 | 28.2% |
| `object-design` | 23 | 16.2% |
| `screenshot` | 13 | 9.2% |
| `invariant-shape` | 6 | 4.2% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

129 sessions.

**Ran to an end without a report:** 29 of 120 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**85,116,731 tokens** over 170 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 168 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 423,125 | 1,052,609 | 1,583,748 | 1,871,591 | 85,116,731 |
| messages per session | 55 | 133 | 180 | 202 | 8,407 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 53 | 41.1% |
| `engineer` | 48 | 37.2% |
| `atomaton` | 19 | 14.7% |
| `designer` | 6 | 4.7% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 901 | 37 | 24 | 4.1% |
| `read` | 639 | 25 | 0 | 3.9% |
| `grep` | 221 | 12 | 1 | 5.4% |
| `load_skill` | 142 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 103 | 1 | 0 | 1% |
| `commit_and_push` | 91 | 0 | 2 | 0% |
| `get_pr` | 78 | 1 | 1 | 1.3% |
| `create_pr` | 71 | 15 | 0 | 21.1% |
| `get_pr_diff` | 69 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 64 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 46 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 27 | 1 | 0 | 3.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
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
| `other` | 544 | 60.4% |
| `edit` | 218 | 24.2% |
| `open` | 82 | 9.1% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 58 | 40.8% |
| `testing` | 40 | 28.2% |
| `object-design` | 23 | 16.2% |
| `screenshot` | 13 | 9.2% |
| `invariant-shape` | 6 | 4.2% |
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
| **Atomaton Patrol** | (all) | 166 |
| Atomaton Patrol | `api graphql` | 56 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 37 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Validate PR** | (all) | 110 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton Validate PR | `api graphql` | 10 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...42f7751618223b6d3f847fdb0ead319991131947` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/42f7751618223b6d3f847fdb0ead319991131947` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 9 |
| Atomaton Manual Comment | `run list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 322 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 22:00 | 34 | 1533 | 118 | Atomaton Validate PR: 172, Atomaton Check: 24, Atomaton Runner: 784, Atomaton Deploy Entry: 2, Atomaton PR Entry: 4, Atomaton Patrol: 469, Atomaton PR Closed: 29, Atomaton Manual Comment: 20, Atomaton Deploy: 2, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 5 |
| 2026-12-23 23:00 | 25 | 1422 | 259 | Atomaton Patrol: 409, Atomaton Validate PR: 109, Atomaton PR Closed: 7, Atomaton Check: 15, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 17, Atomaton Runner: 840 |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 39 | 1796 | 313 | Atomaton Validate PR: 382, Atomaton Check: 54, Atomaton Manual Comment: 216, Atomaton Runner: 774, Atomaton Patrol: 368, Atomaton New Release: 2 |
| 2026-12-24 03:00 | 15 | 322 | 47 | Atomaton Patrol: 166, Atomaton Validate PR: 110, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 7, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 9 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51491461658#1** |  |  | 20 | 2 |  |  |
| 51491461658 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 3 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51491461658 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51490880091#1** |  |  | 126 | 24 | 38 | 21 |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51490880091 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51490880091 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51490880091 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 3 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/commits/8dc2bd52e121e9de5792692f422ccd687fd190e8/check-runs` | 1 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51490880091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51490880091 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51491503472#1** |  |  | 0 | 0 |  |  |
| **51491549946#1** |  |  | 42 | 8 |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 2 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51491549946 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51492568564#1** |  |  | 216 | 36 | 162 | 14 |
| 51492568564 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 75 |  |  |  |
| 51492568564 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51492568564 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51492568564 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api graphql` | 50 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 37 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 9 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `pr view` | 4 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 3 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51492568564 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51497375662#1** |  |  | 140 | 33 | 5 | 14 |
| 51497375662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51497375662 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51497375662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api graphql` | 50 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 37 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 9 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `pr view` | 3 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 2 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51497375662 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51497375662 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51498212942#1** |  |  | 3 | 0 |  |  |
| 51498212942 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51498212942 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 51498212942 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **51498293524#1** |  |  | 18 | 0 |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51498293524 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51498293524 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `api repos/:repo/statuses/42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51498293524 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51498345897#1** |  |  | 0 | 0 |  |  |
| **51498360643#1** |  |  | 18 | 1 |  |  |
| 51498360643 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51498360643 | Atomaton Validate PR / machinery | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 2 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51498360643 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51498603961#1** |  |  | 7 | 0 |  |  |
| 51498603961 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51498603961 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51498822250#1** |  |  | 34 | 3 |  |  |
| 51498822250 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51498822250 | Atomaton Validate PR / machinery | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 2 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/statuses` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...42f7751618223b6d3f847fdb0ead319991131947` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51498822250 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51499091710#1** |  |  | 7 | 0 |  |  |
| 51499091710 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51499091710 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51499091928#1** |  |  | 1 | 0 |  |  |
| 51499091928 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51499123686#1** |  |  | 1 | 0 |  |  |
| 51499123686 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51501392657#1** |  |  | 26 | 0 | 25 | 5 |
| 51501392657 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 18 |  |  |  |
| 51501392657 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51501392657 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51501392657 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51501392657 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51502223063#1** |  |  | 8 | 1 |  |  |
| 51502223063 | Atomaton Validate PR / validate | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 2 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51502223063 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51502370261#1** |  |  | 7 | 1 |  |  |
| 51502370261 | Atomaton Validate PR / validate | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 2 |  |  |  |
| 51502370261 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51502370261 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502370261 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51502370261 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502370261 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51502412665#1** |  |  | 43 | 7 |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 3 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502412665 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51503802225#1** |  |  | 9 | 1 |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |

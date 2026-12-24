# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 308 | 10.7% | 47 | 551 | 7 | 7.3 |
| Last 30 days | 355 | 9.3% | 43 | 551 | 7 | 6.9 |
| Last year | 355 | 9.3% | 43 | 551 | 7 | 6.9 |
| All time | 355 | 9.3% | 43 | 551 | 7 | 6.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 322 |
| `failed` | 33 |

## Last 7 days

101 sessions.

**Ran to an end without a report:** 24 of 93 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**84,409,134 tokens** over 155 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 153 of 155 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,056,928 | 1,583,748 | 1,871,591 | 84,409,134 |
| messages per session | 79 | 135 | 180 | 202 | 7,662 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 42 | 41.6% |
| `engineer` | 37 | 36.6% |
| `atomaton` | 14 | 13.9% |
| `designer` | 6 | 5.9% |
| `architect` | 2 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 792 | 23 | 16 | 2.9% |
| `read` | 628 | 25 | 0 | 4% |
| `grep` | 199 | 12 | 0 | 6% |
| `load_skill` | 140 | 0 | 0 | 0% |
| `check_merge_readiness` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 95 | 0 | 0 | 0% |
| `commit_and_push` | 80 | 0 | 1 | 0% |
| `get_pr` | 76 | 0 | 1 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `get_issue` | 60 | 3 | 0 | 5% |
| `write` | 59 | 0 | 0 | 0% |
| `create_pr` | 52 | 9 | 0 | 17.3% |
| `get_job_log` | 49 | 0 | 0 | 0% |
| `fetch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `merge_base_into_branch` | 31 | 1 | 0 | 3.2% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `list_workflow_runs` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `edit` | 28 | 0 | 0 | 0% |
| `get_workflow_run` | 28 | 1 | 0 | 3.6% |
| `glob` | 28 | 0 | 0 | 0% |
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
| `other` | 489 | 61.7% |
| `edit` | 187 | 23.6% |
| `open` | 67 | 8.5% |
| `verify` | 30 | 3.8% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 59 | 42.1% |
| `testing` | 41 | 29.3% |
| `object-design` | 23 | 16.4% |
| `screenshot` | 12 | 8.6% |
| `invariant-shape` | 5 | 3.6% |

## Last 30 days

130 sessions.

**Ran to an end without a report:** 29 of 122 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**88,380,131 tokens** over 176 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 174 of 176 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 88,380,131 |
| messages per session | 59 | 133 | 180 | 202 | 8,563 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 41.5% |
| `engineer` | 48 | 36.9% |
| `atomaton` | 19 | 14.6% |
| `designer` | 6 | 4.6% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 907 | 37 | 24 | 4.1% |
| `read` | 644 | 25 | 0 | 3.9% |
| `grep` | 224 | 12 | 1 | 5.4% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 104 | 1 | 0 | 1% |
| `commit_and_push` | 93 | 0 | 2 | 0% |
| `get_pr` | 79 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 49 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 28 | 1 | 0 | 3.6% |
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
| `other` | 548 | 60.4% |
| `edit` | 219 | 24.1% |
| `open` | 83 | 9.2% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

130 sessions.

**Ran to an end without a report:** 29 of 122 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**88,380,131 tokens** over 176 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 174 of 176 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 88,380,131 |
| messages per session | 59 | 133 | 180 | 202 | 8,563 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 41.5% |
| `engineer` | 48 | 36.9% |
| `atomaton` | 19 | 14.6% |
| `designer` | 6 | 4.6% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 907 | 37 | 24 | 4.1% |
| `read` | 644 | 25 | 0 | 3.9% |
| `grep` | 224 | 12 | 1 | 5.4% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 104 | 1 | 0 | 1% |
| `commit_and_push` | 93 | 0 | 2 | 0% |
| `get_pr` | 79 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 49 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 28 | 1 | 0 | 3.6% |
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
| `other` | 548 | 60.4% |
| `edit` | 219 | 24.1% |
| `open` | 83 | 9.2% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

131 sessions.

**Ran to an end without a report:** 29 of 122 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**88,380,131 tokens** over 176 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 174 of 176 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 88,380,131 |
| messages per session | 55 | 132 | 180 | 202 | 8,566 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 41.2% |
| `engineer` | 49 | 37.4% |
| `atomaton` | 19 | 14.5% |
| `designer` | 6 | 4.6% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 907 | 37 | 24 | 4.1% |
| `read` | 644 | 25 | 0 | 3.9% |
| `grep` | 224 | 12 | 1 | 5.4% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 104 | 1 | 0 | 1% |
| `commit_and_push` | 93 | 0 | 2 | 0% |
| `get_pr` | 79 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 49 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 28 | 1 | 0 | 3.6% |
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
| `other` | 548 | 60.4% |
| `edit` | 219 | 24.1% |
| `open` | 83 | 9.2% |
| `verify` | 36 | 4% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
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
| **Atomaton Runner** | (all) | 865 |
| Atomaton Runner | `api graphql` | 326 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 134 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 93 |
| Atomaton Runner | `run list` | 82 |
| Atomaton Runner | `pr view` | 38 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...7b2c88eb491d4eab099a4c75f8342ccd6339b37e` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-129` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-129` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Manual Comment** | (all) | 217 |
| Atomaton Manual Comment | `api graphql` | 130 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 20 |
| Atomaton Manual Comment | `run list` | 16 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/branches/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 210 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Validate PR | `pr view` | 25 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 13 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 7 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/2f1b84a401e1e3786da51c48cf373344d19daed0...42f7751618223b6d3f847fdb0ead319991131947` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...42f7751618223b6d3f847fdb0ead319991131947` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 195 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 57 |
| Atomaton Patrol | `api graphql` | 41 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...593e17fe9e4c97e291b1e92d021489e62125002b` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Check** | (all) | 24 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/42f7751618223b6d3f847fdb0ead319991131947/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 1 |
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
| **Atomaton Sub-Issue Closed** | (all) | 16 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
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
| **Atomaton Deploy** | (all) | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1558 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 23:00 | 25 | 1422 | 259 | Atomaton Patrol: 409, Atomaton Validate PR: 109, Atomaton PR Closed: 7, Atomaton Check: 15, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 17, Atomaton Runner: 840 |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 39 | 1796 | 313 | Atomaton Validate PR: 382, Atomaton Check: 54, Atomaton Manual Comment: 216, Atomaton Runner: 774, Atomaton Patrol: 368, Atomaton New Release: 2 |
| 2026-12-24 03:00 | 25 | 1509 | 231 | Atomaton Patrol: 283, Atomaton Validate PR: 118, Atomaton PR Closed: 7, Atomaton Deploy: 2, Atomaton Check: 10, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 202, Atomaton Runner: 865 |
| 2026-12-24 04:00 | 12 | 189 | 19 | Atomaton Validate PR: 92, Atomaton Check: 14, Atomaton Patrol: 52, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 16 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51501962500#1** |  |  | 118 | 24 | 27 | 12 |
| 51501962500 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51501962500 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51501962500 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 3 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51501962500 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/compare/main...7b2c88eb491d4eab099a4c75f8342ccd6339b37e` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/commits/593e17fe9e4c97e291b1e92d021489e62125002b/check-runs` | 1 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51501962500 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51502860904#1** |  |  | 1 | 0 |  |  |
| 51502860904 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51502582790#1** |  |  | 155 | 26 | 34 | 26 |
| 51502582790 | Atomaton Runner / run | `api graphql` | 35 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51502582790 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51502582790 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 7 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/compare/main...7b2c88eb491d4eab099a4c75f8342ccd6339b37e` | 4 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51502582790 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-129` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51502582790 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51502885294#1** |  |  | 167 | 13 | 29 | 40 |
| 51502885294 | Atomaton Runner / run | `api graphql` | 97 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51502885294 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-129` | 2 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51502885294 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51502885294 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51503329659#1** |  |  | 131 | 18 | 22 | 21 |
| 51503329659 | Atomaton Runner / run | `api graphql` | 73 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51503329659 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51503329659 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51503802225#1** |  |  | 202 | 22 | 23 | 32 |
| 51503802225 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api graphql` | 127 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/branches/atomaton/issue-80` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51503802225 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51504960621#1** |  |  | 8 | 1 |  |  |
| 51504960621 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51504960621 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51504302958#1** |  |  | 157 | 20 | 21 | 25 |
| 51504302958 | Atomaton Runner / run | `api graphql` | 71 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51504302958 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 8 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51504302958 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51504302958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51504302958 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51504302958 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51504302958 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51505065478#1** |  |  | 7 | 0 |  |  |
| 51505065478 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51505065478 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51505065478 | Atomaton Check / signal-validation | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 1 |  |  |  |
| 51505065478 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51505065478 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51505065478 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51505065478 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51505349009#1** |  |  | 24 | 4 |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51505349009 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51505618317#1** |  |  | 8 | 1 |  |  |
| 51505618317 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51505618317 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51505729550#1** |  |  | 7 | 0 |  |  |
| 51505729550 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51505729550 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51505729550 | Atomaton Check / signal-validation | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 1 |  |  |  |
| 51505729550 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51505729550 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51505729550 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51505729550 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51506036717#1** |  |  | 16 | 4 |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506036717 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51506150377#1** |  |  | 8 | 1 |  |  |
| 51506150377 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51506150377 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51506172775#1** |  |  | 52 | 0 | 51 | -224 |
| 51506172775 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 39 |  |  |  |
| 51506172775 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51506172775 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51506172775 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51506172775 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51506172775 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51506355417#1** |  |  | 7 | 1 |  |  |
| 51506355417 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51506355417 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51506355417 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51506355417 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51506355417 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51506355417 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51506548553#1** |  |  | 15 | 1 |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-118` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51506548553 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51506593737#1** |  |  | 16 | 0 |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51506593737 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| **51506582043#1** |  |  | 21 | 6 |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 2 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51506582043 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51506721210#1** |  |  | 8 | 1 |  |  |
| 51506721210 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51506721210 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

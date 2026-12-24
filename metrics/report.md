# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 343 | 10.8% | 54 | 551 | 8 | 7.5 |
| Last 30 days | 398 | 9.3% | 47 | 551 | 7 | 7.1 |
| Last year | 398 | 9.3% | 47 | 551 | 7 | 7.1 |
| All time | 398 | 9.3% | 47 | 551 | 7 | 7.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 361 |
| `failed` | 33 |
| `context_limit` | 4 |

## Last 7 days

103 sessions.

**Ran to an end without a report:** 23 of 94 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**92,735,434 tokens** over 161 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 159 of 161 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 482,861 | 1,056,928 | 1,871,591 | 2,361,037 | 92,735,434 |
| messages per session | 83 | 135 | 180 | 202 | 8,264 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 42 | 40.8% |
| `engineer` | 40 | 38.8% |
| `atomaton` | 14 | 13.6% |
| `designer` | 5 | 4.9% |
| `architect` | 2 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 835 | 25 | 17 | 3% |
| `read` | 678 | 25 | 0 | 3.7% |
| `grep` | 215 | 12 | 0 | 5.6% |
| `load_skill` | 142 | 0 | 0 | 0% |
| `check_merge_readiness` | 104 | 0 | 1 | 0% |
| `get_issue_comments` | 99 | 0 | 0 | 0% |
| `get_pr` | 83 | 0 | 1 | 0% |
| `commit_and_push` | 82 | 0 | 1 | 0% |
| `get_pr_diff` | 72 | 0 | 0 | 0% |
| `get_issue` | 62 | 3 | 0 | 4.8% |
| `write` | 59 | 0 | 0 | 0% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `create_pr` | 51 | 9 | 0 | 17.6% |
| `fetch` | 46 | 2 | 0 | 4.3% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 1 | 3% |
| `merge_base_into_branch` | 32 | 1 | 0 | 3.1% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `glob` | 31 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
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
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 495 | 59.3% |
| `edit` | 196 | 23.5% |
| `open` | 88 | 10.5% |
| `verify` | 32 | 3.8% |
| `search` | 24 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 42.3% |
| `testing` | 41 | 28.9% |
| `object-design` | 24 | 16.9% |
| `screenshot` | 12 | 8.5% |
| `invariant-shape` | 5 | 3.5% |

## Last 30 days

137 sessions.

**Ran to an end without a report:** 29 of 128 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**97,668,748 tokens** over 187 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 185 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 431,942 | 1,044,285 | 1,871,591 | 2,361,037 | 97,668,748 |
| messages per session | 63 | 132 | 180 | 202 | 9,242 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 57 | 41.6% |
| `engineer` | 52 | 38% |
| `atomaton` | 19 | 13.9% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 958 | 39 | 25 | 4.1% |
| `read` | 694 | 25 | 0 | 3.6% |
| `grep` | 245 | 12 | 1 | 4.9% |
| `load_skill` | 147 | 0 | 1 | 0% |
| `check_merge_readiness` | 119 | 0 | 1 | 0% |
| `get_issue_comments` | 108 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 86 | 1 | 1 | 1.2% |
| `get_pr_diff` | 75 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 69 | 6 | 0 | 8.7% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 61 | 2 | 0 | 3.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 37 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 1 | 3% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 562 | 58.7% |
| `edit` | 228 | 23.8% |
| `open` | 104 | 10.9% |
| `verify` | 38 | 4% |
| `search` | 26 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 41.5% |
| `testing` | 41 | 27.9% |
| `object-design` | 24 | 16.3% |
| `screenshot` | 13 | 8.8% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

137 sessions.

**Ran to an end without a report:** 29 of 128 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**97,668,748 tokens** over 187 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 185 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 431,942 | 1,044,285 | 1,871,591 | 2,361,037 | 97,668,748 |
| messages per session | 63 | 132 | 180 | 202 | 9,242 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 57 | 41.6% |
| `engineer` | 52 | 38% |
| `atomaton` | 19 | 13.9% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 958 | 39 | 25 | 4.1% |
| `read` | 694 | 25 | 0 | 3.6% |
| `grep` | 245 | 12 | 1 | 4.9% |
| `load_skill` | 147 | 0 | 1 | 0% |
| `check_merge_readiness` | 119 | 0 | 1 | 0% |
| `get_issue_comments` | 108 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 86 | 1 | 1 | 1.2% |
| `get_pr_diff` | 75 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 69 | 6 | 0 | 8.7% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 61 | 2 | 0 | 3.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 37 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 1 | 3% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 562 | 58.7% |
| `edit` | 228 | 23.8% |
| `open` | 104 | 10.9% |
| `verify` | 38 | 4% |
| `search` | 26 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 41.5% |
| `testing` | 41 | 27.9% |
| `object-design` | 24 | 16.3% |
| `screenshot` | 13 | 8.8% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

138 sessions.

**Ran to an end without a report:** 29 of 128 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**97,668,748 tokens** over 187 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 185 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 431,942 | 1,044,285 | 1,871,591 | 2,361,037 | 97,668,748 |
| messages per session | 63 | 132 | 180 | 202 | 9,245 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 57 | 41.3% |
| `engineer` | 53 | 38.4% |
| `atomaton` | 19 | 13.8% |
| `designer` | 6 | 4.3% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 958 | 39 | 25 | 4.1% |
| `read` | 694 | 25 | 0 | 3.6% |
| `grep` | 245 | 12 | 1 | 4.9% |
| `load_skill` | 147 | 0 | 1 | 0% |
| `check_merge_readiness` | 119 | 0 | 1 | 0% |
| `get_issue_comments` | 108 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 86 | 1 | 1 | 1.2% |
| `get_pr_diff` | 75 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 69 | 6 | 0 | 8.7% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 61 | 2 | 0 | 3.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 37 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 1 | 3% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 562 | 58.7% |
| `edit` | 228 | 23.8% |
| `open` | 104 | 10.9% |
| `verify` | 38 | 4% |
| `search` | 26 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 41.5% |
| `testing` | 41 | 27.9% |
| `object-design` | 24 | 16.3% |
| `screenshot` | 13 | 8.8% |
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
| **Atomaton Manual Comment** | (all) | 197 |
| Atomaton Manual Comment | `api graphql` | 77 |
| Atomaton Manual Comment | `run list` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 31 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 166 |
| Atomaton Validate PR | `pr view` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `release download` | 14 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/04a44b56240c336aca1ee923dce8833dc57d19cd/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4c120673178bc9b2a0116921513a0ce7297089b0/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...e0abd5777aaa87de74bcd5214167e87502997a3f` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...04a44b56240c336aca1ee923dce8833dc57d19cd` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 163 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 55 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Patrol | `api graphql` | 19 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `run list` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4c120673178bc9b2a0116921513a0ce7297089b0/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Check** | (all) | 27 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `pr view` | 4 |
| Atomaton Check | `run list` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Check | `api repos/:repo/commits/04a44b56240c336aca1ee923dce8833dc57d19cd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4c120673178bc9b2a0116921513a0ce7297089b0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 1 |
| **Atomaton Update** | (all) | 15 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 14 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton PR Entry | `pr view` | 3 |
| Atomaton PR Entry | `run list` | 3 |
| Atomaton PR Entry | `workflow run` | 3 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 1 |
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

Total: 594 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 05:00 | 29 | 1190 | 186 | Atomaton Manual Comment: 14, Atomaton Validate PR: 149, Atomaton Runner: 725, Atomaton Patrol: 174, Atomaton PR Closed: 81, Atomaton Deploy: 2, Atomaton Check: 22, Atomaton Deploy Entry: 2, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 06:00 | 3 | 90 | 12 | Atomaton Patrol: 88, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 3 | 86 | 12 | Atomaton Patrol: 84, Atomaton New Release: 2 |
| 2026-12-24 08:00 | 11 | 188 | 18 | Atomaton Patrol: 100, Atomaton Validate PR: 52, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Check: 7, Atomaton Update: 17, Atomaton Deploy Entry: 1 |
| 2026-12-24 09:00 | 17 | 413 | 51 | Atomaton Patrol: 103, Atomaton Validate PR: 80, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton Check: 15, Atomaton Update: 17, Atomaton New Release: 3, Atomaton Manual Comment: 182, Atomaton PR Entry: 4 |
| 2026-12-24 10:00 | 24 | 374 | 44 | Atomaton Manual Comment: 15, Atomaton Patrol: 163, Atomaton Validate PR: 139, Atomaton PR Closed: 7, Atomaton Check: 20, Atomaton Deploy: 1, Atomaton PR Entry: 10, Atomaton Update: 15, Atomaton Deploy Entry: 1, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51562639280#1** |  |  | 15 | 0 |  |  |
| 51562639280 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51562639280 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `api repos/:repo/statuses/e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51562639280 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51562712041#1** |  |  | 18 | 1 |  |  |
| 51562712041 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51562712041 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 2 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51562712041 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51562907091#1** |  |  | 7 | 0 |  |  |
| 51562907091 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51562907091 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51563227668#1** |  |  | 0 | 0 |  |  |
| **51563230189#1** |  |  | 5 | 0 |  |  |
| 51563230189 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51563230189 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51563230189 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51563230189 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51563230189 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51563280520#1** |  |  | 9 | 1 |  |  |
| 51563280520 | Atomaton Validate PR / validate | `api repos/:repo/commits/04a44b56240c336aca1ee923dce8833dc57d19cd/check-runs` | 2 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51563280520 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51563296075#1** |  |  | 35 | 3 |  |  |
| 51563296075 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51563296075 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 2 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/statuses` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/statuses` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...e0abd5777aaa87de74bcd5214167e87502997a3f` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51563296075 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51563506130#1** |  |  | 7 | 0 |  |  |
| 51563506130 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `api repos/:repo/commits/04a44b56240c336aca1ee923dce8833dc57d19cd/check-runs` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51563506130 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51564092177#1** |  |  | 7 | 0 |  |  |
| 51564092177 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e0abd5777aaa87de74bcd5214167e87502997a3f/check-runs` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51564092177 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51564092957#1** |  |  | 1 | 0 |  |  |
| 51564092957 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51564313731#1** |  |  | 1 | 0 |  |  |
| 51564313731 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51564280000#1** |  |  | 23 | 3 |  |  |
| 51564280000 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...04a44b56240c336aca1ee923dce8833dc57d19cd` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/commits/04a44b56240c336aca1ee923dce8833dc57d19cd/check-runs` | 3 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...04a44b56240c336aca1ee923dce8833dc57d19cd` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| 51564280000 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51564663135#1** |  |  | 0 | 0 |  |  |
| **51564667508#1** |  |  | 5 | 0 |  |  |
| 51564667508 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51564667508 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51564667508 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51564667508 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51564667508 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51564715988#1** |  |  | 14 | 1 |  |  |
| 51564715988 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 2 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51564715988 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51564903153#1** |  |  | 6 | 0 |  |  |
| 51564903153 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51564903153 | Atomaton Check / signal-validation | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 1 |  |  |  |
| 51564903153 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51564903153 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51564903153 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51564903153 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51565379834#1** |  |  | 20 | 3 |  |  |
| 51565379834 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 3 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51565379834 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51566325120#1** |  |  | 13 | 1 |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51566325120 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51566382903#1** |  |  | 20 | 6 |  |  |
| 51566382903 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 2 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/compare/f62119f19a8a05e0dcf759f45c54db2e891504d6...1cdeba86241770436c45f3ce2af03b57f47a0630` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51566382903 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51566756175#1** |  |  | 92 | 13 | 50 | 5 |
| 51566756175 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api graphql` | 6 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `api repos/:repo/commits/1cdeba86241770436c45f3ce2af03b57f47a0630/check-runs` | 1 |  |  |  |
| 51566756175 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51566756175 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 51566756175 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 42 |  |  |  |
| 51566756175 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51566756175 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51566756175 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |

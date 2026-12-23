# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 224 | 12.1% | 34 | 442 | 7 | 6.0 |
| Last 30 days | 224 | 12.1% | 34 | 442 | 7 | 6.0 |
| Last year | 224 | 12.1% | 34 | 442 | 7 | 6.0 |
| All time | 224 | 12.1% | 34 | 442 | 7 | 6.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 197 |
| `failed` | 27 |

## Last 7 days

95 sessions.

**Ran to an end without a report:** 18 of 87 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,172,444 tokens** over 94 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 93 of 94 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,172,444 |
| messages per session | 32 | 133 | 202 | 202 | 5,118 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 36.8% |
| `reviewer` | 35 | 36.8% |
| `atomaton` | 16 | 16.8% |
| `designer` | 6 | 6.3% |
| `architect` | 3 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 723 | 33 | 23 | 4.6% |
| `read` | 314 | 23 | 0 | 7.3% |
| `grep` | 77 | 3 | 1 | 3.9% |
| `load_skill` | 66 | 0 | 1 | 0% |
| `check_merge_readiness` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 53 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 28 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_job_log` | 16 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `update_pr` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 8 | 0 | 0 | 0% |
| `glob` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `mark_ready_for_review` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 450 | 62.2% |
| `edit` | 187 | 25.9% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 43.9% |
| `screenshot` | 13 | 19.7% |
| `testing` | 13 | 19.7% |
| `object-design` | 6 | 9.1% |
| `invariant-shape` | 3 | 4.5% |
| `pipeline-setup` | 1 | 1.5% |
| `visual-design` | 1 | 1.5% |

## Last 30 days

95 sessions.

**Ran to an end without a report:** 18 of 87 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,172,444 tokens** over 94 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 93 of 94 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,172,444 |
| messages per session | 32 | 133 | 202 | 202 | 5,118 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 36.8% |
| `reviewer` | 35 | 36.8% |
| `atomaton` | 16 | 16.8% |
| `designer` | 6 | 6.3% |
| `architect` | 3 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 723 | 33 | 23 | 4.6% |
| `read` | 314 | 23 | 0 | 7.3% |
| `grep` | 77 | 3 | 1 | 3.9% |
| `load_skill` | 66 | 0 | 1 | 0% |
| `check_merge_readiness` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 53 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 28 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_job_log` | 16 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `update_pr` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 8 | 0 | 0 | 0% |
| `glob` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `mark_ready_for_review` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 450 | 62.2% |
| `edit` | 187 | 25.9% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 43.9% |
| `screenshot` | 13 | 19.7% |
| `testing` | 13 | 19.7% |
| `object-design` | 6 | 9.1% |
| `invariant-shape` | 3 | 4.5% |
| `pipeline-setup` | 1 | 1.5% |
| `visual-design` | 1 | 1.5% |

## Last year

95 sessions.

**Ran to an end without a report:** 18 of 87 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**41,172,444 tokens** over 94 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 93 of 94 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,172,444 |
| messages per session | 32 | 133 | 202 | 202 | 5,118 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 36.8% |
| `reviewer` | 35 | 36.8% |
| `atomaton` | 16 | 16.8% |
| `designer` | 6 | 6.3% |
| `architect` | 3 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 723 | 33 | 23 | 4.6% |
| `read` | 314 | 23 | 0 | 7.3% |
| `grep` | 77 | 3 | 1 | 3.9% |
| `load_skill` | 66 | 0 | 1 | 0% |
| `check_merge_readiness` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 53 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 28 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_job_log` | 16 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `update_pr` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 8 | 0 | 0 | 0% |
| `glob` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `mark_ready_for_review` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 450 | 62.2% |
| `edit` | 187 | 25.9% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 43.9% |
| `screenshot` | 13 | 19.7% |
| `testing` | 13 | 19.7% |
| `object-design` | 6 | 9.1% |
| `invariant-shape` | 3 | 4.5% |
| `pipeline-setup` | 1 | 1.5% |
| `visual-design` | 1 | 1.5% |

## All time

96 sessions.

**Ran to an end without a report:** 18 of 87 sessions whose last run the core recorded as `completed` — 20.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**41,172,444 tokens** over 94 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 93 of 94 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 309,749 | 1,044,285 | 1,871,591 | 1,871,591 | 41,172,444 |
| messages per session | 32 | 133 | 202 | 202 | 5,121 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 36 | 37.5% |
| `reviewer` | 35 | 36.5% |
| `atomaton` | 16 | 16.7% |
| `designer` | 6 | 6.3% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 723 | 33 | 23 | 4.6% |
| `read` | 314 | 23 | 0 | 7.3% |
| `grep` | 77 | 3 | 1 | 3.9% |
| `load_skill` | 66 | 0 | 1 | 0% |
| `check_merge_readiness` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 53 | 1 | 0 | 1.9% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 46 | 5 | 1 | 10.9% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 29 | 1 | 1 | 3.4% |
| `get_pr_diff` | 28 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_job_log` | 16 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `update_pr` | 14 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 8 | 0 | 0 | 0% |
| `glob` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `mark_ready_for_review` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 450 | 62.2% |
| `edit` | 187 | 25.9% |
| `open` | 48 | 6.6% |
| `verify` | 20 | 2.8% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 29 | 43.9% |
| `screenshot` | 13 | 19.7% |
| `testing` | 13 | 19.7% |
| `object-design` | 6 | 9.1% |
| `invariant-shape` | 3 | 4.5% |
| `pipeline-setup` | 1 | 1.5% |
| `visual-design` | 1 | 1.5% |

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
| **Atomaton Runner** | (all) | 399 |
| Atomaton Runner | `api graphql` | 86 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 62 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 58 |
| Atomaton Runner | `run list` | 38 |
| Atomaton Runner | `pr view` | 33 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 15 |
| Atomaton Runner | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `api repos/:repo/merges` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Runner | `label create` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 168 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 52 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 27 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 158 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 44 |
| Atomaton Patrol | `api graphql` | 39 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 33 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 50 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Run Watch | `api graphql` | 4 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| **Atomaton Manual Comment** | (all) | 32 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| **Atomaton Check** | (all) | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |

Total: 809 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 08:00 | 7 | 38 | Atomaton PR Closed: 14, Atomaton Manual Comment: 5, Atomaton Run Watch: 17, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-23 09:00 | 10 | 675 | Atomaton Patrol: 249, Atomaton Manual Comment: 16, Atomaton Validate PR: 95, Atomaton Run Watch: 25, Atomaton Check: 2, Atomaton Runner: 286, Atomaton New Release: 2 |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 5 | 125 | Atomaton Patrol: 22, Atomaton Manual Comment: 16, Atomaton Validate PR: 62, Atomaton Run Watch: 25 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51330084663#1** |  |  | 104 | 25 |
| 51330084663 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51330084663 | Atomaton Runner / run | `run list` | 8 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51330084663 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-86` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51330084663 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51330084663 | Atomaton Runner / run | `label create` | 1 |  |
| 51330084663 | Atomaton Runner / run | `pr list` | 1 |  |
| **51331270859#1** |  |  | 33 |  |
| 51331270859 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51331270859 | Atomaton Check / launch-gate | `api graphql` | 12 |  |
| 51331270859 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51331270859 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 6 |  |
| 51331270859 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-81` | 1 |  |
| 51331270859 | Atomaton Check / launch-gate | `issue comment` | 1 |  |
| 51331270859 | Atomaton Check / launch-gate | `issue edit` | 1 |  |
| 51331270859 | Atomaton Check / launch-gate | `label create` | 1 |  |
| 51331270859 | Atomaton Check / launch-gate | `workflow run` | 1 |  |
| **51330822608#1** |  |  | 155 | 32 |
| 51330822608 | Atomaton Runner / run | `api graphql` | 72 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 38 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51330822608 | Atomaton Runner / run | `run list` | 12 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51330822608 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51330822608 | Atomaton Runner / run | `label create` | 2 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51330822608 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51330822608 | Atomaton Runner / run | `pr list` | 1 |  |
| **51332321310#1** |  |  | 47 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51332321310 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51332321310 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51332321310 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 1 |  |
| 51332321310 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51332321310 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51332321310 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51331617864#1** |  |  | 100 | 38 |
| 51331617864 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51331617864 | Atomaton Runner / run | `run list` | 8 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51331617864 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51331617864 | Atomaton Runner / run | `label create` | 2 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51331617864 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-87` | 1 |  |
| 51331617864 | Atomaton Runner / run | `pr list` | 1 |  |
| **51332533065#1** |  |  | 1 |  |
| 51332533065 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51333245586#1** |  |  | 145 | 42 |
| 51333245586 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51333245586 | Atomaton Runner / run | `run list` | 12 |  |
| 51333245586 | Atomaton Runner / run | `pr view` | 11 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 5 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51333245586 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51333245586 | Atomaton Runner / run | `label create` | 2 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51333245586 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51333245586 | Atomaton Runner / run | `pr list` | 1 |  |
| 51333245586 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51333932206#1** |  |  | 136 | 40 |
| 51333932206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 22 |  |
| 51333932206 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51333932206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51333932206 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 44 |  |
| 51333932206 | Atomaton Patrol / patrol | `api graphql` | 35 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 4 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51333932206 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51333932206 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51333932206 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51333932206 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51333932206 | Atomaton Patrol / patrol | `label create` | 1 |  |
| 51333932206 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51334616405#1** |  |  | 34 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51334616405 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51334616405 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51334616405 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51334616405 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51333837646#1** |  |  | 129 | 88 |
| 51333837646 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51333837646 | Atomaton Runner / run | `run list` | 14 |  |
| 51333837646 | Atomaton Runner / run | `pr view` | 11 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 4 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51333837646 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51333837646 | Atomaton Runner / run | `label create` | 2 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/commits/e6ec542c6cef328aa292e6eeb6d08ca9ed4d5954/check-runs` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51333837646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51333837646 | Atomaton Runner / run | `pr list` | 1 |  |
| **51334923395#1** |  |  | 1 |  |
| 51334923395 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51336263101#1** |  |  | 16 |  |
| 51336263101 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51336263101 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51336263101 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51336263101 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51336325460#1** |  |  | 25 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51336325460 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51336325460 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51336325460 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51336385747#1** |  |  | 25 | 4 |
| 51336385747 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51336385747 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51336385747 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51336385747 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51336912972#1** |  |  | 125 | 38 |
| 51336912972 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51336912972 | Atomaton Runner / run | `run list` | 12 |  |
| 51336912972 | Atomaton Runner / run | `pr view` | 11 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 5 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51336912972 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...7c4d0c7ac34157d3258b5823bfe3592c40a9e639` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51336912972 | Atomaton Runner / run | `label create` | 2 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51336912972 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51336912972 | Atomaton Runner / run | `pr list` | 1 |  |
| **51339447819#1** |  |  | 22 | 14 |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 11 |  |
| 51339447819 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51339447819 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51339447819 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51339447819 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51340799574#1** |  |  | 16 |  |
| 51340799574 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51340799574 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51340926352#1** |  |  | 25 | 4 |
| 51340926352 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51340926352 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51340926352 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51340926352 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51340864132#1** |  |  | 25 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51340864132 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51340864132 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c4d0c7ac34157d3258b5823bfe3592c40a9e639/check-runs` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51340864132 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51343681382#1** |  |  | 37 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51343681382 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51343681382 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51343681382 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51343681382 | Atomaton Validate PR / validate | `workflow view` | 1 |  |

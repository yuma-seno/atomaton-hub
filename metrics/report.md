# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 232 | 11.6% | 36 | 442 | 7 | 6.0 |
| Last 30 days | 232 | 11.6% | 36 | 442 | 7 | 6.0 |
| Last year | 232 | 11.6% | 36 | 442 | 7 | 6.0 |
| All time | 232 | 11.6% | 36 | 442 | 7 | 6.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 205 |
| `failed` | 27 |

## Last 7 days

98 sessions.

**Ran to an end without a report:** 18 of 90 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**44,417,317 tokens** over 100 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 99 of 100 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 327,408 | 1,044,285 | 1,871,591 | 1,871,591 | 44,417,317 |
| messages per session | 37 | 133 | 202 | 202 | 5,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 38.8% |
| `engineer` | 35 | 35.7% |
| `atomaton` | 16 | 16.3% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 735 | 35 | 23 | 4.8% |
| `read` | 367 | 23 | 0 | 6.3% |
| `grep` | 103 | 6 | 1 | 5.8% |
| `load_skill` | 74 | 0 | 1 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 55 | 1 | 0 | 1.8% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 47 | 5 | 1 | 10.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 32 | 1 | 1 | 3.1% |
| `get_pr_diff` | 32 | 0 | 0 | 0% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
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
| `other` | 456 | 62% |
| `edit` | 188 | 25.6% |
| `open` | 53 | 7.2% |
| `verify` | 20 | 2.7% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 32 | 43.2% |
| `testing` | 16 | 21.6% |
| `screenshot` | 13 | 17.6% |
| `object-design` | 8 | 10.8% |
| `invariant-shape` | 3 | 4.1% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## Last 30 days

98 sessions.

**Ran to an end without a report:** 18 of 90 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**44,417,317 tokens** over 100 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 99 of 100 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 327,408 | 1,044,285 | 1,871,591 | 1,871,591 | 44,417,317 |
| messages per session | 37 | 133 | 202 | 202 | 5,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 38.8% |
| `engineer` | 35 | 35.7% |
| `atomaton` | 16 | 16.3% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 735 | 35 | 23 | 4.8% |
| `read` | 367 | 23 | 0 | 6.3% |
| `grep` | 103 | 6 | 1 | 5.8% |
| `load_skill` | 74 | 0 | 1 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 55 | 1 | 0 | 1.8% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 47 | 5 | 1 | 10.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 32 | 1 | 1 | 3.1% |
| `get_pr_diff` | 32 | 0 | 0 | 0% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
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
| `other` | 456 | 62% |
| `edit` | 188 | 25.6% |
| `open` | 53 | 7.2% |
| `verify` | 20 | 2.7% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 32 | 43.2% |
| `testing` | 16 | 21.6% |
| `screenshot` | 13 | 17.6% |
| `object-design` | 8 | 10.8% |
| `invariant-shape` | 3 | 4.1% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## Last year

98 sessions.

**Ran to an end without a report:** 18 of 90 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**44,417,317 tokens** over 100 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 99 of 100 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 327,408 | 1,044,285 | 1,871,591 | 1,871,591 | 44,417,317 |
| messages per session | 37 | 133 | 202 | 202 | 5,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 38.8% |
| `engineer` | 35 | 35.7% |
| `atomaton` | 16 | 16.3% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 735 | 35 | 23 | 4.8% |
| `read` | 367 | 23 | 0 | 6.3% |
| `grep` | 103 | 6 | 1 | 5.8% |
| `load_skill` | 74 | 0 | 1 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 55 | 1 | 0 | 1.8% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 47 | 5 | 1 | 10.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 32 | 1 | 1 | 3.1% |
| `get_pr_diff` | 32 | 0 | 0 | 0% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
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
| `other` | 456 | 62% |
| `edit` | 188 | 25.6% |
| `open` | 53 | 7.2% |
| `verify` | 20 | 2.7% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 32 | 43.2% |
| `testing` | 16 | 21.6% |
| `screenshot` | 13 | 17.6% |
| `object-design` | 8 | 10.8% |
| `invariant-shape` | 3 | 4.1% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

## All time

99 sessions.

**Ran to an end without a report:** 18 of 90 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**44,417,317 tokens** over 100 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 99 of 100 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 327,408 | 1,044,285 | 1,871,591 | 1,871,591 | 44,417,317 |
| messages per session | 33 | 133 | 202 | 202 | 5,438 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 38.4% |
| `engineer` | 36 | 36.4% |
| `atomaton` | 16 | 16.2% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 735 | 35 | 23 | 4.8% |
| `read` | 367 | 23 | 0 | 6.3% |
| `grep` | 103 | 6 | 1 | 5.8% |
| `load_skill` | 74 | 0 | 1 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `create_pr` | 55 | 13 | 0 | 23.6% |
| `get_issue_comments` | 55 | 1 | 0 | 1.8% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_issue` | 47 | 5 | 1 | 10.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 32 | 1 | 1 | 3.1% |
| `get_pr_diff` | 32 | 0 | 0 | 0% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 1 | 14.3% |
| `merge_base_into_branch` | 21 | 8 | 0 | 38.1% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `update_pr` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `get_workflow_run` | 10 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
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
| `other` | 456 | 62% |
| `edit` | 188 | 25.6% |
| `open` | 53 | 7.2% |
| `verify` | 20 | 2.7% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 32 | 43.2% |
| `testing` | 16 | 21.6% |
| `screenshot` | 13 | 17.6% |
| `object-design` | 8 | 10.8% |
| `invariant-shape` | 3 | 4.1% |
| `pipeline-setup` | 1 | 1.4% |
| `visual-design` | 1 | 1.4% |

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
| **Atomaton Patrol** | (all) | 301 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 102 |
| Atomaton Patrol | `api graphql` | 92 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 26 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 1 |
| **Atomaton Runner** | (all) | 258 |
| Atomaton Runner | `api graphql` | 54 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 36 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Runner | `run list` | 26 |
| Atomaton Runner | `pr view` | 23 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 11 |
| Atomaton Runner | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/merges` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Runner | `api repos/:repo/collaborators` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `pr list` | 2 |
| Atomaton Runner | `api repos/:repo/commits/6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b/check-runs` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 61 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 13 |
| Atomaton Validate PR | `api graphql` | 10 |
| Atomaton Validate PR | `pr view` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 50 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Run Watch | `api graphql` | 4 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |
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
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Check** | (all) | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |

Total: 705 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 09:00 | 10 | 675 | Atomaton Patrol: 249, Atomaton Manual Comment: 16, Atomaton Validate PR: 95, Atomaton Run Watch: 25, Atomaton Check: 2, Atomaton Runner: 286, Atomaton New Release: 2 |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 10 | 563 | Atomaton Patrol: 301, Atomaton Manual Comment: 32, Atomaton Validate PR: 50, Atomaton Run Watch: 50, Atomaton Runner: 128, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51345006735#1** |  |  | 170 | 100 |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 30 |  |
| 51345006735 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51345006735 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 54 |  |
| 51345006735 | Atomaton Patrol / patrol | `api graphql` | 42 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 11 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51345006735 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51345006735 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |  |
| 51345006735 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51345006735 | Atomaton Patrol / patrol | `label create` | 2 |  |
| 51345006735 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51345006735 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51344567559#1** |  |  | 145 | 132 |
| 51344567559 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51344567559 | Atomaton Runner / run | `run list` | 12 |  |
| 51344567559 | Atomaton Runner / run | `pr view` | 11 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/commits/6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b/check-runs` | 5 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344567559 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51344567559 | Atomaton Runner / run | `label create` | 2 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51344567559 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51344567559 | Atomaton Runner / run | `pr list` | 1 |  |
| 51344567559 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51345274173#1** |  |  | 0 |  |
| **51345421292#1** |  |  | 1 |  |
| 51345421292 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51344845159#1** |  |  | 131 | 125 |
| 51344845159 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51344845159 | Atomaton Runner / run | `run list` | 14 |  |
| 51344845159 | Atomaton Runner / run | `pr view` | 11 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 4 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51344845159 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51344845159 | Atomaton Runner / run | `label create` | 2 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/commits/c680a5d67a0622dc9f8423def964c455c8f68e7f/check-runs` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51344845159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51344845159 | Atomaton Runner / run | `pr list` | 1 |  |
| 51344845159 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51345485645#1** |  |  | 11 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51345485645 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51345485645 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| **51346082180#1** |  |  | 0 |  |
| **51346186431#1** |  |  | 1 |  |
| 51346186431 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51345318589#1** |  |  | 130 | 59 |
| 51345318589 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51345318589 | Atomaton Runner / run | `run list` | 14 |  |
| 51345318589 | Atomaton Runner / run | `pr view` | 11 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 4 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51345318589 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51345318589 | Atomaton Runner / run | `label create` | 2 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/commits/6bc2fa8c51d6abffa09a48d66f3348cffeb63d4b/check-runs` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51345318589 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51345318589 | Atomaton Runner / run | `pr list` | 1 |  |
| 51345318589 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51346370758#1** |  |  | 11 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51346370758 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51346370758 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| **51351467151#1** |  |  | 169 | 38 |
| 51351467151 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 20 |  |
| 51351467151 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51351467151 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51351467151 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 50 |  |
| 51351467151 | Atomaton Patrol / patrol | `api graphql` | 46 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 4 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51351467151 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51351467151 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51351467151 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 2 |  |
| 51351467151 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 1 |  |
| 51351467151 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 1 |  |
| 51351467151 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51351467151 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51352389395#1** |  |  | 2 |  |
| 51352389395 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51352389395 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51356177180#1** |  |  | 16 |  |
| 51356177180 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51356177180 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51356177180 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51356177180 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51356522345#1** |  |  | 25 |  |
| 51356522345 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51356522345 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51356522345 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51356522345 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51356522345 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51356522345 | Atomaton Validate PR / validate | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |  |
| 51356522345 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51356522345 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51356284961#1** |  |  | 16 |  |
| 51356284961 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51356284961 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51356284961 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51356284961 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51356599716#1** |  |  | 25 | 7 |
| 51356599716 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51356599716 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51356599716 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51356599716 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51356599716 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51356599716 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51356811684#1** |  |  | 25 |  |
| 51356811684 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51356811684 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51356811684 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51356811684 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51356811684 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51356811684 | Atomaton Validate PR / validate | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |  |
| 51356811684 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51356811684 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51356885031#1** |  |  | 25 | 7 |
| 51356885031 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51356885031 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51356885031 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51356885031 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51356885031 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51356885031 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51357318700#1** |  |  | 132 | 23 |
| 51357318700 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 52 |  |
| 51357318700 | Atomaton Patrol / patrol | `api graphql` | 42 |  |
| 51357318700 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |
| 51357318700 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 4 |  |
| 51357318700 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51357318700 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51357318700 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51357318700 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51357318700 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51357318700 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |
| 51357318700 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51357318700 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51357318700 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51357318700 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51357226628#1** |  |  | 128 | 61 |
| 51357226628 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51357226628 | Atomaton Runner / run | `pr view` | 12 |  |
| 51357226628 | Atomaton Runner / run | `run list` | 12 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 6 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |  |
| 51357226628 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51357226628 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51357226628 | Atomaton Runner / run | `label create` | 1 |  |
| 51357226628 | Atomaton Runner / run | `pr list` | 1 |  |

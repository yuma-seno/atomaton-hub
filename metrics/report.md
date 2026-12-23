# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 238 | 11.3% | 37 | 442 | 7 | 6.3 |
| Last 30 days | 238 | 11.3% | 37 | 442 | 7 | 6.3 |
| Last year | 238 | 11.3% | 37 | 442 | 7 | 6.3 |
| All time | 238 | 11.3% | 37 | 442 | 7 | 6.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 211 |
| `failed` | 27 |

## Last 7 days

99 sessions.

**Ran to an end without a report:** 18 of 91 sessions whose last run the core recorded as `completed` — 19.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**47,876,995 tokens** over 104 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 103 of 104 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 47,876,995 |
| messages per session | 37 | 135 | 202 | 202 | 5,603 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 39.4% |
| `engineer` | 35 | 35.4% |
| `atomaton` | 16 | 16.2% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 739 | 35 | 21 | 4.7% |
| `read` | 391 | 23 | 0 | 5.9% |
| `grep` | 113 | 7 | 1 | 6.2% |
| `load_skill` | 77 | 0 | 1 | 0% |
| `check_merge_readiness` | 67 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `get_issue_comments` | 58 | 1 | 0 | 1.7% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 48 | 5 | 0 | 10.4% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 34 | 1 | 1 | 2.9% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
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
| `search_issues` | 8 | 1 | 0 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 458 | 62% |
| `edit` | 188 | 25.4% |
| `open` | 53 | 7.2% |
| `verify` | 22 | 3% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 33 | 42.9% |
| `testing` | 17 | 22.1% |
| `screenshot` | 13 | 16.9% |
| `object-design` | 9 | 11.7% |
| `invariant-shape` | 3 | 3.9% |
| `pipeline-setup` | 1 | 1.3% |
| `visual-design` | 1 | 1.3% |

## Last 30 days

99 sessions.

**Ran to an end without a report:** 18 of 91 sessions whose last run the core recorded as `completed` — 19.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**47,876,995 tokens** over 104 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 103 of 104 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 47,876,995 |
| messages per session | 37 | 135 | 202 | 202 | 5,603 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 39.4% |
| `engineer` | 35 | 35.4% |
| `atomaton` | 16 | 16.2% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 739 | 35 | 21 | 4.7% |
| `read` | 391 | 23 | 0 | 5.9% |
| `grep` | 113 | 7 | 1 | 6.2% |
| `load_skill` | 77 | 0 | 1 | 0% |
| `check_merge_readiness` | 67 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `get_issue_comments` | 58 | 1 | 0 | 1.7% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 48 | 5 | 0 | 10.4% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 34 | 1 | 1 | 2.9% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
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
| `search_issues` | 8 | 1 | 0 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 458 | 62% |
| `edit` | 188 | 25.4% |
| `open` | 53 | 7.2% |
| `verify` | 22 | 3% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 33 | 42.9% |
| `testing` | 17 | 22.1% |
| `screenshot` | 13 | 16.9% |
| `object-design` | 9 | 11.7% |
| `invariant-shape` | 3 | 3.9% |
| `pipeline-setup` | 1 | 1.3% |
| `visual-design` | 1 | 1.3% |

## Last year

99 sessions.

**Ran to an end without a report:** 18 of 91 sessions whose last run the core recorded as `completed` — 19.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**47,876,995 tokens** over 104 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 103 of 104 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 47,876,995 |
| messages per session | 37 | 135 | 202 | 202 | 5,603 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 39.4% |
| `engineer` | 35 | 35.4% |
| `atomaton` | 16 | 16.2% |
| `designer` | 6 | 6.1% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 739 | 35 | 21 | 4.7% |
| `read` | 391 | 23 | 0 | 5.9% |
| `grep` | 113 | 7 | 1 | 6.2% |
| `load_skill` | 77 | 0 | 1 | 0% |
| `check_merge_readiness` | 67 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `get_issue_comments` | 58 | 1 | 0 | 1.7% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 48 | 5 | 0 | 10.4% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 34 | 1 | 1 | 2.9% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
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
| `search_issues` | 8 | 1 | 0 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 458 | 62% |
| `edit` | 188 | 25.4% |
| `open` | 53 | 7.2% |
| `verify` | 22 | 3% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 33 | 42.9% |
| `testing` | 17 | 22.1% |
| `screenshot` | 13 | 16.9% |
| `object-design` | 9 | 11.7% |
| `invariant-shape` | 3 | 3.9% |
| `pipeline-setup` | 1 | 1.3% |
| `visual-design` | 1 | 1.3% |

## All time

100 sessions.

**Ran to an end without a report:** 18 of 91 sessions whose last run the core recorded as `completed` — 19.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**47,876,995 tokens** over 104 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 103 of 104 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 47,876,995 |
| messages per session | 37 | 135 | 202 | 202 | 5,606 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 39% |
| `engineer` | 36 | 36% |
| `atomaton` | 16 | 16% |
| `designer` | 6 | 6% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 739 | 35 | 21 | 4.7% |
| `read` | 391 | 23 | 0 | 5.9% |
| `grep` | 113 | 7 | 1 | 6.2% |
| `load_skill` | 77 | 0 | 1 | 0% |
| `check_merge_readiness` | 67 | 0 | 0 | 0% |
| `commit_and_push` | 59 | 0 | 2 | 0% |
| `get_issue_comments` | 58 | 1 | 0 | 1.7% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 48 | 5 | 0 | 10.4% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr` | 34 | 1 | 1 | 2.9% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `merge_pr` | 29 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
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
| `search_issues` | 8 | 1 | 0 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly` | 3 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 458 | 62% |
| `edit` | 188 | 25.4% |
| `open` | 53 | 7.2% |
| `verify` | 22 | 3% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 33 | 42.9% |
| `testing` | 17 | 22.1% |
| `screenshot` | 13 | 16.9% |
| `object-design` | 9 | 11.7% |
| `invariant-shape` | 3 | 3.9% |
| `pipeline-setup` | 1 | 1.3% |
| `visual-design` | 1 | 1.3% |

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
| **Atomaton Runner** | (all) | 1023 |
| Atomaton Runner | `api graphql` | 298 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 168 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 145 |
| Atomaton Runner | `run list` | 86 |
| Atomaton Runner | `pr view` | 57 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 22 |
| Atomaton Runner | `api repos/:repo/pulls` | 17 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/merges` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...ae307b0baad597fcf083e63505694c9a05d3e867` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...14ec349eea319c8bab58caf2180e0e49c1a5ab4e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...c22607e012730c13603c1112a73148cb2a13d3e3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-100` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |
| **Atomaton Patrol** | (all) | 308 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 102 |
| Atomaton Patrol | `api graphql` | 96 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 28 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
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
| **Atomaton Validate PR** | (all) | 109 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `api graphql` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Validate PR | `pr view` | 8 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Run Watch** | (all) | 75 |
| Atomaton Run Watch | `run list` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Run Watch | `api graphql` | 6 |
| Atomaton Run Watch | `api rate_limit` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 3 |
| Atomaton Run Watch | `label create` | 3 |
| Atomaton Run Watch | `pr view` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c22607e012730c13603c1112a73148cb2a13d3e3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 48 |
| Atomaton Manual Comment | `run list` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| **Atomaton Check** | (all) | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1567 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 2 | 163 | Atomaton Runner: 130, Atomaton Patrol: 33 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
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
| **51357806199#1** |  |  | 104 | 39 |
| 51357806199 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51357806199 | Atomaton Runner / run | `run list` | 8 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51357806199 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-100` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51357806199 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51357806199 | Atomaton Runner / run | `label create` | 1 |  |
| 51357806199 | Atomaton Runner / run | `pr list` | 1 |  |
| **51357706248#1** |  |  | 143 | 77 |
| 51357706248 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51357706248 | Atomaton Runner / run | `run list` | 12 |  |
| 51357706248 | Atomaton Runner / run | `pr view` | 11 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 5 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51357706248 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...e379d022fb2ed96a594be62d8b98ba7a3df5f752` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51357706248 | Atomaton Runner / run | `label create` | 2 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51357706248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51357706248 | Atomaton Runner / run | `pr list` | 1 |  |
| 51357706248 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51358671005#1** |  |  | 131 | 37 |
| 51358671005 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51358671005 | Atomaton Runner / run | `run list` | 14 |  |
| 51358671005 | Atomaton Runner / run | `pr view` | 11 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 4 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51358671005 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...ae307b0baad597fcf083e63505694c9a05d3e867` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51358671005 | Atomaton Runner / run | `label create` | 2 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/commits/e379d022fb2ed96a594be62d8b98ba7a3df5f752/check-runs` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51358671005 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51358671005 | Atomaton Runner / run | `pr list` | 1 |  |
| **51359142968#1** |  |  | 0 |  |
| **51359623390#1** |  |  | 1 |  |
| 51359623390 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51359806700#1** |  |  | 16 |  |
| 51359806700 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51359884939#1** |  |  | 29 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51359884939 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |
| 51359884939 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51359953710#1** |  |  | 25 | 6 |
| 51359953710 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51359953710 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51359953710 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51360609595#1** |  |  | 128 | 47 |
| 51360609595 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51360609595 | Atomaton Runner / run | `pr view` | 12 |  |
| 51360609595 | Atomaton Runner / run | `run list` | 12 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 6 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |  |
| 51360609595 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...ae307b0baad597fcf083e63505694c9a05d3e867` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51360609595 | Atomaton Runner / run | `label create` | 1 |  |
| 51360609595 | Atomaton Runner / run | `pr list` | 1 |  |
| **51361204749#1** |  |  | 104 | 49 |
| 51361204749 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51361204749 | Atomaton Runner / run | `run list` | 8 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51361204749 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51361204749 | Atomaton Runner / run | `label create` | 1 |  |
| 51361204749 | Atomaton Runner / run | `pr list` | 1 |  |
| **51362246314#1** |  |  | 30 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51362246314 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51362246314 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51362246314 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51362370401#1** |  |  | 1 |  |
| 51362370401 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51361816470#1** |  |  | 155 | 31 |
| 51361816470 | Atomaton Runner / run | `api graphql` | 81 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51361816470 | Atomaton Runner / run | `run list` | 8 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51361816470 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51361816470 | Atomaton Runner / run | `label create` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51361816470 | Atomaton Runner / run | `pr list` | 1 |  |
| **51362672414#1** |  |  | 130 | 41 |
| 51362672414 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51362672414 | Atomaton Runner / run | `run list` | 12 |  |
| 51362672414 | Atomaton Runner / run | `pr view` | 11 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 5 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51362672414 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...14ec349eea319c8bab58caf2180e0e49c1a5ab4e` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51362672414 | Atomaton Runner / run | `label create` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51362672414 | Atomaton Runner / run | `pr list` | 1 |  |
| 51362672414 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51363971176#1** |  |  | 33 | 31 |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 22 |  |
| 51363971176 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51363971176 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51363971176 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |

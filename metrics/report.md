# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 279 | 11.8% | 44 | 551 | 7 | 6.8 |
| Last 30 days | 319 | 10.3% | 41 | 551 | 7 | 6.5 |
| Last year | 319 | 10.3% | 41 | 551 | 7 | 6.5 |
| All time | 319 | 10.3% | 41 | 551 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 286 |
| `failed` | 33 |

## Last 7 days

98 sessions.

**Ran to an end without a report:** 22 of 90 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**75,531,858 tokens** over 141 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 140 of 141 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 445,473 | 1,072,060 | 1,583,748 | 1,871,591 | 75,531,858 |
| messages per session | 68 | 142 | 202 | 202 | 6,911 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 39 | 39.8% |
| `engineer` | 36 | 36.7% |
| `atomaton` | 15 | 15.3% |
| `designer` | 6 | 6.1% |
| `architect` | 2 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 761 | 24 | 16 | 3.2% |
| `read` | 546 | 23 | 0 | 4.2% |
| `grep` | 169 | 9 | 0 | 5.3% |
| `load_skill` | 125 | 0 | 0 | 0% |
| `check_merge_readiness` | 92 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 0 | 0 | 0% |
| `commit_and_push` | 74 | 0 | 1 | 0% |
| `get_pr` | 68 | 0 | 1 | 0% |
| `get_pr_diff` | 60 | 0 | 0 | 0% |
| `write` | 57 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `create_pr` | 48 | 9 | 0 | 18.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `fetch` | 37 | 2 | 0 | 5.4% |
| `update_pr` | 32 | 0 | 0 | 0% |
| `get_branch` | 29 | 0 | 0 | 0% |
| `merge_base_into_branch` | 29 | 1 | 0 | 3.4% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 0 | 0 | 0% |
| `glob` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `edit` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `list` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 472 | 62% |
| `edit` | 182 | 23.9% |
| `open` | 61 | 8% |
| `verify` | 29 | 3.8% |
| `search` | 17 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 53 | 42.4% |
| `testing` | 35 | 28% |
| `object-design` | 20 | 16% |
| `screenshot` | 12 | 9.6% |
| `invariant-shape` | 5 | 4% |

## Last 30 days

121 sessions.

**Ran to an end without a report:** 27 of 113 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**78,791,887 tokens** over 157 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,056,928 | 1,583,748 | 1,871,591 | 78,791,887 |
| messages per session | 53 | 133 | 180 | 202 | 7,723 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 49 | 40.5% |
| `engineer` | 44 | 36.4% |
| `atomaton` | 19 | 15.7% |
| `designer` | 6 | 5% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 863 | 36 | 24 | 4.2% |
| `read` | 562 | 23 | 0 | 4.1% |
| `grep` | 192 | 9 | 1 | 4.7% |
| `load_skill` | 130 | 0 | 1 | 0% |
| `check_merge_readiness` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 84 | 0 | 2 | 0% |
| `get_pr` | 70 | 1 | 1 | 1.4% |
| `create_pr` | 66 | 14 | 0 | 21.2% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 37 | 8 | 0 | 21.6% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 0 | 0 | 0% |
| `update_pr` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 523 | 60.6% |
| `edit` | 209 | 24.2% |
| `open` | 77 | 8.9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 54 | 41.5% |
| `testing` | 35 | 26.9% |
| `object-design` | 20 | 15.4% |
| `screenshot` | 13 | 10% |
| `invariant-shape` | 6 | 4.6% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## Last year

121 sessions.

**Ran to an end without a report:** 27 of 113 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**78,791,887 tokens** over 157 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,056,928 | 1,583,748 | 1,871,591 | 78,791,887 |
| messages per session | 53 | 133 | 180 | 202 | 7,723 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 49 | 40.5% |
| `engineer` | 44 | 36.4% |
| `atomaton` | 19 | 15.7% |
| `designer` | 6 | 5% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 863 | 36 | 24 | 4.2% |
| `read` | 562 | 23 | 0 | 4.1% |
| `grep` | 192 | 9 | 1 | 4.7% |
| `load_skill` | 130 | 0 | 1 | 0% |
| `check_merge_readiness` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 84 | 0 | 2 | 0% |
| `get_pr` | 70 | 1 | 1 | 1.4% |
| `create_pr` | 66 | 14 | 0 | 21.2% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 37 | 8 | 0 | 21.6% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 0 | 0 | 0% |
| `update_pr` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 523 | 60.6% |
| `edit` | 209 | 24.2% |
| `open` | 77 | 8.9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 54 | 41.5% |
| `testing` | 35 | 26.9% |
| `object-design` | 20 | 15.4% |
| `screenshot` | 13 | 10% |
| `invariant-shape` | 6 | 4.6% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## All time

122 sessions.

**Ran to an end without a report:** 27 of 113 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**78,791,887 tokens** over 157 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,056,928 | 1,583,748 | 1,871,591 | 78,791,887 |
| messages per session | 53 | 133 | 180 | 202 | 7,726 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 49 | 40.2% |
| `engineer` | 45 | 36.9% |
| `atomaton` | 19 | 15.6% |
| `designer` | 6 | 4.9% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 863 | 36 | 24 | 4.2% |
| `read` | 562 | 23 | 0 | 4.1% |
| `grep` | 192 | 9 | 1 | 4.7% |
| `load_skill` | 130 | 0 | 1 | 0% |
| `check_merge_readiness` | 103 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 84 | 0 | 2 | 0% |
| `get_pr` | 70 | 1 | 1 | 1.4% |
| `create_pr` | 66 | 14 | 0 | 21.2% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 37 | 8 | 0 | 21.6% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 36 | 0 | 0 | 0% |
| `update_pr` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `list` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 523 | 60.6% |
| `edit` | 209 | 24.2% |
| `open` | 77 | 8.9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 54 | 41.5% |
| `testing` | 35 | 26.9% |
| `object-design` | 20 | 15.4% |
| `screenshot` | 13 | 10% |
| `invariant-shape` | 6 | 4.6% |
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
| **Atomaton Runner** | (all) | 1198 |
| Atomaton Runner | `api graphql` | 402 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 234 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 139 |
| Atomaton Runner | `run list` | 92 |
| Atomaton Runner | `pr view` | 63 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 17 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 10 |
| Atomaton Runner | `pr list` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-105` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-107` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-80` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-105` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-107` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 253 |
| Atomaton Patrol | `api graphql` | 82 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 64 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 45 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 137 |
| Atomaton Validate PR | `pr view` | 24 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 12 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Check** | (all) | 22 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 17 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-92` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Manual Comment** | (all) | 11 |
| Atomaton Manual Comment | `run list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1647 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 19:00 | 62 | 3338 | 0 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 34 | 2029 | 0 | Atomaton Manual Comment: 16, Atomaton Check: 19, Atomaton Validate PR: 375, Atomaton Patrol: 537, Atomaton Run Watch: 24, Atomaton PR Closed: 8, Atomaton Runner: 1027, Atomaton Deploy Entry: 1, Atomaton Update: 18, Atomaton New Release: 3, Atomaton Deploy: 1 |
| 2026-12-23 21:00 | 36 | 2003 | 0 | Atomaton Runner: 1015, Atomaton Patrol: 576, Atomaton Manual Comment: 62, Atomaton Validate PR: 309, Atomaton Check: 39, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 34 | 1533 | 118 | Atomaton Validate PR: 172, Atomaton Check: 24, Atomaton Runner: 784, Atomaton Deploy Entry: 2, Atomaton PR Entry: 4, Atomaton Patrol: 469, Atomaton PR Closed: 29, Atomaton Manual Comment: 20, Atomaton Deploy: 2, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 5 |
| 2026-12-23 23:00 | 25 | 1422 | 259 | Atomaton Patrol: 409, Atomaton Validate PR: 109, Atomaton PR Closed: 7, Atomaton Check: 15, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 17, Atomaton Runner: 840 |
| 2026-12-24 00:00 | 7 | 451 | 77 | Atomaton Validate PR: 43, Atomaton Manual Comment: 9, Atomaton Runner: 358, Atomaton Check: 8, Atomaton Patrol: 33 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51464461125#1** |  |  | 220 | 58 | 41 | 29 |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api graphql` | 82 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 64 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `pr view` | 3 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / patrol | `workflow run` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51464585267#1** |  |  | 161 | 25 | 41 | 27 |
| 51464585267 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51464585267 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51464585267 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 7 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 7 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 4 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-107` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51464585267 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51464977459#1** |  |  | 151 | 13 | 21 | 35 |
| 51464977459 | Atomaton Runner / run | `api graphql` | 72 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51464977459 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-107` | 2 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51464977459 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-105` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51464977459 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51465823279#1** |  |  | 17 | 0 |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-92` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51465823279 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| **51465821760#1** |  |  | 2 | 0 |  |  |
| 51465821760 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51465821760 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51465898543#1** |  |  | 13 | 1 |  |  |
| 51465898543 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 2 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51465898543 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51465460436#1** |  |  | 163 | 29 | 19 | 32 |
| 51465460436 | Atomaton Runner / run | `api graphql` | 78 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 38 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51465460436 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |  |  |
| 51465460436 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-105` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51465460436 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51466154959#1** |  |  | 8 | 0 |  |  |
| 51466154959 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51466154959 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51466154959 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51466735723#1** |  |  | 32 | 5 |  |  |
| 51466735723 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 2 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51466735723 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51466953023#1** |  |  | 135 | 26 | 31 | 13 |
| 51466953023 | Atomaton Runner / run | `api graphql` | 27 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51466953023 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51466953023 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 5 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51466953023 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51467508899#1** |  |  | 115 | 27 | 25 | 15 |
| 51467508899 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51467508899 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51467508899 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 4 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 4 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...6b40ece54342aa1ee7b05d15a1cd932d8561e388` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51467508899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51467508899 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51467508899 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51468460075#1** |  |  | 13 | 1 |  |  |
| 51468460075 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 2 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51468460075 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51468571577#1** |  |  | 8 | 0 |  |  |
| 51468571577 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51468571577 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51468571577 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51468633709#1** |  |  | 12 | 1 |  |  |
| 51468633709 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 2 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |  |  |
| 51468633709 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51467918254#1** |  |  | 115 | 22 | 29 | 17 |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51467918254 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51467918254 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 4 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 3 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/commits/6b40ece54342aa1ee7b05d15a1cd932d8561e388/check-runs` | 1 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51467918254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51467918254 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51468802327#1** |  |  | 33 | 6 |  |  |
| 51468802327 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 2 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/compare/8ecc337faa117478e49b8e18d6e9f852dfb7ec01...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51468802327 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51468954867#1** |  |  | 167 | 26 | 23 | 27 |
| 51468954867 | Atomaton Runner / run | `api graphql` | 48 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51468954867 | Atomaton Runner / run | `pr view` | 16 |  |  |  |
| 51468954867 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/commits/171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5/check-runs` | 7 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 7 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...171ffaccfa154f8093c7e39c04cbf84f1fdaf3b5` | 4 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-105` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51468954867 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51469379301#1** |  |  | 191 | 43 | 16 | 37 |
| 51469379301 | Atomaton Runner / run | `api graphql` | 97 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 47 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51469379301 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-80` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51469379301 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51470579563#1** |  |  | 9 | 1 |  |  |
| 51470579563 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51470579563 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51470579563 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51470579563 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51470579563 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51470946234#1** |  |  | 33 | 0 | 34 | 10 |
| 51470946234 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 28 |  |  |  |
| 51470946234 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51470946234 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51470946234 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |

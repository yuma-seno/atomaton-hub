# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 260 | 12.3% | 45 | 551 | 7 | 6.9 |
| Last 30 days | 300 | 10.7% | 41 | 551 | 7 | 6.5 |
| Last year | 300 | 10.7% | 41 | 551 | 7 | 6.5 |
| All time | 300 | 10.7% | 41 | 551 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 268 |
| `failed` | 32 |

## Last 7 days

94 sessions.

**Ran to an end without a report:** 20 of 86 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**67,473,773 tokens** over 128 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 127 of 128 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,626 | 1,072,060 | 1,495,836 | 1,871,591 | 67,473,773 |
| messages per session | 66 | 142 | 202 | 202 | 6,511 |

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
| `bash` | 751 | 27 | 16 | 3.6% |
| `read` | 495 | 23 | 0 | 4.6% |
| `grep` | 146 | 9 | 0 | 6.2% |
| `load_skill` | 116 | 0 | 0 | 0% |
| `check_merge_readiness` | 84 | 0 | 0 | 0% |
| `get_issue_comments` | 79 | 0 | 0 | 0% |
| `commit_and_push` | 73 | 1 | 1 | 1.4% |
| `get_pr` | 62 | 0 | 1 | 0% |
| `write` | 57 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `get_pr_diff` | 53 | 0 | 0 | 0% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_job_log` | 41 | 0 | 0 | 0% |
| `fetch` | 35 | 2 | 0 | 5.7% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 1 | 0 | 3.7% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 26 | 0 | 0 | 0% |
| `get_branch` | 25 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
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
| `create_root_issue` | 7 | 2 | 0 | 28.6% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `other` | 464 | 61.8% |
| `edit` | 181 | 24.1% |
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

**70,733,802 tokens** over 144 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 143 of 144 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,052,609 | 1,495,836 | 1,871,591 | 70,733,802 |
| messages per session | 52 | 133 | 180 | 202 | 7,323 |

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
| `bash` | 853 | 39 | 24 | 4.6% |
| `read` | 511 | 23 | 0 | 4.5% |
| `grep` | 169 | 9 | 1 | 5.3% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 88 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 1 | 2 | 1.2% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 64 | 1 | 1 | 1.6% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 56 | 0 | 0 | 0% |
| `fetch` | 50 | 2 | 0 | 4% |
| `get_job_log` | 41 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 2 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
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
| `other` | 515 | 60.4% |
| `edit` | 208 | 24.4% |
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

**70,733,802 tokens** over 144 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 143 of 144 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,052,609 | 1,495,836 | 1,871,591 | 70,733,802 |
| messages per session | 52 | 133 | 180 | 202 | 7,323 |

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
| `bash` | 853 | 39 | 24 | 4.6% |
| `read` | 511 | 23 | 0 | 4.5% |
| `grep` | 169 | 9 | 1 | 5.3% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 88 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 1 | 2 | 1.2% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 64 | 1 | 1 | 1.6% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 56 | 0 | 0 | 0% |
| `fetch` | 50 | 2 | 0 | 4% |
| `get_job_log` | 41 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 2 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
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
| `other` | 515 | 60.4% |
| `edit` | 208 | 24.4% |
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

**70,733,802 tokens** over 144 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 143 of 144 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,052,609 | 1,495,836 | 1,871,591 | 70,733,802 |
| messages per session | 52 | 133 | 180 | 202 | 7,326 |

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
| `bash` | 853 | 39 | 24 | 4.6% |
| `read` | 511 | 23 | 0 | 4.5% |
| `grep` | 169 | 9 | 1 | 5.3% |
| `load_skill` | 121 | 0 | 1 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `get_issue_comments` | 88 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 1 | 2 | 1.2% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `get_pr` | 64 | 1 | 1 | 1.6% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 56 | 0 | 0 | 0% |
| `fetch` | 50 | 2 | 0 | 4% |
| `get_job_log` | 41 | 0 | 0 | 0% |
| `get_branch` | 38 | 0 | 0 | 0% |
| `merge_base_into_branch` | 35 | 8 | 0 | 22.9% |
| `merge_pr` | 34 | 0 | 0 | 0% |
| `request_close_issue` | 34 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 28 | 0 | 0 | 0% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 24 | 1 | 0 | 4.2% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 2 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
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
| `other` | 515 | 60.4% |
| `edit` | 208 | 24.4% |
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
| **Atomaton Runner** | (all) | 1086 |
| Atomaton Runner | `api graphql` | 255 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 187 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 138 |
| Atomaton Runner | `run list` | 115 |
| Atomaton Runner | `pr view` | 77 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 35 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 22 |
| Atomaton Runner | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 9 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-109` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...5b2ac2470a87fd630d829f0d89e45785d869df81` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-109` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-105` | 1 |
| Atomaton Runner | `api repos/:repo/commits/602fb6e4738963a37b56e6ee87ffcb4ceb8f9065/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-109` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 336 |
| Atomaton Patrol | `api graphql` | 90 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 75 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Patrol | `run list` | 44 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |
| **Atomaton Validate PR** | (all) | 332 |
| Atomaton Validate PR | `pr view` | 57 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 27 |
| Atomaton Validate PR | `api graphql` | 24 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 17 |
| Atomaton Validate PR | `release download` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 11 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...e08f398b63eb76419c8f966aa224b549f74dc3c5` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/7cebed4fcc7e2aa206e71e8fbf91c9f6bd2e5058...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/edb05085b0702a172f133ae2f5c3fa360bd25f20...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...a26502d36374641c71ab0dffed6b8e50ccde2593` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |
| **Atomaton Check** | (all) | 48 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `pr view` | 7 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Check | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e08f398b63eb76419c8f966aa224b549f74dc3c5/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 47 |
| Atomaton Manual Comment | `run list` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy** | (all) | 0 |

Total: 1851 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 62 | 3338 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 34 | 2029 | Atomaton Manual Comment: 16, Atomaton Check: 19, Atomaton Validate PR: 375, Atomaton Patrol: 537, Atomaton Run Watch: 24, Atomaton PR Closed: 8, Atomaton Runner: 1027, Atomaton Deploy Entry: 1, Atomaton Update: 18, Atomaton New Release: 3, Atomaton Deploy: 1 |
| 2026-12-23 21:00 | 28 | 1277 | Atomaton Runner: 618, Atomaton Patrol: 336, Atomaton Manual Comment: 47, Atomaton Validate PR: 242, Atomaton Check: 32, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- |
| **51438770954#1** |  |  | 35 |  |  |
| 51438770954 | Atomaton Validate PR / machinery | `api repos/:repo/compare/7cebed4fcc7e2aa206e71e8fbf91c9f6bd2e5058...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 1 |  |  |
| 51438770954 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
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
| **51438352912#1** |  |  | 150 | -451 | 27 |
| 51438352912 | Atomaton Runner / run | `api graphql` | 30 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |  |
| 51438352912 | Atomaton Runner / run | `pr view` | 13 |  |  |
| 51438352912 | Atomaton Runner / run | `run list` | 12 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 6 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d` | 3 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |
| 51438352912 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |
| 51438352912 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51438352912 | Atomaton Runner / run | `pr list` | 2 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51438352912 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51438352912 | Atomaton Runner / run | `workflow run` | 1 |  |  |
| **51439339209#1** |  |  | 13 |  |  |
| 51439339209 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439339209 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51439432297#1** |  |  | 13 |  |  |
| 51439432297 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...a26502d36374641c71ab0dffed6b8e50ccde2593` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 2 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...a26502d36374641c71ab0dffed6b8e50ccde2593` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439432297 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51439488474#1** |  |  | 7 |  |  |
| 51439488474 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |
| 51439488474 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51439488474 | Atomaton Check / signal-validation | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 1 |  |  |
| 51439488474 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51439488474 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |
| 51439488474 | Atomaton Check / signal-validation | `run list` | 1 |  |  |
| 51439488474 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |
| **51439568137#1** |  |  | 3 |  |  |
| 51439568137 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |
| 51439568137 | Atomaton Check / signal-validation | `api repos/:repo/commits/a26502d36374641c71ab0dffed6b8e50ccde2593/check-runs` | 1 |  |  |
| 51439568137 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |
| **51438931366#1** |  |  | 148 | 74 | 36 |
| 51438931366 | Atomaton Runner / run | `run list` | 27 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |
| 51438931366 | Atomaton Runner / run | `api graphql` | 22 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |
| 51438931366 | Atomaton Runner / run | `pr view` | 11 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 4 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |
| 51438931366 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...5b2ac2470a87fd630d829f0d89e45785d869df81` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `pr list` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `workflow run` | 2 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/commits/7ec2c6ed0c5879e49a0b93cd76c208a63b0e742d/check-runs` | 1 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51438931366 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| **51439591676#1** |  |  | 12 |  |  |
| 51439591676 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439591676 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51439647139#1** |  |  | 13 |  |  |
| 51439647139 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439647139 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51439772358#1** |  |  | 7 |  |  |
| 51439772358 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |
| 51439772358 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51439772358 | Atomaton Check / signal-validation | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 1 |  |  |
| 51439772358 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51439772358 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |
| 51439772358 | Atomaton Check / signal-validation | `run list` | 1 |  |  |
| 51439772358 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |
| **51438988817#1** |  |  | 157 | 101 | 45 |
| 51438988817 | Atomaton Runner / run | `api graphql` | 31 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |
| 51438988817 | Atomaton Runner / run | `run list` | 20 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |
| 51438988817 | Atomaton Runner / run | `pr view` | 12 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 4 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51438988817 | Atomaton Runner / run | `pr list` | 3 |  |  |
| 51438988817 | Atomaton Runner / run | `workflow run` | 3 |  |  |
| 51438988817 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `issue view` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51438988817 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51438988817 | Atomaton Runner / run | `pr edit` | 1 |  |  |
| **51439876272#1** |  |  | 12 |  |  |
| 51439876272 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439876272 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51439909706#1** |  |  | 17 |  |  |
| 51439909706 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51439909706 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51440159465#1** |  |  | 22 |  |  |
| 51440159465 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |
| 51440159465 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51441898736#1** |  |  | 16 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |
| 51441898736 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |
| **51441969347#1** |  |  | 14 |  |  |
| 51441969347 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51441969347 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51442166503#1** |  |  | 7 |  |  |
| 51442166503 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |
| 51442166503 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51442166503 | Atomaton Check / signal-validation | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 1 |  |  |
| 51442166503 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51442166503 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |
| 51442166503 | Atomaton Check / signal-validation | `run list` | 1 |  |  |
| 51442166503 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |
| **51442458053#1** |  |  | 35 |  |  |
| 51442458053 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51442458053 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51443200684#1** |  |  | 60 | 57 | 2 |
| 51443200684 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 52 |  |  |
| 51443200684 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |
| 51443200684 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |
| 51443200684 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |
| 51443200684 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |
| **51444018602#1** |  |  | 11 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 2 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51444018602 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |

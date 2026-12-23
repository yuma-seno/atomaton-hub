# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 269 | 12.3% | 44 | 551 | 7 | 6.7 |
| Last 30 days | 309 | 10.7% | 41 | 551 | 7 | 6.5 |
| Last year | 309 | 10.7% | 41 | 551 | 7 | 6.5 |
| All time | 309 | 10.7% | 41 | 551 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 276 |
| `failed` | 33 |

## Last 7 days

96 sessions.

**Ran to an end without a report:** 21 of 88 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**70,801,478 tokens** over 131 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 130 of 131 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 445,473 | 1,090,776 | 1,583,748 | 1,871,591 | 70,801,478 |
| messages per session | 66 | 142 | 202 | 202 | 6,694 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 39.6% |
| `engineer` | 35 | 36.5% |
| `atomaton` | 15 | 15.6% |
| `designer` | 6 | 6.3% |
| `architect` | 2 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 754 | 24 | 16 | 3.2% |
| `read` | 520 | 23 | 0 | 4.4% |
| `grep` | 158 | 9 | 0 | 5.7% |
| `load_skill` | 120 | 0 | 0 | 0% |
| `check_merge_readiness` | 88 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 0 | 0 | 0% |
| `commit_and_push` | 73 | 0 | 1 | 0% |
| `get_pr` | 65 | 0 | 1 | 0% |
| `write` | 57 | 0 | 0 | 0% |
| `get_pr_diff` | 56 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `fetch` | 37 | 2 | 0 | 5.4% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `merge_base_into_branch` | 28 | 1 | 0 | 3.6% |
| `glob` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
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
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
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
| `other` | 466 | 61.8% |
| `edit` | 181 | 24% |
| `open` | 61 | 8.1% |
| `verify` | 29 | 3.8% |
| `search` | 17 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 52 | 43.3% |
| `testing` | 33 | 27.5% |
| `object-design` | 19 | 15.8% |
| `screenshot` | 12 | 10% |
| `invariant-shape` | 4 | 3.3% |

## Last 30 days

119 sessions.

**Ran to an end without a report:** 26 of 111 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**74,061,507 tokens** over 147 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 146 of 147 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,072,060 | 1,583,748 | 1,871,591 | 74,061,507 |
| messages per session | 52 | 133 | 180 | 202 | 7,506 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 48 | 40.3% |
| `engineer` | 43 | 36.1% |
| `atomaton` | 19 | 16% |
| `designer` | 6 | 5% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 856 | 36 | 24 | 4.2% |
| `read` | 536 | 23 | 0 | 4.3% |
| `grep` | 181 | 9 | 1 | 5% |
| `load_skill` | 125 | 0 | 1 | 0% |
| `check_merge_readiness` | 99 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 59 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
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
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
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
| `other` | 517 | 60.4% |
| `edit` | 208 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 53 | 42.4% |
| `testing` | 33 | 26.4% |
| `object-design` | 19 | 15.2% |
| `screenshot` | 13 | 10.4% |
| `invariant-shape` | 5 | 4% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## Last year

119 sessions.

**Ran to an end without a report:** 26 of 111 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**74,061,507 tokens** over 147 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 146 of 147 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,072,060 | 1,583,748 | 1,871,591 | 74,061,507 |
| messages per session | 52 | 133 | 180 | 202 | 7,506 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 48 | 40.3% |
| `engineer` | 43 | 36.1% |
| `atomaton` | 19 | 16% |
| `designer` | 6 | 5% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 856 | 36 | 24 | 4.2% |
| `read` | 536 | 23 | 0 | 4.3% |
| `grep` | 181 | 9 | 1 | 5% |
| `load_skill` | 125 | 0 | 1 | 0% |
| `check_merge_readiness` | 99 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 59 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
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
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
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
| `other` | 517 | 60.4% |
| `edit` | 208 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 53 | 42.4% |
| `testing` | 33 | 26.4% |
| `object-design` | 19 | 15.2% |
| `screenshot` | 13 | 10.4% |
| `invariant-shape` | 5 | 4% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## All time

120 sessions.

**Ran to an end without a report:** 26 of 111 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**74,061,507 tokens** over 147 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 146 of 147 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 420,633 | 1,072,060 | 1,583,748 | 1,871,591 | 74,061,507 |
| messages per session | 52 | 133 | 180 | 202 | 7,509 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 48 | 40% |
| `engineer` | 44 | 36.7% |
| `atomaton` | 19 | 15.8% |
| `designer` | 6 | 5% |
| `architect` | 3 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 856 | 36 | 24 | 4.2% |
| `read` | 536 | 23 | 0 | 4.3% |
| `grep` | 181 | 9 | 1 | 5% |
| `load_skill` | 125 | 0 | 1 | 0% |
| `check_merge_readiness` | 99 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 59 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 35 | 0 | 0 | 0% |
| `request_close_issue` | 35 | 0 | 0 | 0% |
| `update_pr` | 31 | 0 | 0 | 0% |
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
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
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
| `other` | 517 | 60.4% |
| `edit` | 208 | 24.3% |
| `open` | 77 | 9% |
| `verify` | 35 | 4.1% |
| `search` | 19 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 53 | 42.4% |
| `testing` | 33 | 26.4% |
| `object-design` | 19 | 15.2% |
| `screenshot` | 13 | 10.4% |
| `invariant-shape` | 5 | 4% |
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
| **Atomaton Runner** | (all) | 748 |
| Atomaton Runner | `api graphql` | 189 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 136 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 97 |
| Atomaton Runner | `run list` | 74 |
| Atomaton Runner | `pr view` | 47 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 20 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Runner | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 11 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Runner | `label create` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 7 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-111` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-105` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4f74356/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-121` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-111` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 342 |
| Atomaton Patrol | `api graphql` | 90 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 80 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 64 |
| Atomaton Patrol | `run list` | 44 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |
| **Atomaton Validate PR** | (all) | 211 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Validate PR | `pr view` | 34 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `api graphql` | 15 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `workflow run` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...ed8428906e401f221cf5c5f8b295ddf755d970ad` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/634e0064b2718d637ccd24b952fb2187c8d05559...287caededbb0d9b14aec7c65438e031d88e67572` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...287caededbb0d9b14aec7c65438e031d88e67572` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 31 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Check** | (all) | 21 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 1373 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 17:00 | 4 | 587 | 0 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | 0 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 62 | 3338 | 0 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 34 | 2029 | 0 | Atomaton Manual Comment: 16, Atomaton Check: 19, Atomaton Validate PR: 375, Atomaton Patrol: 537, Atomaton Run Watch: 24, Atomaton PR Closed: 8, Atomaton Runner: 1027, Atomaton Deploy Entry: 1, Atomaton Update: 18, Atomaton New Release: 3, Atomaton Deploy: 1 |
| 2026-12-23 21:00 | 36 | 2003 | 0 | Atomaton Runner: 1015, Atomaton Patrol: 576, Atomaton Manual Comment: 62, Atomaton Validate PR: 309, Atomaton Check: 39, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 14 | 534 | 0 | Atomaton Validate PR: 98, Atomaton Check: 7, Atomaton Runner: 351, Atomaton Deploy Entry: 0, Atomaton PR Entry: 4, Atomaton Patrol: 42, Atomaton PR Closed: 16, Atomaton Manual Comment: 16 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51443383594#1** |  |  | 159 | 0 | 66 | 40 |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 51443383594 | Atomaton Runner / run | `run list` | 22 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51443383594 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 4 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/collaborators` | 3 |  |  |  |
| 51443383594 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `issue list` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/commits/ed8428906e401f221cf5c5f8b295ddf755d970ad/check-runs` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `issue create` | 1 |  |  |  |
| 51443383594 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51444296373#1** |  |  | 19 | 0 |  |  |
| 51444296373 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 3 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51444296373 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51444451252#1** |  |  | 15 | 0 |  |  |
| 51444451252 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 2 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51444451252 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51444117509#1** |  |  | 75 | 0 | 50 | 14 |
| 51444117509 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51444117509 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51444117509 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-121` | 1 |  |  |  |
| 51444117509 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51444117509 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51447151263#1** |  |  | 15 | 0 |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51447151263 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51447210708#1** |  |  | 31 | 0 |  |  |
| 51447210708 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 2 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51447210708 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51447410447#1** |  |  | 196 | 0 | 59 | 35 |
| 51447410447 | Atomaton Runner / run | `api graphql` | 40 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |  |  |
| 51447410447 | Atomaton Runner / run | `pr view` | 21 |  |  |  |
| 51447410447 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/commits/4f74356d83cdfb322e24b9435aae9b4c4901e060/check-runs` | 9 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 9 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...4f74356d83cdfb322e24b9435aae9b4c4901e060` | 5 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51447410447 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-111` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51447410447 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51448576084#1** |  |  | 0 | 0 |  |  |
| **51448585458#1** |  |  | 4 | 0 |  |  |
| 51448585458 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51448585458 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51448585458 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51448585458 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51448628344#1** |  |  | 9 | 0 |  |  |
| 51448628344 | Atomaton Validate PR / validate | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 2 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51448628344 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51448800414#1** |  |  | 7 | 0 |  |  |
| 51448800414 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51448800414 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51448207552#1** |  |  | 155 | 0 | 42 | 34 |
| 51448207552 | Atomaton Runner / run | `api graphql` | 72 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51448207552 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-111` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `pr view` | 2 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-105` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/commits/4f74356/check-runs` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51448207552 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51449103320#1** |  |  | 18 | 0 |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 3 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51449103320 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51449127257#1** |  |  | 42 | 0 | 31 | 1 |
| 51449127257 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 28 |  |  |  |
| 51449127257 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51449127257 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51449127257 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51449127257 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51449127257 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51450130746#1** |  |  | 11 | 0 |  |  |
| 51450130746 | Atomaton Validate PR / validate | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 2 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `api repos/:repo/compare/634e0064b2718d637ccd24b952fb2187c8d05559...287caededbb0d9b14aec7c65438e031d88e67572` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51450130746 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51450901177#1** |  |  | 9 | 0 |  |  |
| 51450901177 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51450901177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/aa871bf87ee14de081a46a192d1b24b90f0de601/check-runs` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51450901177 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51451650464#1** |  |  | 16 | 0 |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51451650464 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51451733743#1** |  |  | 29 | 0 |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b2ac2470a87fd630d829f0d89e45785d869df81/check-runs` | 2 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/compare/4156722221972183a3a356868f16cfd15776117a...5b2ac2470a87fd630d829f0d89e45785d869df81` | 1 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51451733743 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51451699479#1** |  |  | 31 | 0 |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 2 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/compare/634e0064b2718d637ccd24b952fb2187c8d05559...287caededbb0d9b14aec7c65438e031d88e67572` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/statuses` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...287caededbb0d9b14aec7c65438e031d88e67572` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51451699479 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51452437902#1** |  |  | 7 | 0 |  |  |
| 51452437902 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/287caededbb0d9b14aec7c65438e031d88e67572/check-runs` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51452437902 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 271 | 12.2% | 44 | 551 | 7 | 6.8 |
| Last 30 days | 311 | 10.6% | 41 | 551 | 7 | 6.5 |
| Last year | 311 | 10.6% | 41 | 551 | 7 | 6.5 |
| All time | 311 | 10.6% | 41 | 551 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 278 |
| `failed` | 33 |

## Last 7 days

96 sessions.

**Ran to an end without a report:** 21 of 88 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**71,672,697 tokens** over 134 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 133 of 134 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,626 | 1,090,776 | 1,583,748 | 1,871,591 | 71,672,697 |
| messages per session | 66 | 142 | 202 | 202 | 6,709 |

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
| `check_merge_readiness` | 90 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 0 | 0 | 0% |
| `commit_and_push` | 73 | 0 | 1 | 0% |
| `get_pr` | 65 | 0 | 1 | 0% |
| `get_pr_diff` | 58 | 0 | 0 | 0% |
| `write` | 57 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `fetch` | 37 | 2 | 0 | 5.4% |
| `update_pr` | 31 | 0 | 0 | 0% |
| `merge_base_into_branch` | 28 | 1 | 0 | 3.6% |
| `glob` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 27 | 0 | 0 | 0% |
| `merge_pr` | 27 | 0 | 0 | 0% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `get_branch` | 26 | 0 | 0 | 0% |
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

**74,932,726 tokens** over 150 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 149 of 150 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,072,060 | 1,583,748 | 1,871,591 | 74,932,726 |
| messages per session | 52 | 133 | 180 | 202 | 7,521 |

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
| `check_merge_readiness` | 101 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 36 | 0 | 0 | 0% |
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

**74,932,726 tokens** over 150 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 149 of 150 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,072,060 | 1,583,748 | 1,871,591 | 74,932,726 |
| messages per session | 52 | 133 | 180 | 202 | 7,521 |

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
| `check_merge_readiness` | 101 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 36 | 0 | 0 | 0% |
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

**74,932,726 tokens** over 150 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 149 of 150 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 416,808 | 1,072,060 | 1,583,748 | 1,871,591 | 74,932,726 |
| messages per session | 52 | 133 | 180 | 202 | 7,524 |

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
| `check_merge_readiness` | 101 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 1 | 0 | 1.1% |
| `commit_and_push` | 83 | 0 | 2 | 0% |
| `get_pr` | 67 | 1 | 1 | 1.5% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 63 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `fetch` | 52 | 2 | 0 | 3.8% |
| `get_job_log` | 43 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 8 | 0 | 22.2% |
| `merge_pr` | 36 | 0 | 0 | 0% |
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
| **Atomaton Patrol** | (all) | 213 |
| Atomaton Patrol | `api graphql` | 81 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 55 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 19 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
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
| **Atomaton Validate PR** | (all) | 49 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton Sub-Issue Closed | `api graphql` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 306 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 18:00 | 40 | 2140 | 0 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 62 | 3338 | 0 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 34 | 2029 | 0 | Atomaton Manual Comment: 16, Atomaton Check: 19, Atomaton Validate PR: 375, Atomaton Patrol: 537, Atomaton Run Watch: 24, Atomaton PR Closed: 8, Atomaton Runner: 1027, Atomaton Deploy Entry: 1, Atomaton Update: 18, Atomaton New Release: 3, Atomaton Deploy: 1 |
| 2026-12-23 21:00 | 36 | 2003 | 0 | Atomaton Runner: 1015, Atomaton Patrol: 576, Atomaton Manual Comment: 62, Atomaton Validate PR: 309, Atomaton Check: 39, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 34 | 1533 | 118 | Atomaton Validate PR: 172, Atomaton Check: 24, Atomaton Runner: 784, Atomaton Deploy Entry: 2, Atomaton PR Entry: 4, Atomaton Patrol: 469, Atomaton PR Closed: 29, Atomaton Manual Comment: 20, Atomaton Deploy: 2, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 5 |
| 2026-12-23 23:00 | 11 | 299 | 52 | Atomaton Patrol: 213, Atomaton Validate PR: 49, Atomaton PR Closed: 7, Atomaton Check: 7, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51453485353#1** |  |  | 8 | 0 |  |  |
| 51453485353 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51453485353 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51453485353 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51453587220#1** |  |  | 13 | 0 |  |  |
| 51453587220 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51453587220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / notify-rejected | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |  |  |
| 51453587220 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51453584368#1** |  |  | 2 | 0 |  |  |
| 51453584368 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51453584368 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51453516546#1** |  |  | 123 | 28 | 26 | 8 |
| 51453516546 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51453516546 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51453516546 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 6 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51453516546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51453516546 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51453516546 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51454072830#1** |  |  | 2 | 0 |  |  |
| 51454072830 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4ddde7a931c26000f20d12e820cc67c24de311f4...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |  |  |  |
| 51454072830 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| **51454104972#1** |  |  | 49 | 8 |  |  |
| 51454104972 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4ddde7a931c26000f20d12e820cc67c24de311f4...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api graphql` | 9 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 2 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/compare/4ddde7a931c26000f20d12e820cc67c24de311f4...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51454104972 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51454259434#1** |  |  | 209 | 46 | 88 | 24 |
| 51454259434 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 35 |  |  |  |
| 51454259434 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51454259434 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51454259434 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api graphql` | 71 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 53 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 11 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 2 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51454259434 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51454977745#1** |  |  | 2 | 0 |  |  |
| 51454977745 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51454977745 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51454979389#1** |  |  | 5 | 0 |  |  |
| 51454979389 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51454979389 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |  |  |
| 51454979389 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |  |  |  |
| 51454979389 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |  |  |
| **51459734839#1** |  |  | 189 | 48 | 6 | 18 |
| 51459734839 | Atomaton Patrol / patrol | `api graphql` | 75 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 55 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `pr view` | 3 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/commits/6683238117d3aa6a6d59b1e50247af64421536e7/check-runs` | 2 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-105...6683238117d3aa6a6d59b1e50247af64421536e7` | 1 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51459734839 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |  |  |
| 51459734839 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51459734839 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51459734839 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51459734839 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51459734839 | Atomaton Patrol / dashboard | `api graphql` | 6 |  |  |  |
| 51459734839 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51460463022#1** |  |  | 3 | 0 |  |  |
| 51460463022 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51460463022 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 51460463022 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **51460535486#1** |  |  | 18 | 0 |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51460535486 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51460535486 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `api repos/:repo/statuses/a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51460535486 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51460605344#1** |  |  | 0 | 0 |  |  |
| **51460623917#1** |  |  | 15 | 1 |  |  |
| 51460623917 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51460623917 | Atomaton Validate PR / machinery | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 2 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51460623917 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51460921073#1** |  |  | 7 | 0 |  |  |
| 51460921073 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51460921073 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51461415589#1** |  |  | 34 | 3 |  |  |
| 51461415589 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51461415589 | Atomaton Validate PR / machinery | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 2 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/compare/2d71953c8066cd9c6379e55450ebd11a48ab3674...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/statuses` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...a689941de3d0d3ed3000e14904b5285b3ef6b2da` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51461415589 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51461822011#1** |  |  | 1 | 0 |  |  |
| 51461822011 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51461824244#1** |  |  | 7 | 0 |  |  |
| 51461824244 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/a689941de3d0d3ed3000e14904b5285b3ef6b2da/check-runs` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51461824244 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51461890273#1** |  |  | 1 | 0 |  |  |
| 51461890273 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51464461125#1** |  |  | 24 | 0 | 20 | 2 |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51464461125 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51464461125 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |

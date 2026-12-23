# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 250 | 12.8% | 44 | 442 | 7 | 6.8 |
| Last 30 days | 290 | 11% | 40 | 442 | 7 | 6.5 |
| Last year | 290 | 11% | 40 | 442 | 7 | 6.5 |
| All time | 290 | 11% | 40 | 442 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 258 |
| `failed` | 32 |

## Last 7 days

94 sessions.

**Ran to an end without a report:** 19 of 86 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**60,634,744 tokens** over 117 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 116 of 117 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 429,200 | 1,090,776 | 1,495,836 | 1,871,591 | 60,634,744 |
| messages per session | 60 | 135 | 202 | 202 | 6,313 |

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
| `bash` | 738 | 28 | 16 | 3.8% |
| `read` | 486 | 23 | 0 | 4.7% |
| `grep` | 140 | 8 | 0 | 5.7% |
| `load_skill` | 115 | 0 | 0 | 0% |
| `check_merge_readiness` | 80 | 0 | 0 | 0% |
| `get_issue_comments` | 76 | 0 | 0 | 0% |
| `commit_and_push` | 69 | 0 | 1 | 0% |
| `get_pr` | 58 | 0 | 1 | 0% |
| `write` | 56 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `get_pr_diff` | 48 | 0 | 0 | 0% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `list_workflow_runs` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 2 | 0 | 8.3% |
| `merge_pr` | 24 | 0 | 0 | 0% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `get_workflow_run` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `glob` | 21 | 0 | 0 | 0% |
| `list` | 20 | 0 | 0 | 0% |
| `get_check_runs` | 15 | 1 | 0 | 6.7% |
| `list_prs` | 13 | 1 | 0 | 7.7% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 457 | 61.9% |
| `edit` | 176 | 23.8% |
| `open` | 61 | 8.3% |
| `verify` | 27 | 3.7% |
| `search` | 17 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 43.5% |
| `testing` | 32 | 27.8% |
| `object-design` | 17 | 14.8% |
| `screenshot` | 12 | 10.4% |
| `invariant-shape` | 4 | 3.5% |

## Last 30 days

117 sessions.

**Ran to an end without a report:** 24 of 109 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**63,894,773 tokens** over 133 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 132 of 133 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 383,331 | 1,052,609 | 1,495,836 | 1,871,591 | 63,894,773 |
| messages per session | 52 | 132 | 180 | 202 | 7,125 |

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
| `bash` | 840 | 40 | 24 | 4.8% |
| `read` | 502 | 23 | 0 | 4.6% |
| `grep` | 163 | 8 | 1 | 4.9% |
| `load_skill` | 120 | 0 | 1 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue_comments` | 85 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 60 | 1 | 1 | 1.7% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 35 | 0 | 0 | 0% |
| `merge_pr` | 33 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 9 | 0 | 28.1% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 25 | 0 | 0 | 0% |
| `get_workflow_run` | 22 | 0 | 0 | 0% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 1 | 0 | 5.9% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 508 | 60.5% |
| `edit` | 203 | 24.2% |
| `open` | 77 | 9.2% |
| `verify` | 33 | 3.9% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.5% |
| `testing` | 32 | 26.7% |
| `object-design` | 17 | 14.2% |
| `screenshot` | 13 | 10.8% |
| `invariant-shape` | 5 | 4.2% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## Last year

117 sessions.

**Ran to an end without a report:** 24 of 109 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**63,894,773 tokens** over 133 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 132 of 133 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 383,331 | 1,052,609 | 1,495,836 | 1,871,591 | 63,894,773 |
| messages per session | 52 | 132 | 180 | 202 | 7,125 |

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
| `bash` | 840 | 40 | 24 | 4.8% |
| `read` | 502 | 23 | 0 | 4.6% |
| `grep` | 163 | 8 | 1 | 4.9% |
| `load_skill` | 120 | 0 | 1 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue_comments` | 85 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 60 | 1 | 1 | 1.7% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 35 | 0 | 0 | 0% |
| `merge_pr` | 33 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 9 | 0 | 28.1% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 25 | 0 | 0 | 0% |
| `get_workflow_run` | 22 | 0 | 0 | 0% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 1 | 0 | 5.9% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 508 | 60.5% |
| `edit` | 203 | 24.2% |
| `open` | 77 | 9.2% |
| `verify` | 33 | 3.9% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.5% |
| `testing` | 32 | 26.7% |
| `object-design` | 17 | 14.2% |
| `screenshot` | 13 | 10.8% |
| `invariant-shape` | 5 | 4.2% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## All time

118 sessions.

**Ran to an end without a report:** 24 of 109 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**63,894,773 tokens** over 133 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 132 of 133 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 383,331 | 1,052,609 | 1,495,836 | 1,871,591 | 63,894,773 |
| messages per session | 52 | 132 | 180 | 202 | 7,128 |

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
| `bash` | 840 | 40 | 24 | 4.8% |
| `read` | 502 | 23 | 0 | 4.6% |
| `grep` | 163 | 8 | 1 | 4.9% |
| `load_skill` | 120 | 0 | 1 | 0% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue_comments` | 85 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 60 | 1 | 1 | 1.7% |
| `get_pr_diff` | 51 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 39 | 0 | 0 | 0% |
| `get_branch` | 35 | 0 | 0 | 0% |
| `merge_pr` | 33 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 9 | 0 | 28.1% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 25 | 0 | 0 | 0% |
| `get_workflow_run` | 22 | 0 | 0 | 0% |
| `glob` | 22 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 1 | 0 | 5.9% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 508 | 60.5% |
| `edit` | 203 | 24.2% |
| `open` | 77 | 9.2% |
| `verify` | 33 | 3.9% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 51 | 42.5% |
| `testing` | 32 | 26.7% |
| `object-design` | 17 | 14.2% |
| `screenshot` | 13 | 10.8% |
| `invariant-shape` | 5 | 4.2% |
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
| **Atomaton Runner** | (all) | 1196 |
| Atomaton Runner | `api graphql` | 282 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 188 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 177 |
| Atomaton Runner | `run list` | 114 |
| Atomaton Runner | `pr view` | 78 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 36 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 31 |
| Atomaton Runner | `api rate_limit` | 20 |
| Atomaton Runner | `api repos/:repo/pulls` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 17 |
| Atomaton Runner | `label create` | 17 |
| Atomaton Runner | `api repos/:repo/merges` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 16 |
| Atomaton Runner | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 10 |
| Atomaton Runner | `pr list` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 8 |
| Atomaton Runner | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...1edbbfce267cfdc57e283fdac9c456331feafaac` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...e16528d0aaeb82f29c367154082b62c476edafb9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ea68f79ead2d2bc93faa4856d65b37239fdf57df` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-108` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-110` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| **Atomaton Validate PR** | (all) | 457 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 240 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 42 |
| Atomaton Validate PR | `api graphql` | 37 |
| Atomaton Validate PR | `pr view` | 16 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 7 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Patrol** | (all) | 327 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 96 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 87 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 17 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 74 |
| Atomaton Run Watch | `run list` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Run Watch | `api graphql` | 6 |
| Atomaton Run Watch | `api rate_limit` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 3 |
| Atomaton Run Watch | `label create` | 3 |
| Atomaton Run Watch | `pr view` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |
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
| **Atomaton Check** | (all) | 6 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |

Total: 2092 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 62 | 3338 | Atomaton Validate PR: 557, Atomaton Check: 11, Atomaton Patrol: 547, Atomaton Manual Comment: 78, Atomaton Run Watch: 125, Atomaton Runner: 2018, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 7 | 230 | Atomaton Manual Comment: 16, Atomaton Check: 1, Atomaton Validate PR: 141, Atomaton Patrol: 48, Atomaton Run Watch: 24 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51420652752#1** |  |  | 132 | 57 |
| 51420652752 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51420652752 | Atomaton Runner / run | `run list` | 13 |  |
| 51420652752 | Atomaton Runner / run | `pr view` | 11 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 5 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51420652752 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...1edbbfce267cfdc57e283fdac9c456331feafaac` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51420652752 | Atomaton Runner / run | `label create` | 2 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51420652752 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51420652752 | Atomaton Runner / run | `pr list` | 1 |  |
| 51420652752 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51421187099#1** |  |  | 1 |  |
| 51421187099 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51421524926#1** |  |  | 43 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51421524926 | Atomaton Validate PR / validate | `api graphql` | 7 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51421524926 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51421524926 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 1 |  |
| 51421524926 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51421524926 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51421269110#1** |  |  | 143 | 42 |
| 51421269110 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51421269110 | Atomaton Runner / run | `run list` | 12 |  |
| 51421269110 | Atomaton Runner / run | `pr view` | 11 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 5 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51421269110 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51421269110 | Atomaton Runner / run | `label create` | 2 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51421269110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51421269110 | Atomaton Runner / run | `pr list` | 1 |  |
| 51421269110 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51422545296#1** |  |  | 0 |  |
| **51422653578#1** |  |  | 53 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 38 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51422653578 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51422653578 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51422060367#1** |  |  | 133 | 90 |
| 51422060367 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51422060367 | Atomaton Runner / run | `run list` | 14 |  |
| 51422060367 | Atomaton Runner / run | `pr view` | 11 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 4 |  |
| 51422060367 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51422060367 | Atomaton Runner / run | `label create` | 2 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51422060367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51422060367 | Atomaton Runner / run | `pr list` | 1 |  |
| **51422082667#1** |  |  | 102 | 102 |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51422082667 | Atomaton Runner / run | `run list` | 12 |  |
| 51422082667 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51422082667 | Atomaton Runner / run | `pr view` | 11 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 5 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51422082667 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/compare/main...ea68f79ead2d2bc93faa4856d65b37239fdf57df` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51422082667 | Atomaton Runner / run | `label create` | 2 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51422082667 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51422082667 | Atomaton Runner / run | `pr list` | 1 |  |
| **51422974186#1** |  |  | 1 |  |
| 51422974186 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51422539923#1** |  |  | 130 | 77 |
| 51422539923 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51422539923 | Atomaton Runner / run | `pr view` | 12 |  |
| 51422539923 | Atomaton Runner / run | `run list` | 12 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 6 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51422539923 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...1edbbfce267cfdc57e283fdac9c456331feafaac` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51422539923 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51422539923 | Atomaton Runner / run | `label create` | 1 |  |
| 51422539923 | Atomaton Runner / run | `pr list` | 1 |  |
| **51423146527#1** |  |  | 104 | 29 |
| 51423146527 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51423146527 | Atomaton Runner / run | `run list` | 8 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51423146527 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-110` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51423146527 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51423146527 | Atomaton Runner / run | `label create` | 1 |  |
| 51423146527 | Atomaton Runner / run | `pr list` | 1 |  |
| **51424540417#1** |  |  | 16 |  |
| 51424540417 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51424540417 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51424540417 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51424540417 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51424775975#1** |  |  | 54 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51424775975 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51424775975 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51424775975 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 1 |  |
| 51424775975 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51424775975 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51424775975 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51424840465#1** |  |  | 25 | 6 |
| 51424840465 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51424840465 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51424840465 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/commits/e29da1d890a5e97d3f3eba17a69a52d05cf7c1c9/check-runs` | 1 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51424840465 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51424840465 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51424840465 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51425512906#1** |  |  | 1 |  |
| 51425512906 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51426332506#1** |  |  | 16 |  |
| 51426332506 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51426332506 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51426332506 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51426332506 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51426376338#1** |  |  | 48 | 39 |
| 51426376338 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 35 |  |
| 51426376338 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51426376338 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51426376338 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51426376338 | Atomaton Patrol / dashboard | `api graphql` | 5 |  |
| 51426376338 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51426514465#1** |  |  | 24 | 18 |
| 51426514465 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51426514465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51426514465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51426514465 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51426514465 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51426514465 | Atomaton Run Watch / watch | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |  |
| 51426514465 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51426514465 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51426514465 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51426514465 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51426453914#1** |  |  | 87 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 58 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51426453914 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51426453914 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51426453914 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51426453914 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51426453914 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51426453914 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51427510382#1** |  |  | 0 |  |

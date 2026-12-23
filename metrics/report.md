# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 244 | 13.1% | 44 | 442 | 7 | 6.6 |
| Last 30 days | 284 | 11.3% | 40 | 442 | 7 | 6.5 |
| Last year | 284 | 11.3% | 40 | 442 | 7 | 6.5 |
| All time | 284 | 11.3% | 40 | 442 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 252 |
| `failed` | 32 |

## Last 7 days

93 sessions.

**Ran to an end without a report:** 18 of 85 sessions whose last run the core recorded as `completed` — 21.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**57,961,224 tokens** over 112 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 111 of 112 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 429,200 | 1,090,776 | 1,495,836 | 1,871,591 | 57,961,224 |
| messages per session | 59 | 135 | 202 | 202 | 6,156 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 36 | 38.7% |
| `engineer` | 35 | 37.6% |
| `atomaton` | 14 | 15.1% |
| `designer` | 6 | 6.5% |
| `architect` | 2 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 731 | 26 | 16 | 3.6% |
| `read` | 475 | 23 | 0 | 4.8% |
| `grep` | 131 | 7 | 0 | 5.3% |
| `load_skill` | 114 | 1 | 0 | 0.9% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `get_issue_comments` | 74 | 0 | 0 | 0% |
| `commit_and_push` | 69 | 0 | 1 | 0% |
| `write` | 56 | 0 | 0 | 0% |
| `get_issue` | 54 | 2 | 0 | 3.7% |
| `get_pr` | 54 | 0 | 1 | 0% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `get_pr_diff` | 46 | 0 | 0 | 0% |
| `get_job_log` | 36 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 23 | 2 | 0 | 8.7% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `list_workflow_runs` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `edit` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 0 | 0 | 0% |
| `glob` | 20 | 0 | 0 | 0% |
| `list` | 20 | 0 | 0 | 0% |
| `get_branch` | 19 | 0 | 0 | 0% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `list_prs` | 12 | 1 | 0 | 8.3% |
| `get_check_runs` | 11 | 1 | 0 | 9.1% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 453 | 62% |
| `edit` | 176 | 24.1% |
| `open` | 60 | 8.2% |
| `verify` | 25 | 3.4% |
| `search` | 17 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 49 | 43% |
| `testing` | 32 | 28.1% |
| `object-design` | 17 | 14.9% |
| `screenshot` | 12 | 10.5% |
| `invariant-shape` | 4 | 3.5% |

## Last 30 days

116 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**61,221,253 tokens** over 128 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 127 of 128 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 376,153 | 1,056,928 | 1,495,836 | 1,871,591 | 61,221,253 |
| messages per session | 52 | 132 | 180 | 202 | 6,968 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 39.7% |
| `engineer` | 43 | 37.1% |
| `atomaton` | 18 | 15.5% |
| `designer` | 6 | 5.2% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 833 | 38 | 24 | 4.6% |
| `read` | 491 | 23 | 0 | 4.7% |
| `grep` | 154 | 7 | 1 | 4.5% |
| `load_skill` | 119 | 1 | 1 | 0.8% |
| `check_merge_readiness` | 85 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 56 | 1 | 1 | 1.8% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 36 | 0 | 0 | 0% |
| `get_branch` | 32 | 0 | 0 | 0% |
| `merge_pr` | 32 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 31 | 9 | 0 | 29% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 23 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `glob` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_prs` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 13 | 1 | 0 | 7.7% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 504 | 60.5% |
| `edit` | 203 | 24.4% |
| `open` | 76 | 9.1% |
| `verify` | 31 | 3.7% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 42% |
| `testing` | 32 | 26.9% |
| `object-design` | 17 | 14.3% |
| `screenshot` | 13 | 10.9% |
| `invariant-shape` | 5 | 4.2% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## Last year

116 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**61,221,253 tokens** over 128 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 127 of 128 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 376,153 | 1,056,928 | 1,495,836 | 1,871,591 | 61,221,253 |
| messages per session | 52 | 132 | 180 | 202 | 6,968 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 39.7% |
| `engineer` | 43 | 37.1% |
| `atomaton` | 18 | 15.5% |
| `designer` | 6 | 5.2% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 833 | 38 | 24 | 4.6% |
| `read` | 491 | 23 | 0 | 4.7% |
| `grep` | 154 | 7 | 1 | 4.5% |
| `load_skill` | 119 | 1 | 1 | 0.8% |
| `check_merge_readiness` | 85 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 56 | 1 | 1 | 1.8% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 36 | 0 | 0 | 0% |
| `get_branch` | 32 | 0 | 0 | 0% |
| `merge_pr` | 32 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 31 | 9 | 0 | 29% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 23 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `glob` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_prs` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 13 | 1 | 0 | 7.7% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 504 | 60.5% |
| `edit` | 203 | 24.4% |
| `open` | 76 | 9.1% |
| `verify` | 31 | 3.7% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 42% |
| `testing` | 32 | 26.9% |
| `object-design` | 17 | 14.3% |
| `screenshot` | 13 | 10.9% |
| `invariant-shape` | 5 | 4.2% |
| `pipeline-setup` | 1 | 0.8% |
| `visual-design` | 1 | 0.8% |

## All time

117 sessions.

**Ran to an end without a report:** 23 of 108 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**61,221,253 tokens** over 128 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 127 of 128 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 376,153 | 1,056,928 | 1,495,836 | 1,871,591 | 61,221,253 |
| messages per session | 50 | 132 | 180 | 202 | 6,971 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 39.3% |
| `engineer` | 44 | 37.6% |
| `atomaton` | 18 | 15.4% |
| `designer` | 6 | 5.1% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 833 | 38 | 24 | 4.6% |
| `read` | 491 | 23 | 0 | 4.7% |
| `grep` | 154 | 7 | 1 | 4.5% |
| `load_skill` | 119 | 1 | 1 | 0.8% |
| `check_merge_readiness` | 85 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 1 | 0 | 1.2% |
| `commit_and_push` | 79 | 0 | 2 | 0% |
| `create_pr` | 64 | 13 | 0 | 20.3% |
| `write` | 62 | 0 | 0 | 0% |
| `get_issue` | 61 | 5 | 0 | 8.2% |
| `get_pr` | 56 | 1 | 1 | 1.8% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_job_log` | 36 | 0 | 0 | 0% |
| `get_branch` | 32 | 0 | 0 | 0% |
| `merge_pr` | 32 | 0 | 0 | 0% |
| `request_close_issue` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 31 | 9 | 0 | 29% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `edit` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `update_pr` | 27 | 0 | 0 | 0% |
| `list_workflow_runs` | 23 | 0 | 0 | 0% |
| `list` | 22 | 0 | 0 | 0% |
| `glob` | 21 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `list_prs` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_check_runs` | 13 | 1 | 0 | 7.7% |
| `mark_ready_for_review` | 13 | 0 | 0 | 0% |
| `search_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 6 | 0 | 0 | 0% |
| `create_root_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 504 | 60.5% |
| `edit` | 203 | 24.4% |
| `open` | 76 | 9.1% |
| `verify` | 31 | 3.7% |
| `search` | 19 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 50 | 42% |
| `testing` | 32 | 26.9% |
| `object-design` | 17 | 14.3% |
| `screenshot` | 13 | 10.9% |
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
| **Atomaton Runner** | (all) | 1679 |
| Atomaton Runner | `api graphql` | 382 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 272 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 248 |
| Atomaton Runner | `run list` | 159 |
| Atomaton Runner | `pr view` | 122 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 56 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 42 |
| Atomaton Runner | `api rate_limit` | 26 |
| Atomaton Runner | `api repos/:repo/pulls` | 25 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 24 |
| Atomaton Runner | `api repos/:repo/merges` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 24 |
| Atomaton Runner | `label create` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Runner | `api repos/:repo/collaborators` | 13 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 13 |
| Atomaton Runner | `pr list` | 13 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/commits/95518ffb5f866f2bc6736750c5ff2183643a1dcd/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...e16528d0aaeb82f29c367154082b62c476edafb9` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...0795173c69db228e89bc6aa14d457ad3f4f6548c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...1edbbfce267cfdc57e283fdac9c456331feafaac` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...95518ffb5f866f2bc6736750c5ff2183643a1dcd` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...a81631cf0c5cac93a0bfced34a6410104378c9f0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-108` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Validate PR** | (all) | 554 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 223 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 94 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 62 |
| Atomaton Validate PR | `api graphql` | 52 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 12 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `issue comment` | 8 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/95518ffb5f866f2bc6736750c5ff2183643a1dcd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Patrol** | (all) | 337 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 109 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 83 |
| Atomaton Patrol | `api graphql` | 71 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-105` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...6e91457cf47a0e8eed44d8a2bf6bbda5e1f94662` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-105...fbfc7c243f1cd7942194fab1a69dd132831c1902` | 1 |
| **Atomaton Run Watch** | (all) | 150 |
| Atomaton Run Watch | `run list` | 48 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Run Watch | `api graphql` | 12 |
| Atomaton Run Watch | `api rate_limit` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `pr view` | 6 |
| Atomaton Run Watch | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/85bc10bc91274fe8eadf5c8f69ff6cc94e3a4c7f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/95518ffb5f866f2bc6736750c5ff2183643a1dcd/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a81631cf0c5cac93a0bfced34a6410104378c9f0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 78 |
| Atomaton Manual Comment | `run list` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| **Atomaton Check** | (all) | 8 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 8 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 2808 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 40 | 2140 | Atomaton Patrol: 432, Atomaton Manual Comment: 78, Atomaton Validate PR: 218, Atomaton Run Watch: 124, Atomaton Check: 5, Atomaton Runner: 1281, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 49 | 2286 | Atomaton Validate PR: 504, Atomaton Check: 7, Atomaton Patrol: 337, Atomaton Manual Comment: 62, Atomaton Run Watch: 100, Atomaton Runner: 1274, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51417342452#1** |  |  | 64 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 27 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51417342452 | Atomaton Validate PR / validate | `api graphql` | 7 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51417342452 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51417342452 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 1 |  |
| 51417342452 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51417342452 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51417342452 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51416827129#1** |  |  | 149 | 90 |
| 51416827129 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51416827129 | Atomaton Runner / run | `run list` | 14 |  |
| 51416827129 | Atomaton Runner / run | `pr view` | 11 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 4 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51416827129 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e16528d0aaeb82f29c367154082b62c476edafb9` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51416827129 | Atomaton Runner / run | `label create` | 2 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/commits/95518ffb5f866f2bc6736750c5ff2183643a1dcd/check-runs` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51416827129 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51416827129 | Atomaton Runner / run | `pr list` | 1 |  |
| 51416827129 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51417543818#1** |  |  | 1 |  |
| 51417543818 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51417702790#1** |  |  | 16 |  |
| 51417702790 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51417702790 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51417702790 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51417702790 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51418138612#1** |  |  | 93 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 64 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51418138612 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51418138612 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51418138612 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51418138612 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51418138612 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51418138612 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51417373106#1** |  |  | 129 | 107 |
| 51417373106 | Atomaton Runner / run | `api graphql` | 28 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51417373106 | Atomaton Runner / run | `pr view` | 12 |  |
| 51417373106 | Atomaton Runner / run | `run list` | 12 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 6 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 6 |  |
| 51417373106 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51417373106 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51417373106 | Atomaton Runner / run | `label create` | 1 |  |
| 51417373106 | Atomaton Runner / run | `pr list` | 1 |  |
| **51417627851#1** |  |  | 132 | 100 |
| 51417627851 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51417627851 | Atomaton Runner / run | `run list` | 13 |  |
| 51417627851 | Atomaton Runner / run | `pr view` | 11 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 5 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51417627851 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...e16528d0aaeb82f29c367154082b62c476edafb9` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51417627851 | Atomaton Runner / run | `label create` | 2 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51417627851 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51417627851 | Atomaton Runner / run | `pr list` | 1 |  |
| 51417627851 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51418200574#1** |  |  | 25 | 7 |
| 51418200574 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51418200574 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51418200574 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/commits/fbfc7c243f1cd7942194fab1a69dd132831c1902/check-runs` | 1 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51418200574 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51418200574 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51418200574 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51418338849#1** |  |  | 32 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51418338849 | Atomaton Validate PR / validate | `api graphql` | 7 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51418338849 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51418338849 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 1 |  |
| 51418338849 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51418338849 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51418025152#1** |  |  | 67 | 90 |
| 51418025152 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51418025152 | Atomaton Runner / run | `run list` | 8 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51418025152 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51418025152 | Atomaton Runner / run | `label create` | 2 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51418025152 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |  |
| 51418025152 | Atomaton Runner / run | `pr list` | 1 |  |
| **51418106874#1** |  |  | 104 | 93 |
| 51418106874 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51418106874 | Atomaton Runner / run | `run list` | 8 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51418106874 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-108` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51418106874 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51418106874 | Atomaton Runner / run | `label create` | 1 |  |
| 51418106874 | Atomaton Runner / run | `pr list` | 1 |  |
| **51418788042#1** |  |  | 0 |  |
| **51418735218#1** |  |  | 0 |  |
| **51419339488#1** |  |  | 149 | 58 |
| 51419339488 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51419339488 | Atomaton Runner / run | `run list` | 14 |  |
| 51419339488 | Atomaton Runner / run | `pr view` | 11 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/commits/1edbbfce267cfdc57e283fdac9c456331feafaac/check-runs` | 4 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51419339488 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...1edbbfce267cfdc57e283fdac9c456331feafaac` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51419339488 | Atomaton Runner / run | `label create` | 2 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/commits/e16528d0aaeb82f29c367154082b62c476edafb9/check-runs` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51419339488 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51419339488 | Atomaton Runner / run | `pr list` | 1 |  |
| 51419339488 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51419423498#1** |  |  | 0 |  |
| **51420155035#1** |  |  | 0 |  |
| **51419978956#1** |  |  | 0 |  |
| **51420089826#1** |  |  | 69 | 65 |
| 51420089826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 61 |  |
| 51420089826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51420089826 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51420089826 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51420089826 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51420651220#1** |  |  | 31 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51420651220 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51420651220 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/commits/ea68f79ead2d2bc93faa4856d65b37239fdf57df/check-runs` | 1 |  |
| 51420651220 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51420651220 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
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

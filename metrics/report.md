# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 336 | 9.8% | 63 | 551 | 8 | 8.4 |
| Last 30 days | 452 | 8.6% | 53 | 551 | 8 | 7.4 |
| Last year | 452 | 8.6% | 53 | 551 | 8 | 7.4 |
| All time | 452 | 8.6% | 53 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 413 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

88 sessions.

**Ran to an end without a report:** 22 of 82 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**90,571,849 tokens** over 149 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 147 of 149 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 532,072 | 1,056,928 | 1,871,591 | 2,361,037 | 90,571,849 |
| messages per session | 92 | 146 | 202 | 202 | 7,811 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 37 | 42% |
| `reviewer` | 35 | 39.8% |
| `atomaton` | 14 | 15.9% |
| `architect` | 1 | 1.1% |
| `designer` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 656 | 16 | 0 | 2.4% |
| `bash` | 654 | 20 | 12 | 3.1% |
| `grep` | 234 | 10 | 0 | 4.3% |
| `load_skill` | 141 | 0 | 0 | 0% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 97 | 0 | 1 | 0% |
| `get_pr` | 88 | 0 | 1 | 0% |
| `commit_and_push` | 82 | 0 | 1 | 0% |
| `get_pr_diff` | 74 | 0 | 0 | 0% |
| `get_issue` | 63 | 2 | 0 | 3.2% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `fetch` | 47 | 1 | 0 | 2.1% |
| `update_pr` | 45 | 1 | 0 | 2.2% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `write` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `create_pr` | 35 | 2 | 0 | 5.7% |
| `glob` | 32 | 0 | 0 | 0% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `create_sub_issue` | 19 | 2 | 0 | 10.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `list` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 331 | 50.6% |
| `edit` | 168 | 25.7% |
| `open` | 95 | 14.5% |
| `verify` | 33 | 5% |
| `search` | 27 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 43.3% |
| `testing` | 44 | 31.2% |
| `object-design` | 24 | 17% |
| `screenshot` | 7 | 5% |
| `invariant-shape` | 5 | 3.5% |

## Last 30 days

147 sessions.

**Ran to an end without a report:** 31 of 138 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**104,186,021 tokens** over 197 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 195 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 445,473 | 1,044,285 | 1,871,591 | 2,361,037 | 104,186,021 |
| messages per session | 64 | 130 | 180 | 202 | 9,980 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.8% |
| `engineer` | 56 | 38.1% |
| `atomaton` | 22 | 15% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,010 | 42 | 25 | 4.2% |
| `read` | 758 | 26 | 0 | 3.4% |
| `grep` | 279 | 12 | 1 | 4.3% |
| `load_skill` | 156 | 0 | 1 | 0% |
| `check_merge_readiness` | 125 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 104 | 0 | 2 | 0% |
| `get_pr` | 93 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 45 | 1 | 0 | 2.2% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 582 | 57.6% |
| `edit` | 240 | 23.8% |
| `open` | 114 | 11.3% |
| `verify` | 42 | 4.2% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.9% |
| `testing` | 44 | 28.2% |
| `object-design` | 24 | 15.4% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

## Last year

147 sessions.

**Ran to an end without a report:** 31 of 138 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**104,186,021 tokens** over 197 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 195 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 445,473 | 1,044,285 | 1,871,591 | 2,361,037 | 104,186,021 |
| messages per session | 64 | 130 | 180 | 202 | 9,980 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.8% |
| `engineer` | 56 | 38.1% |
| `atomaton` | 22 | 15% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,010 | 42 | 25 | 4.2% |
| `read` | 758 | 26 | 0 | 3.4% |
| `grep` | 279 | 12 | 1 | 4.3% |
| `load_skill` | 156 | 0 | 1 | 0% |
| `check_merge_readiness` | 125 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 104 | 0 | 2 | 0% |
| `get_pr` | 93 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 45 | 1 | 0 | 2.2% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 582 | 57.6% |
| `edit` | 240 | 23.8% |
| `open` | 114 | 11.3% |
| `verify` | 42 | 4.2% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.9% |
| `testing` | 44 | 28.2% |
| `object-design` | 24 | 15.4% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

## All time

148 sessions.

**Ran to an end without a report:** 31 of 138 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**104,186,021 tokens** over 197 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 195 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 445,473 | 1,044,285 | 1,871,591 | 2,361,037 | 104,186,021 |
| messages per session | 64 | 130 | 180 | 202 | 9,983 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.5% |
| `engineer` | 57 | 38.5% |
| `atomaton` | 22 | 14.9% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,010 | 42 | 25 | 4.2% |
| `read` | 758 | 26 | 0 | 3.4% |
| `grep` | 279 | 12 | 1 | 4.3% |
| `load_skill` | 156 | 0 | 1 | 0% |
| `check_merge_readiness` | 125 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 104 | 0 | 2 | 0% |
| `get_pr` | 93 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 45 | 1 | 0 | 2.2% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 582 | 57.6% |
| `edit` | 240 | 23.8% |
| `open` | 114 | 11.3% |
| `verify` | 42 | 4.2% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.9% |
| `testing` | 44 | 28.2% |
| `object-design` | 24 | 15.4% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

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
| **Atomaton Sub-Issue Closed** | (all) | 466 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 385 |
| Atomaton Sub-Issue Closed | `api graphql` | 58 |
| Atomaton Sub-Issue Closed | `pr list` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Runner** | (all) | 453 |
| Atomaton Runner | `api graphql` | 168 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 72 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 43 |
| Atomaton Runner | `run list` | 41 |
| Atomaton Runner | `pr view` | 17 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 13 |
| Atomaton Runner | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/collaborators` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d` | 4 |
| Atomaton Runner | `pr list` | 4 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-142` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-80` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 362 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 69 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 41 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 30 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 14 |
| Atomaton Validate PR | `workflow run` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |
| **Atomaton Entry** | (all) | 300 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 81 |
| Atomaton Entry | `api graphql` | 78 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 52 |
| Atomaton Entry | `run list` | 36 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Entry | `api rate_limit` | 7 |
| Atomaton Entry | `issue view` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Entry | `label create` | 5 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Entry | `api repos/:repo/issues` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-142` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 200 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Manual Comment | `api graphql` | 42 |
| Atomaton Manual Comment | `run list` | 40 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| **Atomaton Patrol** | (all) | 117 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 69 |
| Atomaton Patrol | `api graphql` | 11 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton Check** | (all) | 9 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy** | (all) | 0 |

Total: 1909 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | 12 | 175 | 12 | Atomaton Patrol: 87, Atomaton Validate PR: 53, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 6, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Update: 15, Atomaton Manual Comment: 2 |
| 2026-12-24 13:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 16:00 | 29 | 1153 | 171 | Atomaton Patrol: 95, Atomaton Validate PR: 186, Atomaton PR Closed: 7, Atomaton Manual Comment: 172, Atomaton Check: 27, Atomaton Deploy: 2, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Update: 17, Atomaton Runner: 643 |
| 2026-12-24 17:00 | 32 | 1535 | 547 | Atomaton Patrol: 117, Atomaton Sub-Issue Closed: 466, Atomaton Manual Comment: 200, Atomaton Entry: 300, Atomaton Validate PR: 362, Atomaton Check: 9, Atomaton Runner: 79, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 13:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 14:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4734 / 5000 | 4882 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4684 / 5000 | 4775 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51634423204#1** |  |  | 88 | 21 | 32 | 16 |
| 51634423204 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51634423204 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51634423204 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634423204 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51634682102#1** |  |  | 24 | 5 |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 2 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51634682102 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51634993657#1** |  |  | 8 | 1 |  |  |
| 51634993657 | Atomaton Validate PR / validate | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 2 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51634993657 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51635166692#1** |  |  | 2 | 0 |  |  |
| 51635166692 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51635166692 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51635351852#1** |  |  | 8 | 1 |  |  |
| 51635351852 | Atomaton Validate PR / validate | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 2 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51635351852 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51635368512#1** |  |  | 34 | 0 | 36 | -222 |
| 51635368512 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51635368512 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 25 |  |  |  |
| 51635368512 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51635368512 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51635368512 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51635368512 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51635388703#1** |  |  | 26 | 8 |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 2 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635388703 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51635576331#1** |  |  | 25 | 5 |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 3 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51635576331 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51635762426#1** |  |  | 8 | 1 |  |  |
| 51635762426 | Atomaton Validate PR / validate | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 2 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51635762426 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51635900655#1** |  |  | 7 | 1 |  |  |
| 51635900655 | Atomaton Validate PR / validate | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 2 |  |  |  |
| 51635900655 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635900655 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51635900655 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635900655 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635900655 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51635945651#1** |  |  | 43 | 9 |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 3 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51635945651 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51636129830#1** |  |  | 41 | 8 |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 2 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636129830 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51636278828#1** |  |  | 8 | 1 |  |  |
| 51636278828 | Atomaton Validate PR / validate | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 2 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51636278828 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51636736729#1** |  |  | 9 | 1 |  |  |
| 51636736729 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51636736729 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51636798656#1** |  |  | 7 | 1 |  |  |
| 51636798656 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51636798656 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51636798656 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636798656 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51636798656 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636798656 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51636949683#1** |  |  | 43 | 8 |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 3 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51637311299#1** |  |  | 8 | 1 |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51637564252#1** |  |  | 42 | 11 |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 3 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51637693981#1** |  |  | 39 | 11 |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51638191746#1** |  |  | 8 | 1 |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

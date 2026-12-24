# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 347 | 10.7% | 52 | 551 | 8 | 7.4 |
| Last 30 days | 396 | 9.3% | 47 | 551 | 7 | 7.2 |
| Last year | 396 | 9.3% | 47 | 551 | 7 | 7.2 |
| All time | 396 | 9.3% | 47 | 551 | 7 | 7.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 359 |
| `failed` | 33 |
| `context_limit` | 4 |

## Last 7 days

105 sessions.

**Ran to an end without a report:** 24 of 96 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**91,658,217 tokens** over 162 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 160 of 162 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,056,928 | 1,871,591 | 2,361,037 | 91,658,217 |
| messages per session | 82 | 135 | 180 | 202 | 8,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 42 | 40% |
| `engineer` | 41 | 39% |
| `atomaton` | 14 | 13.3% |
| `designer` | 6 | 5.7% |
| `architect` | 2 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 837 | 26 | 16 | 3.1% |
| `read` | 674 | 25 | 0 | 3.7% |
| `grep` | 211 | 12 | 0 | 5.7% |
| `load_skill` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 104 | 0 | 0 | 0% |
| `get_issue_comments` | 98 | 0 | 0 | 0% |
| `commit_and_push` | 83 | 0 | 1 | 0% |
| `get_pr` | 82 | 0 | 1 | 0% |
| `get_pr_diff` | 71 | 0 | 0 | 0% |
| `get_issue` | 61 | 3 | 0 | 4.9% |
| `write` | 59 | 0 | 0 | 0% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `create_pr` | 52 | 9 | 0 | 17.3% |
| `fetch` | 42 | 3 | 0 | 7.1% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `list_workflow_runs` | 35 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 0 | 3% |
| `merge_base_into_branch` | 32 | 1 | 0 | 3.1% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `glob` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `edit` | 28 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 22 | 2 | 0 | 9.1% |
| `list` | 21 | 1 | 0 | 4.8% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `launch_sub_agent` | 12 | 2 | 0 | 16.7% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 501 | 59.9% |
| `edit` | 195 | 23.3% |
| `open` | 86 | 10.3% |
| `verify` | 32 | 3.8% |
| `search` | 23 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 59 | 41.8% |
| `testing` | 41 | 29.1% |
| `object-design` | 24 | 17% |
| `screenshot` | 12 | 8.5% |
| `invariant-shape` | 5 | 3.5% |

## Last 30 days

136 sessions.

**Ran to an end without a report:** 29 of 127 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**95,796,601 tokens** over 185 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 183 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 429,200 | 1,044,285 | 1,871,591 | 2,361,037 | 95,796,601 |
| messages per session | 65 | 132 | 180 | 202 | 9,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 41.2% |
| `engineer` | 52 | 38.2% |
| `atomaton` | 19 | 14% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 952 | 40 | 24 | 4.2% |
| `read` | 690 | 25 | 0 | 3.6% |
| `grep` | 238 | 12 | 1 | 5% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 118 | 0 | 0 | 0% |
| `get_issue_comments` | 107 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 85 | 1 | 1 | 1.2% |
| `get_pr_diff` | 74 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 68 | 6 | 0 | 8.8% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 57 | 3 | 0 | 5.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 0 | 3% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 560 | 58.8% |
| `edit` | 227 | 23.8% |
| `open` | 102 | 10.7% |
| `verify` | 38 | 4% |
| `search` | 25 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

136 sessions.

**Ran to an end without a report:** 29 of 127 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**95,796,601 tokens** over 185 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 183 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 429,200 | 1,044,285 | 1,871,591 | 2,361,037 | 95,796,601 |
| messages per session | 65 | 132 | 180 | 202 | 9,167 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 41.2% |
| `engineer` | 52 | 38.2% |
| `atomaton` | 19 | 14% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 952 | 40 | 24 | 4.2% |
| `read` | 690 | 25 | 0 | 3.6% |
| `grep` | 238 | 12 | 1 | 5% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 118 | 0 | 0 | 0% |
| `get_issue_comments` | 107 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 85 | 1 | 1 | 1.2% |
| `get_pr_diff` | 74 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 68 | 6 | 0 | 8.8% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 57 | 3 | 0 | 5.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 0 | 3% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 560 | 58.8% |
| `edit` | 227 | 23.8% |
| `open` | 102 | 10.7% |
| `verify` | 38 | 4% |
| `search` | 25 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

137 sessions.

**Ran to an end without a report:** 29 of 127 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**95,796,601 tokens** over 185 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 183 of 185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 429,200 | 1,044,285 | 1,871,591 | 2,361,037 | 95,796,601 |
| messages per session | 63 | 132 | 180 | 202 | 9,170 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 40.9% |
| `engineer` | 53 | 38.7% |
| `atomaton` | 19 | 13.9% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 952 | 40 | 24 | 4.2% |
| `read` | 690 | 25 | 0 | 3.6% |
| `grep` | 238 | 12 | 1 | 5% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 118 | 0 | 0 | 0% |
| `get_issue_comments` | 107 | 1 | 0 | 0.9% |
| `commit_and_push` | 96 | 0 | 2 | 0% |
| `get_pr` | 85 | 1 | 1 | 1.2% |
| `get_pr_diff` | 74 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 68 | 6 | 0 | 8.8% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 57 | 3 | 0 | 5.3% |
| `get_job_log` | 54 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `edit` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 33 | 1 | 0 | 3% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 560 | 58.8% |
| `edit` | 227 | 23.8% |
| `open` | 102 | 10.7% |
| `verify` | 38 | 4% |
| `search` | 25 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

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
| **Atomaton Runner** | (all) | 785 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 159 |
| Atomaton Runner | `run list` | 99 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 95 |
| Atomaton Runner | `api graphql` | 83 |
| Atomaton Runner | `pr view` | 73 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 20 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 20 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Runner | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...7f5a7e0be80a6fb193b314506609b3c306914a80` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...c43c781a262076235a3d38932e382402f63ab87f` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...e6adc26a53dbcc33148660a510d921cbf753efd4` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Validate PR** | (all) | 149 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Validate PR | `pr view` | 19 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 10 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api graphql` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/6309de19479e34bf8d00092c147443870b0a5f05...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 118 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 47 |
| Atomaton Patrol | `api graphql` | 18 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton PR Closed** | (all) | 81 |
| Atomaton PR Closed | `api graphql` | 58 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Check** | (all) | 22 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 14 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1192 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 39 | 1796 | 313 | Atomaton Validate PR: 382, Atomaton Check: 54, Atomaton Manual Comment: 216, Atomaton Runner: 774, Atomaton Patrol: 368, Atomaton New Release: 2 |
| 2026-12-24 03:00 | 25 | 1509 | 231 | Atomaton Patrol: 283, Atomaton Validate PR: 118, Atomaton PR Closed: 7, Atomaton Deploy: 2, Atomaton Check: 10, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 202, Atomaton Runner: 865 |
| 2026-12-24 04:00 | 41 | 1488 | 273 | Atomaton Validate PR: 303, Atomaton Check: 49, Atomaton Patrol: 237, Atomaton Manual Comment: 28, Atomaton Sub-Issue Closed: 16, Atomaton Runner: 853, Atomaton New Release: 2 |
| 2026-12-24 05:00 | 26 | 963 | 150 | Atomaton Manual Comment: 14, Atomaton Validate PR: 149, Atomaton Runner: 556, Atomaton Patrol: 118, Atomaton PR Closed: 81, Atomaton Deploy: 1, Atomaton Check: 22, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 18 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51515454129#1** |  |  | 18 | 0 |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51515454129 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51515454129 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `api repos/:repo/statuses/c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51515454129 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51515604484#1** |  |  | 18 | 1 |  |  |
| 51515604484 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51515604484 | Atomaton Validate PR / machinery | `api repos/:repo/compare/6309de19479e34bf8d00092c147443870b0a5f05...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 2 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `api repos/:repo/compare/6309de19479e34bf8d00092c147443870b0a5f05...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51515604484 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51515594000#1** |  |  | 0 | 0 |  |  |
| **51515684331#1** |  |  | 0 | 0 |  |  |
| **51514692403#1** |  |  | 134 | 27 | -365 | -118 |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51514692403 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51514692403 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 3 |  |  |  |
| 51514692403 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/compare/main...c43c781a262076235a3d38932e382402f63ab87f` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51514692403 | Atomaton Runner / run | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 1 |  |  |  |
| 51514692403 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51514692403 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51515731312#1** |  |  | 7 | 1 |  |  |
| 51515731312 | Atomaton Validate PR / validate | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 2 |  |  |  |
| 51515731312 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51515731312 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51515731312 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51515731312 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515731312 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51515606624#1** |  |  | 7 | 0 |  |  |
| 51515606624 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51515606624 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51515606624 | Atomaton Check / signal-validation | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 1 |  |  |  |
| 51515606624 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51515606624 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51515606624 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51515606624 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51515997760#1** |  |  | 8 | 0 |  |  |
| 51515997760 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51515997760 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51516471851#1** |  |  | 37 | 7 |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 2 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51516471851 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51516586280#1** |  |  | 34 | 3 |  |  |
| 51516586280 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51516586280 | Atomaton Validate PR / machinery | `api repos/:repo/compare/6309de19479e34bf8d00092c147443870b0a5f05...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 2 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/compare/6309de19479e34bf8d00092c147443870b0a5f05...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/statuses` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...c5d7d62763c4061c0cd78e965e6b61663d12d0c1` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51516586280 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51516868406#1** |  |  | 7 | 0 |  |  |
| 51516868406 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/c5d7d62763c4061c0cd78e965e6b61663d12d0c1/check-runs` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51516868406 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51516868776#1** |  |  | 1 | 0 |  |  |
| 51516868776 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51516982528#1** |  |  | 1 | 0 |  |  |
| 51516982528 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51516628859#1** |  |  | 138 | 30 | 35 | 16 |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51516628859 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51516628859 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 6 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/compare/main...c43c781a262076235a3d38932e382402f63ab87f` | 4 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51516628859 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51516628859 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51516628859 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51517441484#1** |  |  | 8 | 1 |  |  |
| 51517441484 | Atomaton Validate PR / validate | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 2 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51517441484 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51517555299#1** |  |  | 7 | 0 |  |  |
| 51517555299 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51517555299 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51517555299 | Atomaton Check / signal-validation | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 1 |  |  |  |
| 51517555299 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51517555299 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51517555299 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51517555299 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51517756515#1** |  |  | 19 | 3 |  |  |
| 51517756515 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 2 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51517756515 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51517074537#1** |  |  | 155 | 25 | 34 | 15 |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 35 |  |  |  |
| 51517074537 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51517074537 | Atomaton Runner / run | `pr view` | 16 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 6 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 6 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/compare/main...e6adc26a53dbcc33148660a510d921cbf753efd4` | 5 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51517074537 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/commits/c43c781a262076235a3d38932e382402f63ab87f/check-runs` | 1 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51517074537 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51517074537 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51517074537 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51518733285#1** |  |  | 50 | 0 | 45 | 3 |
| 51518733285 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51518733285 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 41 |  |  |  |
| 51518733285 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51518733285 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51518733285 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51518733285 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51518963180#1** |  |  | 74 | 2 |  |  |
| 51518963180 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51518963180 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e6adc26a53dbcc33148660a510d921cbf753efd4/check-runs` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 57 |  |  |  |
| 51518963180 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51518963180 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51518963180 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51518963180 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |

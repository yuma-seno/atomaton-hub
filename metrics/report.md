# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 341 | 5.3% | 65 | 551 | 7 | 8.6 |
| Last 30 days | 484 | 8.1% | 54 | 551 | 8 | 7.4 |
| Last year | 484 | 8.1% | 54 | 551 | 8 | 7.4 |
| All time | 484 | 8.1% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 445 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

89 sessions.

**Ran to an end without a report:** 24 of 86 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**101,432,050 tokens** over 164 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 163 of 164 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 554,959 | 1,052,609 | 1,871,591 | 2,361,037 | 101,432,050 |
| messages per session | 87 | 130 | 202 | 202 | 7,741 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 37 | 41.6% |
| `reviewer` | 36 | 40.4% |
| `atomaton` | 15 | 16.9% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 643 | 10 | 0 | 1.6% |
| `bash` | 606 | 24 | 12 | 4% |
| `grep` | 247 | 12 | 0 | 4.9% |
| `load_skill` | 150 | 2 | 0 | 1.3% |
| `get_issue_comments` | 110 | 0 | 0 | 0% |
| `check_merge_readiness` | 104 | 0 | 1 | 0% |
| `get_pr` | 90 | 0 | 1 | 0% |
| `commit_and_push` | 83 | 0 | 1 | 0% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `get_job_log` | 65 | 0 | 0 | 0% |
| `get_issue` | 63 | 4 | 0 | 6.3% |
| `fetch` | 58 | 1 | 0 | 1.7% |
| `update_pr` | 51 | 1 | 0 | 2% |
| `get_workflow_run` | 42 | 1 | 1 | 2.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 2 | 0 | 6.1% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 17 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `list` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 305 | 50.3% |
| `edit` | 143 | 23.6% |
| `open` | 106 | 17.5% |
| `verify` | 32 | 5.3% |
| `search` | 20 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 44.7% |
| `testing` | 47 | 31.3% |
| `object-design` | 26 | 17.3% |
| `invariant-shape` | 5 | 3.3% |
| `screenshot` | 4 | 2.7% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

155 sessions.

**Ran to an end without a report:** 34 of 146 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**117,868,063 tokens** over 217 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 215 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,044,285 | 1,583,748 | 2,361,037 | 117,868,063 |
| messages per session | 69 | 129 | 180 | 202 | 10,696 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 62 | 40% |
| `engineer` | 60 | 38.7% |
| `atomaton` | 24 | 15.5% |
| `designer` | 6 | 3.9% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,102 | 50 | 26 | 4.5% |
| `read` | 832 | 28 | 0 | 3.4% |
| `grep` | 292 | 14 | 1 | 4.8% |
| `load_skill` | 171 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 133 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 112 | 0 | 2 | 0% |
| `get_pr` | 97 | 1 | 1 | 1% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `fetch` | 80 | 2 | 0 | 2.5% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `create_pr` | 77 | 15 | 0 | 19.5% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 65 | 0 | 0 | 0% |
| `update_pr` | 51 | 1 | 0 | 2% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `get_workflow_run` | 42 | 1 | 1 | 2.4% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 620 | 56.3% |
| `edit` | 270 | 24.5% |
| `open` | 134 | 12.2% |
| `verify` | 45 | 4.1% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 43.3% |
| `testing` | 47 | 27.5% |
| `object-design` | 26 | 15.2% |
| `screenshot` | 15 | 8.8% |
| `invariant-shape` | 6 | 3.5% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## Last year

155 sessions.

**Ran to an end without a report:** 34 of 146 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**117,868,063 tokens** over 217 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 215 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,044,285 | 1,583,748 | 2,361,037 | 117,868,063 |
| messages per session | 69 | 129 | 180 | 202 | 10,696 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 62 | 40% |
| `engineer` | 60 | 38.7% |
| `atomaton` | 24 | 15.5% |
| `designer` | 6 | 3.9% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,102 | 50 | 26 | 4.5% |
| `read` | 832 | 28 | 0 | 3.4% |
| `grep` | 292 | 14 | 1 | 4.8% |
| `load_skill` | 171 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 133 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 112 | 0 | 2 | 0% |
| `get_pr` | 97 | 1 | 1 | 1% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `fetch` | 80 | 2 | 0 | 2.5% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `create_pr` | 77 | 15 | 0 | 19.5% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 65 | 0 | 0 | 0% |
| `update_pr` | 51 | 1 | 0 | 2% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `get_workflow_run` | 42 | 1 | 1 | 2.4% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 620 | 56.3% |
| `edit` | 270 | 24.5% |
| `open` | 134 | 12.2% |
| `verify` | 45 | 4.1% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 43.3% |
| `testing` | 47 | 27.5% |
| `object-design` | 26 | 15.2% |
| `screenshot` | 15 | 8.8% |
| `invariant-shape` | 6 | 3.5% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## All time

157 sessions.

**Ran to an end without a report:** 34 of 146 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**117,868,063 tokens** over 217 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 215 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,044,285 | 1,583,748 | 2,361,037 | 117,868,063 |
| messages per session | 69 | 129 | 180 | 202 | 10,702 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 62 | 39.5% |
| `reviewer` | 62 | 39.5% |
| `atomaton` | 24 | 15.3% |
| `designer` | 6 | 3.8% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,102 | 50 | 26 | 4.5% |
| `read` | 832 | 28 | 0 | 3.4% |
| `grep` | 292 | 14 | 1 | 4.8% |
| `load_skill` | 171 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 133 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 112 | 0 | 2 | 0% |
| `get_pr` | 97 | 1 | 1 | 1% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `fetch` | 80 | 2 | 0 | 2.5% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `create_pr` | 77 | 15 | 0 | 19.5% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 65 | 0 | 0 | 0% |
| `update_pr` | 51 | 1 | 0 | 2% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `get_workflow_run` | 42 | 1 | 1 | 2.4% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 620 | 56.3% |
| `edit` | 270 | 24.5% |
| `open` | 134 | 12.2% |
| `verify` | 45 | 4.1% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 74 | 43.3% |
| `testing` | 47 | 27.5% |
| `object-design` | 26 | 15.2% |
| `screenshot` | 15 | 8.8% |
| `invariant-shape` | 6 | 3.5% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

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

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 6 | 66 | 11.0 | `api graphql` 12, `pr view` 12, `api repos/:repo/actions/runs` 6, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `api repos/:repo/rules/branches/atomaton/issue-143` 6, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1 |
| `atomaton-github-mcp/request_close_issue` | 1 | 55 | 55.0 | `api graphql` 25, `api repos/:repo/issues/:n/comments` 16, `run list` 4, `api repos/:repo/issues/:n` 3, `issue comment` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `issue close` 1, `issue view` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_issue_comments` | 8 | 40 | 5.0 | `api graphql` 32, `issue view` 8 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/merge_pr` | 1 | 36 | 36.0 | `api graphql` 11, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 3, `pr view` 3, `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/pulls` 1, `api repos/:repo/pulls/:n/files` 1, `api repos/:repo/rules/branches/atomaton/issue-143` 1, `pr merge` 1, `workflow run` 1 |
| `atomaton-github-mcp/create_pr` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 6, `api graphql` 4, `api repos/:repo/collaborators` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/comments/:n` 2, `api repos/:repo/pulls` 2, `api repos/:repo/pulls/:n/files` 2, `issue comment` 2, `pr create` 2, `run list` 2, `workflow run` 2 |
| `atomaton-github-mcp/commit_and_push` | 4 | 25 | 6.3 | `api graphql` 5, `pr list` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls` 2, `api repos/:repo/pulls/:n/files` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue` | 4 | 20 | 5.0 | `api graphql` 16, `issue view` 4 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/update_pr` | 2 | 10 | 5.0 | `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_workflow_run` | 3 | 6 | 2.0 | `api repos/:repo/actions/runs/:n` 3, `api repos/:repo/actions/runs/:n/jobs` 3 |
| `atomaton-search-mcp/search_issues` | 1 | 6 | 6.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues` 1 |
| `atomaton-github-mcp/get_job_log` | 5 | 5 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 5 |
| `atomaton-github-mcp/get_pr_diff` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n` 2 |
| `atomaton-github-mcp/get_branch` | 1 | 1 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 1 |
| `atomaton-github-mcp/get_pr` | 1 | 1 | 1.0 | `pr view` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 57 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 50 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 7 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1602 |
| Atomaton Runner | `api graphql` | 419 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 320 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 207 |
| Atomaton Runner | `run list` | 144 |
| Atomaton Runner | `pr view` | 82 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 40 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-143` | 36 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 25 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 23 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `api repos/:repo/collaborators` | 17 |
| Atomaton Runner | `pr list` | 16 |
| Atomaton Runner | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 15 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `issue view` | 13 |
| Atomaton Runner | `api repos/:repo/pulls` | 10 |
| Atomaton Runner | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 9 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 8 |
| Atomaton Runner | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` | 6 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-143` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-143/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-146` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 171 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 14 |
| Atomaton Validate PR | `pr view` | 13 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-143` | 9 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` | 2 |
| **Atomaton Patrol** | (all) | 157 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 61 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Patrol | `api graphql` | 25 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Manual Comment** | (all) | 113 |
| Atomaton Manual Comment | `api graphql` | 35 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `run list` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `issue create` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue edit` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 63 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Check | `api graphql` | 12 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 5 |
| Atomaton Check | `api repos/:repo/issues/:n` | 5 |
| Atomaton Check | `workflow run` | 5 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `pr view` | 4 |
| Atomaton Check | `run list` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Check | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c276c5b731e76fd09c6fe9a21889e17295c0382e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Check | `issue comment` | 1 |
| Atomaton Check | `issue edit` | 1 |
| Atomaton Check | `label create` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 2108 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 21 | 1648 | 365 | Atomaton Manual Comment: 610, Atomaton Patrol: 115, Atomaton New Release: 2, Atomaton Validate PR: 80, Atomaton Runner: 826, Atomaton Check: 15 |
| 2026-12-25 04:00 | 17 | 1074 | 221 | Atomaton Check: 48, Atomaton Runner: 776, Atomaton Patrol: 157, Atomaton Validate PR: 91, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 4991 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4990 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4652 / 5000 | 4803 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4626 / 5000 | 4782 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51719930179#1** |  |  | 129 | 33 | 27 | 9 |
| 51719930179 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51719930179 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51719930179 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 5 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 5 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51720287945#1** |  |  | 152 | 26 | 32 | 24 |
| 51720287945 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51720287945 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 7 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 7 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-146` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51720564279#1** |  |  | 141 | 15 | 29 | 27 |
| 51720564279 | Atomaton Runner / run | `api graphql` | 53 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51720564279 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-143/check-runs` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51721179724#1** |  |  | 34 | 5 |  |  |
| 51721179724 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51721179724 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api graphql` | 12 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `issue comment` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `issue edit` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `label create` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `workflow run` | 1 |  |  |  |
| 51721179724 | Atomaton Check / signal-validation | `api repos/:repo/commits/c276c5b731e76fd09c6fe9a21889e17295c0382e/check-runs` | 1 |  |  |  |
| **51720872431#1** |  |  | 104 | 24 | 19 | 17 |
| 51720872431 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51720872431 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `issue edit` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51721374552#1** |  |  | 109 | 28 | -362 | -212 |
| 51721374552 | Atomaton Runner / run | `api graphql` | 39 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51721374552 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51721877208#1** |  |  | 126 | 34 | 81 | 9 |
| 51721877208 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 36 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api graphql` | 17 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51721877208 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51722507826#1** |  |  | 8 | 1 |  |  |
| 51722507826 | Atomaton Validate PR / validate | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 2 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51722507826 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51722536369#1** |  |  | 2 | 0 |  |  |
| 51722536369 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51722536369 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51721723661#1** |  |  | 137 | 16 | 59 | 25 |
| 51721723661 | Atomaton Runner / run | `api graphql` | 52 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51721723661 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51721723661 | Atomaton Runner / run | `issue view` | 5 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 3 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 2 |  |  |  |
| 51721723661 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51721723661 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51721723661 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51721723661 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51721723661 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51722621728#1** |  |  | 7 | 0 |  |  |
| 51722621728 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51722621728 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51722621728 | Atomaton Check / signal-validation | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 1 |  |  |  |
| 51722621728 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51722621728 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51722621728 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51722621728 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51722848318#1** |  |  | 45 | 8 |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 2 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51722848318 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51723016224#1** |  |  | 147 | 34 | 26 | 25 |
| 51723016224 | Atomaton Runner / run | `api graphql` | 34 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51723016224 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51723016224 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 5 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 5 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` | 3 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51723016224 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51723819741#1** |  |  | 8 | 1 |  |  |
| 51723819741 | Atomaton Validate PR / validate | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 2 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51723819741 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51723914673#1** |  |  | 7 | 0 |  |  |
| 51723914673 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51723914673 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51723914673 | Atomaton Check / signal-validation | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 1 |  |  |  |
| 51723914673 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51723914673 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51723914673 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51723914673 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51723489276#1** |  |  | 133 | 32 | 25 | 16 |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51723489276 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51723489276 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 4 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 3 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` | 1 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51723489276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51723489276 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51724082558#1** |  |  | 22 | 6 |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 2 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51724082558 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| **51723944319#1** |  |  | 146 | 31 | 32 | 16 |
| 51723944319 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51723944319 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51723944319 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` | 6 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 6 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` | 4 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51723944319 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51723944319 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51723944319 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51725251322#1** |  |  | 8 | 1 |  |  |
| 51725251322 | Atomaton Validate PR / validate | `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` | 2 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51725251322 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51725301926#1** |  |  | 31 | 0 | 30 | 4 |
| 51725301926 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51725301926 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 25 |  |  |  |
| 51725301926 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51725301926 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51725301926 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |

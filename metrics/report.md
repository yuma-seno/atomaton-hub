# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 321 | 5.6% | 67 | 551 | 8 | 8.5 |
| Last 30 days | 464 | 8.4% | 54 | 551 | 8 | 7.4 |
| Last year | 464 | 8.4% | 54 | 551 | 8 | 7.4 |
| All time | 464 | 8.4% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 425 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

82 sessions.

**Ran to an end without a report:** 22 of 79 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**94,448,833 tokens** over 151 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 150 of 151 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 554,959 | 1,072,060 | 1,871,591 | 2,361,037 | 94,448,833 |
| messages per session | 94 | 130 | 202 | 202 | 7,248 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 34 | 41.5% |
| `engineer` | 33 | 40.2% |
| `atomaton` | 14 | 17.1% |
| `architect` | 1 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 590 | 10 | 0 | 1.7% |
| `bash` | 554 | 20 | 11 | 3.6% |
| `grep` | 239 | 12 | 0 | 5% |
| `load_skill` | 140 | 2 | 0 | 1.4% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 98 | 0 | 1 | 0% |
| `get_pr` | 88 | 0 | 1 | 0% |
| `commit_and_push` | 76 | 0 | 1 | 0% |
| `get_pr_diff` | 76 | 0 | 0 | 0% |
| `get_issue` | 60 | 4 | 0 | 6.7% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `fetch` | 43 | 1 | 0 | 2.3% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `get_branch` | 32 | 2 | 0 | 6.3% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_pr` | 30 | 2 | 0 | 6.7% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_sub_issue` | 16 | 2 | 0 | 12.5% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `list` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `publish_draft` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `launch_sub_agent` | 7 | 2 | 0 | 28.6% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 290 | 52.3% |
| `edit` | 128 | 23.1% |
| `open` | 86 | 15.5% |
| `verify` | 31 | 5.6% |
| `search` | 19 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 62 | 44.3% |
| `testing` | 44 | 31.4% |
| `object-design` | 25 | 17.9% |
| `invariant-shape` | 5 | 3.6% |
| `screenshot` | 3 | 2.1% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

148 sessions.

**Ran to an end without a report:** 32 of 139 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**110,884,846 tokens** over 204 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 202 of 204 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,052,609 | 1,583,748 | 2,361,037 | 110,884,846 |
| messages per session | 68 | 130 | 180 | 202 | 10,203 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.5% |
| `engineer` | 56 | 37.8% |
| `atomaton` | 23 | 15.5% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,050 | 46 | 25 | 4.4% |
| `read` | 779 | 28 | 0 | 3.6% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 161 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 8 | 0 | 10.7% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `publish_draft` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 605 | 57.6% |
| `edit` | 255 | 24.3% |
| `open` | 114 | 10.9% |
| `verify` | 44 | 4.2% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 69 | 42.9% |
| `testing` | 44 | 27.3% |
| `object-design` | 25 | 15.5% |
| `screenshot` | 14 | 8.7% |
| `invariant-shape` | 6 | 3.7% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## Last year

148 sessions.

**Ran to an end without a report:** 32 of 139 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**110,884,846 tokens** over 204 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 202 of 204 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,052,609 | 1,583,748 | 2,361,037 | 110,884,846 |
| messages per session | 68 | 130 | 180 | 202 | 10,203 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.5% |
| `engineer` | 56 | 37.8% |
| `atomaton` | 23 | 15.5% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,050 | 46 | 25 | 4.4% |
| `read` | 779 | 28 | 0 | 3.6% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 161 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 8 | 0 | 10.7% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `publish_draft` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 605 | 57.6% |
| `edit` | 255 | 24.3% |
| `open` | 114 | 10.9% |
| `verify` | 44 | 4.2% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 69 | 42.9% |
| `testing` | 44 | 27.3% |
| `object-design` | 25 | 15.5% |
| `screenshot` | 14 | 8.7% |
| `invariant-shape` | 6 | 3.7% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## All time

149 sessions.

**Ran to an end without a report:** 32 of 139 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**110,884,846 tokens** over 204 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 202 of 204 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,052,609 | 1,583,748 | 2,361,037 | 110,884,846 |
| messages per session | 66 | 130 | 180 | 202 | 10,206 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.3% |
| `engineer` | 57 | 38.3% |
| `atomaton` | 23 | 15.4% |
| `designer` | 6 | 4% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,050 | 46 | 25 | 4.4% |
| `read` | 779 | 28 | 0 | 3.6% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 161 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 8 | 0 | 10.7% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `publish_draft` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 605 | 57.6% |
| `edit` | 255 | 24.3% |
| `open` | 114 | 10.9% |
| `verify` | 44 | 4.2% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 69 | 42.9% |
| `testing` | 44 | 27.3% |
| `object-design` | 25 | 15.5% |
| `screenshot` | 14 | 8.7% |
| `invariant-shape` | 6 | 3.7% |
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
| `atomaton-shell-mcp/bash@untrusted` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 4 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 58 |
| Atomaton Patrol | `api graphql` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Manual Comment** | (all) | 30 |
| Atomaton Manual Comment | `run list` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |

Total: 88 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 22:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-24 23:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 4 | 46 | 6 | Atomaton Manual Comment: 30, Atomaton Patrol: 16 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 22:00 | 4948 / 5000 | 4978 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 23:00 | 4991 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4990 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4984 / 5000 | 4988 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51675198570#1** |  |  | 48 | 8 | 4 | 5 |
| 51675198570 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51675198570 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51675198570 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51675198570 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51675198570 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51675198570 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51675198570 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51675198570 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51675723402#1** |  |  | 2 | 0 |  |  |
| 51675723402 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51675723402 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51679083547#1** |  |  | 41 | 8 | 10 | 1 |
| 51679083547 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51679083547 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51679083547 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51679083547 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51679083547 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51679083547 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51679083547 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51683393651#1** |  |  | 48 | 8 | 4 | 5 |
| 51683393651 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51683393651 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51683393651 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51683393651 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51683393651 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51683393651 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51683393651 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51683393651 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51683832902#1** |  |  | 2 | 0 |  |  |
| 51683832902 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51683832902 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51687042072#1** |  |  | 41 | 8 | 6 | 2 |
| 51687042072 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51687042072 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51687042072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51687042072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51687042072 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51687042072 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51687042072 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51692143941#1** |  |  | 48 | 8 | 8 | 4 |
| 51692143941 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51692143941 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51692143941 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51692143941 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51692143941 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51692143941 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51692143941 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51692143941 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51693635566#1** |  |  | 2 | 0 |  |  |
| 51693635566 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51693635566 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51696261942#1** |  |  | 41 | 8 | 5 | 2 |
| 51696261942 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51698990355#1** |  |  | 48 | 8 | 8 | 5 |
| 51698990355 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51698990355 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51699576051#1** |  |  | 2 | 0 |  |  |
| 51699576051 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51699576051 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51702726980#1** |  |  | 41 | 8 | 9 | 0 |
| 51702726980 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51703504994#1** |  |  | 99 | 28 | -23 | 9 |
| 51703504994 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51706925423#1** |  |  | 49 | 8 | 5 | 4 |
| 51706925423 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51706925423 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51707730890#1** |  |  | 2 | 0 |  |  |
| 51707730890 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51707730890 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51710207612#1** |  |  | 42 | 8 | 6 | 3 |
| 51710207612 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51713970862#1** |  |  | 10 | 2 |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51714357023#1** |  |  | 16 | 0 | 2 | 1 |
| 51714357023 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51714357023 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51714701496#1** |  |  | 10 | 2 |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51715980209#1** |  |  | 10 | 2 |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 348 | 4.3% | 65 | 551 | 7 | 8.7 |
| Last 30 days | 494 | 7.9% | 54 | 551 | 8 | 7.4 |
| Last year | 494 | 7.9% | 54 | 551 | 8 | 7.4 |
| All time | 494 | 7.9% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 455 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

91 sessions.

**Ran to an end without a report:** 25 of 89 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**108,870,583 tokens** over 170 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 169 of 170 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 554,959 | 1,100,488 | 2,361,037 | 2,884,366 | 108,870,583 |
| messages per session | 91 | 126 | 202 | 202 | 7,900 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 41.8% |
| `engineer` | 37 | 40.7% |
| `atomaton` | 15 | 16.5% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 663 | 9 | 0 | 1.4% |
| `bash` | 583 | 23 | 12 | 3.9% |
| `grep` | 268 | 16 | 0 | 6% |
| `load_skill` | 155 | 2 | 0 | 1.3% |
| `check_merge_readiness` | 110 | 0 | 1 | 0% |
| `get_issue_comments` | 110 | 0 | 0 | 0% |
| `get_pr` | 92 | 0 | 1 | 0% |
| `commit_and_push` | 82 | 0 | 1 | 0% |
| `get_pr_diff` | 82 | 0 | 0 | 0% |
| `get_job_log` | 67 | 0 | 0 | 0% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_issue` | 63 | 4 | 0 | 6.3% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_workflow_run` | 43 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 2 | 0 | 6.1% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `edit` | 31 | 0 | 0 | 0% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `merge_pr` | 24 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 18 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `list` | 16 | 1 | 0 | 6.3% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `sync_branch` | 7 | 1 | 1 | 14.3% |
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
| `other` | 296 | 50.8% |
| `edit` | 131 | 22.5% |
| `open` | 104 | 17.8% |
| `verify` | 34 | 5.8% |
| `search` | 18 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 69 | 44.5% |
| `testing` | 49 | 31.6% |
| `object-design` | 28 | 18.1% |
| `invariant-shape` | 5 | 3.2% |
| `screenshot` | 3 | 1.9% |
| `visual-design` | 1 | 0.6% |

## Last 30 days

158 sessions.

**Ran to an end without a report:** 35 of 149 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**125,306,596 tokens** over 223 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 221 of 223 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,306,596 |
| messages per session | 70 | 129 | 180 | 202 | 11,012 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 40.5% |
| `engineer` | 61 | 38.6% |
| `atomaton` | 24 | 15.2% |
| `designer` | 6 | 3.8% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,107 | 50 | 26 | 4.5% |
| `read` | 871 | 29 | 0 | 3.3% |
| `grep` | 313 | 18 | 1 | 5.8% |
| `load_skill` | 177 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 139 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 113 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 78 | 15 | 0 | 19.2% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `get_job_log` | 67 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 1 | 1 | 2.3% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `edit` | 40 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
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
| `other` | 622 | 56.2% |
| `edit` | 270 | 24.4% |
| `open` | 134 | 12.1% |
| `verify` | 48 | 4.3% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 76 | 42.9% |
| `testing` | 49 | 27.7% |
| `object-design` | 28 | 15.8% |
| `screenshot` | 15 | 8.5% |
| `invariant-shape` | 6 | 3.4% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.6% |

## Last year

158 sessions.

**Ran to an end without a report:** 35 of 149 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**125,306,596 tokens** over 223 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 221 of 223 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,306,596 |
| messages per session | 70 | 129 | 180 | 202 | 11,012 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 40.5% |
| `engineer` | 61 | 38.6% |
| `atomaton` | 24 | 15.2% |
| `designer` | 6 | 3.8% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,107 | 50 | 26 | 4.5% |
| `read` | 871 | 29 | 0 | 3.3% |
| `grep` | 313 | 18 | 1 | 5.8% |
| `load_skill` | 177 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 139 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 113 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 78 | 15 | 0 | 19.2% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `get_job_log` | 67 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 1 | 1 | 2.3% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `edit` | 40 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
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
| `other` | 622 | 56.2% |
| `edit` | 270 | 24.4% |
| `open` | 134 | 12.1% |
| `verify` | 48 | 4.3% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 76 | 42.9% |
| `testing` | 49 | 27.7% |
| `object-design` | 28 | 15.8% |
| `screenshot` | 15 | 8.5% |
| `invariant-shape` | 6 | 3.4% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.6% |

## All time

160 sessions.

**Ran to an end without a report:** 35 of 149 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**125,306,596 tokens** over 223 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 221 of 223 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 2,133,107 | 2,884,366 | 125,306,596 |
| messages per session | 69 | 129 | 180 | 202 | 11,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 40% |
| `engineer` | 63 | 39.4% |
| `atomaton` | 24 | 15% |
| `designer` | 6 | 3.8% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,107 | 50 | 26 | 4.5% |
| `read` | 871 | 29 | 0 | 3.3% |
| `grep` | 313 | 18 | 1 | 5.8% |
| `load_skill` | 177 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 139 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 1 | 0 | 0.8% |
| `commit_and_push` | 113 | 0 | 2 | 0% |
| `get_pr` | 100 | 1 | 1 | 1% |
| `fetch` | 88 | 3 | 0 | 3.4% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `create_pr` | 78 | 15 | 0 | 19.2% |
| `get_issue` | 78 | 8 | 0 | 10.3% |
| `get_job_log` | 67 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_pr` | 44 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 1 | 1 | 2.3% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `edit` | 40 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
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
| `other` | 622 | 56.2% |
| `edit` | 270 | 24.4% |
| `open` | 134 | 12.1% |
| `verify` | 48 | 4.3% |
| `search` | 33 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 76 | 42.9% |
| `testing` | 49 | 27.7% |
| `object-design` | 28 | 15.8% |
| `screenshot` | 15 | 8.5% |
| `invariant-shape` | 6 | 3.4% |
| `visual-design` | 2 | 1.1% |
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
| `atomaton-github-mcp/request_close_issue` | 2 | 100 | 50.0 | `api graphql` 50, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 6, `issue comment` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `issue view` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 9 | 99 | 11.0 | `pr view` 18, `api graphql` 16, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/issues/:n/comments` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/rules/branches/main` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1 |
| `atomaton-github-mcp/merge_pr` | 2 | 72 | 36.0 | `api graphql` 22, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/issues/:n` 6, `pr view` 6, `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/pulls` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `pr merge` 2, `workflow run` 2, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1 |
| `atomaton-github-mcp/create_pr` | 3 | 45 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 5, `api repos/:repo/issues/:n` 4, `api repos/:repo/issues/comments/:n` 4, `api repos/:repo/collaborators` 3, `api repos/:repo/pulls/:n/files` 3, `issue comment` 3, `pr create` 3, `run list` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/get_issue_comments` | 8 | 40 | 5.0 | `api graphql` 32, `issue view` 8 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/commit_and_push` | 6 | 36 | 6.0 | `pr list` 6, `api graphql` 5, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/pulls/:n/files` 4, `run list` 4, `workflow run` 4, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/update_pr` | 6 | 30 | 5.0 | `api repos/:repo/collaborators` 6, `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `pr edit` 6, `pr view` 6 |
| `atomaton-github-mcp/get_issue` | 4 | 20 | 5.0 | `api graphql` 16, `issue view` 4 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_workflow_run` | 3 | 6 | 2.0 | `api repos/:repo/actions/runs/:n` 3, `api repos/:repo/actions/runs/:n/jobs` 3 |
| `atomaton-search-mcp/search_issues` | 1 | 6 | 6.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues` 1 |
| `atomaton-github-mcp/get_job_log` | 5 | 5 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 5 |
| `atomaton-github-mcp/get_pr_diff` | 5 | 5 | 1.0 | `api repos/:repo/pulls/:n` 5 |
| `atomaton-github-mcp/get_pr` | 4 | 4 | 1.0 | `pr view` 4 |
| `atomaton-github-mcp/get_check_runs` | 2 | 2 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/get_branch` | 1 | 1 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 101 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 82 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 27 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 21 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 4 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 278 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Runner | `run list` | 34 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 31 |
| Atomaton Runner | `api graphql` | 25 |
| Atomaton Runner | `pr view` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 5 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-pc.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-inbox.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-tree.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/B-pc.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-all.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-bell.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-repo.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/phone-all.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-bell.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/phone-all.png` | 1 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 129 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 39 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Patrol | `api graphql` | 23 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 35 |
| Atomaton Validate PR | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton PR Closed** | (all) | 33 |
| Atomaton PR Closed | `api graphql` | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Check** | (all) | 8 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 485 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 00:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 21 | 1648 | 365 | Atomaton Manual Comment: 610, Atomaton Patrol: 115, Atomaton New Release: 2, Atomaton Validate PR: 80, Atomaton Runner: 826, Atomaton Check: 15 |
| 2026-12-25 04:00 | 34 | 2235 | 505 | Atomaton Check: 64, Atomaton Runner: 1711, Atomaton Patrol: 265, Atomaton Validate PR: 178, Atomaton New Release: 2, Atomaton Manual Comment: 15 |
| 2026-12-25 05:00 | 7 | 322 | 63 | Atomaton Validate PR: 20, Atomaton Runner: 132, Atomaton Check: 6, Atomaton Patrol: 129, Atomaton New Release: 2, Atomaton PR Closed: 33 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 00:00 | 4990 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4652 / 5000 | 4803 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4578 / 5000 | 4781 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 05:00 | 4545 / 5000 | 4774 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51725434506#1** |  |  | 160 | 26 | 45 | 32 |
| 51725434506 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51725434506 | Atomaton Runner / run | `pr view` | 16 |  |  |  |
| 51725434506 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` | 7 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 7 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` | 4 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/pc-prs.png` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/pc.png` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/phone.png` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-147` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51725434506 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51725898643#1** |  |  | 139 | 15 | 30 | 33 |
| 51725898643 | Atomaton Runner / run | `api graphql` | 53 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51725898643 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `pr view` | 2 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/pc-prs.png` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/pc.png` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/phone.png` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-143/check-runs` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51725898643 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51726447337#1** |  |  | 8 | 1 |  |  |
| 51726447337 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 2 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51726447337 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51726220812#1** |  |  | 92 | 21 | 26 | 20 |
| 51726220812 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51726220812 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51726220812 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51726220812 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51726220812 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51726220812 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51726220812 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51726526075#1** |  |  | 7 | 0 |  |  |
| 51726526075 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51726526075 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51726526075 | Atomaton Check / signal-validation | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 1 |  |  |  |
| 51726526075 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51726526075 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51726526075 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51726526075 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51726723081#1** |  |  | 25 | 6 |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 3 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51726723081 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51726902935#1** |  |  | 15 | 2 |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51726902935 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51726941563#1** |  |  | 20 | 7 |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 2 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51726941563 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51727070260#1** |  |  | 136 | 38 | 29 | 11 |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51727070260 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51727070260 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 5 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` | 3 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51727070260 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51727486943#1** |  |  | 116 | 40 | 24 | 7 |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51727486943 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51727486943 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 4 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51727486943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51727486943 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51727486943 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51728157383#1** |  |  | 8 | 1 |  |  |
| 51728157383 | Atomaton Validate PR / validate | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 2 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51728157383 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51728244226#1** |  |  | 8 | 0 |  |  |
| 51728244226 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51728244226 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51728244226 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51728265962#1** |  |  | 7 | 1 |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 2 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51728265962 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51727818940#1** |  |  | 146 | 40 | 28 | 10 |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51727818940 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 3 |  |  |  |
| 51727818940 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51727818940 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51728419395#1** |  |  | 20 | 4 |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51728419395 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51728308389#1** |  |  | 132 | 32 | 33 | 7 |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51728308389 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51728308389 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 5 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-pc.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-inbox.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/A-phone-tree.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/B-pc.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v3/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v4/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-bell.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/pc-repo.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v5/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v6/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/images/:n/v7/phone-all.png` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51728308389 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51729209821#1** |  |  | 118 | 25 | 80 | 4 |
| 51729209821 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 37 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51729209821 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api graphql` | 15 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51729209821 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51729209821 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51729792013#1** |  |  | 2 | 0 |  |  |
| 51729792013 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51729792013 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51732718905#1** |  |  | 11 | 0 | 5 | 0 |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51732718905 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51732718905 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51735001497#1** |  |  | 33 | 2 |  |  |
| 51735001497 | Atomaton PR Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 13 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51735001497 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |

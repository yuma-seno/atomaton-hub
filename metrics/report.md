# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 574 | 2.4% | 67 | 1,119 | 8 | 9.3 |
| Last 30 days | 731 | 5.5% | 61 | 1,119 | 8 | 8.4 |
| Last year | 731 | 5.5% | 61 | 1,119 | 8 | 8.4 |
| All time | 731 | 5.5% | 61 | 1,119 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 691 |
| `failed` | 34 |
| `context_limit` | 6 |

## Last 7 days

141 sessions.

**Ran to an end without a report:** 42 of 140 sessions whose last run the core recorded as `completed` — 30%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**162,787,555 tokens** over 245 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 243 of 245 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 529,557 | 1,188,998 | 2,615,537 | 4,894,851 | 162,787,555 |
| messages per session | 94 | 128 | 180 | 202 | 12,526 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 59 | 41.8% |
| `reviewer` | 56 | 39.7% |
| `atomaton` | 21 | 14.9% |
| `designer` | 3 | 2.1% |
| `architect` | 2 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 1,180 | 18 | 0 | 1.5% |
| `bash` | 1,035 | 47 | 24 | 4.5% |
| `grep` | 403 | 17 | 0 | 4.2% |
| `load_skill` | 274 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 170 | 0 | 1 | 0% |
| `get_issue_comments` | 131 | 0 | 1 | 0% |
| `commit_and_push` | 130 | 0 | 0 | 0% |
| `fetch` | 129 | 3 | 0 | 2.3% |
| `get_pr` | 116 | 0 | 0 | 0% |
| `get_pr_diff` | 109 | 0 | 0 | 0% |
| `get_job_log` | 101 | 1 | 0 | 1% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `get_issue` | 74 | 4 | 0 | 5.4% |
| `write` | 74 | 1 | 0 | 1.4% |
| `get_workflow_run` | 64 | 1 | 1 | 1.6% |
| `create_pr` | 58 | 2 | 0 | 3.4% |
| `edit` | 51 | 0 | 0 | 0% |
| `list_workflow_runs` | 49 | 0 | 0 | 0% |
| `glob` | 47 | 2 | 0 | 4.3% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `get_branch` | 39 | 2 | 0 | 5.1% |
| `request_close_issue` | 35 | 1 | 0 | 2.9% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `list` | 32 | 1 | 0 | 3.1% |
| `search_issues` | 24 | 1 | 0 | 4.2% |
| `search_public_issues` | 24 | 0 | 0 | 0% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 22 | 0 | 0 | 0% |
| `list_prs` | 19 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `create_root_issue` | 15 | 4 | 0 | 26.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 14 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 582 | 56.2% |
| `edit` | 242 | 23.4% |
| `open` | 138 | 13.3% |
| `verify` | 49 | 4.7% |
| `search` | 24 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 113 | 41.2% |
| `testing` | 82 | 29.9% |
| `object-design` | 54 | 19.7% |
| `invariant-shape` | 11 | 4% |
| `screenshot` | 8 | 2.9% |
| `environment` | 2 | 0.7% |
| `reference-repos` | 2 | 0.7% |
| `visual-design` | 2 | 0.7% |

## Last 30 days

216 sessions.

**Ran to an end without a report:** 54 of 207 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**181,141,800 tokens** over 304 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 301 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,100,488 | 2,430,040 | 4,894,851 | 181,141,800 |
| messages per session | 78 | 129 | 160 | 202 | 16,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 85 | 39.4% |
| `reviewer` | 85 | 39.4% |
| `atomaton` | 33 | 15.3% |
| `designer` | 9 | 4.2% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,593 | 75 | 40 | 4.7% |
| `read` | 1,415 | 40 | 0 | 2.8% |
| `grep` | 452 | 19 | 1 | 4.2% |
| `load_skill` | 297 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 204 | 0 | 1 | 0% |
| `commit_and_push` | 165 | 0 | 2 | 0% |
| `fetch` | 153 | 4 | 0 | 2.6% |
| `get_issue_comments` | 147 | 1 | 1 | 0.7% |
| `get_pr` | 128 | 1 | 1 | 0.8% |
| `get_pr_diff` | 116 | 0 | 0 | 0% |
| `create_pr` | 105 | 15 | 0 | 14.3% |
| `get_job_log` | 101 | 1 | 0 | 1% |
| `write` | 100 | 1 | 0 | 1% |
| `get_issue` | 90 | 8 | 0 | 8.9% |
| `update_pr` | 78 | 3 | 0 | 3.8% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `get_workflow_run` | 64 | 1 | 1 | 1.6% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list_workflow_runs` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_issues` | 24 | 1 | 0 | 4.2% |
| `search_public_issues` | 24 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 14 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 923 | 57.9% |
| `edit` | 393 | 24.7% |
| `open` | 170 | 10.7% |
| `verify` | 66 | 4.1% |
| `search` | 41 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 120 | 40.4% |
| `testing` | 82 | 27.6% |
| `object-design` | 54 | 18.2% |
| `screenshot` | 21 | 7.1% |
| `invariant-shape` | 12 | 4% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `reference-repos` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

216 sessions.

**Ran to an end without a report:** 54 of 207 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**181,141,800 tokens** over 304 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 301 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,100,488 | 2,430,040 | 4,894,851 | 181,141,800 |
| messages per session | 78 | 129 | 160 | 202 | 16,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 85 | 39.4% |
| `reviewer` | 85 | 39.4% |
| `atomaton` | 33 | 15.3% |
| `designer` | 9 | 4.2% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,593 | 75 | 40 | 4.7% |
| `read` | 1,415 | 40 | 0 | 2.8% |
| `grep` | 452 | 19 | 1 | 4.2% |
| `load_skill` | 297 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 204 | 0 | 1 | 0% |
| `commit_and_push` | 165 | 0 | 2 | 0% |
| `fetch` | 153 | 4 | 0 | 2.6% |
| `get_issue_comments` | 147 | 1 | 1 | 0.7% |
| `get_pr` | 128 | 1 | 1 | 0.8% |
| `get_pr_diff` | 116 | 0 | 0 | 0% |
| `create_pr` | 105 | 15 | 0 | 14.3% |
| `get_job_log` | 101 | 1 | 0 | 1% |
| `write` | 100 | 1 | 0 | 1% |
| `get_issue` | 90 | 8 | 0 | 8.9% |
| `update_pr` | 78 | 3 | 0 | 3.8% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `get_workflow_run` | 64 | 1 | 1 | 1.6% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list_workflow_runs` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_issues` | 24 | 1 | 0 | 4.2% |
| `search_public_issues` | 24 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 14 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 923 | 57.9% |
| `edit` | 393 | 24.7% |
| `open` | 170 | 10.7% |
| `verify` | 66 | 4.1% |
| `search` | 41 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 120 | 40.4% |
| `testing` | 82 | 27.6% |
| `object-design` | 54 | 18.2% |
| `screenshot` | 21 | 7.1% |
| `invariant-shape` | 12 | 4% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `reference-repos` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.3% |

## All time

221 sessions.

**Ran to an end without a report:** 54 of 207 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 5 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**181,141,800 tokens** over 304 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 301 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,100,488 | 2,430,040 | 4,894,851 | 181,141,800 |
| messages per session | 74 | 129 | 160 | 202 | 16,046 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 89 | 40.3% |
| `reviewer` | 86 | 38.9% |
| `atomaton` | 33 | 14.9% |
| `designer` | 9 | 4.1% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,593 | 75 | 40 | 4.7% |
| `read` | 1,415 | 40 | 0 | 2.8% |
| `grep` | 452 | 19 | 1 | 4.2% |
| `load_skill` | 297 | 2 | 1 | 0.7% |
| `check_merge_readiness` | 204 | 0 | 1 | 0% |
| `commit_and_push` | 165 | 0 | 2 | 0% |
| `fetch` | 153 | 4 | 0 | 2.6% |
| `get_issue_comments` | 147 | 1 | 1 | 0.7% |
| `get_pr` | 128 | 1 | 1 | 0.8% |
| `get_pr_diff` | 116 | 0 | 0 | 0% |
| `create_pr` | 105 | 15 | 0 | 14.3% |
| `get_job_log` | 101 | 1 | 0 | 1% |
| `write` | 100 | 1 | 0 | 1% |
| `get_issue` | 90 | 8 | 0 | 8.9% |
| `update_pr` | 78 | 3 | 0 | 3.8% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `get_workflow_run` | 64 | 1 | 1 | 1.6% |
| `edit` | 61 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list_workflow_runs` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `glob` | 49 | 2 | 0 | 4.1% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_issues` | 24 | 1 | 0 | 4.2% |
| `search_public_issues` | 24 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 14 | 0 | 0 | 0% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `search_code` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 923 | 57.9% |
| `edit` | 393 | 24.7% |
| `open` | 170 | 10.7% |
| `verify` | 66 | 4.1% |
| `search` | 41 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 120 | 40.4% |
| `testing` | 82 | 27.6% |
| `object-design` | 54 | 18.2% |
| `screenshot` | 21 | 7.1% |
| `invariant-shape` | 12 | 4% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `reference-repos` | 2 | 0.7% |
| `pipeline-setup` | 1 | 0.3% |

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
- `explainer-video`
- `gh-actions-surface`
- `on-demand-audit`
- `project-bootstrap`
- `secrets-in-a-check`
- `vector-design`
- `web-search`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 59 | 553 | 9.4 | `pr view` 72, `api graphql` 65, `api repos/:repo/actions/runs` 59, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 59, `api repos/:repo/issues/:n/comments` 59, `api repos/:repo/pulls/:n/files` 59, `api repos/:repo/rules/branches/main` 52, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 16 | 374 | 23.4 | `api repos/:repo/issues/:n/comments` 87, `api graphql` 67, `api repos/:repo/issues/:n` 26, `workflow run` 25, `pr view` 21, `api repos/:repo/actions/runs` 15, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 15, `api repos/:repo/pulls/:n/files` 15, `api repos/:repo/rules/branches/main` 13, `api repos/:repo/pulls` 12, `pr merge` 12, `workflow view` 10, `api repos/:repo/collaborators/yuma-seno/permission` 9, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-189` 1 |
| `atomaton-github-mcp/create_pr` | 20 | 258 | 12.9 | `api repos/:repo/issues/:n/comments` 61, `api graphql` 22, `api repos/:repo/issues/:n` 21, `api repos/:repo/issues/comments/:n` 21, `api repos/:repo/collaborators` 20, `api repos/:repo/pulls/:n/files` 20, `issue comment` 20, `pr create` 20, `run list` 20, `workflow run` 20, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 14 | 202 | 14.4 | `api graphql` 80, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 32, `issue comment` 16, `issue view` 14, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1 |
| `atomaton-github-mcp/commit_and_push` | 41 | 181 | 4.4 | `pr list` 41, `api repos/:repo/issues/:n/comments` 22, `api graphql` 21, `api repos/:repo/pulls/:n/files` 21, `run list` 21, `workflow run` 21, `api repos/:repo/actions/runs/:n/jobs` 11, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/update_pr` | 23 | 110 | 4.8 | `api repos/:repo/collaborators` 22, `api repos/:repo/issues/:n` 22, `api repos/:repo/issues/:n/comments` 22, `pr edit` 22, `pr view` 22 |
| `atomaton-github-mcp/get_issue_comments` | 26 | 105 | 4.0 | `api graphql` 79, `issue view` 26 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-github-mcp/get_issue` | 17 | 68 | 4.0 | `api graphql` 51, `issue view` 17 |
| `atomaton-search-mcp/search_issues` | 9 | 53 | 5.9 | `api repos/:repo/issues/:n/comments` 41, `api repos/:repo/issues` 11, `api rate_limit` 1 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_workflow_run` | 19 | 38 | 2.0 | `api repos/:repo/actions/runs/:n` 19, `api repos/:repo/actions/runs/:n/jobs` 19 |
| `atomaton-github-public-mcp/search_public_issues` | 16 | 32 | 2.0 | `api rate_limit` 16, `api search/issues` 16 |
| `atomaton-github-mcp/get_pr_diff` | 31 | 31 | 1.0 | `api repos/:repo/pulls/:n` 31 |
| `atomaton-github-mcp/get_pr` | 30 | 30 | 1.0 | `pr view` 30 |
| `atomaton-github-mcp/get_job_log` | 29 | 29 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 29 |
| `atomaton-github-mcp/get_pr_reviews` | 19 | 19 | 1.0 | `pr view` 19 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 7 | 17 | 2.4 | `api repos/:repo/issues/:n` 7, `api repos/:repo/issues/:n/comments` 7, `api repos/:repo/pulls/:n/reviews` 3 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 7 | 7 | 1.0 | `api repos/:repo/actions/runs` 5, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_check_runs` | 5 | 5 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1 |
| `atomaton-github-mcp/list_prs` | 2 | 3 | 1.5 | `pr list` 2, `api graphql` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 633 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 480 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 146 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 78 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 26 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 24 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 18 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 16 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 14 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 5 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 102 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Patrol | `api graphql` | 26 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 20 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 2 |
| Atomaton Validate PR | `pr view` | 2 |
| Atomaton Validate PR | `api graphql` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 15 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |

Total: 137 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 16:00 | 112 | 5245 | 1166 | Atomaton Validate PR: 766, Atomaton Manual Comment: 461, Atomaton Deploy: 3, Atomaton Runner: 3191, Atomaton Check: 111, Atomaton Patrol: 398, Atomaton Entry: 291, Atomaton New Release: 2, Atomaton Merge Queue: 22 |
| 2026-12-26 17:00 | 108 | 4822 | 1023 | Atomaton Validate PR: 592, Atomaton Merge Queue: 210, Atomaton Check: 109, Atomaton Deploy: 5, Atomaton Runner: 2804, Atomaton Patrol: 582, Atomaton Sub-Issue Closed: 54, Atomaton Manual Comment: 334, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 19, Atomaton Entry: 101 |
| 2026-12-26 18:00 | 50 | 2380 | 483 | Atomaton Validate PR: 286, Atomaton Patrol: 340, Atomaton Check: 44, Atomaton Runner: 1284, Atomaton Deploy: 3, Atomaton Manual Comment: 354, Atomaton Sub-Issue Closed: 39, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton PR Closed: 9 |
| 2026-12-26 19:00 | 17 | 749 | 178 | Atomaton PR Closed: 11, Atomaton Sub-Issue Closed: 35, Atomaton Manual Comment: 25, Atomaton Patrol: 253, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 11, Atomaton Validate PR: 69, Atomaton Runner: 341, Atomaton New Release: 2 |
| 2026-12-26 20:00 | 3 | 179 | 62 | Atomaton Patrol: 177, Atomaton New Release: 2 |
| 2026-12-26 21:00 | 3 | 53 | 9 | Atomaton Patrol: 18, Atomaton Manual Comment: 15, Atomaton Validate PR: 20 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 16:00 | 4102 / 5000 | 4647 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 17:00 | 3823 / 5000 | 4534 / 5000 | 30 / 30 | 10 / 10 | 4753 / 5000 | 4874 / 5000 |
| 2026-12-26 18:00 | 3883 / 5000 | 4647 / 5000 | 27 / 30 | 10 / 10 | 4980 / 5000 | 4970 / 5000 |
| 2026-12-26 19:00 | 4485 / 5000 | 4869 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 20:00 | 4867 / 5000 | 4973 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 21:00 | 4990 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51993652986#1** |  |  | 25 | 3 |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `api graphql` | 6 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51993652986 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51993641992#1** |  |  | 1 | 0 |  |  |
| 51993641992 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51993776488#1** |  |  | 1 | 0 |  |  |
| 51993776488 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51994235088#1** |  |  | 156 | 35 | 114 | 8 |
| 51994235088 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api graphql` | 15 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `run list` | 6 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` | 2 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / patrol | `workflow run` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 49 |  |  |  |
| 51994235088 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51994235088 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51994235088 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51994235088 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 51994235088 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51994326334#1** |  |  | 7 | 1 |  |  |
| 51994326334 | Atomaton Validate PR / validate | `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` | 2 |  |  |  |
| 51994326334 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51994326334 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51994326334 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51994326334 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51994326334 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51994605663#1** |  |  | 2 | 0 |  |  |
| 51994605663 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51994605663 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51995219056#1** |  |  | 38 | 9 |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` | 2 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51995219056 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51995383426#1** |  |  | 120 | 34 | 26 | 6 |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51995383426 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51995383426 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` | 5 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` | 3 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51995383426 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51995383426 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51995383426 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51996328824#1** |  |  | 8 | 1 |  |  |
| 51996328824 | Atomaton Validate PR / validate | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 2 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51996328824 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51996425083#1** |  |  | 3 | 0 |  |  |
| 51996425083 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51996425083 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51996425083 | Atomaton Check / signal-validation | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 1 |  |  |  |
| **51996541286#1** |  |  | 16 | 4 |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 3 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51996541286 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51995981400#1** |  |  | 125 | 31 | 32 | -123 |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51995981400 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51995981400 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 3 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51995981400 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51995981400 | Atomaton Runner / run | `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` | 1 |  |  |  |
| 51995981400 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51996584719#1** |  |  | 96 | 26 | 28 | 8 |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51996584719 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51996584719 | Atomaton Runner / run | `pr view` | 7 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 4 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51996584719 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51996584719 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51996584719 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51997731882#1** |  |  | 97 | 29 | 44 | 4 |
| 51997731882 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 19 |  |  |  |
| 51997731882 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51997731882 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51997731882 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api graphql` | 13 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51997731882 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52001450715#1** |  |  | 93 | 31 | 7 | 6 |
| 52001450715 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52001450715 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52001450715 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api graphql` | 17 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 52001450715 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52001450715 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52001903103#1** |  |  | 2 | 0 |  |  |
| 52001903103 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52001903103 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52004815020#1** |  |  | 84 | 31 | 10 | 3 |
| 52004815020 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52004815020 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52004815020 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52004815020 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api graphql` | 17 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 52004815020 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52008440750#1** |  |  | 18 | 0 | 5 | 3 |
| 52008440750 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52008440750 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52008440750 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52008440750 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52008440750 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52008440750 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52008440750 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52010358431#1** |  |  | 15 | 2 |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 52010358431 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **52010395201#1** |  |  | 20 | 7 |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` | 2 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52010395201 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-31.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 323 | 0.3% | 67 | 3,171 | 8 | 9.3 |
| Last 30 days | 751 | 5.3% | 61 | 3,171 | 8 | 8.4 |
| Last year | 751 | 5.3% | 61 | 3,171 | 8 | 8.4 |
| All time | 751 | 5.3% | 61 | 3,171 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 711 |
| `failed` | 34 |
| `context_limit` | 6 |

## Last 7 days

91 sessions.

**Ran to an end without a report:** 28 of 91 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**92,562,544 tokens** over 131 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 130 of 131 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 518,517 | 1,382,381 | 2,884,366 | 4,894,851 | 92,562,544 |
| messages per session | 88 | 125 | 159 | 159 | 7,566 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 38 | 41.8% |
| `reviewer` | 33 | 36.3% |
| `atomaton` | 16 | 17.6% |
| `designer` | 3 | 3.3% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 801 | 16 | 0 | 2% |
| `bash` | 710 | 37 | 15 | 5.2% |
| `grep` | 232 | 7 | 0 | 3% |
| `load_skill` | 169 | 2 | 0 | 1.2% |
| `fetch` | 101 | 2 | 0 | 2% |
| `check_merge_readiness` | 97 | 0 | 1 | 0% |
| `commit_and_push` | 76 | 0 | 0 | 0% |
| `get_pr` | 54 | 0 | 0 | 0% |
| `get_job_log` | 52 | 2 | 0 | 3.8% |
| `get_issue_comments` | 49 | 0 | 1 | 0% |
| `get_pr_diff` | 46 | 0 | 0 | 0% |
| `update_pr` | 43 | 2 | 0 | 4.7% |
| `get_workflow_run` | 37 | 0 | 1 | 0% |
| `write` | 36 | 1 | 0 | 2.8% |
| `create_pr` | 35 | 0 | 0 | 0% |
| `edit` | 30 | 0 | 0 | 0% |
| `get_issue` | 28 | 2 | 0 | 7.1% |
| `merge_pr` | 28 | 1 | 0 | 3.6% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `publish_draft` | 24 | 0 | 0 | 0% |
| `list_workflow_runs` | 23 | 0 | 0 | 0% |
| `search_public_issues` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 22 | 1 | 0 | 4.5% |
| `glob` | 19 | 2 | 0 | 10.5% |
| `list` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 2 | 0 | 11.8% |
| `search_issues` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `search_code` | 7 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 1 | 0 | 25% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `list_prs` | 3 | 0 | 0 | 0% |
| `create_sub_issue` | 2 | 0 | 0 | 0% |
| `launch_sub_agent` | 2 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 418 | 58.9% |
| `edit` | 175 | 24.6% |
| `open` | 72 | 10.1% |
| `verify` | 28 | 3.9% |
| `search` | 17 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 70 | 41.4% |
| `testing` | 46 | 27.2% |
| `object-design` | 32 | 18.9% |
| `screenshot` | 8 | 4.7% |
| `invariant-shape` | 6 | 3.6% |
| `environment` | 2 | 1.2% |
| `reference-repos` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `agent-prompt-surface` | 1 | 0.6% |

## Last 30 days

226 sessions.

**Ran to an end without a report:** 57 of 217 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**189,271,459 tokens** over 317 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 314 of 317 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,145,949 | 2,430,040 | 4,894,851 | 189,271,459 |
| messages per session | 74 | 129 | 160 | 202 | 16,658 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 89 | 39.4% |
| `reviewer` | 89 | 39.4% |
| `atomaton` | 35 | 15.5% |
| `designer` | 9 | 4% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,656 | 76 | 39 | 4.6% |
| `read` | 1,490 | 41 | 0 | 2.8% |
| `grep` | 469 | 19 | 1 | 4.1% |
| `load_skill` | 315 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 212 | 0 | 1 | 0% |
| `commit_and_push` | 172 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 138 | 1 | 1 | 0.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 105 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 82 | 3 | 0 | 3.7% |
| `get_workflow_run` | 69 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 973 | 58.8% |
| `edit` | 402 | 24.3% |
| `open` | 174 | 10.5% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 41.3% |
| `testing` | 87 | 27.6% |
| `object-design` | 56 | 17.8% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

226 sessions.

**Ran to an end without a report:** 57 of 217 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**189,271,459 tokens** over 317 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 314 of 317 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,145,949 | 2,430,040 | 4,894,851 | 189,271,459 |
| messages per session | 74 | 129 | 160 | 202 | 16,658 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 89 | 39.4% |
| `reviewer` | 89 | 39.4% |
| `atomaton` | 35 | 15.5% |
| `designer` | 9 | 4% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,656 | 76 | 39 | 4.6% |
| `read` | 1,490 | 41 | 0 | 2.8% |
| `grep` | 469 | 19 | 1 | 4.1% |
| `load_skill` | 315 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 212 | 0 | 1 | 0% |
| `commit_and_push` | 172 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 138 | 1 | 1 | 0.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 105 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 82 | 3 | 0 | 3.7% |
| `get_workflow_run` | 69 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 973 | 58.8% |
| `edit` | 402 | 24.3% |
| `open` | 174 | 10.5% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 41.3% |
| `testing` | 87 | 27.6% |
| `object-design` | 56 | 17.8% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## All time

234 sessions.

**Ran to an end without a report:** 57 of 217 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 8 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**189,271,459 tokens** over 317 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 314 of 317 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,246 | 1,145,949 | 2,430,040 | 4,894,851 | 189,271,459 |
| messages per session | 71 | 128 | 160 | 202 | 16,701 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 93 | 39.7% |
| `reviewer` | 93 | 39.7% |
| `atomaton` | 35 | 15% |
| `designer` | 9 | 3.8% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,656 | 76 | 39 | 4.6% |
| `read` | 1,490 | 41 | 0 | 2.8% |
| `grep` | 469 | 19 | 1 | 4.1% |
| `load_skill` | 315 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 212 | 0 | 1 | 0% |
| `commit_and_push` | 172 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 138 | 1 | 1 | 0.7% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 105 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 82 | 3 | 0 | 3.7% |
| `get_workflow_run` | 69 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 973 | 58.8% |
| `edit` | 402 | 24.3% |
| `open` | 174 | 10.5% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 130 | 41.3% |
| `testing` | 87 | 27.6% |
| `object-design` | 56 | 17.8% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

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
| `atomaton-github-mcp/check_merge_readiness` | 66 | 616 | 9.3 | `pr view` 79, `api graphql` 71, `api repos/:repo/actions/runs` 66, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 66, `api repos/:repo/issues/:n/comments` 66, `api repos/:repo/pulls/:n/files` 66, `api repos/:repo/rules/branches/main` 59, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/5d8dd20886c437d86bb7143bd7faade34208c270/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/commits/fb90f74f81adc2b5b515dc2bf4e47daec1f7b577/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...5d8dd20886c437d86bb7143bd7faade34208c270` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `api repos/:repo/compare/main...fb90f74f81adc2b5b515dc2bf4e47daec1f7b577` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 20 | 437 | 21.9 | `api repos/:repo/issues/:n/comments` 101, `api graphql` 76, `api repos/:repo/issues/:n` 30, `workflow run` 30, `pr view` 24, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/rules/branches/main` 16, `api repos/:repo/pulls` 14, `pr merge` 14, `workflow view` 12, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 4, `api repos/:repo/git/refs/heads/atomaton/issue-189` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/create_pr` | 22 | 282 | 12.8 | `api repos/:repo/issues/:n/comments` 67, `api graphql` 24, `api repos/:repo/issues/:n` 23, `api repos/:repo/issues/comments/:n` 23, `api repos/:repo/collaborators` 22, `api repos/:repo/pulls/:n/files` 22, `issue comment` 22, `pr create` 22, `run list` 22, `workflow run` 22, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 17 | 224 | 13.2 | `api graphql` 86, `api repos/:repo/issues/:n` 37, `api repos/:repo/issues/:n/comments` 34, `issue comment` 19, `issue view` 17, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `issue close` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/commit_and_push` | 47 | 208 | 4.4 | `pr list` 47, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/pulls/:n/files` 25, `run list` 25, `workflow run` 25, `api graphql` 23, `api repos/:repo/actions/runs/:n/jobs` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 34 | 135 | 4.0 | `api graphql` 101, `issue view` 34 |
| `atomaton-github-mcp/update_pr` | 26 | 125 | 4.8 | `api repos/:repo/collaborators` 25, `api repos/:repo/issues/:n` 25, `api repos/:repo/issues/:n/comments` 25, `pr edit` 25, `pr view` 25 |
| `atomaton-github-mcp/get_issue` | 23 | 89 | 3.9 | `api graphql` 66, `issue view` 23 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-search-mcp/search_issues` | 12 | 83 | 6.9 | `api repos/:repo/issues/:n/comments` 62, `api repos/:repo/issues` 18, `api rate_limit` 3 |
| `atomaton-github-mcp/get_workflow_run` | 23 | 46 | 2.0 | `api repos/:repo/actions/runs/:n` 23, `api repos/:repo/actions/runs/:n/jobs` 23 |
| `atomaton-github-mcp/get_pr` | 40 | 40 | 1.0 | `pr view` 40 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_pr_diff` | 36 | 36 | 1.0 | `api repos/:repo/pulls/:n` 36 |
| `atomaton-github-public-mcp/search_public_issues` | 17 | 34 | 2.0 | `api rate_limit` 17, `api search/issues` 17 |
| `atomaton-github-mcp/get_job_log` | 32 | 32 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 32 |
| `atomaton-github-mcp/get_pr_reviews` | 22 | 22 | 1.0 | `pr view` 22 |
| `atomaton-github-public-mcp/read_public_thread` | 8 | 19 | 2.4 | `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/reviews` 3 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 12 | 12 | 1.0 | `api repos/:repo/actions/runs` 8, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy-entry.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_check_runs` | 5 | 5 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1 |
| `atomaton-github-mcp/list_prs` | 3 | 5 | 1.7 | `pr list` 3, `api graphql` 2 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 756 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 543 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 165 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 82 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 55 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 26 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 18 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 17 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 15 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 7 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 112 |
| Atomaton Validate PR | `release download` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `issue list` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...909b0bebc455961d38b778abc45d238a422b27cb` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...db4de7df6d8a68857358312a63ed5a40fa21fa20` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `run view` | 1 |
| **Atomaton Patrol** | (all) | 59 |
| Atomaton Patrol | `api graphql` | 13 |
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

Total: 171 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-31 01:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-31 02:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-31 03:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-31 04:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-31 05:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-31 06:00 | 7 | 129 | 15 | Atomaton Patrol: 17, Atomaton Validate PR: 112 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 01:00 | 4982 / 5000 | 4988 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 02:00 | 4981 / 5000 | 4989 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 03:00 | 4983 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 04:00 | 4985 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 05:00 | 4981 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 06:00 | 4997 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52879680631#1** |  |  | 41 | 8 | 5 | 5 |
| 52879680631 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52879680631 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52879680631 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52879680631 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52879680631 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52879680631 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52879680631 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52883881456#1** |  |  | 49 | 8 | 4 | 6 |
| 52883881456 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52883881456 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52883881456 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52883881456 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52883881456 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52883881456 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52883881456 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52883881456 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52884659401#1** |  |  | 2 | 0 |  |  |
| 52884659401 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52884659401 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52887277070#1** |  |  | 41 | 8 | -13 | 2 |
| 52887277070 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52887277070 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52887277070 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52887277070 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52887277070 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52887277070 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52887277070 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52891316832#1** |  |  | 49 | 8 | 10 | 4 |
| 52891316832 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52891316832 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52891316832 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52891316832 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52891316832 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52891316832 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52891316832 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52891316832 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52892014673#1** |  |  | 2 | 0 |  |  |
| 52892014673 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52892014673 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52894797909#1** |  |  | 41 | 8 | 5 | 2 |
| 52894797909 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52894797909 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52894797909 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52894797909 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52894797909 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52894797909 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52894797909 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52898755431#1** |  |  | 49 | 8 | 8 | 6 |
| 52898755431 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52898755431 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52898755431 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52898755431 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52898755431 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52898755431 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52898755431 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52898755431 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52899406365#1** |  |  | 2 | 0 |  |  |
| 52899406365 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52899406365 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52902128941#1** |  |  | 41 | 8 | 9 | 2 |
| 52902128941 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52902128941 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52902128941 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52902128941 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52902128941 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52902128941 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52902128941 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52905997420#1** |  |  | 49 | 8 | -11 | 3 |
| 52905997420 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52905997420 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52905997420 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52905997420 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52905997420 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52905997420 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52905997420 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52905997420 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52906563570#1** |  |  | 2 | 0 |  |  |
| 52906563570 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52906563570 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52909390654#1** |  |  | 42 | 8 | 6 | 4 |
| 52909390654 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52909390654 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52909390654 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 52909390654 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52909390654 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52909390654 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52909390654 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52913629285#1** |  |  | 17 | 0 | 2 | 2 |
| 52913629285 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52913629285 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52913629285 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52913629285 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52913629285 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52913629285 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52914697180#1** |  |  | 14 | 1 |  |  |
| 52914697180 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` | 2 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...db4de7df6d8a68857358312a63ed5a40fa21fa20` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52914697180 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52915060487#1** |  |  | 30 | 6 |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` | 2 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...db4de7df6d8a68857358312a63ed5a40fa21fa20` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `run view` | 1 |  |  |  |
| 52915060487 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52915377437#1** |  |  | 14 | 1 |  |  |
| 52915377437 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` | 2 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...db4de7df6d8a68857358312a63ed5a40fa21fa20` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52915377437 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52915779364#1** |  |  | 15 | 1 |  |  |
| 52915779364 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` | 2 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...909b0bebc455961d38b778abc45d238a422b27cb` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52915779364 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52915841401#1** |  |  | 13 | 1 |  |  |
| 52915841401 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` | 2 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...909b0bebc455961d38b778abc45d238a422b27cb` | 1 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52915841401 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **52916191453#1** |  |  | 26 | 5 |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` | 2 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/compare/6c11fa46151d2ae6d1356bc8b7d79049c00ad2c0...909b0bebc455961d38b778abc45d238a422b27cb` | 1 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52916191453 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 392 | 3.3% | 67 | 551 | 8 | 8.8 |
| Last 30 days | 544 | 7.2% | 56 | 551 | 8 | 7.9 |
| Last year | 544 | 7.2% | 56 | 551 | 8 | 7.9 |
| All time | 544 | 7.2% | 56 | 551 | 8 | 7.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 505 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

111 sessions.

**Ran to an end without a report:** 33 of 110 sessions whose last run the core recorded as `completed` — 30%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**125,808,984 tokens** over 189 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 187 of 189 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 545,482 | 1,145,949 | 2,884,366 | 4,894,851 | 125,808,984 |
| messages per session | 88 | 126 | 180 | 202 | 9,327 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 44 | 39.6% |
| `engineer` | 43 | 38.7% |
| `atomaton` | 20 | 18% |
| `architect` | 2 | 1.8% |
| `designer` | 2 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 908 | 20 | 0 | 2.2% |
| `bash` | 710 | 32 | 15 | 4.5% |
| `grep` | 311 | 17 | 0 | 5.5% |
| `load_skill` | 191 | 2 | 0 | 1% |
| `get_issue_comments` | 119 | 0 | 2 | 0% |
| `check_merge_readiness` | 117 | 0 | 1 | 0% |
| `get_pr` | 97 | 0 | 0 | 0% |
| `commit_and_push` | 95 | 0 | 0 | 0% |
| `get_pr_diff` | 85 | 0 | 0 | 0% |
| `fetch` | 75 | 2 | 0 | 2.7% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `get_issue` | 69 | 4 | 0 | 5.8% |
| `update_pr` | 59 | 1 | 0 | 1.7% |
| `write` | 54 | 1 | 0 | 1.9% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `edit` | 46 | 0 | 0 | 0% |
| `glob` | 43 | 2 | 0 | 4.7% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `create_pr` | 41 | 2 | 0 | 4.9% |
| `get_branch` | 34 | 2 | 0 | 5.9% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `list` | 29 | 1 | 0 | 3.4% |
| `request_close_issue` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 0 | 0 | 0% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `get_pr_reviews` | 16 | 0 | 0 | 0% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_code` | 7 | 1 | 0 | 14.3% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `sync_branch` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 382 | 53.8% |
| `edit` | 150 | 21.1% |
| `open` | 122 | 17.2% |
| `verify` | 38 | 5.4% |
| `search` | 18 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 86 | 45% |
| `testing` | 58 | 30.4% |
| `object-design` | 32 | 16.8% |
| `invariant-shape` | 7 | 3.7% |
| `screenshot` | 4 | 2.1% |
| `environment` | 2 | 1% |
| `visual-design` | 2 | 1% |

## Last 30 days

182 sessions.

**Ran to an end without a report:** 44 of 173 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**143,851,336 tokens** over 245 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 242 of 245 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,072,060 | 2,361,037 | 4,894,851 | 143,851,336 |
| messages per session | 70 | 129 | 180 | 202 | 12,775 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 72 | 39.6% |
| `engineer` | 69 | 37.9% |
| `atomaton` | 29 | 15.9% |
| `designer` | 8 | 4.4% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,267 | 60 | 31 | 4.7% |
| `read` | 1,139 | 42 | 0 | 3.7% |
| `grep` | 360 | 19 | 1 | 5.3% |
| `load_skill` | 214 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 150 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 2 | 0.7% |
| `commit_and_push` | 129 | 0 | 2 | 0% |
| `get_pr` | 109 | 1 | 1 | 0.9% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 87 | 15 | 0 | 17.2% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 60 | 1 | 0 | 1.7% |
| `edit` | 55 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `request_close_issue` | 48 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 16 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 722 | 57% |
| `edit` | 301 | 23.8% |
| `open` | 154 | 12.2% |
| `verify` | 55 | 4.3% |
| `search` | 35 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 93 | 43.5% |
| `testing` | 58 | 27.1% |
| `object-design` | 32 | 15% |
| `screenshot` | 17 | 7.9% |
| `invariant-shape` | 8 | 3.7% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 0.9% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

182 sessions.

**Ran to an end without a report:** 44 of 173 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**143,851,336 tokens** over 245 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 242 of 245 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,072,060 | 2,361,037 | 4,894,851 | 143,851,336 |
| messages per session | 70 | 129 | 180 | 202 | 12,775 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 72 | 39.6% |
| `engineer` | 69 | 37.9% |
| `atomaton` | 29 | 15.9% |
| `designer` | 8 | 4.4% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,267 | 60 | 31 | 4.7% |
| `read` | 1,139 | 42 | 0 | 3.7% |
| `grep` | 360 | 19 | 1 | 5.3% |
| `load_skill` | 214 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 150 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 2 | 0.7% |
| `commit_and_push` | 129 | 0 | 2 | 0% |
| `get_pr` | 109 | 1 | 1 | 0.9% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 87 | 15 | 0 | 17.2% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 60 | 1 | 0 | 1.7% |
| `edit` | 55 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `request_close_issue` | 48 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 16 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 722 | 57% |
| `edit` | 301 | 23.8% |
| `open` | 154 | 12.2% |
| `verify` | 55 | 4.3% |
| `search` | 35 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 93 | 43.5% |
| `testing` | 58 | 27.1% |
| `object-design` | 32 | 15% |
| `screenshot` | 17 | 7.9% |
| `invariant-shape` | 8 | 3.7% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 0.9% |
| `pipeline-setup` | 1 | 0.5% |

## All time

186 sessions.

**Ran to an end without a report:** 44 of 173 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**143,851,336 tokens** over 245 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 242 of 245 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 475,728 | 1,072,060 | 2,361,037 | 4,894,851 | 143,851,336 |
| messages per session | 69 | 129 | 180 | 202 | 12,797 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 73 | 39.2% |
| `reviewer` | 72 | 38.7% |
| `atomaton` | 29 | 15.6% |
| `designer` | 8 | 4.3% |
| `architect` | 4 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,267 | 60 | 31 | 4.7% |
| `read` | 1,139 | 42 | 0 | 3.7% |
| `grep` | 360 | 19 | 1 | 5.3% |
| `load_skill` | 214 | 2 | 1 | 0.9% |
| `check_merge_readiness` | 150 | 0 | 1 | 0% |
| `get_issue_comments` | 135 | 1 | 2 | 0.7% |
| `commit_and_push` | 129 | 0 | 2 | 0% |
| `get_pr` | 109 | 1 | 1 | 0.9% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `create_pr` | 87 | 15 | 0 | 17.2% |
| `get_issue` | 85 | 8 | 0 | 9.4% |
| `write` | 80 | 1 | 0 | 1.3% |
| `get_job_log` | 75 | 0 | 0 | 0% |
| `update_pr` | 60 | 1 | 0 | 1.7% |
| `edit` | 55 | 0 | 0 | 0% |
| `get_workflow_run` | 48 | 1 | 1 | 2.1% |
| `request_close_issue` | 48 | 0 | 0 | 0% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `merge_pr` | 47 | 0 | 0 | 0% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `publish_draft` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 19 | 1 | 0 | 5.3% |
| `get_pr_reviews` | 16 | 0 | 0 | 0% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 722 | 57% |
| `edit` | 301 | 23.8% |
| `open` | 154 | 12.2% |
| `verify` | 55 | 4.3% |
| `search` | 35 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 93 | 43.5% |
| `testing` | 58 | 27.1% |
| `object-design` | 32 | 15% |
| `screenshot` | 17 | 7.9% |
| `invariant-shape` | 8 | 3.7% |
| `visual-design` | 3 | 1.4% |
| `environment` | 2 | 0.9% |
| `pipeline-setup` | 1 | 0.5% |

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
- `reference-repos`
- `secrets-in-a-check`
- `vector-design`
- `web-search`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 20 | 200 | 10.0 | `pr view` 31, `api graphql` 27, `api repos/:repo/actions/runs` 20, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 20, `api repos/:repo/issues/:n/comments` 20, `api repos/:repo/pulls/:n/files` 20, `api repos/:repo/rules/branches/main` 13, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 5 | 154 | 30.8 | `api graphql` 36, `api repos/:repo/issues/:n/comments` 35, `api repos/:repo/issues/:n` 12, `pr view` 11, `workflow run` 8, `api repos/:repo/actions/runs` 5, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/pulls` 5, `api repos/:repo/pulls/:n/files` 5, `pr merge` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/rules/branches/main` 3, `workflow view` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-169` 1 |
| `atomaton-github-mcp/request_close_issue` | 7 | 153 | 21.9 | `api graphql` 66, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 18, `issue comment` 9, `issue view` 7, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1 |
| `atomaton-github-mcp/create_pr` | 9 | 120 | 13.3 | `api repos/:repo/issues/:n/comments` 28, `api graphql` 11, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/comments/:n` 10, `api repos/:repo/collaborators` 9, `api repos/:repo/pulls/:n/files` 9, `issue comment` 9, `pr create` 9, `run list` 9, `workflow run` 9, `api repos/:repo/actions/runs/:n/jobs` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 16 | 74 | 4.6 | `pr list` 16, `api graphql` 11, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `run list` 8, `workflow run` 8, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 17 | 70 | 4.1 | `api graphql` 53, `issue view` 17 |
| `atomaton-github-mcp/update_pr` | 10 | 50 | 5.0 | `api repos/:repo/collaborators` 10, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/:n/comments` 10, `pr edit` 10, `pr view` 10 |
| `atomaton-github-mcp/get_issue` | 10 | 43 | 4.3 | `api graphql` 33, `issue view` 10 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_root_issue` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 6, `api repos/:repo/issues/:n` 4, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `issue comment` 1 |
| `atomaton-search-mcp/search_issues` | 4 | 28 | 7.0 | `api repos/:repo/issues/:n/comments` 21, `api repos/:repo/issues` 6, `api rate_limit` 1 |
| `atomaton-github-public-mcp/search_public_issues` | 9 | 18 | 2.0 | `api rate_limit` 9, `api search/issues` 9 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_pr` | 14 | 14 | 1.0 | `pr view` 14 |
| `atomaton-github-mcp/get_workflow_run` | 7 | 14 | 2.0 | `api repos/:repo/actions/runs/:n` 7, `api repos/:repo/actions/runs/:n/jobs` 7 |
| `atomaton-github-public-mcp/read_public_thread` | 6 | 14 | 2.3 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/get_job_log` | 11 | 11 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 11 |
| `atomaton-github-mcp/get_pr_diff` | 11 | 11 | 1.0 | `api repos/:repo/pulls/:n` 11 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 6 | 6 | 1.0 | `pr view` 6 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 394 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 226 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 74 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 32 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 19 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 15 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 11 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 11 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1488 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 305 |
| Atomaton Runner | `api graphql` | 201 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 186 |
| Atomaton Runner | `run list` | 179 |
| Atomaton Runner | `pr view` | 70 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 37 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 34 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 25 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 21 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |
| Atomaton Runner | `workflow run` | 20 |
| Atomaton Runner | `api repos/:repo/collaborators` | 17 |
| Atomaton Runner | `pr list` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 11 |
| Atomaton Runner | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 10 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Runner | `issue view` | 7 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 6 |
| Atomaton Runner | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` | 6 |
| Atomaton Runner | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 360 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 55 |
| Atomaton Validate PR | `pr view` | 45 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 13 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 10 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/a9229e125d64f3c53e8e8ee9cd3ee65830660c5a...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/statuses` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 281 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 70 |
| Atomaton Manual Comment | `api graphql` | 44 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 40 |
| Atomaton Manual Comment | `run list` | 40 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Manual Comment | `api rate_limit` | 13 |
| Atomaton Manual Comment | `api search/issues` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| **Atomaton Patrol** | (all) | 171 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 112 |
| Atomaton Patrol | `api graphql` | 12 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Check** | (all) | 60 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Check | `pr view` | 8 |
| Atomaton Check | `run list` | 8 |
| Atomaton Check | `workflow run` | 8 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Check | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 28 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `api graphql` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d6b131dcb666c1f63d2a3b9079d79d77289f77b7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Update** | (all) | 17 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/d6b131dcb666c1f63d2a3b9079d79d77289f77b7` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 2415 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 10:00 | 7 | 300 | 175 | Atomaton Patrol: 69, Atomaton Sub-Issue Closed: 224, Atomaton Manual Comment: 5, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 41 | 1727 | 319 | Atomaton Validate PR: 257, Atomaton Check: 38, Atomaton Runner: 925, Atomaton Deploy: 3, Atomaton Patrol: 171, Atomaton Entry: 1, Atomaton Manual Comment: 281, Atomaton PR Closed: 28, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 10:00 | 4968 / 5000 | 4985 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4637 / 5000 | 4855 / 5000 | 22 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51966827077#1** |  |  | 131 | 29 | 67 | -115 |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51966827077 | Atomaton Runner / run | `run list` | 25 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 9 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 6 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51966827077 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51966827077 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51967492312#1** |  |  | 8 | 0 |  |  |
| 51967492312 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51967492312 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51967492312 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51967534182#1** |  |  | 8 | 1 |  |  |
| 51967534182 | Atomaton Validate PR / validate | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 2 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51967534182 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51967270727#1** |  |  | 84 | 16 | 34 | 18 |
| 51967270727 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51967270727 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` | 2 |  |  |  |
| 51967270727 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51967270727 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51967716437#1** |  |  | 7 | 0 |  |  |
| 51967716437 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51967716437 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51967716437 | Atomaton Check / signal-validation | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |  |  |  |
| 51967716437 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51967716437 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51967716437 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51967716437 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51967792809#1** |  |  | 45 | 8 |  |  |
| 51967792809 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 2 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51967792809 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51968046749#1** |  |  | 37 | 9 |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 2 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968046749 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51968086353#1** |  |  | 13 | 1 |  |  |
| 51968086353 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 2 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51968086353 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51968174494#1** |  |  | 8 | 0 |  |  |
| 51968174494 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51968174494 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51968174494 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51968301434#1** |  |  | 1 | 0 |  |  |
| 51968301434 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51968301401#1** |  |  | 21 | 2 |  |  |
| 51968301401 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51968301401 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |  |  |
| 51968301401 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51968301401 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51968301401 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51968301401 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51967953533#1** |  |  | 153 | 32 | 67 | 32 |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51967953533 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51967953533 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 5 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 3 |  |  |  |
| 51967953533 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51967953533 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51968343393#1** |  |  | 1 | 0 |  |  |
| 51968343393 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51968336346#1** |  |  | 13 | 1 |  |  |
| 51968336346 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 2 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51968336346 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51968165239#1** |  |  | 111 | 26 | 49 | 33 |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51968165239 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51968165239 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` | 6 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` | 3 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51968165239 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51968165239 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51968469398#1** |  |  | 27 | 6 |  |  |
| 51968469398 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 2 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/compare/0a7f54c51863da794ee387c4d3ad3f8657498dba...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968469398 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51968558815#1** |  |  | 1 | 0 |  |  |
| 51968558815 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| **51968356795#1** |  |  | 88 | 15 | 33 | 29 |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51968356795 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` | 2 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51968356795 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51968740882#1** |  |  | 8 | 1 |  |  |
| 51968740882 | Atomaton Validate PR / validate | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 2 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51968740882 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51968806601#1** |  |  | 72 | 0 | 72 | 2 |
| 51968806601 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51968806601 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 65 |  |  |  |
| 51968806601 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51968806601 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51968806601 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |

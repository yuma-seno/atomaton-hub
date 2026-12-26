# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 431 | 3% | 66 | 551 | 8 | 8.8 |
| Last 30 days | 586 | 6.7% | 58 | 551 | 8 | 8.0 |
| Last year | 586 | 6.7% | 58 | 551 | 8 | 8.0 |
| All time | 586 | 6.7% | 58 | 551 | 8 | 8.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 547 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

121 sessions.

**Ran to an end without a report:** 35 of 120 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**136,488,091 tokens** over 205 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 203 of 205 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 533,629 | 1,177,801 | 2,430,040 | 4,894,851 | 136,488,091 |
| messages per session | 88 | 126 | 180 | 202 | 10,148 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 48 | 39.7% |
| `engineer` | 47 | 38.8% |
| `atomaton` | 22 | 18.2% |
| `architect` | 2 | 1.7% |
| `designer` | 2 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 995 | 20 | 0 | 2% |
| `bash` | 788 | 36 | 16 | 4.6% |
| `grep` | 342 | 17 | 0 | 5% |
| `load_skill` | 220 | 2 | 0 | 0.9% |
| `check_merge_readiness` | 128 | 0 | 1 | 0% |
| `get_issue_comments` | 125 | 0 | 1 | 0% |
| `commit_and_push` | 103 | 0 | 0 | 0% |
| `get_pr` | 101 | 0 | 0 | 0% |
| `get_pr_diff` | 91 | 0 | 0 | 0% |
| `get_job_log` | 82 | 0 | 0 | 0% |
| `fetch` | 78 | 3 | 0 | 3.8% |
| `get_issue` | 71 | 4 | 0 | 5.6% |
| `write` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 62 | 1 | 0 | 1.6% |
| `get_workflow_run` | 52 | 1 | 1 | 1.9% |
| `edit` | 46 | 0 | 0 | 0% |
| `create_pr` | 45 | 2 | 0 | 4.4% |
| `glob` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `get_branch` | 34 | 2 | 0 | 5.9% |
| `merge_base_into_branch` | 33 | 1 | 0 | 3% |
| `list` | 29 | 1 | 0 | 3.4% |
| `merge_pr` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 28 | 1 | 0 | 3.6% |
| `get_pr_reviews` | 23 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `get_check_runs` | 19 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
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
| `other` | 431 | 54.7% |
| `edit` | 163 | 20.7% |
| `open` | 130 | 16.5% |
| `verify` | 43 | 5.5% |
| `search` | 21 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 96 | 43.6% |
| `testing` | 67 | 30.5% |
| `object-design` | 39 | 17.7% |
| `invariant-shape` | 7 | 3.2% |
| `screenshot` | 7 | 3.2% |
| `environment` | 2 | 0.9% |
| `visual-design` | 2 | 0.9% |

## Last 30 days

194 sessions.

**Ran to an end without a report:** 47 of 185 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**154,633,474 tokens** over 262 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 259 of 262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,090,776 | 2,430,040 | 4,894,851 | 154,633,474 |
| messages per session | 69 | 128 | 180 | 202 | 13,626 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 77 | 39.7% |
| `engineer` | 73 | 37.6% |
| `atomaton` | 32 | 16.5% |
| `designer` | 8 | 4.1% |
| `architect` | 4 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,345 | 64 | 32 | 4.8% |
| `read` | 1,228 | 42 | 0 | 3.4% |
| `grep` | 391 | 19 | 1 | 4.9% |
| `load_skill` | 243 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 162 | 0 | 1 | 0% |
| `get_issue_comments` | 141 | 1 | 1 | 0.7% |
| `commit_and_push` | 138 | 0 | 2 | 0% |
| `get_pr` | 113 | 1 | 1 | 0.9% |
| `fetch` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `create_pr` | 92 | 15 | 0 | 16.3% |
| `write` | 91 | 1 | 0 | 1.1% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `get_job_log` | 82 | 0 | 0 | 0% |
| `update_pr` | 63 | 1 | 0 | 1.6% |
| `edit` | 56 | 0 | 0 | 0% |
| `get_workflow_run` | 52 | 1 | 1 | 1.9% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 47 | 2 | 0 | 4.3% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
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
| `other` | 771 | 57.3% |
| `edit` | 314 | 23.3% |
| `open` | 162 | 12% |
| `verify` | 60 | 4.5% |
| `search` | 38 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 42.4% |
| `testing` | 67 | 27.6% |
| `object-design` | 39 | 16% |
| `screenshot` | 20 | 8.2% |
| `invariant-shape` | 8 | 3.3% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

## Last year

194 sessions.

**Ran to an end without a report:** 47 of 185 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**154,633,474 tokens** over 262 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 259 of 262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,090,776 | 2,430,040 | 4,894,851 | 154,633,474 |
| messages per session | 69 | 128 | 180 | 202 | 13,626 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 77 | 39.7% |
| `engineer` | 73 | 37.6% |
| `atomaton` | 32 | 16.5% |
| `designer` | 8 | 4.1% |
| `architect` | 4 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,345 | 64 | 32 | 4.8% |
| `read` | 1,228 | 42 | 0 | 3.4% |
| `grep` | 391 | 19 | 1 | 4.9% |
| `load_skill` | 243 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 162 | 0 | 1 | 0% |
| `get_issue_comments` | 141 | 1 | 1 | 0.7% |
| `commit_and_push` | 138 | 0 | 2 | 0% |
| `get_pr` | 113 | 1 | 1 | 0.9% |
| `fetch` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `create_pr` | 92 | 15 | 0 | 16.3% |
| `write` | 91 | 1 | 0 | 1.1% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `get_job_log` | 82 | 0 | 0 | 0% |
| `update_pr` | 63 | 1 | 0 | 1.6% |
| `edit` | 56 | 0 | 0 | 0% |
| `get_workflow_run` | 52 | 1 | 1 | 1.9% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 47 | 2 | 0 | 4.3% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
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
| `other` | 771 | 57.3% |
| `edit` | 314 | 23.3% |
| `open` | 162 | 12% |
| `verify` | 60 | 4.5% |
| `search` | 38 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 42.4% |
| `testing` | 67 | 27.6% |
| `object-design` | 39 | 16% |
| `screenshot` | 20 | 8.2% |
| `invariant-shape` | 8 | 3.3% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

## All time

198 sessions.

**Ran to an end without a report:** 47 of 185 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**154,633,474 tokens** over 262 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 259 of 262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 468,710 | 1,090,776 | 2,430,040 | 4,894,851 | 154,633,474 |
| messages per session | 67 | 128 | 180 | 202 | 13,648 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 77 | 38.9% |
| `reviewer` | 77 | 38.9% |
| `atomaton` | 32 | 16.2% |
| `designer` | 8 | 4% |
| `architect` | 4 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,345 | 64 | 32 | 4.8% |
| `read` | 1,228 | 42 | 0 | 3.4% |
| `grep` | 391 | 19 | 1 | 4.9% |
| `load_skill` | 243 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 162 | 0 | 1 | 0% |
| `get_issue_comments` | 141 | 1 | 1 | 0.7% |
| `commit_and_push` | 138 | 0 | 2 | 0% |
| `get_pr` | 113 | 1 | 1 | 0.9% |
| `fetch` | 102 | 4 | 0 | 3.9% |
| `get_pr_diff` | 98 | 0 | 0 | 0% |
| `create_pr` | 92 | 15 | 0 | 16.3% |
| `write` | 91 | 1 | 0 | 1.1% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `get_job_log` | 82 | 0 | 0 | 0% |
| `update_pr` | 63 | 1 | 0 | 1.6% |
| `edit` | 56 | 0 | 0 | 0% |
| `get_workflow_run` | 52 | 1 | 1 | 1.9% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `request_close_issue` | 50 | 1 | 0 | 2% |
| `get_branch` | 47 | 2 | 0 | 4.3% |
| `glob` | 47 | 2 | 0 | 4.3% |
| `publish_draft` | 45 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 43 | 9 | 0 | 20.9% |
| `list` | 39 | 1 | 0 | 2.6% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 23 | 0 | 0 | 0% |
| `get_check_runs` | 22 | 1 | 0 | 4.5% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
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
| `other` | 771 | 57.3% |
| `edit` | 314 | 23.3% |
| `open` | 162 | 12% |
| `verify` | 60 | 4.5% |
| `search` | 38 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 42.4% |
| `testing` | 67 | 27.6% |
| `object-design` | 39 | 16% |
| `screenshot` | 20 | 8.2% |
| `invariant-shape` | 8 | 3.3% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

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
| `atomaton-github-mcp/check_merge_readiness` | 28 | 272 | 9.7 | `pr view` 39, `api graphql` 35, `api repos/:repo/actions/runs` 28, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 28, `api repos/:repo/issues/:n/comments` 28, `api repos/:repo/pulls/:n/files` 28, `api repos/:repo/rules/branches/main` 21, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/merge_pr` | 8 | 234 | 29.3 | `api repos/:repo/issues/:n/comments` 55, `api graphql` 48, `api repos/:repo/issues/:n` 18, `pr view` 14, `workflow run` 14, `api repos/:repo/actions/runs` 8, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/pulls` 8, `api repos/:repo/pulls/:n/files` 8, `pr merge` 8, `api repos/:repo/collaborators/yuma-seno/permission` 7, `api repos/:repo/rules/branches/main` 6, `workflow view` 6, `api repos/:repo/git/refs/heads/atomaton/issue-169` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1 |
| `atomaton-github-mcp/create_pr` | 14 | 183 | 13.1 | `api repos/:repo/issues/:n/comments` 43, `api graphql` 16, `api repos/:repo/issues/:n` 15, `api repos/:repo/issues/comments/:n` 15, `api repos/:repo/collaborators` 14, `api repos/:repo/pulls/:n/files` 14, `issue comment` 14, `pr create` 14, `run list` 14, `workflow run` 14, `api repos/:repo/actions/runs/:n/jobs` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 9 | 167 | 18.6 | `api graphql` 70, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 22, `issue comment` 11, `issue view` 9, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1 |
| `atomaton-github-mcp/commit_and_push` | 25 | 108 | 4.3 | `pr list` 25, `api graphql` 16, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/pulls/:n/files` 11, `run list` 11, `workflow run` 11, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 21 | 87 | 4.1 | `api graphql` 66, `issue view` 21 |
| `atomaton-github-mcp/update_pr` | 13 | 65 | 5.0 | `api repos/:repo/collaborators` 13, `api repos/:repo/issues/:n` 13, `api repos/:repo/issues/:n/comments` 13, `pr edit` 13, `pr view` 13 |
| `atomaton-github-mcp/get_issue` | 13 | 55 | 4.2 | `api graphql` 42, `issue view` 13 |
| `atomaton-search-mcp/search_issues` | 7 | 40 | 5.7 | `api repos/:repo/issues/:n/comments` 30, `api repos/:repo/issues` 9, `api rate_limit` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_root_issue` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 6, `api repos/:repo/issues/:n` 4, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `issue comment` 1 |
| `atomaton-github-mcp/get_workflow_run` | 9 | 18 | 2.0 | `api repos/:repo/actions/runs/:n` 9, `api repos/:repo/actions/runs/:n/jobs` 9 |
| `atomaton-github-public-mcp/search_public_issues` | 9 | 18 | 2.0 | `api rate_limit` 9, `api search/issues` 9 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_pr` | 16 | 16 | 1.0 | `pr view` 16 |
| `atomaton-github-mcp/get_pr_diff` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n` 16 |
| `atomaton-github-mcp/merge_base_into_branch` | 3 | 16 | 5.3 | `pr list` 3, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api graphql` 1 |
| `atomaton-github-mcp/get_job_log` | 14 | 14 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 14 |
| `atomaton-github-public-mcp/read_public_thread` | 6 | 14 | 2.3 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 10 | 10 | 1.0 | `pr view` 10 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 461 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 305 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 94 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 35 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 24 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 20 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 15 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2181 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 439 |
| Atomaton Runner | `run list` | 279 |
| Atomaton Runner | `api graphql` | 266 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 254 |
| Atomaton Runner | `pr view` | 95 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 76 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 62 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 57 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 54 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 54 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 41 |
| Atomaton Runner | `api rate_limit` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 31 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 31 |
| Atomaton Runner | `workflow run` | 29 |
| Atomaton Runner | `pr list` | 28 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 26 |
| Atomaton Runner | `api repos/:repo/collaborators` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` | 10 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 8 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 7 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 7 |
| Atomaton Runner | `issue comment` | 7 |
| Atomaton Runner | `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 5 |
| Atomaton Runner | `pr create` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `workflow view` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 2 |
| Atomaton Runner | `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-174` | 1 |
| **Atomaton Validate PR** | (all) | 400 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Validate PR | `run list` | 60 |
| Atomaton Validate PR | `api graphql` | 37 |
| Atomaton Validate PR | `pr view` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 30 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 22 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| **Atomaton Manual Comment** | (all) | 347 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 79 |
| Atomaton Manual Comment | `api graphql` | 66 |
| Atomaton Manual Comment | `run list` | 56 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 51 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 1 |
| **Atomaton Entry** | (all) | 291 |
| Atomaton Entry | `api graphql` | 77 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 75 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 52 |
| Atomaton Entry | `run list` | 36 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Entry | `api rate_limit` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Entry | `issue view` | 5 |
| Atomaton Entry | `label create` | 5 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Entry | `api repos/:repo/issues` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 207 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 127 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Patrol | `api graphql` | 15 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Check** | (all) | 63 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `pr view` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Check | `run list` | 7 |
| Atomaton Check | `workflow run` | 7 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Check | `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9894e2dc45f8a7735c3e4dbe125ba9fd625b6b90/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e41ba3406f18fec50dbfa098513409bcdc75f552/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 3494 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 63 | 2933 | 618 | Atomaton Validate PR: 346, Atomaton Check: 62, Atomaton Runner: 1935, Atomaton Deploy: 4, Atomaton Patrol: 253, Atomaton Entry: 1, Atomaton Manual Comment: 281, Atomaton PR Closed: 28, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 44 | 2474 | 529 | Atomaton Validate PR: 311, Atomaton Manual Comment: 347, Atomaton Deploy: 2, Atomaton Runner: 1274, Atomaton Check: 40, Atomaton Patrol: 207, Atomaton Entry: 291, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 4987 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4433 / 5000 | 4810 / 5000 | 22 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |
| 2026-12-26 16:00 | 4273 / 5000 | 4714 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51975075527#1** |  |  | 8 | 1 |  |  |
| 51975075527 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 2 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51975075527 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51974711995#1** |  |  | 76 | 16 | 33 | 21 |
| 51974711995 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51974711995 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` | 2 |  |  |  |
| 51974711995 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51974711995 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51974711995 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51974711995 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51974711995 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51974476447#1** |  |  | 154 | 34 | 82 | 42 |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51974476447 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51974476447 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` | 1 |  |  |  |
| 51974476447 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51975177163#1** |  |  | 8 | 0 |  |  |
| 51975177163 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51975177163 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51975177163 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51975224330#1** |  |  | 8 | 0 |  |  |
| 51975224330 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51975224330 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51975224330 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51975372878#1** |  |  | 8 | 1 |  |  |
| 51975372878 | Atomaton Validate PR / validate | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 2 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51975372878 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51974895151#1** |  |  | 92 | 23 | 59 | 29 |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51974895151 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 2 |  |  |  |
| 51974895151 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51974895151 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51974895151 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51974895151 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51974895151 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51975392395#1** |  |  | 21 | 4 |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 3 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975392395 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51975476431#1** |  |  | 39 | 8 |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 2 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51975476431 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51975535441#1** |  |  | 8 | 0 |  |  |
| 51975535441 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51975535441 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51975535441 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51975545936#1** |  |  | 0 | 0 |  |  |
| **51975667374#1** |  |  | 1 | 0 |  |  |
| 51975667374 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51975210740#1** |  |  | 167 | 27 | 82 | 32 |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51975210740 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51975210740 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` | 7 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 7 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` | 4 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51975210740 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51975210740 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51975783387#1** |  |  | 40 | 8 |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 2 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51975783387 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51975619989#1** |  |  | 122 | 32 | 66 | 34 |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51975619989 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51975619989 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 5 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` | 3 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51975619989 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51975619989 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51975619989 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51975944897#1** |  |  | 8 | 1 |  |  |
| 51975944897 | Atomaton Validate PR / validate | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 2 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51975944897 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51975989416#1** |  |  | 8 | 1 |  |  |
| 51975989416 | Atomaton Validate PR / validate | `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` | 2 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51975989416 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51976030693#1** |  |  | 77 | 0 | 87 | 14 |
| 51976030693 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51976030693 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51976030693 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 68 |  |  |  |
| 51976030693 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51976030693 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51976030693 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51975681061#1** |  |  | 149 | 31 | 64 | 29 |
| 51975681061 | Atomaton Runner / run | `run list` | 29 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 10 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 7 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |  |  |  |
| 51975681061 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51975681061 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51976091690#1** |  |  | 8 | 1 |  |  |
| 51976091690 | Atomaton Validate PR / validate | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 2 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51976091690 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

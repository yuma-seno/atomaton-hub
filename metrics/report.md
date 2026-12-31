# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-31.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 307 | 0.3% | 67 | 3,171 | 7 | 9.3 |
| Last 30 days | 753 | 5.3% | 62 | 3,171 | 8 | 8.4 |
| Last year | 753 | 5.3% | 62 | 3,171 | 8 | 8.4 |
| All time | 753 | 5.3% | 62 | 3,171 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 713 |
| `failed` | 34 |
| `context_limit` | 6 |

## Last 7 days

86 sessions.

**Ran to an end without a report:** 26 of 86 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**87,694,309 tokens** over 124 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 123 of 124 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 512,480 | 1,475,568 | 2,884,366 | 4,894,851 | 87,694,309 |
| messages per session | 88 | 125 | 159 | 159 | 7,072 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 36 | 41.9% |
| `reviewer` | 31 | 36% |
| `atomaton` | 15 | 17.4% |
| `designer` | 3 | 3.5% |
| `architect` | 1 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 785 | 15 | 0 | 1.9% |
| `bash` | 685 | 36 | 14 | 5.3% |
| `grep` | 212 | 7 | 0 | 3.3% |
| `load_skill` | 166 | 2 | 0 | 1.2% |
| `fetch` | 95 | 2 | 0 | 2.1% |
| `check_merge_readiness` | 89 | 0 | 0 | 0% |
| `commit_and_push` | 75 | 0 | 0 | 0% |
| `get_job_log` | 49 | 2 | 0 | 4.1% |
| `get_pr` | 49 | 0 | 0 | 0% |
| `get_issue_comments` | 46 | 0 | 1 | 0% |
| `get_pr_diff` | 43 | 0 | 0 | 0% |
| `update_pr` | 42 | 2 | 0 | 4.8% |
| `write` | 36 | 1 | 0 | 2.8% |
| `create_pr` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 34 | 0 | 0 | 0% |
| `edit` | 30 | 0 | 0 | 0% |
| `merge_pr` | 27 | 1 | 0 | 3.7% |
| `get_issue` | 25 | 2 | 0 | 8% |
| `get_pr_reviews` | 25 | 0 | 0 | 0% |
| `publish_draft` | 24 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 1 | 0 | 4.8% |
| `search_public_issues` | 19 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `glob` | 16 | 2 | 0 | 12.5% |
| `list_workflow_runs` | 16 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 2 | 0 | 12.5% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `get_branch` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 7 | 0 | 0 | 0% |
| `search_code` | 7 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 1 | 0 | 25% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `list_prs` | 3 | 0 | 0 | 0% |
| `create_sub_issue` | 2 | 0 | 0 | 0% |
| `launch_sub_agent` | 2 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 413 | 60.3% |
| `edit` | 170 | 24.8% |
| `open` | 64 | 9.3% |
| `verify` | 27 | 3.9% |
| `search` | 11 | 1.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 68 | 41% |
| `testing` | 45 | 27.1% |
| `object-design` | 32 | 19.3% |
| `screenshot` | 8 | 4.8% |
| `invariant-shape` | 6 | 3.6% |
| `environment` | 2 | 1.2% |
| `reference-repos` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `agent-prompt-surface` | 1 | 0.6% |

## Last 30 days

228 sessions.

**Ran to an end without a report:** 57 of 219 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**190,886,986 tokens** over 319 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 316 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,145,949 | 2,430,040 | 4,894,851 | 190,886,986 |
| messages per session | 72 | 129 | 160 | 202 | 16,759 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 90 | 39.5% |
| `reviewer` | 90 | 39.5% |
| `atomaton` | 35 | 15.4% |
| `designer` | 9 | 3.9% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,666 | 78 | 39 | 4.7% |
| `read` | 1,513 | 41 | 0 | 2.7% |
| `grep` | 473 | 19 | 1 | 4% |
| `load_skill` | 316 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 213 | 0 | 1 | 0% |
| `commit_and_push` | 173 | 0 | 2 | 0% |
| `fetch` | 159 | 4 | 0 | 2.5% |
| `get_issue_comments` | 157 | 1 | 1 | 0.6% |
| `get_pr` | 139 | 1 | 1 | 0.7% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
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
| `other` | 983 | 59% |
| `edit` | 402 | 24.1% |
| `open` | 174 | 10.4% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 41.5% |
| `testing` | 87 | 27.5% |
| `object-design` | 56 | 17.7% |
| `screenshot` | 21 | 6.6% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

228 sessions.

**Ran to an end without a report:** 57 of 219 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**190,886,986 tokens** over 319 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 316 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,145,949 | 2,430,040 | 4,894,851 | 190,886,986 |
| messages per session | 72 | 129 | 160 | 202 | 16,759 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 90 | 39.5% |
| `reviewer` | 90 | 39.5% |
| `atomaton` | 35 | 15.4% |
| `designer` | 9 | 3.9% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,666 | 78 | 39 | 4.7% |
| `read` | 1,513 | 41 | 0 | 2.7% |
| `grep` | 473 | 19 | 1 | 4% |
| `load_skill` | 316 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 213 | 0 | 1 | 0% |
| `commit_and_push` | 173 | 0 | 2 | 0% |
| `fetch` | 159 | 4 | 0 | 2.5% |
| `get_issue_comments` | 157 | 1 | 1 | 0.6% |
| `get_pr` | 139 | 1 | 1 | 0.7% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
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
| `other` | 983 | 59% |
| `edit` | 402 | 24.1% |
| `open` | 174 | 10.4% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 41.5% |
| `testing` | 87 | 27.5% |
| `object-design` | 56 | 17.7% |
| `screenshot` | 21 | 6.6% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## All time

241 sessions.

**Ran to an end without a report:** 57 of 219 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 13 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**190,886,986 tokens** over 319 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 316 of 319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,145,949 | 2,430,040 | 4,894,851 | 190,886,986 |
| messages per session | 70 | 126 | 160 | 202 | 16,827 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 99 | 41.1% |
| `engineer` | 94 | 39% |
| `atomaton` | 35 | 14.5% |
| `designer` | 9 | 3.7% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,666 | 78 | 39 | 4.7% |
| `read` | 1,513 | 41 | 0 | 2.7% |
| `grep` | 473 | 19 | 1 | 4% |
| `load_skill` | 316 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 213 | 0 | 1 | 0% |
| `commit_and_push` | 173 | 0 | 2 | 0% |
| `fetch` | 159 | 4 | 0 | 2.5% |
| `get_issue_comments` | 157 | 1 | 1 | 0.6% |
| `get_pr` | 139 | 1 | 1 | 0.7% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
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
| `other` | 983 | 59% |
| `edit` | 402 | 24.1% |
| `open` | 174 | 10.4% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 41.5% |
| `testing` | 87 | 27.5% |
| `object-design` | 56 | 17.7% |
| `screenshot` | 21 | 6.6% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 0.9% |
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
| `atomaton-github-mcp/check_merge_readiness` | 68 | 632 | 9.3 | `pr view` 81, `api graphql` 71, `api repos/:repo/actions/runs` 68, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 68, `api repos/:repo/issues/:n/comments` 68, `api repos/:repo/pulls/:n/files` 68, `api repos/:repo/rules/branches/main` 61, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...909b0bebc455961d38b778abc45d238a422b27cb` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/5d8dd20886c437d86bb7143bd7faade34208c270/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/commits/fb90f74f81adc2b5b515dc2bf4e47daec1f7b577/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...5d8dd20886c437d86bb7143bd7faade34208c270` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `api repos/:repo/compare/main...fb90f74f81adc2b5b515dc2bf4e47daec1f7b577` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 20 | 437 | 21.9 | `api repos/:repo/issues/:n/comments` 101, `api graphql` 76, `api repos/:repo/issues/:n` 30, `workflow run` 30, `pr view` 24, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/rules/branches/main` 16, `api repos/:repo/pulls` 14, `pr merge` 14, `workflow view` 12, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 4, `api repos/:repo/git/refs/heads/atomaton/issue-189` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/create_pr` | 22 | 282 | 12.8 | `api repos/:repo/issues/:n/comments` 67, `api graphql` 24, `api repos/:repo/issues/:n` 23, `api repos/:repo/issues/comments/:n` 23, `api repos/:repo/collaborators` 22, `api repos/:repo/pulls/:n/files` 22, `issue comment` 22, `pr create` 22, `run list` 22, `workflow run` 22, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 17 | 224 | 13.2 | `api graphql` 86, `api repos/:repo/issues/:n` 37, `api repos/:repo/issues/:n/comments` 34, `issue comment` 19, `issue view` 17, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `issue close` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/commit_and_push` | 48 | 214 | 4.5 | `pr list` 48, `api repos/:repo/issues/:n/comments` 28, `api repos/:repo/pulls/:n/files` 26, `run list` 26, `workflow run` 26, `api graphql` 23, `api repos/:repo/actions/runs/:n/jobs` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 34 | 135 | 4.0 | `api graphql` 101, `issue view` 34 |
| `atomaton-github-mcp/update_pr` | 27 | 130 | 4.8 | `api repos/:repo/collaborators` 26, `api repos/:repo/issues/:n` 26, `api repos/:repo/issues/:n/comments` 26, `pr edit` 26, `pr view` 26 |
| `atomaton-github-mcp/get_issue` | 23 | 89 | 3.9 | `api graphql` 66, `issue view` 23 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-search-mcp/search_issues` | 12 | 83 | 6.9 | `api repos/:repo/issues/:n/comments` 62, `api repos/:repo/issues` 18, `api rate_limit` 3 |
| `atomaton-github-mcp/get_workflow_run` | 24 | 48 | 2.0 | `api repos/:repo/actions/runs/:n` 24, `api repos/:repo/actions/runs/:n/jobs` 24 |
| `atomaton-github-mcp/get_pr` | 42 | 42 | 1.0 | `pr view` 42 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_pr_diff` | 37 | 38 | 1.0 | `api repos/:repo/pulls/:n` 37, `api repos/:repo/pulls/:n/files` 1 |
| `atomaton-github-public-mcp/search_public_issues` | 17 | 34 | 2.0 | `api rate_limit` 17, `api search/issues` 17 |
| `atomaton-github-mcp/get_job_log` | 33 | 33 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 33 |
| `atomaton-github-mcp/get_pr_reviews` | 22 | 22 | 1.0 | `pr view` 22 |
| `atomaton-github-public-mcp/read_public_thread` | 8 | 19 | 2.4 | `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/reviews` 3 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 14 | 14 | 1.0 | `api repos/:repo/actions/runs` 10, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy-entry.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_check_runs` | 7 | 7 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.54/check-runs` 1, `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_prs` | 3 | 5 | 1.7 | `pr list` 3, `api graphql` 2 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 770 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 551 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 170 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 82 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 55 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 27 | 0 | 0.0 |  |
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
| **Atomaton Validate PR** | (all) | 113 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `pr view` | 13 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9510b7460e8ac07cc967a70026700c5df02182cc/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...366f11f7aca8547830328c69acabc96b6ac5f68b` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...9510b7460e8ac07cc967a70026700c5df02182cc` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9510b7460e8ac07cc967a70026700c5df02182cc/statuses` | 1 |
| **Atomaton Patrol** | (all) | 37 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api graphql` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |

Total: 150 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-31 12:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-31 13:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-31 14:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-31 15:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-31 16:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2026-12-31 17:00 | 6 | 131 | 21 | Atomaton Patrol: 18, Atomaton Validate PR: 113 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 12:00 | 4988 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 13:00 | 4985 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 14:00 | 4992 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 15:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 16:00 | 4988 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 17:00 | 4994 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52962668049#1** |  |  | 2 | 0 |  |  |
| 52962668049 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52962668049 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52965719004#1** |  |  | 19 | 0 | 4 | 1 |
| 52965719004 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52965719004 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52965719004 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52965719004 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52965719004 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52965719004 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52965719004 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52965719004 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52965719004 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52965719004 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52969866689#1** |  |  | 28 | 0 | 3 | 2 |
| 52969866689 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52969866689 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52969866689 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52969866689 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52969866689 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52969866689 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52969866689 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52969866689 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52969866689 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52969866689 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52969866689 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52970454579#1** |  |  | 2 | 0 |  |  |
| 52970454579 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52970454579 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52973905960#1** |  |  | 20 | 0 | 4 | 1 |
| 52973905960 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52973905960 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52973905960 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52973905960 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52973905960 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52973905960 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52973905960 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52973905960 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52973905960 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52973905960 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52978501667#1** |  |  | 28 | 0 | 3 | 2 |
| 52978501667 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52978501667 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52978501667 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52978501667 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52978501667 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52978501667 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52978501667 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52978501667 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52978501667 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52978501667 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52978501667 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52979157407#1** |  |  | 2 | 0 |  |  |
| 52979157407 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52979157407 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52982559538#1** |  |  | 20 | 0 | 6 | 1 |
| 52982559538 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52982559538 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52982559538 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52982559538 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52982559538 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52982559538 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52982559538 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52982559538 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52982559538 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 52982559538 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| **52987229181#1** |  |  | 29 | 0 | 8 | 3 |
| 52987229181 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52987229181 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52987229181 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52987229181 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52987229181 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52987229181 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52987229181 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52987229181 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52987229181 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52987229181 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52987229181 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52987842350#1** |  |  | 2 | 0 |  |  |
| 52987842350 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52987842350 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52991448481#1** |  |  | 19 | 0 | 3 | 1 |
| 52991448481 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52991448481 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52991448481 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52991448481 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52991448481 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52991448481 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52991448481 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52991448481 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52991448481 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52991448481 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52996325482#1** |  |  | 29 | 0 | 4 | 3 |
| 52996325482 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52996325482 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52996325482 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52996325482 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52996325482 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52996325482 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52996325482 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52996325482 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52996325482 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52996325482 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52996325482 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52997035030#1** |  |  | 2 | 0 |  |  |
| 52997035030 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52997035030 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53000385908#1** |  |  | 19 | 0 | -9 | -2 |
| 53000385908 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53000385908 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53000385908 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53000385908 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53000385908 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53000385908 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53000385908 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53000385908 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53000385908 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53000385908 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53005024854#1** |  |  | 18 | 0 | 3 | 1 |
| 53005024854 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53005024854 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53005024854 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53005024854 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53005024854 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53005024854 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53005024854 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53005736436#1** |  |  | 14 | 1 |  |  |
| 53005736436 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `api repos/:repo/commits/9510b7460e8ac07cc967a70026700c5df02182cc/check-runs` | 2 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...9510b7460e8ac07cc967a70026700c5df02182cc` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53005736436 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53006427139#1** |  |  | 28 | 7 |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/commits/9510b7460e8ac07cc967a70026700c5df02182cc/check-runs` | 2 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/commits/9510b7460e8ac07cc967a70026700c5df02182cc/statuses` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...9510b7460e8ac07cc967a70026700c5df02182cc` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53006427139 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53007063187#1** |  |  | 14 | 1 |  |  |
| 53007063187 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` | 2 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...366f11f7aca8547830328c69acabc96b6ac5f68b` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53007063187 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53007459072#1** |  |  | 30 | 6 |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` | 3 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/statuses` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...366f11f7aca8547830328c69acabc96b6ac5f68b` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53007459072 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53007614168#1** |  |  | 27 | 6 |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` | 2 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/statuses` | 1 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/compare/e89b15350276c9e715b9044819fa096b1dc591fb...366f11f7aca8547830328c69acabc96b6ac5f68b` | 1 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53007614168 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 264 | 0.8% | 72 | 3,171 | 8 | 9.3 |
| Last 30 days | 771 | 5.3% | 62 | 3,171 | 8 | 8.4 |
| Last year | 771 | 5.3% | 62 | 3,171 | 8 | 8.4 |
| All time | 771 | 5.3% | 62 | 3,171 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 730 |
| `failed` | 35 |
| `context_limit` | 6 |

## Last 7 days

77 sessions.

**Ran to an end without a report:** 24 of 76 sessions whose last run the core recorded as `completed` — 31.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**73,532,345 tokens** over 98 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**84.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 518,517 | 1,587,813 | 4,894,851 | 4,894,851 | 73,532,345 |
| messages per session | 78 | 128 | 161 | 161 | 6,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 32 | 41.6% |
| `reviewer` | 29 | 37.7% |
| `atomaton` | 12 | 15.6% |
| `designer` | 3 | 3.9% |
| `architect` | 1 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 764 | 9 | 0 | 1.2% |
| `bash` | 594 | 30 | 13 | 5.1% |
| `grep` | 194 | 1 | 0 | 0.5% |
| `load_skill` | 137 | 0 | 0 | 0% |
| `fetch` | 84 | 1 | 0 | 1.2% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `commit_and_push` | 61 | 0 | 0 | 0% |
| `get_issue_comments` | 46 | 0 | 1 | 0% |
| `get_pr` | 44 | 0 | 0 | 0% |
| `get_job_log` | 38 | 2 | 0 | 5.3% |
| `get_pr_diff` | 36 | 0 | 0 | 0% |
| `write` | 35 | 0 | 0 | 0% |
| `search_public_issues` | 29 | 0 | 0 | 0% |
| `create_pr` | 28 | 0 | 0 | 0% |
| `update_pr` | 28 | 2 | 0 | 7.1% |
| `get_workflow_run` | 27 | 0 | 0 | 0% |
| `get_pr_reviews` | 25 | 0 | 0 | 0% |
| `get_issue` | 24 | 0 | 0 | 0% |
| `merge_pr` | 23 | 1 | 0 | 4.3% |
| `read_public_thread` | 23 | 0 | 0 | 0% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 19 | 0 | 0 | 0% |
| `glob` | 17 | 2 | 0 | 11.8% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `request_close_issue` | 16 | 1 | 0 | 6.3% |
| `list_workflow_runs` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `search_issues` | 15 | 0 | 0 | 0% |
| `search_code` | 7 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 0 | 0 | 0% |
| `get_branch` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 385 | 64.8% |
| `edit` | 147 | 24.7% |
| `open` | 34 | 5.7% |
| `verify` | 20 | 3.4% |
| `search` | 8 | 1.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 59 | 43.1% |
| `testing` | 34 | 24.8% |
| `object-design` | 26 | 19% |
| `screenshot` | 6 | 4.4% |
| `invariant-shape` | 4 | 2.9% |
| `environment` | 2 | 1.5% |
| `reference-repos` | 2 | 1.5% |
| `vector-design` | 2 | 1.5% |
| `agent-prompt-surface` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

240 sessions.

**Ran to an end without a report:** 61 of 230 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**203,675,678 tokens** over 330 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 327 of 330 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,205,725 | 2,615,537 | 4,894,851 | 203,675,678 |
| messages per session | 72 | 129 | 161 | 202 | 17,759 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 95 | 39.6% |
| `reviewer` | 95 | 39.6% |
| `atomaton` | 37 | 15.4% |
| `designer` | 9 | 3.8% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,727 | 83 | 39 | 4.8% |
| `read` | 1,718 | 41 | 0 | 2.4% |
| `grep` | 518 | 19 | 1 | 3.7% |
| `load_skill` | 327 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 217 | 0 | 1 | 0% |
| `commit_and_push` | 178 | 0 | 2 | 0% |
| `get_issue_comments` | 174 | 1 | 1 | 0.6% |
| `fetch` | 173 | 4 | 0 | 2.3% |
| `get_pr` | 148 | 1 | 1 | 0.7% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `create_pr` | 108 | 15 | 0 | 13.9% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 105 | 8 | 0 | 7.6% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `edit` | 73 | 0 | 0 | 0% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 69 | 1 | 0 | 1.4% |
| `request_close_issue` | 61 | 1 | 0 | 1.6% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `glob` | 55 | 2 | 0 | 3.6% |
| `publish_draft` | 53 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list` | 52 | 1 | 0 | 1.9% |
| `get_pr_reviews` | 36 | 0 | 0 | 0% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `read_public_thread` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 28 | 1 | 0 | 3.6% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 1 | 0 | 14.3% |
| `search_remote_code` | 5 | 1 | 0 | 20% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,017 | 58.9% |
| `edit` | 420 | 24.3% |
| `open` | 175 | 10.1% |
| `verify` | 74 | 4.3% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 139 | 42.5% |
| `testing` | 87 | 26.6% |
| `object-design` | 56 | 17.1% |
| `screenshot` | 22 | 6.7% |
| `invariant-shape` | 12 | 3.7% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `vector-design` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

240 sessions.

**Ran to an end without a report:** 61 of 230 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**203,675,678 tokens** over 330 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 327 of 330 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,205,725 | 2,615,537 | 4,894,851 | 203,675,678 |
| messages per session | 72 | 129 | 161 | 202 | 17,759 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 95 | 39.6% |
| `reviewer` | 95 | 39.6% |
| `atomaton` | 37 | 15.4% |
| `designer` | 9 | 3.8% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,727 | 83 | 39 | 4.8% |
| `read` | 1,718 | 41 | 0 | 2.4% |
| `grep` | 518 | 19 | 1 | 3.7% |
| `load_skill` | 327 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 217 | 0 | 1 | 0% |
| `commit_and_push` | 178 | 0 | 2 | 0% |
| `get_issue_comments` | 174 | 1 | 1 | 0.6% |
| `fetch` | 173 | 4 | 0 | 2.3% |
| `get_pr` | 148 | 1 | 1 | 0.7% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `create_pr` | 108 | 15 | 0 | 13.9% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 105 | 8 | 0 | 7.6% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `edit` | 73 | 0 | 0 | 0% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 69 | 1 | 0 | 1.4% |
| `request_close_issue` | 61 | 1 | 0 | 1.6% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `glob` | 55 | 2 | 0 | 3.6% |
| `publish_draft` | 53 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list` | 52 | 1 | 0 | 1.9% |
| `get_pr_reviews` | 36 | 0 | 0 | 0% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `read_public_thread` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 28 | 1 | 0 | 3.6% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 1 | 0 | 14.3% |
| `search_remote_code` | 5 | 1 | 0 | 20% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,017 | 58.9% |
| `edit` | 420 | 24.3% |
| `open` | 175 | 10.1% |
| `verify` | 74 | 4.3% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 139 | 42.5% |
| `testing` | 87 | 26.6% |
| `object-design` | 56 | 17.1% |
| `screenshot` | 22 | 6.7% |
| `invariant-shape` | 12 | 3.7% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `vector-design` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## All time

265 sessions.

**Ran to an end without a report:** 61 of 230 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**203,675,678 tokens** over 330 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 327 of 330 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,205,725 | 2,615,537 | 4,894,851 | 203,675,678 |
| messages per session | 67 | 126 | 161 | 202 | 17,890 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 116 | 43.8% |
| `engineer` | 99 | 37.4% |
| `atomaton` | 37 | 14% |
| `designer` | 9 | 3.4% |
| `architect` | 4 | 1.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,727 | 83 | 39 | 4.8% |
| `read` | 1,718 | 41 | 0 | 2.4% |
| `grep` | 518 | 19 | 1 | 3.7% |
| `load_skill` | 327 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 217 | 0 | 1 | 0% |
| `commit_and_push` | 178 | 0 | 2 | 0% |
| `get_issue_comments` | 174 | 1 | 1 | 0.6% |
| `fetch` | 173 | 4 | 0 | 2.3% |
| `get_pr` | 148 | 1 | 1 | 0.7% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `create_pr` | 108 | 15 | 0 | 13.9% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 105 | 8 | 0 | 7.6% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `edit` | 73 | 0 | 0 | 0% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 69 | 1 | 0 | 1.4% |
| `request_close_issue` | 61 | 1 | 0 | 1.6% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `glob` | 55 | 2 | 0 | 3.6% |
| `publish_draft` | 53 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `list` | 52 | 1 | 0 | 1.9% |
| `get_pr_reviews` | 36 | 0 | 0 | 0% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `read_public_thread` | 30 | 0 | 0 | 0% |
| `get_check_runs` | 28 | 1 | 0 | 3.6% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 1 | 0 | 14.3% |
| `search_remote_code` | 5 | 1 | 0 | 20% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,017 | 58.9% |
| `edit` | 420 | 24.3% |
| `open` | 175 | 10.1% |
| `verify` | 74 | 4.3% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 139 | 42.5% |
| `testing` | 87 | 26.6% |
| `object-design` | 56 | 17.1% |
| `screenshot` | 22 | 6.7% |
| `invariant-shape` | 12 | 3.7% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `vector-design` | 2 | 0.6% |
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
- `web-search`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 74 | 684 | 9.2 | `pr view` 87, `api repos/:repo/pulls/:n/files` 77, `api repos/:repo/actions/runs` 74, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 74, `api repos/:repo/issues/:n/comments` 74, `api graphql` 72, `api repos/:repo/rules/branches/main` 67, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/37aa44d6b81121bd71d470d1ec2941765b0f1a8a/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...37aa44d6b81121bd71d470d1ec2941765b0f1a8a` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...909b0bebc455961d38b778abc45d238a422b27cb` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/5d8dd20886c437d86bb7143bd7faade34208c270/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/a98dfb25cdd36f86a6a6a6b16291a8c4e3cf12a8/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/c63d44dc5aca23de2cd97fb20f76e29524051cec/check-runs` 1, `api repos/:repo/commits/ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/commits/fb90f74f81adc2b5b515dc2bf4e47daec1f7b577/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...366f11f7aca8547830328c69acabc96b6ac5f68b` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...5d8dd20886c437d86bb7143bd7faade34208c270` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...a98dfb25cdd36f86a6a6a6b16291a8c4e3cf12a8` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...c63d44dc5aca23de2cd97fb20f76e29524051cec` 1, `api repos/:repo/compare/main...ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `api repos/:repo/compare/main...fb90f74f81adc2b5b515dc2bf4e47daec1f7b577` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 21 | 475 | 22.6 | `api repos/:repo/issues/:n/comments` 111, `api graphql` 82, `api repos/:repo/issues/:n` 38, `workflow run` 32, `pr view` 25, `api repos/:repo/actions/runs` 19, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 19, `api repos/:repo/pulls/:n/files` 19, `api repos/:repo/rules/branches/main` 17, `api repos/:repo/pulls` 15, `pr merge` 15, `workflow view` 13, `api repos/:repo/collaborators/yuma-seno/permission` 11, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 4, `api repos/:repo/git/refs/heads/atomaton/issue-189` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/a98dfb25cdd36f86a6a6a6b16291a8c4e3cf12a8/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...a98dfb25cdd36f86a6a6a6b16291a8c4e3cf12a8` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/refs/heads/atomaton/issue-208` 1 |
| `atomaton-github-mcp/create_pr` | 23 | 305 | 13.3 | `api repos/:repo/issues/:n/comments` 73, `api graphql` 29, `api repos/:repo/issues/:n` 28, `api repos/:repo/issues/comments/:n` 24, `api repos/:repo/collaborators` 23, `api repos/:repo/pulls/:n/files` 23, `issue comment` 23, `pr create` 23, `run list` 23, `workflow run` 23, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 53 | 270 | 5.1 | `pr list` 53, `api repos/:repo/issues/:n/comments` 44, `api repos/:repo/pulls/:n/files` 31, `run list` 30, `workflow run` 30, `api graphql` 25, `api repos/:repo/issues/:n` 17, `api repos/:repo/actions/runs/:n/jobs` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-208` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/request_close_issue` | 18 | 235 | 13.1 | `api graphql` 89, `api repos/:repo/issues/:n` 40, `api repos/:repo/issues/:n/comments` 35, `issue comment` 20, `issue view` 18, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `issue close` 4, `run list` 4, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-208` 1 |
| `atomaton-github-mcp/get_issue_comments` | 50 | 190 | 3.8 | `api graphql` 140, `issue view` 50 |
| `atomaton-github-mcp/update_pr` | 28 | 138 | 4.9 | `api repos/:repo/issues/:n` 29, `api repos/:repo/issues/:n/comments` 28, `api repos/:repo/collaborators` 27, `pr edit` 27, `pr view` 27 |
| `atomaton-github-mcp/get_issue` | 30 | 117 | 3.9 | `api graphql` 87, `issue view` 30 |
| `atomaton-search-mcp/search_issues` | 17 | 117 | 6.9 | `api repos/:repo/issues/:n/comments` 77, `api repos/:repo/issues` 26, `api repos/:repo/issues/:n` 8, `api rate_limit` 4, `api graphql` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-github-mcp/get_workflow_run` | 27 | 54 | 2.0 | `api repos/:repo/actions/runs/:n` 27, `api repos/:repo/actions/runs/:n/jobs` 27 |
| `atomaton-github-mcp/get_pr` | 53 | 53 | 1.0 | `pr view` 53 |
| `atomaton-github-public-mcp/search_public_issues` | 25 | 50 | 2.0 | `api rate_limit` 25, `api search/issues` 25 |
| `atomaton-github-mcp/get_pr_diff` | 45 | 48 | 1.1 | `api repos/:repo/pulls/:n` 45, `api repos/:repo/pulls/:n/files` 3 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 16 | 36 | 2.3 | `api repos/:repo/issues/:n` 16, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/pulls/:n/reviews` 4 |
| `atomaton-github-mcp/get_job_log` | 34 | 34 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 34 |
| `atomaton-github-mcp/get_pr_reviews` | 28 | 28 | 1.0 | `pr view` 28 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 16 | 16 | 1.0 | `api repos/:repo/actions/runs` 12, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy-entry.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/hand_off_after_ci` | 2 | 10 | 5.0 | `api repos/:repo/issues/:n` 4, `api repos/:repo/issues/:n/comments` 2, `issue comment` 2, `pr view` 2 |
| `atomaton-github-mcp/get_check_runs` | 9 | 9 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/37aa44d/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/issue-208/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.54/check-runs` 1, `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` 1 |
| `atomaton-attachments-mcp/publish_draft` | 19 | 8 | 0.4 | `api graphql` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_prs` | 3 | 5 | 1.7 | `pr list` 3, `api graphql` 2 |
| `atomaton-github-mcp/search_remote_code` | 1 | 5 | 5.0 | `api rate_limit` 3, `search code` 2 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 3 | 3 | 1.0 | `api repos/:repo/pulls/:n/comments` 3 |
| `atomaton-files-mcp/read` | 1429 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 614 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 231 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 91 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 61 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 41 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 32 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 19 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 7 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 119 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api graphql` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6a93cb9c67e566da9395c3c1cec2a3ae860081e8/check-runs` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...544f8c78f0a5d16a19298cc2997b2efbefd54186` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...6a93cb9c67e566da9395c3c1cec2a3ae860081e8` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6a93cb9c67e566da9395c3c1cec2a3ae860081e8/statuses` | 1 |
| **Atomaton Patrol** | (all) | 19 |
| Atomaton Patrol | `api graphql` | 9 |
| Atomaton Patrol | `api rate_limit` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |

Total: 138 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-02 04:00 | 3 | 64 | 0 | Atomaton Patrol: 62, Atomaton New Release: 2 |
| 2027-01-02 05:00 | 3 | 51 | 0 | Atomaton Patrol: 49, Atomaton New Release: 2 |
| 2027-01-02 06:00 | 3 | 49 | 0 | Atomaton Patrol: 47, Atomaton New Release: 2 |
| 2027-01-02 07:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2027-01-02 08:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2027-01-02 09:00 | 7 | 138 | 24 | Atomaton Patrol: 19, Atomaton Validate PR: 119 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-02 04:00 | 4927 / 5000 | 4989 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 05:00 | 4987 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 06:00 | 4989 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 07:00 | 4986 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 08:00 | 4990 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 09:00 | 4993 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53248737451#1** |  |  | 20 | 0 | 4 | 1 |
| 53248737451 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53248737451 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53248737451 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53248737451 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53248737451 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53248737451 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53248737451 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53248737451 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53248737451 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53248737451 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53251867305#1** |  |  | 28 | 0 | 3 | 4 |
| 53251867305 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53251867305 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53251867305 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53251867305 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53251867305 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53251867305 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53251867305 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53251867305 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53251867305 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53251867305 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53251867305 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53252308695#1** |  |  | 2 | 0 |  |  |
| 53252308695 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53252308695 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53254771517#1** |  |  | 21 | 0 | 5 | 2 |
| 53254771517 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53254771517 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53254771517 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53254771517 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53254771517 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 53254771517 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53254771517 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 53254771517 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53254771517 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53254771517 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **53258161393#1** |  |  | 28 | 0 | 6 | 1 |
| 53258161393 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53258161393 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53258161393 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53258161393 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53258161393 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53258161393 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53258161393 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53258161393 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53258161393 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53258161393 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53258161393 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53258833147#1** |  |  | 2 | 0 |  |  |
| 53258833147 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53258833147 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53261251229#1** |  |  | 19 | 0 | 3 | 1 |
| 53261251229 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53261251229 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53261251229 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53261251229 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53261251229 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53261251229 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53261251229 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53261251229 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53261251229 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53261251229 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53263954478#1** |  |  | 28 | 0 | 3 | 1 |
| 53263954478 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53263954478 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53263954478 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53263954478 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53263954478 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53263954478 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53263954478 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53263954478 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53263954478 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53263954478 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53263954478 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53264379452#1** |  |  | 2 | 0 |  |  |
| 53264379452 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53264379452 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53266757823#1** |  |  | 20 | 0 | 7 | 0 |
| 53266757823 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53266757823 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53266757823 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53266757823 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53266757823 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53266757823 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53266757823 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53266757823 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53266757823 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53266757823 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53270065816#1** |  |  | 29 | 0 | 4 | 4 |
| 53270065816 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53270065816 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53270065816 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53270065816 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53270065816 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53270065816 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53270065816 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53270065816 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53270065816 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53270065816 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53270065816 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53270580127#1** |  |  | 2 | 0 |  |  |
| 53270580127 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53270580127 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53272810176#1** |  |  | 19 | 0 | 4 | 3 |
| 53272810176 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53272810176 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53272810176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53272810176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53272810176 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53272810176 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53272810176 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53272810176 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53272810176 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53272810176 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53276056196#1** |  |  | 18 | 0 | 3 | 5 |
| 53276056196 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53276056196 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53276056196 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53276056196 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53276056196 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53276056196 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53276056196 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53276569693#1** |  |  | 15 | 1 |  |  |
| 53276569693 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/commits/6a93cb9c67e566da9395c3c1cec2a3ae860081e8/check-runs` | 2 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...6a93cb9c67e566da9395c3c1cec2a3ae860081e8` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53276569693 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53276868940#1** |  |  | 30 | 8 |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/commits/6a93cb9c67e566da9395c3c1cec2a3ae860081e8/check-runs` | 2 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/commits/6a93cb9c67e566da9395c3c1cec2a3ae860081e8/statuses` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...6a93cb9c67e566da9395c3c1cec2a3ae860081e8` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53276868940 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53277489600#1** |  |  | 15 | 1 |  |  |
| 53277489600 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/check-runs` | 2 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...544f8c78f0a5d16a19298cc2997b2efbefd54186` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53277489600 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53277590880#1** |  |  | 14 | 1 |  |  |
| 53277590880 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/check-runs` | 2 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...544f8c78f0a5d16a19298cc2997b2efbefd54186` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53277590880 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53277737654#1** |  |  | 45 | 13 |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/check-runs` | 2 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/commits/544f8c78f0a5d16a19298cc2997b2efbefd54186/statuses` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/compare/322d130a285ba7d6976d37746d1899f1010b17be...544f8c78f0a5d16a19298cc2997b2efbefd54186` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53277737654 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53278968393#1** |  |  | 1 | 0 |  |  |
| 53278968393 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |

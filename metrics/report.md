# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 256 | 0.4% | 69 | 3,171 | 8 | 9.3 |
| Last 30 days | 763 | 5.2% | 62 | 3,171 | 8 | 8.4 |
| Last year | 763 | 5.2% | 62 | 3,171 | 8 | 8.4 |
| All time | 763 | 5.2% | 62 | 3,171 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 723 |
| `failed` | 34 |
| `context_limit` | 6 |

## Last 7 days

72 sessions.

**Ran to an end without a report:** 21 of 72 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**71,719,209 tokens** over 95 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**85% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 518,517 | 1,587,813 | 4,894,851 | 4,894,851 | 71,719,209 |
| messages per session | 82 | 125 | 161 | 161 | 5,827 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 30 | 41.7% |
| `reviewer` | 26 | 36.1% |
| `atomaton` | 12 | 16.7% |
| `designer` | 3 | 4.2% |
| `architect` | 1 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 675 | 9 | 0 | 1.3% |
| `bash` | 566 | 28 | 13 | 4.9% |
| `grep` | 174 | 1 | 0 | 0.6% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `fetch` | 74 | 1 | 0 | 1.4% |
| `check_merge_readiness` | 72 | 0 | 0 | 0% |
| `commit_and_push` | 58 | 0 | 0 | 0% |
| `get_pr` | 39 | 0 | 0 | 0% |
| `get_issue_comments` | 38 | 0 | 1 | 0% |
| `get_job_log` | 38 | 2 | 0 | 5.3% |
| `write` | 35 | 0 | 0 | 0% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `search_public_issues` | 29 | 0 | 0 | 0% |
| `update_pr` | 28 | 2 | 0 | 7.1% |
| `create_pr` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 27 | 0 | 0 | 0% |
| `get_pr_reviews` | 23 | 0 | 0 | 0% |
| `merge_pr` | 22 | 1 | 0 | 4.5% |
| `get_issue` | 21 | 0 | 0 | 0% |
| `read_public_thread` | 18 | 0 | 0 | 0% |
| `list_workflow_runs` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `publish_draft` | 15 | 0 | 0 | 0% |
| `request_close_issue` | 15 | 1 | 0 | 6.7% |
| `search_issues` | 15 | 0 | 0 | 0% |
| `glob` | 14 | 2 | 0 | 14.3% |
| `list` | 14 | 0 | 0 | 0% |
| `edit` | 11 | 0 | 0 | 0% |
| `search_code` | 7 | 0 | 0 | 0% |
| `get_branch` | 5 | 0 | 0 | 0% |
| `get_check_runs` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_prs` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 372 | 65.7% |
| `edit` | 141 | 24.9% |
| `open` | 33 | 5.8% |
| `verify` | 12 | 2.1% |
| `search` | 8 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 58 | 43% |
| `testing` | 34 | 25.2% |
| `object-design` | 26 | 19.3% |
| `screenshot` | 5 | 3.7% |
| `invariant-shape` | 4 | 3% |
| `environment` | 2 | 1.5% |
| `reference-repos` | 2 | 1.5% |
| `vector-design` | 2 | 1.5% |
| `agent-prompt-surface` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

235 sessions.

**Ran to an end without a report:** 58 of 226 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**201,862,542 tokens** over 327 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.6% of that prompt was served from cache**, over the 324 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,200,532 | 2,615,537 | 4,894,851 | 201,862,542 |
| messages per session | 72 | 129 | 161 | 202 | 17,309 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 93 | 39.6% |
| `reviewer` | 92 | 39.1% |
| `atomaton` | 37 | 15.7% |
| `designer` | 9 | 3.8% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,699 | 81 | 39 | 4.8% |
| `read` | 1,629 | 41 | 0 | 2.5% |
| `grep` | 498 | 19 | 1 | 3.8% |
| `load_skill` | 325 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 215 | 0 | 1 | 0% |
| `commit_and_push` | 175 | 0 | 2 | 0% |
| `get_issue_comments` | 166 | 1 | 1 | 0.6% |
| `fetch` | 163 | 4 | 0 | 2.5% |
| `get_pr` | 143 | 1 | 1 | 0.7% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 102 | 8 | 0 | 7.8% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 52 | 0 | 0 | 0% |
| `list` | 47 | 1 | 0 | 2.1% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `read_public_thread` | 25 | 0 | 0 | 0% |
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
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,004 | 59.1% |
| `edit` | 414 | 24.4% |
| `open` | 174 | 10.2% |
| `verify` | 66 | 3.9% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 42.5% |
| `testing` | 87 | 26.8% |
| `object-design` | 56 | 17.2% |
| `screenshot` | 21 | 6.5% |
| `invariant-shape` | 12 | 3.7% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `vector-design` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

235 sessions.

**Ran to an end without a report:** 58 of 226 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**201,862,542 tokens** over 327 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.6% of that prompt was served from cache**, over the 324 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,200,532 | 2,615,537 | 4,894,851 | 201,862,542 |
| messages per session | 72 | 129 | 161 | 202 | 17,309 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 93 | 39.6% |
| `reviewer` | 92 | 39.1% |
| `atomaton` | 37 | 15.7% |
| `designer` | 9 | 3.8% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,699 | 81 | 39 | 4.8% |
| `read` | 1,629 | 41 | 0 | 2.5% |
| `grep` | 498 | 19 | 1 | 3.8% |
| `load_skill` | 325 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 215 | 0 | 1 | 0% |
| `commit_and_push` | 175 | 0 | 2 | 0% |
| `get_issue_comments` | 166 | 1 | 1 | 0.6% |
| `fetch` | 163 | 4 | 0 | 2.5% |
| `get_pr` | 143 | 1 | 1 | 0.7% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 102 | 8 | 0 | 7.8% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 52 | 0 | 0 | 0% |
| `list` | 47 | 1 | 0 | 2.1% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `read_public_thread` | 25 | 0 | 0 | 0% |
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
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,004 | 59.1% |
| `edit` | 414 | 24.4% |
| `open` | 174 | 10.2% |
| `verify` | 66 | 3.9% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 42.5% |
| `testing` | 87 | 26.8% |
| `object-design` | 56 | 17.2% |
| `screenshot` | 21 | 6.5% |
| `invariant-shape` | 12 | 3.7% |
| `visual-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `vector-design` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## All time

256 sessions.

**Ran to an end without a report:** 58 of 226 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 21 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**201,862,542 tokens** over 327 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.6% of that prompt was served from cache**, over the 324 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 476,928 | 1,200,532 | 2,615,537 | 4,894,851 | 201,862,542 |
| messages per session | 69 | 126 | 161 | 202 | 17,417 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 109 | 42.6% |
| `engineer` | 97 | 37.9% |
| `atomaton` | 37 | 14.5% |
| `designer` | 9 | 3.5% |
| `architect` | 4 | 1.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,699 | 81 | 39 | 4.8% |
| `read` | 1,629 | 41 | 0 | 2.5% |
| `grep` | 498 | 19 | 1 | 3.8% |
| `load_skill` | 325 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 215 | 0 | 1 | 0% |
| `commit_and_push` | 175 | 0 | 2 | 0% |
| `get_issue_comments` | 166 | 1 | 1 | 0.6% |
| `fetch` | 163 | 4 | 0 | 2.5% |
| `get_pr` | 143 | 1 | 1 | 0.7% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 107 | 2 | 0 | 1.9% |
| `get_issue` | 102 | 8 | 0 | 7.8% |
| `write` | 101 | 1 | 0 | 1% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `get_workflow_run` | 72 | 1 | 1 | 1.4% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 64 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `list_workflow_runs` | 59 | 0 | 0 | 0% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `glob` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 52 | 0 | 0 | 0% |
| `list` | 47 | 1 | 0 | 2.1% |
| `search_public_issues` | 35 | 0 | 0 | 0% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 31 | 1 | 0 | 3.2% |
| `get_check_runs` | 27 | 1 | 0 | 3.7% |
| `read_public_thread` | 25 | 0 | 0 | 0% |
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
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,004 | 59.1% |
| `edit` | 414 | 24.4% |
| `open` | 174 | 10.2% |
| `verify` | 66 | 3.9% |
| `search` | 41 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 42.5% |
| `testing` | 87 | 26.8% |
| `object-design` | 56 | 17.2% |
| `screenshot` | 21 | 6.5% |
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
| `atomaton-github-mcp/check_merge_readiness` | 73 | 675 | 9.2 | `pr view` 86, `api repos/:repo/pulls/:n/files` 76, `api repos/:repo/actions/runs` 73, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 73, `api repos/:repo/issues/:n/comments` 73, `api graphql` 71, `api repos/:repo/rules/branches/main` 66, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/37aa44d6b81121bd71d470d1ec2941765b0f1a8a/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...37aa44d6b81121bd71d470d1ec2941765b0f1a8a` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/909b0bebc455961d38b778abc45d238a422b27cb/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...909b0bebc455961d38b778abc45d238a422b27cb` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/366f11f7aca8547830328c69acabc96b6ac5f68b/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/5d8dd20886c437d86bb7143bd7faade34208c270/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/c63d44dc5aca23de2cd97fb20f76e29524051cec/check-runs` 1, `api repos/:repo/commits/ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/commits/fb90f74f81adc2b5b515dc2bf4e47daec1f7b577/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...366f11f7aca8547830328c69acabc96b6ac5f68b` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...5d8dd20886c437d86bb7143bd7faade34208c270` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...c63d44dc5aca23de2cd97fb20f76e29524051cec` 1, `api repos/:repo/compare/main...ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `api repos/:repo/compare/main...fb90f74f81adc2b5b515dc2bf4e47daec1f7b577` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 20 | 437 | 21.9 | `api repos/:repo/issues/:n/comments` 101, `api graphql` 76, `api repos/:repo/issues/:n` 30, `workflow run` 30, `pr view` 24, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/rules/branches/main` 16, `api repos/:repo/pulls` 14, `pr merge` 14, `workflow view` 12, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 4, `api repos/:repo/git/refs/heads/atomaton/issue-189` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/create_pr` | 22 | 282 | 12.8 | `api repos/:repo/issues/:n/comments` 67, `api graphql` 24, `api repos/:repo/issues/:n` 23, `api repos/:repo/issues/comments/:n` 23, `api repos/:repo/collaborators` 22, `api repos/:repo/pulls/:n/files` 22, `issue comment` 22, `pr create` 22, `run list` 22, `workflow run` 22, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 51 | 251 | 4.9 | `pr list` 51, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/pulls/:n/files` 30, `run list` 29, `workflow run` 29, `api graphql` 23, `api repos/:repo/actions/runs/:n/jobs` 13, `api repos/:repo/issues/:n` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/request_close_issue` | 17 | 224 | 13.2 | `api graphql` 86, `api repos/:repo/issues/:n` 37, `api repos/:repo/issues/:n/comments` 34, `issue comment` 19, `issue view` 17, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `issue close` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/get_issue_comments` | 46 | 178 | 3.9 | `api graphql` 132, `issue view` 46 |
| `atomaton-github-mcp/update_pr` | 28 | 138 | 4.9 | `api repos/:repo/issues/:n` 29, `api repos/:repo/issues/:n/comments` 28, `api repos/:repo/collaborators` 27, `pr edit` 27, `pr view` 27 |
| `atomaton-search-mcp/search_issues` | 17 | 117 | 6.9 | `api repos/:repo/issues/:n/comments` 77, `api repos/:repo/issues` 26, `api repos/:repo/issues/:n` 8, `api rate_limit` 4, `api graphql` 2 |
| `atomaton-github-mcp/get_issue` | 29 | 113 | 3.9 | `api graphql` 84, `issue view` 29 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-github-mcp/get_workflow_run` | 27 | 54 | 2.0 | `api repos/:repo/actions/runs/:n` 27, `api repos/:repo/actions/runs/:n/jobs` 27 |
| `atomaton-github-mcp/get_pr` | 50 | 50 | 1.0 | `pr view` 50 |
| `atomaton-github-public-mcp/search_public_issues` | 25 | 50 | 2.0 | `api rate_limit` 25, `api search/issues` 25 |
| `atomaton-github-mcp/get_pr_diff` | 43 | 44 | 1.0 | `api repos/:repo/pulls/:n` 43, `api repos/:repo/pulls/:n/files` 1 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 16 | 36 | 2.3 | `api repos/:repo/issues/:n` 16, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/pulls/:n/reviews` 4 |
| `atomaton-github-mcp/get_job_log` | 34 | 34 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 34 |
| `atomaton-github-mcp/get_pr_reviews` | 25 | 25 | 1.0 | `pr view` 25 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 16 | 16 | 1.0 | `api repos/:repo/actions/runs` 12, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy-entry.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/get_check_runs` | 8 | 8 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/37aa44d/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.54/check-runs` 1, `api repos/:repo/commits/db4de7df6d8a68857358312a63ed5a40fa21fa20/check-runs` 1 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_prs` | 3 | 5 | 1.7 | `pr list` 3, `api graphql` 2 |
| `atomaton-github-mcp/hand_off_after_ci` | 1 | 5 | 5.0 | `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 1, `issue comment` 1, `pr view` 1 |
| `atomaton-github-mcp/search_remote_code` | 1 | 5 | 5.0 | `api rate_limit` 3, `search code` 2 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-files-mcp/read` | 1210 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 585 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 209 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 88 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 61 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 41 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 23 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 17 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 17 | 0 | 0.0 |  |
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
| **Atomaton Patrol** | (all) | 67 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 20 |
| Atomaton Patrol | `api graphql` | 11 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton Validate PR** | (all) | 62 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/45081406c217ae3690767327adbdd42e9837fca8...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/statuses` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Update** | (all) | 20 |
| Atomaton Update | `pr list` | 3 |
| Atomaton Update | `api repos/:repo/issues/:n` | 2 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 14 |
| Atomaton Manual Comment | `run list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api graphql` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton PR Closed** | (all) | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/pulls/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Check** | (all) | 9 |
| Atomaton Check | `api repos/:repo/issues/:n` | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 192 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-01 17:00 | 3 | 49 | 0 | Atomaton Patrol: 47, Atomaton New Release: 2 |
| 2027-01-01 18:00 | 3 | 50 | 0 | Atomaton Patrol: 48, Atomaton New Release: 2 |
| 2027-01-01 19:00 | 6 | 442 | 87 | Atomaton Patrol: 67, Atomaton Entry: 147, Atomaton New Release: 2, Atomaton Runner: 226 |
| 2027-01-01 20:00 | 3 | 76 | 8 | Atomaton Patrol: 74, Atomaton New Release: 2 |
| 2027-01-01 21:00 | 9 | 130 | 10 | Atomaton Patrol: 72, Atomaton New Release: 6, Atomaton Validate PR: 23, Atomaton Check: 9, Atomaton Deploy Entry: 0, Atomaton Update: 20 |
| 2027-01-01 22:00 | 6 | 104 | 13 | Atomaton Validate PR: 39, Atomaton PR Closed: 14, Atomaton Manual Comment: 14, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Patrol: 35 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 17:00 | 4932 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 18:00 | 4984 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 19:00 | 4932 / 5000 | 4952 / 5000 | 25 / 30 | 9 / 10 | unknown | unknown |
| 2027-01-01 20:00 | 4985 / 5000 | 4998 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 21:00 | 4982 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | 4954 / 5000 | 4897 / 5000 |
| 2027-01-01 22:00 | 4907 / 5000 | 4972 / 5000 | 30 / 30 | 10 / 10 | 4925 / 5000 | 4880 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53188544614#1** |  |  | 39 | 10 | 10 | 2 |
| 53188544614 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53188544614 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 53188544614 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53188544614 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53188544614 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api graphql` | 2 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53188544614 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53188544614 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53188483263#1** |  |  | 126 | 28 | 19 | 19 |
| 53188483263 | Atomaton Runner / run | `api graphql` | 42 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 53188483263 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 53188483263 | Atomaton Runner / run | `issue view` | 6 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api rate_limit` | 3 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 53188483263 | Atomaton Runner / run | `pr view` | 2 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-208` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `api search/issues` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 53188483263 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **53189160324#1** |  |  | 100 | 23 | 17 | 9 |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 53189160324 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api rate_limit` | 7 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api search/issues` | 5 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-208` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `issue list` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 53189160324 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **53192347194#1** |  |  | 42 | 4 | 5 | 1 |
| 53192347194 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53192347194 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 53192347194 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53192347194 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53192347194 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api graphql` | 2 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53192347194 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53192347194 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53192347194 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53192860837#1** |  |  | 2 | 0 |  |  |
| 53192860837 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53192860837 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53195725621#1** |  |  | 32 | 4 | 8 | 1 |
| 53195725621 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53195725621 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53195725621 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53195725621 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53195725621 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api graphql` | 2 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53195725621 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53195725621 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53199445389#1** |  |  | 40 | 4 | 6 | 5 |
| 53199445389 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api graphql` | 2 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53199445389 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53199445389 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53199445389 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53199445389 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53199445389 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53199445389 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53199445389 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53199926886#1** |  |  | 2 | 0 |  |  |
| 53199926886 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53199926886 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53202929162#1** |  |  | 32 | 4 | 4 | 1 |
| 53202929162 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53202929162 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53202929162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53202929162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53202929162 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api graphql` | 2 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53202929162 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53202929162 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53205339483#1** |  |  | 4 | 0 |  |  |
| 53205339483 | Atomaton New Release / notify | `api rate_limit` | 1 |  |  |  |
| 53205339483 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53205339483 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 53205339483 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **53205419343#1** |  |  | 0 | 0 |  |  |
| **53205357154#1** |  |  | 20 | 1 |  |  |
| 53205357154 | Atomaton Update / update | `pr list` | 3 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53205357154 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 53205357154 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `api repos/:repo/statuses/e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 53205357154 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **53205428703#1** |  |  | 19 | 1 |  |  |
| 53205428703 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53205428703 | Atomaton Validate PR / machinery | `api repos/:repo/compare/45081406c217ae3690767327adbdd42e9837fca8...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 2 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/compare/45081406c217ae3690767327adbdd42e9837fca8...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53205428703 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53205576156#1** |  |  | 9 | 0 |  |  |
| 53205576156 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 53205576156 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **53205898098#1** |  |  | 43 | 7 |  |  |
| 53205898098 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / machinery | `api repos/:repo/compare/45081406c217ae3690767327adbdd42e9837fca8...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/statuses` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/compare/45081406c217ae3690767327adbdd42e9837fca8...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api rate_limit` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/statuses` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...e9e1cf7a1f564fa8d9498a82905d72112e8b762e` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53205898098 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **53206070300#1** |  |  | 1 | 0 |  |  |
| 53206070300 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **53206070450#1** |  |  | 14 | 1 |  |  |
| 53206070450 | Atomaton PR Closed / freeze-guard | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53206070450 | Atomaton PR Closed / freeze-guard | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e9e1cf7a1f564fa8d9498a82905d72112e8b762e/check-runs` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53206070450 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53206070450 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/pulls/:n` | 1 |  |  |  |
| 53206070450 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **53206090272#1** |  |  | 1 | 0 |  |  |
| 53206090272 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **53206291725#1** |  |  | 14 | 5 |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `api graphql` | 1 |  |  |  |
| 53206291725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **53206602372#1** |  |  | 35 | 0 | -72 | 2 |
| 53206602372 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53206602372 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 18 |  |  |  |
| 53206602372 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53206602372 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53206602372 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53206602372 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 53206602372 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |

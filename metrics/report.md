# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 324 | 10.2% | 63 | 551 | 8 | 8.4 |
| Last 30 days | 440 | 8.9% | 52 | 551 | 8 | 7.4 |
| Last year | 440 | 8.9% | 52 | 551 | 8 | 7.4 |
| All time | 440 | 8.9% | 52 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 401 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

83 sessions.

**Ran to an end without a report:** 22 of 77 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**86,851,242 tokens** over 143 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.8% of that prompt was served from cache**, over the 141 of 143 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 529,557 | 1,052,609 | 1,871,591 | 2,361,037 | 86,851,242 |
| messages per session | 94 | 146 | 202 | 202 | 7,498 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 42.2% |
| `reviewer` | 34 | 41% |
| `atomaton` | 12 | 14.5% |
| `architect` | 1 | 1.2% |
| `designer` | 1 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 625 | 20 | 12 | 3.2% |
| `read` | 619 | 15 | 0 | 2.4% |
| `grep` | 217 | 10 | 0 | 4.6% |
| `load_skill` | 135 | 0 | 0 | 0% |
| `check_merge_readiness` | 96 | 0 | 1 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `get_pr` | 85 | 0 | 1 | 0% |
| `commit_and_push` | 76 | 0 | 1 | 0% |
| `get_pr_diff` | 74 | 0 | 0 | 0% |
| `get_issue` | 59 | 2 | 0 | 3.4% |
| `get_job_log` | 56 | 0 | 0 | 0% |
| `fetch` | 46 | 1 | 0 | 2.2% |
| `write` | 41 | 0 | 0 | 0% |
| `list_workflow_runs` | 40 | 0 | 0 | 0% |
| `update_pr` | 40 | 1 | 0 | 2.5% |
| `get_workflow_run` | 35 | 1 | 1 | 2.9% |
| `create_pr` | 34 | 2 | 0 | 5.9% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `glob` | 30 | 0 | 0 | 0% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 25 | 0 | 0 | 0% |
| `merge_pr` | 21 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `create_sub_issue` | 19 | 2 | 0 | 10.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `list` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 319 | 51% |
| `edit` | 160 | 25.6% |
| `open` | 91 | 14.6% |
| `verify` | 30 | 4.8% |
| `search` | 25 | 4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 57 | 42.2% |
| `testing` | 42 | 31.1% |
| `object-design` | 24 | 17.8% |
| `screenshot` | 7 | 5.2% |
| `invariant-shape` | 5 | 3.7% |

## Last 30 days

142 sessions.

**Ran to an end without a report:** 31 of 133 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**100,465,414 tokens** over 191 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 189 of 191 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,626 | 1,007,533 | 1,871,591 | 2,361,037 | 100,465,414 |
| messages per session | 65 | 130 | 180 | 202 | 9,667 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 59 | 41.5% |
| `engineer` | 54 | 38% |
| `atomaton` | 20 | 14.1% |
| `designer` | 6 | 4.2% |
| `architect` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 981 | 42 | 25 | 4.3% |
| `read` | 721 | 25 | 0 | 3.5% |
| `grep` | 262 | 12 | 1 | 4.6% |
| `load_skill` | 150 | 0 | 1 | 0% |
| `check_merge_readiness` | 124 | 0 | 1 | 0% |
| `get_issue_comments` | 111 | 1 | 0 | 0.9% |
| `commit_and_push` | 98 | 0 | 2 | 0% |
| `get_pr` | 90 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `create_pr` | 73 | 15 | 0 | 20.5% |
| `get_issue` | 71 | 6 | 0 | 8.5% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 64 | 2 | 0 | 3.1% |
| `get_job_log` | 56 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `update_pr` | 40 | 1 | 0 | 2.5% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `get_workflow_run` | 35 | 1 | 1 | 2.9% |
| `edit` | 34 | 0 | 0 | 0% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 570 | 58.1% |
| `edit` | 232 | 23.6% |
| `open` | 110 | 11.2% |
| `verify` | 39 | 4% |
| `search` | 30 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 63 | 42% |
| `testing` | 42 | 28% |
| `object-design` | 24 | 16% |
| `screenshot` | 13 | 8.7% |
| `invariant-shape` | 6 | 4% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

142 sessions.

**Ran to an end without a report:** 31 of 133 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**100,465,414 tokens** over 191 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 189 of 191 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,626 | 1,007,533 | 1,871,591 | 2,361,037 | 100,465,414 |
| messages per session | 65 | 130 | 180 | 202 | 9,667 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 59 | 41.5% |
| `engineer` | 54 | 38% |
| `atomaton` | 20 | 14.1% |
| `designer` | 6 | 4.2% |
| `architect` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 981 | 42 | 25 | 4.3% |
| `read` | 721 | 25 | 0 | 3.5% |
| `grep` | 262 | 12 | 1 | 4.6% |
| `load_skill` | 150 | 0 | 1 | 0% |
| `check_merge_readiness` | 124 | 0 | 1 | 0% |
| `get_issue_comments` | 111 | 1 | 0 | 0.9% |
| `commit_and_push` | 98 | 0 | 2 | 0% |
| `get_pr` | 90 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `create_pr` | 73 | 15 | 0 | 20.5% |
| `get_issue` | 71 | 6 | 0 | 8.5% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 64 | 2 | 0 | 3.1% |
| `get_job_log` | 56 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `update_pr` | 40 | 1 | 0 | 2.5% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `get_workflow_run` | 35 | 1 | 1 | 2.9% |
| `edit` | 34 | 0 | 0 | 0% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 570 | 58.1% |
| `edit` | 232 | 23.6% |
| `open` | 110 | 11.2% |
| `verify` | 39 | 4% |
| `search` | 30 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 63 | 42% |
| `testing` | 42 | 28% |
| `object-design` | 24 | 16% |
| `screenshot` | 13 | 8.7% |
| `invariant-shape` | 6 | 4% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

143 sessions.

**Ran to an end without a report:** 31 of 133 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**100,465,414 tokens** over 191 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 189 of 191 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,626 | 1,007,533 | 1,871,591 | 2,361,037 | 100,465,414 |
| messages per session | 63 | 130 | 180 | 202 | 9,670 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 59 | 41.3% |
| `engineer` | 55 | 38.5% |
| `atomaton` | 20 | 14% |
| `designer` | 6 | 4.2% |
| `architect` | 3 | 2.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 981 | 42 | 25 | 4.3% |
| `read` | 721 | 25 | 0 | 3.5% |
| `grep` | 262 | 12 | 1 | 4.6% |
| `load_skill` | 150 | 0 | 1 | 0% |
| `check_merge_readiness` | 124 | 0 | 1 | 0% |
| `get_issue_comments` | 111 | 1 | 0 | 0.9% |
| `commit_and_push` | 98 | 0 | 2 | 0% |
| `get_pr` | 90 | 1 | 1 | 1.1% |
| `get_pr_diff` | 78 | 0 | 0 | 0% |
| `create_pr` | 73 | 15 | 0 | 20.5% |
| `get_issue` | 71 | 6 | 0 | 8.5% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 64 | 2 | 0 | 3.1% |
| `get_job_log` | 56 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `update_pr` | 40 | 1 | 0 | 2.5% |
| `request_close_issue` | 39 | 0 | 0 | 0% |
| `get_workflow_run` | 35 | 1 | 1 | 2.9% |
| `edit` | 34 | 0 | 0 | 0% |
| `glob` | 32 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 570 | 58.1% |
| `edit` | 232 | 23.6% |
| `open` | 110 | 11.2% |
| `verify` | 39 | 4% |
| `search` | 30 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 63 | 42% |
| `testing` | 42 | 28% |
| `object-design` | 24 | 16% |
| `screenshot` | 13 | 8.7% |
| `invariant-shape` | 6 | 4% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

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

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 643 |
| Atomaton Runner | `api graphql` | 175 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 106 |
| Atomaton Runner | `run list` | 65 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 63 |
| Atomaton Runner | `pr view` | 38 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 16 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Runner | `api rate_limit` | 8 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `pr list` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...ff6559347601b14cbcd1299d0b225561e71bc70d` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-80` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 466 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 385 |
| Atomaton Sub-Issue Closed | `api graphql` | 58 |
| Atomaton Sub-Issue Closed | `pr list` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Manual Comment** | (all) | 174 |
| Atomaton Manual Comment | `api graphql` | 71 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Manual Comment | `run list` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 13 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 133 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Validate PR | `api graphql` | 16 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 13 |
| Atomaton Validate PR | `pr view` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Validate PR | `workflow run` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 116 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 62 |
| Atomaton Patrol | `api graphql` | 11 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Check** | (all) | 20 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 1 |
| **Atomaton Entry** | (all) | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |

Total: 1559 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | 12 | 175 | 12 | Atomaton Patrol: 87, Atomaton Validate PR: 53, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 6, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Update: 15, Atomaton Manual Comment: 2 |
| 2026-12-24 13:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 16:00 | 29 | 1153 | 171 | Atomaton Patrol: 95, Atomaton Validate PR: 186, Atomaton PR Closed: 7, Atomaton Manual Comment: 172, Atomaton Check: 27, Atomaton Deploy: 2, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Update: 17, Atomaton Runner: 643 |
| 2026-12-24 17:00 | 5 | 534 | 345 | Atomaton Patrol: 60, Atomaton Sub-Issue Closed: 466, Atomaton Manual Comment: 2, Atomaton Entry: 6 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 13:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 14:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4734 / 5000 | 4882 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4684 / 5000 | 4880 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51626741980#1** |  |  | 25 | 5 |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 2 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51626741980 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51627071918#1** |  |  | 8 | 1 |  |  |
| 51627071918 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 2 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51627071918 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51627230385#1** |  |  | 7 | 0 |  |  |
| 51627230385 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51627230385 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51627230385 | Atomaton Check / signal-validation | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 1 |  |  |  |
| 51627230385 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51627230385 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51627230385 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51627230385 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51627480088#1** |  |  | 27 | 8 |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 2 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51627480088 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51626892432#1** |  |  | 143 | 31 | 46 | 17 |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51626892432 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51626892432 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 7 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 5 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/compare/main...ff6559347601b14cbcd1299d0b225561e71bc70d` | 3 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51626892432 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51626892432 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51626892432 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51626892432 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51627787453#1** |  |  | 8 | 1 |  |  |
| 51627787453 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 2 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51627787453 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51627911512#1** |  |  | 3 | 0 |  |  |
| 51627911512 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51627911512 | Atomaton Check / signal-validation | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 1 |  |  |  |
| 51627911512 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| **51628118495#1** |  |  | 8 | 1 |  |  |
| 51628118495 | Atomaton Validate PR / validate | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 2 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51628118495 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51628223925#1** |  |  | 3 | 0 |  |  |
| 51628223925 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51628223925 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51628223925 | Atomaton Check / signal-validation | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 1 |  |  |  |
| **51628283772#1** |  |  | 7 | 1 |  |  |
| 51628283772 | Atomaton Validate PR / validate | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 2 |  |  |  |
| 51628283772 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51628283772 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51628283772 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51628283772 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51628283772 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51628330926#1** |  |  | 42 | 10 |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 3 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51628330926 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51627575021#1** |  |  | 126 | 27 | 35 | 12 |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51627575021 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51627575021 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51627575021 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 3 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/compare/main...d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51627575021 | Atomaton Runner / run | `api repos/:repo/commits/ff6559347601b14cbcd1299d0b225561e71bc70d/check-runs` | 1 |  |  |  |
| 51627575021 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51628855358#1** |  |  | 1 | 0 |  |  |
| 51628855358 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51628498970#1** |  |  | 201 | 27 | 39 | 41 |
| 51628498970 | Atomaton Runner / run | `api graphql` | 69 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51628498970 | Atomaton Runner / run | `pr view` | 16 |  |  |  |
| 51628498970 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/commits/d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d/check-runs` | 7 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 7 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/compare/main...d0bfcdbf88c380c54fd0514aeda5b22ccd929b5d` | 4 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51628498970 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51628498970 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51628941858#1** |  |  | 173 | 20 | 32 | 33 |
| 51628941858 | Atomaton Runner / run | `api graphql` | 81 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51628941858 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51628941858 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51628941858 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51630810138#1** |  |  | 60 | 0 | 46 | 2 |
| 51630810138 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51630810138 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 44 |  |  |  |
| 51630810138 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51630810138 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51630810138 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51630810138 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51630810138 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51631635663#1** |  |  | 2 | 0 |  |  |
| 51631635663 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51631635663 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51631635231#1** |  |  | 466 | 345 |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 54 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 37 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 17 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 347 |  |  |  |
| 51631635231 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51632656129#1** |  |  | 3 | 0 |  |  |
| 51632656129 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51632656129 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51632956847#1** |  |  | 3 | 0 |  |  |
| 51632956847 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51632956847 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 319 | 11% | 48 | 551 | 7 | 7.3 |
| Last 30 days | 368 | 9.5% | 44 | 551 | 7 | 7.0 |
| Last year | 368 | 9.5% | 44 | 551 | 7 | 7.0 |
| All time | 368 | 9.5% | 44 | 551 | 7 | 7.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 333 |
| `failed` | 33 |
| `context_limit` | 2 |

## Last 7 days

101 sessions.

**Ran to an end without a report:** 24 of 92 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**86,071,705 tokens** over 156 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 154 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 1,583,748 | 1,871,591 | 86,071,705 |
| messages per session | 81 | 135 | 180 | 202 | 7,841 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 40 | 39.6% |
| `engineer` | 39 | 38.6% |
| `atomaton` | 14 | 13.9% |
| `designer` | 6 | 5.9% |
| `architect` | 2 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 813 | 24 | 16 | 3% |
| `read` | 640 | 25 | 0 | 3.9% |
| `grep` | 198 | 12 | 0 | 6.1% |
| `load_skill` | 140 | 0 | 0 | 0% |
| `get_issue_comments` | 97 | 0 | 0 | 0% |
| `check_merge_readiness` | 96 | 0 | 0 | 0% |
| `commit_and_push` | 82 | 0 | 1 | 0% |
| `get_pr` | 77 | 0 | 1 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `get_issue` | 60 | 3 | 0 | 5% |
| `write` | 59 | 0 | 0 | 0% |
| `create_pr` | 52 | 9 | 0 | 17.3% |
| `get_job_log` | 52 | 0 | 0 | 0% |
| `fetch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `list_workflow_runs` | 32 | 0 | 0 | 0% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `get_workflow_run` | 31 | 1 | 0 | 3.2% |
| `merge_base_into_branch` | 31 | 1 | 0 | 3.2% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `edit` | 28 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 22 | 2 | 0 | 9.1% |
| `list` | 21 | 1 | 0 | 4.8% |
| `get_check_runs` | 17 | 1 | 0 | 5.9% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `launch_sub_agent` | 12 | 2 | 0 | 16.7% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 494 | 60.8% |
| `edit` | 188 | 23.1% |
| `open` | 78 | 9.6% |
| `verify` | 32 | 3.9% |
| `search` | 21 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 59 | 42.1% |
| `testing` | 41 | 29.3% |
| `object-design` | 23 | 16.4% |
| `screenshot` | 12 | 8.6% |
| `invariant-shape` | 5 | 3.6% |

## Last 30 days

132 sessions.

**Ran to an end without a report:** 29 of 123 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 60 | 132 | 180 | 202 | 8,765 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 40.9% |
| `engineer` | 50 | 37.9% |
| `atomaton` | 19 | 14.4% |
| `designer` | 6 | 4.5% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 656 | 25 | 0 | 3.8% |
| `grep` | 225 | 12 | 1 | 5.3% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 80 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 71 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 52 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 33 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 1 | 0 | 3.2% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 553 | 59.6% |
| `edit` | 220 | 23.7% |
| `open` | 94 | 10.1% |
| `verify` | 38 | 4.1% |
| `search` | 23 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

132 sessions.

**Ran to an end without a report:** 29 of 123 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 60 | 132 | 180 | 202 | 8,765 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 40.9% |
| `engineer` | 50 | 37.9% |
| `atomaton` | 19 | 14.4% |
| `designer` | 6 | 4.5% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 656 | 25 | 0 | 3.8% |
| `grep` | 225 | 12 | 1 | 5.3% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 80 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 71 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 52 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 33 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 1 | 0 | 3.2% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 553 | 59.6% |
| `edit` | 220 | 23.7% |
| `open` | 94 | 10.1% |
| `verify` | 38 | 4.1% |
| `search` | 23 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

133 sessions.

**Ran to an end without a report:** 29 of 123 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 59 | 132 | 180 | 202 | 8,768 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 40.6% |
| `engineer` | 51 | 38.3% |
| `atomaton` | 19 | 14.3% |
| `designer` | 6 | 4.5% |
| `architect` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 656 | 25 | 0 | 3.8% |
| `grep` | 225 | 12 | 1 | 5.3% |
| `load_skill` | 145 | 0 | 1 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 80 | 1 | 1 | 1.3% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_pr_diff` | 71 | 0 | 0 | 0% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 52 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 33 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 1 | 0 | 3.2% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `glob` | 29 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 1 | 0 | 7.7% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_pr_reviews` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 1 | 0 | 33.3% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 553 | 59.6% |
| `edit` | 220 | 23.7% |
| `open` | 94 | 10.1% |
| `verify` | 38 | 4.1% |
| `search` | 23 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 60 | 41.4% |
| `testing` | 41 | 28.3% |
| `object-design` | 23 | 15.9% |
| `screenshot` | 13 | 9% |
| `invariant-shape` | 6 | 4.1% |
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
| **Atomaton Runner** | (all) | 1234 |
| Atomaton Runner | `api graphql` | 342 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 222 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 139 |
| Atomaton Runner | `run list` | 133 |
| Atomaton Runner | `pr view` | 64 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 32 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 28 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Runner | `workflow run` | 20 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 16 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 14 |
| Atomaton Runner | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 11 |
| Atomaton Runner | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...dd82dd3fbfe771d8c7c891117a2e96c31942300c` | 6 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...7b2c88eb491d4eab099a4c75f8342ccd6339b37e` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0f044099cafdc90882bef8e13f82749615062652` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7f5a7e0be80a6fb193b314506609b3c306914a80` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-129` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-129` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 354 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 62 |
| Atomaton Validate PR | `pr view` | 32 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api graphql` | 31 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 31 |
| Atomaton Validate PR | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Validate PR | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 14 |
| Atomaton Validate PR | `workflow run` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 3 |
| Atomaton Validate PR | `issue comment` | 2 |
| **Atomaton Manual Comment** | (all) | 230 |
| Atomaton Manual Comment | `api graphql` | 130 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 21 |
| Atomaton Manual Comment | `run list` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/branches/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Patrol** | (all) | 181 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 103 |
| Atomaton Patrol | `api graphql` | 20 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Check** | (all) | 50 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 8 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 4 |
| Atomaton Check | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7b2c88eb491d4eab099a4c75f8342ccd6339b37e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 16 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |

Total: 2068 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 23:00 | 25 | 1422 | 259 | Atomaton Patrol: 409, Atomaton Validate PR: 109, Atomaton PR Closed: 7, Atomaton Check: 15, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 17, Atomaton Runner: 840 |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 39 | 1796 | 313 | Atomaton Validate PR: 382, Atomaton Check: 54, Atomaton Manual Comment: 216, Atomaton Runner: 774, Atomaton Patrol: 368, Atomaton New Release: 2 |
| 2026-12-24 03:00 | 25 | 1509 | 231 | Atomaton Patrol: 283, Atomaton Validate PR: 118, Atomaton PR Closed: 7, Atomaton Deploy: 2, Atomaton Check: 10, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 202, Atomaton Runner: 865 |
| 2026-12-24 04:00 | 39 | 1203 | 207 | Atomaton Validate PR: 303, Atomaton Check: 49, Atomaton Patrol: 181, Atomaton Manual Comment: 28, Atomaton Sub-Issue Closed: 16, Atomaton Runner: 624, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51507235594#1** |  |  | 8 | 1 |  |  |
| 51507235594 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51507235594 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51507364169#1** |  |  | 7 | 0 |  |  |
| 51507364169 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51507364169 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51507364169 | Atomaton Check / signal-validation | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 1 |  |  |  |
| 51507364169 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51507364169 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51507364169 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51507364169 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51507529500#1** |  |  | 28 | 7 |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 3 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51507529500 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51507122095#1** |  |  | 124 | 29 | 29 | 10 |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51507122095 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51507122095 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 4 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51507122095 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/compare/main...dd82dd3fbfe771d8c7c891117a2e96c31942300c` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51507122095 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51507122095 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51507122095 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51507585501#1** |  |  | 29 | 5 |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51507585501 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51507741678#1** |  |  | 8 | 1 |  |  |
| 51507741678 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51507741678 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51507845639#1** |  |  | 7 | 0 |  |  |
| 51507845639 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51507845639 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51507845639 | Atomaton Check / signal-validation | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 1 |  |  |  |
| 51507845639 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51507845639 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51507845639 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51507845639 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51508009251#1** |  |  | 8 | 1 |  |  |
| 51508009251 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51508009251 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51507583122#1** |  |  | 119 | 27 | 34 | 18 |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51507583122 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51507583122 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 4 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51507583122 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/compare/main...dd82dd3fbfe771d8c7c891117a2e96c31942300c` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51507583122 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51507583122 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51508079465#1** |  |  | 21 | 6 |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51508079465 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51508134145#1** |  |  | 8 | 0 |  |  |
| 51508134145 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51508134145 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51508134145 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51508201747#1** |  |  | 7 | 1 |  |  |
| 51508201747 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51508201747 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508201747 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508201747 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508201747 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508201747 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51508418172#1** |  |  | 21 | 6 |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 2 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51508418172 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51509162253#1** |  |  | 8 | 1 |  |  |
| 51509162253 | Atomaton Validate PR / validate | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 2 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51509162253 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51509257672#1** |  |  | 3 | 0 |  |  |
| 51509257672 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51509257672 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51509257672 | Atomaton Check / signal-validation | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 1 |  |  |  |
| **51509310063#1** |  |  | 14 | 2 |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 3 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51509310063 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51508058431#1** |  |  | 130 | 23 | 47 | 15 |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 51508058431 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51508058431 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 3 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51508058431 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/compare/main...7f5a7e0be80a6fb193b314506609b3c306914a80` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 1 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51508058431 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51508058431 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51508058431 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51510042121#1** |  |  | 72 | 0 | 70 | 1 |
| 51510042121 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 51510042121 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 64 |  |  |  |
| 51510042121 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51510042121 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51510042121 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51510436623#1** |  |  | 13 | 1 |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51510436623 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51510550501#1** |  |  | 18 | 6 |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 2 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51510550501 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |

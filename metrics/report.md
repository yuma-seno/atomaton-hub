# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 330 | 10.6% | 52 | 551 | 7 | 7.4 |
| Last 30 days | 379 | 9.2% | 45 | 551 | 7 | 7.1 |
| Last year | 379 | 9.2% | 45 | 551 | 7 | 7.1 |
| All time | 379 | 9.2% | 45 | 551 | 7 | 7.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 344 |
| `failed` | 33 |
| `context_limit` | 2 |

## Last 7 days

103 sessions.

**Ran to an end without a report:** 24 of 94 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**86,071,705 tokens** over 156 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 154 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 466,361 | 1,056,928 | 1,583,748 | 1,871,591 | 86,071,705 |
| messages per session | 81 | 135 | 180 | 202 | 8,007 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 42 | 40.8% |
| `engineer` | 39 | 37.9% |
| `atomaton` | 14 | 13.6% |
| `designer` | 6 | 5.8% |
| `architect` | 2 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 813 | 24 | 16 | 3% |
| `read` | 666 | 25 | 0 | 3.8% |
| `grep` | 207 | 12 | 0 | 5.8% |
| `load_skill` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 99 | 0 | 0 | 0% |
| `get_issue_comments` | 97 | 0 | 0 | 0% |
| `commit_and_push` | 82 | 0 | 1 | 0% |
| `get_pr` | 79 | 0 | 1 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `get_issue` | 60 | 3 | 0 | 5% |
| `write` | 59 | 0 | 0 | 0% |
| `get_job_log` | 53 | 0 | 0 | 0% |
| `create_pr` | 52 | 9 | 0 | 17.3% |
| `fetch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `list_workflow_runs` | 33 | 0 | 0 | 0% |
| `get_workflow_run` | 32 | 1 | 0 | 3.1% |
| `get_branch` | 31 | 2 | 0 | 6.5% |
| `merge_base_into_branch` | 31 | 1 | 0 | 3.2% |
| `glob` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `edit` | 28 | 0 | 0 | 0% |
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
| `japanese` | 59 | 41.8% |
| `testing` | 41 | 29.1% |
| `object-design` | 24 | 17% |
| `screenshot` | 12 | 8.5% |
| `invariant-shape` | 5 | 3.5% |

## Last 30 days

134 sessions.

**Ran to an end without a report:** 29 of 125 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 60 | 132 | 180 | 202 | 8,931 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 41.8% |
| `engineer` | 50 | 37.3% |
| `atomaton` | 19 | 14.2% |
| `designer` | 6 | 4.5% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 682 | 25 | 0 | 3.7% |
| `grep` | 234 | 12 | 1 | 5.1% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 82 | 1 | 1 | 1.2% |
| `get_pr_diff` | 73 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 53 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 32 | 1 | 0 | 3.1% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## Last year

134 sessions.

**Ran to an end without a report:** 29 of 125 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 60 | 132 | 180 | 202 | 8,931 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 41.8% |
| `engineer` | 50 | 37.3% |
| `atomaton` | 19 | 14.2% |
| `designer` | 6 | 4.5% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 682 | 25 | 0 | 3.7% |
| `grep` | 234 | 12 | 1 | 5.1% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 82 | 1 | 1 | 1.2% |
| `get_pr_diff` | 73 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 53 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 32 | 1 | 0 | 3.1% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
| `invariant-shape` | 6 | 4.1% |
| `pipeline-setup` | 1 | 0.7% |
| `visual-design` | 1 | 0.7% |

## All time

135 sessions.

**Ran to an end without a report:** 29 of 125 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**90,210,089 tokens** over 179 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 177 of 179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 425,298 | 1,044,285 | 1,583,748 | 1,871,591 | 90,210,089 |
| messages per session | 59 | 132 | 180 | 202 | 8,934 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 56 | 41.5% |
| `engineer` | 51 | 37.8% |
| `atomaton` | 19 | 14.1% |
| `designer` | 6 | 4.4% |
| `architect` | 3 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 928 | 38 | 24 | 4.1% |
| `read` | 682 | 25 | 0 | 3.7% |
| `grep` | 234 | 12 | 1 | 5.1% |
| `load_skill` | 146 | 0 | 1 | 0% |
| `check_merge_readiness` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 1 | 0 | 0.9% |
| `commit_and_push` | 95 | 0 | 2 | 0% |
| `get_pr` | 82 | 1 | 1 | 1.2% |
| `get_pr_diff` | 73 | 0 | 0 | 0% |
| `create_pr` | 72 | 15 | 0 | 20.8% |
| `get_issue` | 67 | 6 | 0 | 9% |
| `write` | 65 | 0 | 0 | 0% |
| `fetch` | 56 | 2 | 0 | 3.6% |
| `get_job_log` | 53 | 0 | 0 | 0% |
| `get_branch` | 44 | 2 | 0 | 4.5% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `request_close_issue` | 38 | 0 | 0 | 0% |
| `update_pr` | 38 | 1 | 0 | 2.6% |
| `edit` | 34 | 0 | 0 | 0% |
| `list_workflow_runs` | 34 | 0 | 0 | 0% |
| `get_workflow_run` | 32 | 1 | 0 | 3.1% |
| `glob` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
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
| `japanese` | 60 | 41.1% |
| `testing` | 41 | 28.1% |
| `object-design` | 24 | 16.4% |
| `screenshot` | 13 | 8.9% |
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
| **Atomaton Runner** | (all) | 624 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 132 |
| Atomaton Runner | `run list` | 80 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 79 |
| Atomaton Runner | `api graphql` | 66 |
| Atomaton Runner | `pr view` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `workflow run` | 16 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 12 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 10 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...dd82dd3fbfe771d8c7c891117a2e96c31942300c` | 6 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0f044099cafdc90882bef8e13f82749615062652` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7f5a7e0be80a6fb193b314506609b3c306914a80` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Validate PR** | (all) | 289 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 56 |
| Atomaton Validate PR | `pr view` | 28 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 25 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 22 |
| Atomaton Validate PR | `api graphql` | 18 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `workflow run` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 8 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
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
| **Atomaton Manual Comment** | (all) | 42 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 5 |
| Atomaton Manual Comment | `api graphql` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-118` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Check** | (all) | 35 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 6 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Check | `api repos/:repo/commits/dd82dd3fbfe771d8c7c891117a2e96c31942300c/check-runs` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `pr view` | 4 |
| Atomaton Check | `run list` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0f044099cafdc90882bef8e13f82749615062652/check-runs` | 1 |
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

Total: 1189 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 00:00 | 47 | 2790 | 460 | Atomaton Validate PR: 304, Atomaton Manual Comment: 280, Atomaton Runner: 1820, Atomaton Check: 45, Atomaton Patrol: 314, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 01:00 | 11 | 665 | 118 | Atomaton Validate PR: 39, Atomaton Runner: 330, Atomaton Check: 1, Atomaton Patrol: 211, Atomaton New Release: 2, Atomaton PR Closed: 71, Atomaton Manual Comment: 9, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-24 02:00 | 39 | 1796 | 313 | Atomaton Validate PR: 382, Atomaton Check: 54, Atomaton Manual Comment: 216, Atomaton Runner: 774, Atomaton Patrol: 368, Atomaton New Release: 2 |
| 2026-12-24 03:00 | 25 | 1509 | 231 | Atomaton Patrol: 283, Atomaton Validate PR: 118, Atomaton PR Closed: 7, Atomaton Deploy: 2, Atomaton Check: 10, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Manual Comment: 202, Atomaton Runner: 865 |
| 2026-12-24 04:00 | 39 | 1203 | 207 | Atomaton Validate PR: 303, Atomaton Check: 49, Atomaton Patrol: 181, Atomaton Manual Comment: 28, Atomaton Sub-Issue Closed: 16, Atomaton Runner: 624, Atomaton New Release: 2 |
| 2026-12-24 05:00 | 2 | 32 | 7 | Atomaton Manual Comment: 14, Atomaton Validate PR: 18 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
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
| **51513946975#1** |  |  | 14 | 1 |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51513946975 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51514037354#1** |  |  | 18 | 6 |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api repos/:repo/commits/7f5a7e0be80a6fb193b314506609b3c306914a80/check-runs` | 2 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51514037354 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |

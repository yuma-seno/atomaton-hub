# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 214 | 12.6% | 37 | 442 | 7 | 6.3 |
| Last 30 days | 241 | 11.2% | 37 | 442 | 7 | 6.3 |
| Last year | 241 | 11.2% | 37 | 442 | 7 | 6.3 |
| All time | 241 | 11.2% | 37 | 442 | 7 | 6.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 214 |
| `failed` | 27 |

## Last 7 days

88 sessions.

**Ran to an end without a report:** 17 of 80 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**47,126,416 tokens** over 95 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 94 of 95 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 376,153 | 1,100,488 | 1,871,591 | 1,871,591 | 47,126,416 |
| messages per session | 41 | 142 | 202 | 202 | 5,382 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 35 | 39.8% |
| `engineer` | 30 | 34.1% |
| `atomaton` | 15 | 17% |
| `designer` | 6 | 6.8% |
| `architect` | 2 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 679 | 29 | 15 | 4.3% |
| `read` | 422 | 23 | 0 | 5.5% |
| `grep` | 118 | 7 | 1 | 5.9% |
| `load_skill` | 80 | 0 | 0 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `get_issue_comments` | 56 | 0 | 0 | 0% |
| `commit_and_push` | 55 | 0 | 1 | 0% |
| `get_issue` | 47 | 5 | 0 | 10.6% |
| `create_pr` | 46 | 9 | 0 | 19.6% |
| `get_pr` | 37 | 0 | 1 | 0% |
| `fetch` | 35 | 2 | 0 | 5.7% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `write` | 32 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
| `edit` | 18 | 0 | 0 | 0% |
| `get_branch` | 18 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 3 | 0 | 17.6% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 3 | 1 | 30% |
| `glob` | 9 | 0 | 0 | 0% |
| `list_prs` | 9 | 0 | 0 | 0% |
| `search_issues` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 425 | 62.6% |
| `edit` | 173 | 25.5% |
| `open` | 45 | 6.6% |
| `search` | 18 | 2.7% |
| `verify` | 18 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 35 | 43.8% |
| `testing` | 20 | 25% |
| `screenshot` | 13 | 16.3% |
| `object-design` | 10 | 12.5% |
| `invariant-shape` | 2 | 2.5% |

## Last 30 days

101 sessions.

**Ran to an end without a report:** 18 of 93 sessions whose last run the core recorded as `completed` — 19.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**49,313,420 tokens** over 106 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 105 of 106 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 49,313,420 |
| messages per session | 39 | 133 | 180 | 202 | 5,798 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 40 | 39.6% |
| `engineer` | 36 | 35.6% |
| `atomaton` | 16 | 15.8% |
| `designer` | 6 | 5.9% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 745 | 35 | 21 | 4.7% |
| `read` | 424 | 23 | 0 | 5.4% |
| `grep` | 123 | 7 | 1 | 5.7% |
| `load_skill` | 84 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 63 | 1 | 0 | 1.6% |
| `commit_and_push` | 60 | 0 | 2 | 0% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 49 | 5 | 0 | 10.2% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_pr` | 38 | 1 | 1 | 2.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `get_branch` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 460 | 61.7% |
| `edit` | 190 | 25.5% |
| `open` | 54 | 7.2% |
| `verify` | 23 | 3.1% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 36 | 42.9% |
| `testing` | 20 | 23.8% |
| `screenshot` | 13 | 15.5% |
| `object-design` | 10 | 11.9% |
| `invariant-shape` | 3 | 3.6% |
| `pipeline-setup` | 1 | 1.2% |
| `visual-design` | 1 | 1.2% |

## Last year

101 sessions.

**Ran to an end without a report:** 18 of 93 sessions whose last run the core recorded as `completed` — 19.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**49,313,420 tokens** over 106 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 105 of 106 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 49,313,420 |
| messages per session | 39 | 133 | 180 | 202 | 5,798 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 40 | 39.6% |
| `engineer` | 36 | 35.6% |
| `atomaton` | 16 | 15.8% |
| `designer` | 6 | 5.9% |
| `architect` | 3 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 745 | 35 | 21 | 4.7% |
| `read` | 424 | 23 | 0 | 5.4% |
| `grep` | 123 | 7 | 1 | 5.7% |
| `load_skill` | 84 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 63 | 1 | 0 | 1.6% |
| `commit_and_push` | 60 | 0 | 2 | 0% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 49 | 5 | 0 | 10.2% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_pr` | 38 | 1 | 1 | 2.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `get_branch` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 460 | 61.7% |
| `edit` | 190 | 25.5% |
| `open` | 54 | 7.2% |
| `verify` | 23 | 3.1% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 36 | 42.9% |
| `testing` | 20 | 23.8% |
| `screenshot` | 13 | 15.5% |
| `object-design` | 10 | 11.9% |
| `invariant-shape` | 3 | 3.6% |
| `pipeline-setup` | 1 | 1.2% |
| `visual-design` | 1 | 1.2% |

## All time

102 sessions.

**Ran to an end without a report:** 18 of 93 sessions whose last run the core recorded as `completed` — 19.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**49,313,420 tokens** over 106 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 105 of 106 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 49,313,420 |
| messages per session | 39 | 133 | 180 | 202 | 5,801 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 40 | 39.2% |
| `engineer` | 37 | 36.3% |
| `atomaton` | 16 | 15.7% |
| `designer` | 6 | 5.9% |
| `architect` | 3 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 745 | 35 | 21 | 4.7% |
| `read` | 424 | 23 | 0 | 5.4% |
| `grep` | 123 | 7 | 1 | 5.7% |
| `load_skill` | 84 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 63 | 1 | 0 | 1.6% |
| `commit_and_push` | 60 | 0 | 2 | 0% |
| `create_pr` | 56 | 13 | 0 | 23.2% |
| `get_issue` | 49 | 5 | 0 | 10.2% |
| `fetch` | 47 | 2 | 0 | 4.3% |
| `get_pr` | 38 | 1 | 1 | 2.6% |
| `write` | 36 | 0 | 0 | 0% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 29 | 0 | 0 | 0% |
| `get_branch` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `create_sub_issue` | 21 | 3 | 0 | 14.3% |
| `edit` | 20 | 0 | 0 | 0% |
| `list` | 17 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 460 | 61.7% |
| `edit` | 190 | 25.5% |
| `open` | 54 | 7.2% |
| `verify` | 23 | 3.1% |
| `search` | 18 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 36 | 42.9% |
| `testing` | 20 | 23.8% |
| `screenshot` | 13 | 15.5% |
| `object-design` | 10 | 11.9% |
| `invariant-shape` | 3 | 3.6% |
| `pipeline-setup` | 1 | 1.2% |
| `visual-design` | 1 | 1.2% |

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
| **Atomaton Runner** | (all) | 762 |
| Atomaton Runner | `api graphql` | 217 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 128 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 106 |
| Atomaton Runner | `run list` | 65 |
| Atomaton Runner | `pr view` | 45 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 19 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 15 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `api repos/:repo/pulls` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Runner | `api repos/:repo/merges` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...14ec349eea319c8bab58caf2180e0e49c1a5ab4e` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 4 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...ae307b0baad597fcf083e63505694c9a05d3e867` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 150 |
| Atomaton Patrol | `api graphql` | 39 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 37 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 34 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 110 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 21 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Run Watch** | (all) | 50 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Run Watch | `api graphql` | 4 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| **Atomaton Manual Comment** | (all) | 15 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1092 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 12 | 619 | Atomaton Runner: 375, Atomaton Patrol: 150, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51359806700#1** |  |  | 16 |  |
| 51359806700 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51359806700 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51359884939#1** |  |  | 29 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51359884939 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |
| 51359884939 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51359884939 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51359953710#1** |  |  | 25 | 6 |
| 51359953710 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51359953710 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51359953710 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51359953710 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51360609595#1** |  |  | 128 | 47 |
| 51360609595 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51360609595 | Atomaton Runner / run | `pr view` | 12 |  |
| 51360609595 | Atomaton Runner / run | `run list` | 12 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/commits/ae307b0baad597fcf083e63505694c9a05d3e867/check-runs` | 6 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |  |
| 51360609595 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...ae307b0baad597fcf083e63505694c9a05d3e867` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51360609595 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51360609595 | Atomaton Runner / run | `label create` | 1 |  |
| 51360609595 | Atomaton Runner / run | `pr list` | 1 |  |
| **51361204749#1** |  |  | 104 | 49 |
| 51361204749 | Atomaton Runner / run | `api graphql` | 40 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51361204749 | Atomaton Runner / run | `run list` | 8 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |
| 51361204749 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-88` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51361204749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51361204749 | Atomaton Runner / run | `label create` | 1 |  |
| 51361204749 | Atomaton Runner / run | `pr list` | 1 |  |
| **51362246314#1** |  |  | 30 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51362246314 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51362246314 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51362246314 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51362246314 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51362370401#1** |  |  | 1 |  |
| 51362370401 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51361816470#1** |  |  | 155 | 31 |
| 51361816470 | Atomaton Runner / run | `api graphql` | 81 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51361816470 | Atomaton Runner / run | `run list` | 8 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51361816470 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51361816470 | Atomaton Runner / run | `label create` | 2 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51361816470 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51361816470 | Atomaton Runner / run | `pr list` | 1 |  |
| **51362672414#1** |  |  | 130 | 41 |
| 51362672414 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51362672414 | Atomaton Runner / run | `run list` | 12 |  |
| 51362672414 | Atomaton Runner / run | `pr view` | 11 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 5 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51362672414 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...14ec349eea319c8bab58caf2180e0e49c1a5ab4e` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51362672414 | Atomaton Runner / run | `label create` | 2 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51362672414 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51362672414 | Atomaton Runner / run | `pr list` | 1 |  |
| 51362672414 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51363971176#1** |  |  | 131 | 69 |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 22 |  |
| 51363971176 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51363971176 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 37 |  |
| 51363971176 | Atomaton Patrol / patrol | `api graphql` | 35 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51363971176 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51363971176 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51363971176 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51363971176 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51363971176 | Atomaton Patrol / patrol | `label create` | 1 |  |
| 51363971176 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51363971176 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51363811565#1** |  |  | 127 | -347 |
| 51363811565 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |
| 51363811565 | Atomaton Runner / run | `run list` | 12 |  |
| 51363811565 | Atomaton Runner / run | `pr view` | 11 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 5 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51363811565 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...14ec349eea319c8bab58caf2180e0e49c1a5ab4e` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51363811565 | Atomaton Runner / run | `label create` | 2 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51363811565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51363811565 | Atomaton Runner / run | `pr list` | 1 |  |
| 51363811565 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51364869061#1** |  |  | 2 |  |
| 51364869061 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51364869061 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51365149349#1** |  |  | 0 |  |
| **51365305547#1** |  |  | 1 |  |
| 51365305547 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51364452490#1** |  |  | 118 | 47 |
| 51364452490 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51364452490 | Atomaton Runner / run | `run list` | 13 |  |
| 51364452490 | Atomaton Runner / run | `pr view` | 11 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 4 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51364452490 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51364452490 | Atomaton Runner / run | `label create` | 2 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/commits/14ec349eea319c8bab58caf2180e0e49c1a5ab4e/check-runs` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51364452490 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51364452490 | Atomaton Runner / run | `pr list` | 1 |  |
| 51364452490 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51365488901#1** |  |  | 30 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51365488901 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51365488901 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51365488901 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 2 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51365488901 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51365488901 | Atomaton Validate PR / validate | `label create` | 1 |  |
| **51370157127#1** |  |  | 19 | 14 |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |
| 51370157127 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51370157127 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51371970831#1** |  |  | 15 |  |
| 51371970831 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51371970831 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51371970831 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51371970831 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51371970831 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51371970831 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51371970831 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51371970831 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51372112804#1** |  |  | 25 | 6 |
| 51372112804 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51372112804 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51372112804 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51372112804 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51372112804 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51372112804 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51372043609#1** |  |  | 21 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51372043609 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51372043609 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `workflow run` | 1 |  |

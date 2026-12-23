# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 227 | 14.1% | 40 | 442 | 7 | 6.5 |
| Last 30 days | 267 | 12% | 40 | 442 | 7 | 6.4 |
| Last year | 267 | 12% | 40 | 442 | 7 | 6.4 |
| All time | 267 | 12% | 40 | 442 | 7 | 6.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 235 |
| `failed` | 32 |

## Last 7 days

91 sessions.

**Ran to an end without a report:** 18 of 81 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**49,988,624 tokens** over 100 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88% of that prompt was served from cache**, over the 99 of 100 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,909 | 1,100,488 | 1,871,591 | 1,871,591 | 49,988,624 |
| messages per session | 52 | 135 | 202 | 202 | 5,636 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 36 | 39.6% |
| `engineer` | 34 | 37.4% |
| `atomaton` | 13 | 14.3% |
| `designer` | 6 | 6.6% |
| `architect` | 2 | 2.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 703 | 25 | 16 | 3.6% |
| `read` | 445 | 23 | 0 | 5.2% |
| `grep` | 109 | 7 | 0 | 6.4% |
| `load_skill` | 104 | 0 | 0 | 0% |
| `check_merge_readiness` | 65 | 0 | 0 | 0% |
| `commit_and_push` | 60 | 0 | 1 | 0% |
| `get_issue_comments` | 60 | 0 | 0 | 0% |
| `get_issue` | 53 | 2 | 0 | 3.8% |
| `create_pr` | 44 | 8 | 0 | 18.2% |
| `write` | 44 | 0 | 0 | 0% |
| `get_pr` | 43 | 0 | 1 | 0% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `fetch` | 33 | 2 | 0 | 6.1% |
| `get_job_log` | 30 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 0 | 0 | 0% |
| `list` | 19 | 0 | 0 | 0% |
| `edit` | 18 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 1 | 0 | 6.3% |
| `get_workflow_run` | 15 | 0 | 0 | 0% |
| `glob` | 14 | 0 | 0 | 0% |
| `list_workflow_runs` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `list_prs` | 9 | 0 | 0 | 0% |
| `get_check_runs` | 8 | 1 | 0 | 12.5% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `delegate` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 433 | 61.6% |
| `edit` | 171 | 24.3% |
| `open` | 60 | 8.5% |
| `verify` | 22 | 3.1% |
| `search` | 17 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 44 | 42.3% |
| `testing` | 30 | 28.8% |
| `object-design` | 15 | 14.4% |
| `screenshot` | 12 | 11.5% |
| `invariant-shape` | 3 | 2.9% |

## Last 30 days

114 sessions.

**Ran to an end without a report:** 23 of 104 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**53,248,653 tokens** over 116 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88% of that prompt was served from cache**, over the 115 of 116 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 53,248,653 |
| messages per session | 41 | 132 | 180 | 202 | 6,448 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40.4% |
| `engineer` | 42 | 36.8% |
| `atomaton` | 17 | 14.9% |
| `designer` | 6 | 5.3% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 805 | 37 | 24 | 4.6% |
| `read` | 461 | 23 | 0 | 5% |
| `grep` | 132 | 7 | 1 | 5.3% |
| `load_skill` | 109 | 0 | 1 | 0% |
| `check_merge_readiness` | 76 | 0 | 0 | 0% |
| `commit_and_push` | 70 | 0 | 2 | 0% |
| `get_issue_comments` | 69 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 50 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 45 | 1 | 1 | 2.2% |
| `get_pr_diff` | 41 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `get_job_log` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 8 | 0 | 33.3% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `get_workflow_run` | 15 | 0 | 0 | 0% |
| `glob` | 15 | 0 | 0 | 0% |
| `list_workflow_runs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 484 | 60.1% |
| `edit` | 198 | 24.6% |
| `open` | 76 | 9.4% |
| `verify` | 28 | 3.5% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 45 | 41.3% |
| `testing` | 30 | 27.5% |
| `object-design` | 15 | 13.8% |
| `screenshot` | 13 | 11.9% |
| `invariant-shape` | 4 | 3.7% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## Last year

114 sessions.

**Ran to an end without a report:** 23 of 104 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**53,248,653 tokens** over 116 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88% of that prompt was served from cache**, over the 115 of 116 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 53,248,653 |
| messages per session | 41 | 132 | 180 | 202 | 6,448 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40.4% |
| `engineer` | 42 | 36.8% |
| `atomaton` | 17 | 14.9% |
| `designer` | 6 | 5.3% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 805 | 37 | 24 | 4.6% |
| `read` | 461 | 23 | 0 | 5% |
| `grep` | 132 | 7 | 1 | 5.3% |
| `load_skill` | 109 | 0 | 1 | 0% |
| `check_merge_readiness` | 76 | 0 | 0 | 0% |
| `commit_and_push` | 70 | 0 | 2 | 0% |
| `get_issue_comments` | 69 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 50 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 45 | 1 | 1 | 2.2% |
| `get_pr_diff` | 41 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `get_job_log` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 8 | 0 | 33.3% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `get_workflow_run` | 15 | 0 | 0 | 0% |
| `glob` | 15 | 0 | 0 | 0% |
| `list_workflow_runs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 484 | 60.1% |
| `edit` | 198 | 24.6% |
| `open` | 76 | 9.4% |
| `verify` | 28 | 3.5% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 45 | 41.3% |
| `testing` | 30 | 27.5% |
| `object-design` | 15 | 13.8% |
| `screenshot` | 13 | 11.9% |
| `invariant-shape` | 4 | 3.7% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## All time

115 sessions.

**Ran to an end without a report:** 23 of 104 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**53,248,653 tokens** over 116 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88% of that prompt was served from cache**, over the 115 of 116 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,052,609 | 1,495,836 | 1,871,591 | 53,248,653 |
| messages per session | 40 | 132 | 180 | 202 | 6,451 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 46 | 40% |
| `engineer` | 43 | 37.4% |
| `atomaton` | 17 | 14.8% |
| `designer` | 6 | 5.2% |
| `architect` | 3 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 805 | 37 | 24 | 4.6% |
| `read` | 461 | 23 | 0 | 5% |
| `grep` | 132 | 7 | 1 | 5.3% |
| `load_skill` | 109 | 0 | 1 | 0% |
| `check_merge_readiness` | 76 | 0 | 0 | 0% |
| `commit_and_push` | 70 | 0 | 2 | 0% |
| `get_issue_comments` | 69 | 1 | 0 | 1.4% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `write` | 50 | 0 | 0 | 0% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `get_pr` | 45 | 1 | 1 | 2.2% |
| `get_pr_diff` | 41 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `request_close_issue` | 31 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `get_job_log` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 8 | 0 | 33.3% |
| `list` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `get_workflow_run` | 15 | 0 | 0 | 0% |
| `glob` | 15 | 0 | 0 | 0% |
| `list_workflow_runs` | 14 | 0 | 0 | 0% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_check_runs` | 10 | 1 | 0 | 10% |
| `mark_ready_for_review` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `get_pr_reviews` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 484 | 60.1% |
| `edit` | 198 | 24.6% |
| `open` | 76 | 9.4% |
| `verify` | 28 | 3.5% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 45 | 41.3% |
| `testing` | 30 | 27.5% |
| `object-design` | 15 | 13.8% |
| `screenshot` | 13 | 11.9% |
| `invariant-shape` | 4 | 3.7% |
| `pipeline-setup` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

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
| **Atomaton Runner** | (all) | 733 |
| Atomaton Runner | `api graphql` | 159 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 117 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 110 |
| Atomaton Runner | `run list` | 72 |
| Atomaton Runner | `pr view` | 56 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 16 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-105` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/pulls` | 9 |
| Atomaton Runner | `api repos/:repo/merges` | 8 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 7 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...35ecf6437ef454f6954fd6f176e05f922abab8b6` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-105...5a8c03f6594113cb6f15d8db72fe72e1005434f7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-104` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 247 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Patrol | `api graphql` | 71 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 27 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...2212cec4153ec8481173b96706e90fb22fcfeda5` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| **Atomaton Validate PR** | (all) | 218 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 77 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 29 |
| Atomaton Validate PR | `api graphql` | 21 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-105` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 99 |
| Atomaton Run Watch | `run list` | 32 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Run Watch | `api graphql` | 8 |
| Atomaton Run Watch | `api rate_limit` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `pr view` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| **Atomaton Manual Comment** | (all) | 62 |
| Atomaton Manual Comment | `run list` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Manual Comment | `pr view` | 4 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| **Atomaton Check** | (all) | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1363 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 35 | 3524 | Atomaton Manual Comment: 186, Atomaton Run Watch: 158, Atomaton Check: 57, Atomaton Patrol: 420, Atomaton Validate PR: 1159, Atomaton Runner: 1542, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 4 | 587 | Atomaton Runner: 127, Atomaton Patrol: 458, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 27 | 1363 | Atomaton Patrol: 247, Atomaton Manual Comment: 62, Atomaton Validate PR: 218, Atomaton Run Watch: 99, Atomaton Check: 2, Atomaton Runner: 733, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51405650040#1** |  |  | 1 |  |
| 51405650040 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51405073074#1** |  |  | 120 | 43 |
| 51405073074 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51405073074 | Atomaton Runner / run | `run list` | 14 |  |
| 51405073074 | Atomaton Runner / run | `pr view` | 11 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 5 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 4 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51405073074 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...35ecf6437ef454f6954fd6f176e05f922abab8b6` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51405073074 | Atomaton Runner / run | `label create` | 2 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/commits/2212cec4153ec8481173b96706e90fb22fcfeda5/check-runs` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51405073074 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51405073074 | Atomaton Runner / run | `pr list` | 1 |  |
| 51405073074 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51405718970#1** |  |  | 24 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51405718970 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |
| 51405718970 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51405718970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51406151524#1** |  |  | 15 |  |
| 51406151524 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51406151524 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51406297240#1** |  |  | 37 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51406297240 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51406297240 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51406297240 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51406297240 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51406297240 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51406297240 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51406450568#1** |  |  | 1 |  |
| 51406450568 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51406367407#1** |  |  | 25 | 14 |
| 51406367407 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51406367407 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51406367407 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51406367407 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51406367407 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51406367407 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51406010642#1** |  |  | 117 | 65 |
| 51406010642 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51406010642 | Atomaton Runner / run | `pr view` | 12 |  |
| 51406010642 | Atomaton Runner / run | `run list` | 12 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/commits/35ecf6437ef454f6954fd6f176e05f922abab8b6/check-runs` | 6 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 6 |  |
| 51406010642 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...35ecf6437ef454f6954fd6f176e05f922abab8b6` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51406010642 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51406010642 | Atomaton Runner / run | `label create` | 1 |  |
| 51406010642 | Atomaton Runner / run | `pr list` | 1 |  |
| **51406424914#1** |  |  | 93 | 68 |
| 51406424914 | Atomaton Runner / run | `api graphql` | 34 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51406424914 | Atomaton Runner / run | `run list` | 8 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51406424914 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-104` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51406424914 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51406424914 | Atomaton Runner / run | `label create` | 1 |  |
| 51406424914 | Atomaton Runner / run | `pr list` | 1 |  |
| **51406761677#1** |  |  | 144 | 38 |
| 51406761677 | Atomaton Runner / run | `api graphql` | 32 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |
| 51406761677 | Atomaton Runner / run | `run list` | 12 |  |
| 51406761677 | Atomaton Runner / run | `pr view` | 11 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 5 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51406761677 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...5a8c03f6594113cb6f15d8db72fe72e1005434f7` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51406761677 | Atomaton Runner / run | `label create` | 2 |  |
| 51406761677 | Atomaton Runner / run | `pr list` | 2 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51406761677 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51406761677 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51407897703#1** |  |  | 0 |  |
| **51407436656#1** |  |  | 131 | 49 |
| 51407436656 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51407436656 | Atomaton Runner / run | `run list` | 14 |  |
| 51407436656 | Atomaton Runner / run | `pr view` | 11 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-105` | 5 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 4 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51407436656 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-105...1f17dbec77bba08a346537817e95197b55c6c44e` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51407436656 | Atomaton Runner / run | `label create` | 2 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/commits/5a8c03f6594113cb6f15d8db72fe72e1005434f7/check-runs` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-105` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51407436656 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51407436656 | Atomaton Runner / run | `pr list` | 1 |  |
| **51408102937#1** |  |  | 39 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51408102937 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/commits/1f17dbec77bba08a346537817e95197b55c6c44e/check-runs` | 1 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51408102937 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51408102937 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51408102937 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51407967078#1** |  |  | 33 | 28 |
| 51407967078 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 26 |  |
| 51407967078 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51407967078 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51407967078 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51407967078 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51408231948#1** |  |  | 16 |  |
| 51408231948 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51408231948 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51408231948 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51408231948 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51408619571#1** |  |  | 24 | 5 |
| 51408619571 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51408619571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51408619571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51408619571 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51408619571 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51408619571 | Atomaton Run Watch / watch | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |  |
| 51408619571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51408619571 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51408619571 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51408619571 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51408549779#1** |  |  | 47 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51408549779 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51408549779 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51408549779 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/commits/7e71b5f9f02f8c2671f2d72ef3f6f7535888cf7a/check-runs` | 1 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51408549779 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51408549779 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51408549779 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51410251702#1** |  |  | 16 |  |
| 51410251702 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51410251702 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51410416009#1** |  |  | 25 | 4 |
| 51410416009 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51410416009 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51410416009 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51410416009 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51410344230#1** |  |  | 50 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51410344230 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51410344230 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51410344230 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/commits/0795173c69db228e89bc6aa14d457ad3f4f6548c/check-runs` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-105` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51410344230 | Atomaton Validate PR / validate | `workflow view` | 1 |  |

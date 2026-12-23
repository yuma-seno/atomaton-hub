# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 214 | 12.6% | 40 | 442 | 7 | 6.5 |
| Last 30 days | 251 | 10.8% | 40 | 442 | 7 | 6.5 |
| Last year | 251 | 10.8% | 40 | 442 | 7 | 6.5 |
| All time | 251 | 10.8% | 40 | 442 | 7 | 6.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 224 |
| `failed` | 27 |

## Last 7 days

87 sessions.

**Ran to an end without a report:** 21 of 79 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**47,147,494 tokens** over 93 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.9% of that prompt was served from cache**, over the 92 of 93 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,909 | 1,100,488 | 1,871,591 | 1,871,591 | 47,147,494 |
| messages per session | 43 | 142 | 202 | 202 | 5,393 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 34 | 39.1% |
| `reviewer` | 31 | 35.6% |
| `atomaton` | 14 | 16.1% |
| `designer` | 6 | 6.9% |
| `architect` | 2 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 693 | 25 | 16 | 3.6% |
| `read` | 427 | 23 | 0 | 5.4% |
| `grep` | 105 | 7 | 0 | 6.7% |
| `load_skill` | 94 | 0 | 0 | 0% |
| `check_merge_readiness` | 60 | 0 | 0 | 0% |
| `get_issue_comments` | 59 | 0 | 0 | 0% |
| `commit_and_push` | 57 | 0 | 1 | 0% |
| `get_issue` | 53 | 2 | 0 | 3.8% |
| `create_pr` | 46 | 8 | 0 | 17.4% |
| `write` | 42 | 0 | 0 | 0% |
| `get_pr` | 39 | 0 | 1 | 0% |
| `fetch` | 35 | 2 | 0 | 5.7% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `publish_draft` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 21 | 0 | 0 | 0% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `list` | 16 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 1 | 0 | 7.1% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 1 | 0 | 9.1% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `glob` | 10 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `list_prs` | 9 | 0 | 0 | 0% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `get_check_runs` | 7 | 1 | 0 | 14.3% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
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
| `other` | 430 | 62% |
| `edit` | 168 | 24.2% |
| `open` | 57 | 8.2% |
| `verify` | 21 | 3% |
| `search` | 17 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 39 | 41.5% |
| `testing` | 26 | 27.7% |
| `object-design` | 14 | 14.9% |
| `screenshot` | 12 | 12.8% |
| `invariant-shape` | 3 | 3.2% |

## Last 30 days

108 sessions.

**Ran to an end without a report:** 25 of 100 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**50,271,708 tokens** over 108 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 107 of 108 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 50,271,708 |
| messages per session | 39 | 133 | 180 | 202 | 6,163 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 42 | 38.9% |
| `reviewer` | 40 | 37% |
| `atomaton` | 17 | 15.7% |
| `designer` | 6 | 5.6% |
| `architect` | 3 | 2.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 795 | 37 | 24 | 4.7% |
| `read` | 443 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 99 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 66 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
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
| `other` | 481 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 73 | 9.2% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 40 | 40.4% |
| `testing` | 26 | 26.3% |
| `object-design` | 14 | 14.1% |
| `screenshot` | 13 | 13.1% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

## Last year

108 sessions.

**Ran to an end without a report:** 25 of 100 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**50,271,708 tokens** over 108 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 107 of 108 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 50,271,708 |
| messages per session | 39 | 133 | 180 | 202 | 6,163 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 42 | 38.9% |
| `reviewer` | 40 | 37% |
| `atomaton` | 17 | 15.7% |
| `designer` | 6 | 5.6% |
| `architect` | 3 | 2.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 795 | 37 | 24 | 4.7% |
| `read` | 443 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 99 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 66 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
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
| `other` | 481 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 73 | 9.2% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 40 | 40.4% |
| `testing` | 26 | 26.3% |
| `object-design` | 14 | 14.1% |
| `screenshot` | 13 | 13.1% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

## All time

109 sessions.

**Ran to an end without a report:** 25 of 100 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**50,271,708 tokens** over 108 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 107 of 108 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 346,853 | 1,056,928 | 1,495,836 | 1,871,591 | 50,271,708 |
| messages per session | 39 | 133 | 180 | 202 | 6,166 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 43 | 39.4% |
| `reviewer` | 40 | 36.7% |
| `atomaton` | 17 | 15.6% |
| `designer` | 6 | 5.5% |
| `architect` | 3 | 2.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 795 | 37 | 24 | 4.7% |
| `read` | 443 | 23 | 0 | 5.2% |
| `grep` | 125 | 7 | 1 | 5.6% |
| `load_skill` | 99 | 0 | 1 | 0% |
| `check_merge_readiness` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 1 | 0 | 1.5% |
| `commit_and_push` | 66 | 0 | 2 | 0% |
| `create_pr` | 62 | 13 | 0 | 21% |
| `get_issue` | 60 | 5 | 0 | 8.3% |
| `fetch` | 48 | 2 | 0 | 4.2% |
| `write` | 48 | 0 | 0 | 0% |
| `get_pr` | 41 | 1 | 1 | 2.4% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `get_branch` | 30 | 0 | 0 | 0% |
| `merge_pr` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 28 | 3 | 0 | 10.7% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `edit` | 24 | 0 | 0 | 0% |
| `get_job_log` | 22 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 8 | 0 | 36.4% |
| `list` | 18 | 0 | 0 | 0% |
| `update_pr` | 17 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 1 | 42.9% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `glob` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `search_issues` | 10 | 1 | 0 | 10% |
| `get_check_runs` | 9 | 1 | 0 | 11.1% |
| `mark_ready_for_review` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 4 | 0 | 0 | 0% |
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
| `other` | 481 | 60.5% |
| `edit` | 195 | 24.5% |
| `open` | 73 | 9.2% |
| `verify` | 27 | 3.4% |
| `search` | 19 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 40 | 40.4% |
| `testing` | 26 | 26.3% |
| `object-design` | 14 | 14.1% |
| `screenshot` | 13 | 13.1% |
| `invariant-shape` | 4 | 4% |
| `pipeline-setup` | 1 | 1% |
| `visual-design` | 1 | 1% |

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
| **Atomaton Runner** | (all) | 434 |
| Atomaton Runner | `api graphql` | 185 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 83 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 48 |
| Atomaton Runner | `run list` | 32 |
| Atomaton Runner | `pr view` | 12 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Manual Comment** | (all) | 177 |
| Atomaton Manual Comment | `api graphql` | 79 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 39 |
| Atomaton Manual Comment | `run list` | 17 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 143 |
| Atomaton Patrol | `api graphql` | 41 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 25 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| **Atomaton Run Watch** | (all) | 103 |
| Atomaton Run Watch | `api graphql` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 89 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 45 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 11 |
| Atomaton Validate PR | `api graphql` | 6 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Check** | (all) | 50 |
| Atomaton Check | `api graphql` | 18 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Check | `api repos/:repo/issues/:n` | 9 |
| Atomaton Check | `issue edit` | 2 |
| Atomaton Check | `label create` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-80` | 1 |
| Atomaton Check | `issue comment` | 1 |

Total: 996 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 23 | 1432 | Atomaton Manual Comment: 32, Atomaton Validate PR: 136, Atomaton Run Watch: 50, Atomaton Patrol: 257, Atomaton PR Closed: 30, Atomaton Runner: 890, Atomaton Check: 35, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 13:00 | 26 | 1672 | Atomaton Patrol: 301, Atomaton Manual Comment: 16, Atomaton Validate PR: 119, Atomaton Run Watch: 25, Atomaton Runner: 1145, Atomaton Check: 64, Atomaton New Release: 2 |
| 2026-12-23 14:00 | 23 | 1430 | Atomaton Patrol: 301, Atomaton Manual Comment: 48, Atomaton Validate PR: 109, Atomaton Run Watch: 75, Atomaton Runner: 893, Atomaton New Release: 2, Atomaton Check: 2 |
| 2026-12-23 15:00 | 15 | 1153 | Atomaton Runner: 809, Atomaton Patrol: 250, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Check: 1, Atomaton Manual Comment: 15, Atomaton Run Watch: 25 |
| 2026-12-23 16:00 | 5 | 382 | Atomaton Manual Comment: 162, Atomaton Run Watch: 78, Atomaton Check: 50, Atomaton Patrol: 24, Atomaton Validate PR: 68 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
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
| **51370157127#1** |  |  | 119 | 15 |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |
| 51370157127 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51370157127 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51370157127 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 35 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |
| 51370157127 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51370157127 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51370157127 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51370157127 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 1 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51370157127 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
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
| **51372043609#1** |  |  | 21 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51372043609 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51372043609 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51372043609 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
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
| **51372203565#1** |  |  | 117 | 43 |
| 51372203565 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51372203565 | Atomaton Runner / run | `pr view` | 12 |  |
| 51372203565 | Atomaton Runner / run | `run list` | 12 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/commits/ecc17be2c8c234f6d59af2c6150175d8ce70c091/check-runs` | 6 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-80` | 6 |  |
| 51372203565 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-80...ecc17be2c8c234f6d59af2c6150175d8ce70c091` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51372203565 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51372203565 | Atomaton Runner / run | `label create` | 1 |  |
| 51372203565 | Atomaton Runner / run | `pr list` | 1 |  |
| **51372926649#1** |  |  | 162 | 32 |
| 51372926649 | Atomaton Runner / run | `api graphql` | 83 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51372926649 | Atomaton Runner / run | `run list` | 8 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51372926649 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 2 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51372926649 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51372926649 | Atomaton Runner / run | `label create` | 1 |  |
| 51372926649 | Atomaton Runner / run | `pr list` | 1 |  |
| **51373866796#1** |  |  | 155 | 17 |
| 51373866796 | Atomaton Runner / run | `api graphql` | 81 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51373866796 | Atomaton Runner / run | `run list` | 12 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51373866796 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51373866796 | Atomaton Runner / run | `label create` | 2 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51373866796 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51373866796 | Atomaton Runner / run | `pr list` | 1 |  |
| **51375986069#1** |  |  | 162 | 29 |
| 51375986069 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51375986069 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51375986069 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51375986069 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51375986069 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51375986069 | Atomaton Manual Comment / run | `api graphql` | 79 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 35 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |
| 51375986069 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51375986069 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51375986069 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51375986069 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |
| 51375986069 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51376603803#1** |  |  | 50 |  |
| 51376603803 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51376603803 | Atomaton Check / launch-gate | `api graphql` | 18 |  |
| 51376603803 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51376603803 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 9 |  |
| 51376603803 | Atomaton Check / launch-gate | `issue edit` | 2 |  |
| 51376603803 | Atomaton Check / launch-gate | `label create` | 2 |  |
| 51376603803 | Atomaton Check / launch-gate | `workflow run` | 2 |  |
| 51376603803 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-80` | 1 |  |
| 51376603803 | Atomaton Check / launch-gate | `issue comment` | 1 |  |
| **51376841151#1** |  |  | 78 | 17 |
| 51376841151 | Atomaton Run Watch / watch | `api graphql` | 38 |  |
| 51376841151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51376841151 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51376841151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51376841151 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51376841151 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51376841151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51376841151 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51377172566#1** |  |  | 24 | 16 |
| 51377172566 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 13 |  |
| 51377172566 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51377172566 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51377172566 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51377172566 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51377172566 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51377577474#1** |  |  | 68 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 44 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51377577474 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51377577474 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51377577474 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/commits/95fc79dce836ad715918ecb1069c228b3fcd7c18/check-runs` | 1 |  |
| 51377577474 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-80` | 1 |  |
| 51377577474 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51377577474 | Atomaton Validate PR / validate | `workflow view` | 1 |  |

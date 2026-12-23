# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 206 | 12.6% | 32 | 442 | 7 | 6.0 |
| Last 30 days | 206 | 12.6% | 32 | 442 | 7 | 6.0 |
| Last year | 206 | 12.6% | 32 | 442 | 7 | 6.0 |
| All time | 206 | 12.6% | 32 | 442 | 7 | 6.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 180 |
| `failed` | 26 |

## Last 7 days

90 sessions.

**Ran to an end without a report:** 16 of 82 sessions whose last run the core recorded as `completed` — 19.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**39,681,053 tokens** over 91 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 90 of 91 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 306,847 | 1,044,285 | 1,871,591 | 1,871,591 | 39,681,053 |
| messages per session | 30 | 135 | 198 | 198 | 4,704 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 34 | 37.8% |
| `engineer` | 31 | 34.4% |
| `atomaton` | 16 | 17.8% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 656 | 32 | 20 | 4.9% |
| `read` | 301 | 23 | 0 | 7.6% |
| `grep` | 74 | 3 | 1 | 4.1% |
| `check_merge_readiness` | 56 | 0 | 0 | 0% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `load_skill` | 52 | 0 | 1 | 0% |
| `commit_and_push` | 50 | 0 | 2 | 0% |
| `fetch` | 43 | 2 | 0 | 4.7% |
| `get_issue_comments` | 41 | 1 | 0 | 2.4% |
| `get_issue` | 38 | 5 | 0 | 13.2% |
| `write` | 33 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_pr_diff` | 26 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `get_pr` | 24 | 1 | 1 | 4.2% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 8 | 0 | 47.1% |
| `list` | 16 | 0 | 0 | 0% |
| `get_job_log` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 10 | 0 | 0 | 0% |
| `update_pr` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 7 | 0 | 0 | 0% |
| `glob` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `mark_ready_for_review` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 402 | 61.3% |
| `edit` | 175 | 26.7% |
| `open` | 44 | 6.7% |
| `verify` | 18 | 2.7% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 22 | 42.3% |
| `screenshot` | 13 | 25% |
| `testing` | 9 | 17.3% |
| `object-design` | 4 | 7.7% |
| `invariant-shape` | 2 | 3.8% |
| `pipeline-setup` | 1 | 1.9% |
| `visual-design` | 1 | 1.9% |

## Last 30 days

90 sessions.

**Ran to an end without a report:** 16 of 82 sessions whose last run the core recorded as `completed` — 19.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**39,681,053 tokens** over 91 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 90 of 91 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 306,847 | 1,044,285 | 1,871,591 | 1,871,591 | 39,681,053 |
| messages per session | 30 | 135 | 198 | 198 | 4,704 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 34 | 37.8% |
| `engineer` | 31 | 34.4% |
| `atomaton` | 16 | 17.8% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 656 | 32 | 20 | 4.9% |
| `read` | 301 | 23 | 0 | 7.6% |
| `grep` | 74 | 3 | 1 | 4.1% |
| `check_merge_readiness` | 56 | 0 | 0 | 0% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `load_skill` | 52 | 0 | 1 | 0% |
| `commit_and_push` | 50 | 0 | 2 | 0% |
| `fetch` | 43 | 2 | 0 | 4.7% |
| `get_issue_comments` | 41 | 1 | 0 | 2.4% |
| `get_issue` | 38 | 5 | 0 | 13.2% |
| `write` | 33 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_pr_diff` | 26 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `get_pr` | 24 | 1 | 1 | 4.2% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 8 | 0 | 47.1% |
| `list` | 16 | 0 | 0 | 0% |
| `get_job_log` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 10 | 0 | 0 | 0% |
| `update_pr` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 7 | 0 | 0 | 0% |
| `glob` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `mark_ready_for_review` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 402 | 61.3% |
| `edit` | 175 | 26.7% |
| `open` | 44 | 6.7% |
| `verify` | 18 | 2.7% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 22 | 42.3% |
| `screenshot` | 13 | 25% |
| `testing` | 9 | 17.3% |
| `object-design` | 4 | 7.7% |
| `invariant-shape` | 2 | 3.8% |
| `pipeline-setup` | 1 | 1.9% |
| `visual-design` | 1 | 1.9% |

## Last year

90 sessions.

**Ran to an end without a report:** 16 of 82 sessions whose last run the core recorded as `completed` — 19.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**39,681,053 tokens** over 91 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 90 of 91 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 306,847 | 1,044,285 | 1,871,591 | 1,871,591 | 39,681,053 |
| messages per session | 30 | 135 | 198 | 198 | 4,704 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 34 | 37.8% |
| `engineer` | 31 | 34.4% |
| `atomaton` | 16 | 17.8% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 656 | 32 | 20 | 4.9% |
| `read` | 301 | 23 | 0 | 7.6% |
| `grep` | 74 | 3 | 1 | 4.1% |
| `check_merge_readiness` | 56 | 0 | 0 | 0% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `load_skill` | 52 | 0 | 1 | 0% |
| `commit_and_push` | 50 | 0 | 2 | 0% |
| `fetch` | 43 | 2 | 0 | 4.7% |
| `get_issue_comments` | 41 | 1 | 0 | 2.4% |
| `get_issue` | 38 | 5 | 0 | 13.2% |
| `write` | 33 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_pr_diff` | 26 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `get_pr` | 24 | 1 | 1 | 4.2% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 8 | 0 | 47.1% |
| `list` | 16 | 0 | 0 | 0% |
| `get_job_log` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 10 | 0 | 0 | 0% |
| `update_pr` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 7 | 0 | 0 | 0% |
| `glob` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `mark_ready_for_review` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 402 | 61.3% |
| `edit` | 175 | 26.7% |
| `open` | 44 | 6.7% |
| `verify` | 18 | 2.7% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 22 | 42.3% |
| `screenshot` | 13 | 25% |
| `testing` | 9 | 17.3% |
| `object-design` | 4 | 7.7% |
| `invariant-shape` | 2 | 3.8% |
| `pipeline-setup` | 1 | 1.9% |
| `visual-design` | 1 | 1.9% |

## All time

90 sessions.

**Ran to an end without a report:** 16 of 82 sessions whose last run the core recorded as `completed` — 19.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**39,681,053 tokens** over 91 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.1% of that prompt was served from cache**, over the 90 of 91 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 306,847 | 1,044,285 | 1,871,591 | 1,871,591 | 39,681,053 |
| messages per session | 30 | 135 | 198 | 198 | 4,704 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 34 | 37.8% |
| `engineer` | 31 | 34.4% |
| `atomaton` | 16 | 17.8% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 656 | 32 | 20 | 4.9% |
| `read` | 301 | 23 | 0 | 7.6% |
| `grep` | 74 | 3 | 1 | 4.1% |
| `check_merge_readiness` | 56 | 0 | 0 | 0% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `load_skill` | 52 | 0 | 1 | 0% |
| `commit_and_push` | 50 | 0 | 2 | 0% |
| `fetch` | 43 | 2 | 0 | 4.7% |
| `get_issue_comments` | 41 | 1 | 0 | 2.4% |
| `get_issue` | 38 | 5 | 0 | 13.2% |
| `write` | 33 | 0 | 0 | 0% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `get_pr_diff` | 26 | 0 | 0 | 0% |
| `merge_pr` | 26 | 0 | 0 | 0% |
| `request_close_issue` | 25 | 0 | 0 | 0% |
| `get_pr` | 24 | 1 | 1 | 4.2% |
| `get_branch` | 22 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 8 | 0 | 47.1% |
| `list` | 16 | 0 | 0 | 0% |
| `get_job_log` | 14 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `list_prs` | 10 | 0 | 0 | 0% |
| `update_pr` | 10 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 7 | 0 | 0 | 0% |
| `glob` | 7 | 0 | 0 | 0% |
| `search_issues` | 7 | 1 | 0 | 14.3% |
| `get_check_runs` | 6 | 1 | 0 | 16.7% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `mark_ready_for_review` | 4 | 0 | 0 | 0% |
| `get_pr_reviews` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 402 | 61.3% |
| `edit` | 175 | 26.7% |
| `open` | 44 | 6.7% |
| `verify` | 18 | 2.7% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 22 | 42.3% |
| `screenshot` | 13 | 25% |
| `testing` | 9 | 17.3% |
| `object-design` | 4 | 7.7% |
| `invariant-shape` | 2 | 3.8% |
| `pipeline-setup` | 1 | 1.9% |
| `visual-design` | 1 | 1.9% |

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
| **Atomaton Patrol** | (all) | 135 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 45 |
| Atomaton Patrol | `api graphql` | 37 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 16 |
| Atomaton Patrol | `api rate_limit` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| **Atomaton Validate PR** | (all) | 83 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 7 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api graphql` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/4d8b592cf1ab3a6bad39443d3e4b024b1e3bfd72...d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f13db46ee4dd32e11c24c6ce9c50aabd8f0be8aa...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Run Watch** | (all) | 25 |
| Atomaton Run Watch | `run list` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Run Watch | `api graphql` | 2 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 16 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Check** | (all) | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 291 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 7 | 38 | Atomaton PR Closed: 14, Atomaton Manual Comment: 5, Atomaton Run Watch: 17, Atomaton Deploy Entry: 1, Atomaton Deploy: 1 |
| 2026-12-23 09:00 | 10 | 675 | Atomaton Patrol: 249, Atomaton Manual Comment: 16, Atomaton Validate PR: 95, Atomaton Run Watch: 25, Atomaton Check: 2, Atomaton Runner: 286, Atomaton New Release: 2 |
| 2026-12-23 10:00 | 3 | 248 | Atomaton Patrol: 246, Atomaton New Release: 2 |
| 2026-12-23 11:00 | 10 | 345 | Atomaton Patrol: 258, Atomaton Validate PR: 55, Atomaton PR Closed: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Check: 1, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 3 | 69 | Atomaton Manual Comment: 16, Atomaton Validate PR: 28, Atomaton Run Watch: 25 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51297190970#1** |  |  | 65 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 53 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51297190970 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51297190970 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51296754630#1** |  |  | 137 | 40 |
| 51296754630 | Atomaton Runner / run | `api graphql` | 27 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51296754630 | Atomaton Runner / run | `run list` | 14 |  |
| 51296754630 | Atomaton Runner / run | `pr view` | 11 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-81` | 5 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 4 |  |
| 51296754630 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/merges` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51296754630 | Atomaton Runner / run | `label create` | 2 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/commits/01095ee66021fe614c19c46281425c4e006333b8/check-runs` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51296754630 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51296754630 | Atomaton Runner / run | `pr list` | 1 |  |
| **51297500384#1** |  |  | 2 |  |
| 51297500384 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51297500384 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51299034714#1** |  |  | 121 | 16 |
| 51299034714 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |
| 51299034714 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51299034714 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51299034714 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51299034714 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 45 |  |
| 51299034714 | Atomaton Patrol / patrol | `api graphql` | 35 |  |
| 51299034714 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51299034714 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51299034714 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51299034714 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51299034714 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51299034714 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51299034714 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51299034714 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51305178073#1** |  |  | 124 | 6 |
| 51305178073 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51305178073 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51305178073 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |
| 51305178073 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 45 |  |
| 51305178073 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51305178073 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51305178073 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51305178073 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51305178073 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51305178073 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51305178073 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51305178073 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51306027341#1** |  |  | 2 |  |
| 51306027341 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51306027341 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51310531630#1** |  |  | 122 | 6 |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 45 |  |
| 51310531630 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51310531630 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51310531630 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51310531630 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51310531630 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51310531630 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51310531630 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |
| 51310531630 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51310531630 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51310531630 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51310531630 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51316524092#1** |  |  | 123 | 3 |
| 51316524092 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51316524092 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51316524092 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 45 |  |
| 51316524092 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51316524092 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51316524092 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51316524092 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51316524092 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51316524092 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51316524092 | Atomaton Patrol / dashboard | `api graphql` | 4 |  |
| 51316524092 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51317343365#1** |  |  | 3 |  |
| 51317343365 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51317343365 | Atomaton New Release / notify | `pr list` | 1 |  |
| 51317343365 | Atomaton New Release / notify | `workflow run` | 1 |  |
| **51317396709#1** |  |  | 18 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51317396709 | Atomaton Update / update | `pr list` | 2 |  |
| 51317396709 | Atomaton Update / update | `release download` | 2 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo` | 1 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |
| 51317396709 | Atomaton Update / update | `api repos/:repo/statuses/d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |  |
| 51317396709 | Atomaton Update / update | `issue comment` | 1 |  |
| 51317396709 | Atomaton Update / update | `issue list` | 1 |  |
| 51317396709 | Atomaton Update / update | `pr create` | 1 |  |
| 51317396709 | Atomaton Update / update | `pr view` | 1 |  |
| 51317396709 | Atomaton Update / update | `run list` | 1 |  |
| 51317396709 | Atomaton Update / update | `workflow run` | 1 |  |
| **51317476706#1** |  |  | 55 |  |
| 51317476706 | Atomaton Validate PR / machinery | `release download` | 2 |  |
| 51317476706 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4d8b592cf1ab3a6bad39443d3e4b024b1e3bfd72...d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |  |
| 51317476706 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51317476706 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51317476706 | Atomaton Validate PR / validate | `release download` | 3 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/check-runs` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/compare/4d8b592cf1ab3a6bad39443d3e4b024b1e3bfd72...d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `issue list` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51317476706 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/check-runs` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/statuses` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...d4448f75f22ef4a9c5d3cace186e203ff10642f2` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |
| 51317476706 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |
| **51317461977#1** |  |  | 0 |  |
| **51317907842#1** |  |  | 1 |  |
| 51317907842 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| **51319117899#1** |  |  | 1 |  |
| 51319117899 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51319117558#1** |  |  | 8 |  |
| 51319117558 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51319117558 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51319117558 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51319117558 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51319117558 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/d4448f75f22ef4a9c5d3cace186e203ff10642f2/check-runs` | 1 |  |
| 51319117558 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51319117558 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51319293075#1** |  |  | 1 |  |
| 51319293075 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51321984722#1** |  |  | 135 | 19 |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 45 |  |
| 51321984722 | Atomaton Patrol / patrol | `api graphql` | 37 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 5 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51321984722 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51321984722 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51321984722 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51321984722 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-81...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51321984722 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51321984722 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 16 |  |
| 51321984722 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51321984722 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |
| 51321984722 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51321984722 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51327459103#1** |  |  | 16 |  |
| 51327459103 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51327459103 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51327459103 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51327459103 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51327584754#1** |  |  | 25 | 6 |
| 51327584754 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51327584754 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51327584754 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51327584754 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51327584754 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51327584754 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51327525661#1** |  |  | 28 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51327525661 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51327525661 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/commits/78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519/check-runs` | 1 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/compare/f13db46ee4dd32e11c24c6ce9c50aabd8f0be8aa...78d8d4ae3d4a2f8497f97d27bf5e1e5a0bac5519` | 1 |  |
| 51327525661 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |  |
| 51327525661 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51327525661 | Atomaton Validate PR / validate | `workflow run` | 1 |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 189 | 13.8% | 30 | 442 | 8 | 5.5 |
| Last 30 days | 189 | 13.8% | 30 | 442 | 8 | 5.5 |
| Last year | 189 | 13.8% | 30 | 442 | 8 | 5.5 |
| All time | 189 | 13.8% | 30 | 442 | 8 | 5.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 163 |
| `failed` | 26 |

## Last 7 days

89 sessions.

**Ran to an end without a report:** 15 of 81 sessions whose last run the core recorded as `completed` — 18.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**32,600,646 tokens** over 81 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 80 of 81 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 204,931 | 1,044,285 | 1,871,591 | 1,871,591 | 32,600,646 |
| messages per session | 30 | 133 | 160 | 160 | 4,381 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 33 | 37.1% |
| `engineer` | 31 | 34.8% |
| `atomaton` | 16 | 18% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 649 | 32 | 20 | 4.9% |
| `read` | 291 | 22 | 0 | 7.6% |
| `grep` | 72 | 3 | 1 | 4.2% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `commit_and_push` | 48 | 0 | 2 | 0% |
| `load_skill` | 47 | 0 | 1 | 0% |
| `check_merge_readiness` | 42 | 0 | 0 | 0% |
| `fetch` | 39 | 1 | 0 | 2.6% |
| `get_issue` | 33 | 4 | 0 | 12.1% |
| `write` | 33 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 1 | 0 | 3.6% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `get_pr` | 17 | 1 | 1 | 5.9% |
| `get_pr_diff` | 15 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 8 | 0 | 66.7% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `get_job_log` | 8 | 0 | 0 | 0% |
| `list_prs` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 5 | 1 | 0 | 20% |
| `glob` | 5 | 0 | 0 | 0% |
| `list_workflow_runs` | 5 | 0 | 0 | 0% |
| `search_issues` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `mark_ready_for_review` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `get_pr_reviews` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 395 | 60.9% |
| `edit` | 175 | 27% |
| `open` | 44 | 6.8% |
| `verify` | 18 | 2.8% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 20 | 42.6% |
| `screenshot` | 13 | 27.7% |
| `testing` | 8 | 17% |
| `invariant-shape` | 2 | 4.3% |
| `object-design` | 2 | 4.3% |
| `pipeline-setup` | 1 | 2.1% |
| `visual-design` | 1 | 2.1% |

## Last 30 days

89 sessions.

**Ran to an end without a report:** 15 of 81 sessions whose last run the core recorded as `completed` — 18.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**32,600,646 tokens** over 81 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 80 of 81 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 204,931 | 1,044,285 | 1,871,591 | 1,871,591 | 32,600,646 |
| messages per session | 30 | 133 | 160 | 160 | 4,381 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 33 | 37.1% |
| `engineer` | 31 | 34.8% |
| `atomaton` | 16 | 18% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 649 | 32 | 20 | 4.9% |
| `read` | 291 | 22 | 0 | 7.6% |
| `grep` | 72 | 3 | 1 | 4.2% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `commit_and_push` | 48 | 0 | 2 | 0% |
| `load_skill` | 47 | 0 | 1 | 0% |
| `check_merge_readiness` | 42 | 0 | 0 | 0% |
| `fetch` | 39 | 1 | 0 | 2.6% |
| `get_issue` | 33 | 4 | 0 | 12.1% |
| `write` | 33 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 1 | 0 | 3.6% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `get_pr` | 17 | 1 | 1 | 5.9% |
| `get_pr_diff` | 15 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 8 | 0 | 66.7% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `get_job_log` | 8 | 0 | 0 | 0% |
| `list_prs` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 5 | 1 | 0 | 20% |
| `glob` | 5 | 0 | 0 | 0% |
| `list_workflow_runs` | 5 | 0 | 0 | 0% |
| `search_issues` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `mark_ready_for_review` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `get_pr_reviews` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 395 | 60.9% |
| `edit` | 175 | 27% |
| `open` | 44 | 6.8% |
| `verify` | 18 | 2.8% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 20 | 42.6% |
| `screenshot` | 13 | 27.7% |
| `testing` | 8 | 17% |
| `invariant-shape` | 2 | 4.3% |
| `object-design` | 2 | 4.3% |
| `pipeline-setup` | 1 | 2.1% |
| `visual-design` | 1 | 2.1% |

## Last year

89 sessions.

**Ran to an end without a report:** 15 of 81 sessions whose last run the core recorded as `completed` — 18.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**32,600,646 tokens** over 81 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 80 of 81 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 204,931 | 1,044,285 | 1,871,591 | 1,871,591 | 32,600,646 |
| messages per session | 30 | 133 | 160 | 160 | 4,381 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 33 | 37.1% |
| `engineer` | 31 | 34.8% |
| `atomaton` | 16 | 18% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 649 | 32 | 20 | 4.9% |
| `read` | 291 | 22 | 0 | 7.6% |
| `grep` | 72 | 3 | 1 | 4.2% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `commit_and_push` | 48 | 0 | 2 | 0% |
| `load_skill` | 47 | 0 | 1 | 0% |
| `check_merge_readiness` | 42 | 0 | 0 | 0% |
| `fetch` | 39 | 1 | 0 | 2.6% |
| `get_issue` | 33 | 4 | 0 | 12.1% |
| `write` | 33 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 1 | 0 | 3.6% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `get_pr` | 17 | 1 | 1 | 5.9% |
| `get_pr_diff` | 15 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 8 | 0 | 66.7% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `get_job_log` | 8 | 0 | 0 | 0% |
| `list_prs` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 5 | 1 | 0 | 20% |
| `glob` | 5 | 0 | 0 | 0% |
| `list_workflow_runs` | 5 | 0 | 0 | 0% |
| `search_issues` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `mark_ready_for_review` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `get_pr_reviews` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 395 | 60.9% |
| `edit` | 175 | 27% |
| `open` | 44 | 6.8% |
| `verify` | 18 | 2.8% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 20 | 42.6% |
| `screenshot` | 13 | 27.7% |
| `testing` | 8 | 17% |
| `invariant-shape` | 2 | 4.3% |
| `object-design` | 2 | 4.3% |
| `pipeline-setup` | 1 | 2.1% |
| `visual-design` | 1 | 2.1% |

## All time

89 sessions.

**Ran to an end without a report:** 15 of 81 sessions whose last run the core recorded as `completed` — 18.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**32,600,646 tokens** over 81 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 80 of 81 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 204,931 | 1,044,285 | 1,871,591 | 1,871,591 | 32,600,646 |
| messages per session | 30 | 133 | 160 | 160 | 4,381 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 33 | 37.1% |
| `engineer` | 31 | 34.8% |
| `atomaton` | 16 | 18% |
| `designer` | 6 | 6.7% |
| `architect` | 3 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 649 | 32 | 20 | 4.9% |
| `read` | 291 | 22 | 0 | 7.6% |
| `grep` | 72 | 3 | 1 | 4.2% |
| `create_pr` | 52 | 13 | 0 | 25% |
| `commit_and_push` | 48 | 0 | 2 | 0% |
| `load_skill` | 47 | 0 | 1 | 0% |
| `check_merge_readiness` | 42 | 0 | 0 | 0% |
| `fetch` | 39 | 1 | 0 | 2.6% |
| `get_issue` | 33 | 4 | 0 | 12.1% |
| `write` | 33 | 0 | 0 | 0% |
| `get_issue_comments` | 28 | 1 | 0 | 3.6% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `merge_pr` | 25 | 0 | 0 | 0% |
| `request_close_issue` | 24 | 0 | 0 | 0% |
| `create_sub_issue` | 20 | 3 | 0 | 15% |
| `edit` | 20 | 0 | 0 | 0% |
| `get_branch` | 17 | 0 | 0 | 0% |
| `get_pr` | 17 | 1 | 1 | 5.9% |
| `get_pr_diff` | 15 | 0 | 0 | 0% |
| `list` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 8 | 0 | 66.7% |
| `sync_branch` | 12 | 5 | 1 | 41.7% |
| `get_job_log` | 8 | 0 | 0 | 0% |
| `list_prs` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 0 | 0 | 0% |
| `get_workflow_run` | 6 | 0 | 0 | 0% |
| `get_check_runs` | 5 | 1 | 0 | 20% |
| `glob` | 5 | 0 | 0 | 0% |
| `list_workflow_runs` | 5 | 0 | 0 | 0% |
| `search_issues` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `mark_ready_for_review` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 3 | 1 | 0 | 33.3% |
| `search_code` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `get_pr_reviews` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 395 | 60.9% |
| `edit` | 175 | 27% |
| `open` | 44 | 6.8% |
| `verify` | 18 | 2.8% |
| `search` | 17 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 20 | 42.6% |
| `screenshot` | 13 | 27.7% |
| `testing` | 8 | 17% |
| `invariant-shape` | 2 | 4.3% |
| `object-design` | 2 | 4.3% |
| `pipeline-setup` | 1 | 2.1% |
| `visual-design` | 1 | 2.1% |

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
| **Atomaton Runner** | (all) | 4285 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 2259 |
| Atomaton Runner | `api graphql` | 497 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 308 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 291 |
| Atomaton Runner | `run list` | 195 |
| Atomaton Runner | `pr view` | 134 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 44 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 35 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-81` | 35 |
| Atomaton Runner | `api rate_limit` | 32 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 28 |
| Atomaton Runner | `label create` | 28 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 27 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-80` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Runner | `api repos/:repo/pulls` | 24 |
| Atomaton Runner | `api repos/:repo/merges` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `pr list` | 17 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators` | 15 |
| Atomaton Runner | `api repos/:repo/commits/de9d7b01ea268309e49df6210d96fc950126c9dd/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 13 |
| Atomaton Runner | `api repos/:repo/commits/1ee162e350aa4f546e9fef269fde5ad7d5ca03b0/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-81` | 9 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/commits/65cfc3d571c598ae2767936ff50f78c874e0c245/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/aac8c5ad9b423364d7a416b071648651123451af/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fc54e04f1343e32dc3195cb6c338f4bc69ec0827/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...de9d7b01ea268309e49df6210d96fc950126c9dd` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/b8582a0981382bcce7d9881c9af84b03b0cffdf1/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/16e826fdebfc49e7ebdf24caa85a1d8e93bf7f72/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/c223e833f00fa78db5079d5bba93fd8d6506831e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...1ee162e350aa4f546e9fef269fde5ad7d5ca03b0` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-80...aac8c5ad9b423364d7a416b071648651123451af` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...16e826fdebfc49e7ebdf24caa85a1d8e93bf7f72` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...65cfc3d571c598ae2767936ff50f78c874e0c245` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...b8582a0981382bcce7d9881c9af84b03b0cffdf1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...c223e833f00fa78db5079d5bba93fd8d6506831e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-81...fc54e04f1343e32dc3195cb6c338f4bc69ec0827` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-83` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-86` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-92` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-93` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 331 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 139 |
| Atomaton Patrol | `api graphql` | 92 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 27 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api rate_limit` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/aac8c5ad9b423364d7a416b071648651123451af/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-80...aac8c5ad9b423364d7a416b071648651123451af` | 1 |
| Atomaton Patrol | `issue create` | 1 |
| **Atomaton Validate PR** | (all) | 297 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 83 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 64 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 47 |
| Atomaton Validate PR | `api graphql` | 36 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `workflow run` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-80` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/1ee162e350aa4f546e9fef269fde5ad7d5ca03b0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/16e826fdebfc49e7ebdf24caa85a1d8e93bf7f72/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/65cfc3d571c598ae2767936ff50f78c874e0c245/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/aac8c5ad9b423364d7a416b071648651123451af/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b8582a0981382bcce7d9881c9af84b03b0cffdf1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c223e833f00fa78db5079d5bba93fd8d6506831e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/de9d7b01ea268309e49df6210d96fc950126c9dd/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 265 |
| Atomaton Run Watch | `run list` | 76 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 48 |
| Atomaton Run Watch | `api graphql` | 32 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 31 |
| Atomaton Run Watch | `api rate_limit` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 11 |
| Atomaton Run Watch | `label create` | 11 |
| Atomaton Run Watch | `pr view` | 8 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-81` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/b8582a0981382bcce7d9881c9af84b03b0cffdf1/check-runs` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-80` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/16e826fdebfc49e7ebdf24caa85a1d8e93bf7f72/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1ee162e350aa4f546e9fef269fde5ad7d5ca03b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/73b96ffbc63f1aeda0f9e1bf7d1c7ceebef1e9e1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/aac8c5ad9b423364d7a416b071648651123451af/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c223e833f00fa78db5079d5bba93fd8d6506831e/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Manual Comment** | (all) | 185 |
| Atomaton Manual Comment | `run list` | 54 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 38 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 31 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 11 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 11 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `issue comment` | 5 |
| Atomaton Manual Comment | `run cancel` | 2 |
| Atomaton Manual Comment | `api graphql` | 1 |
| Atomaton Manual Comment | `api repos/:repo/commits/b8582a0981382bcce7d9881c9af84b03b0cffdf1/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/rules/branches/atomaton/issue-81` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 28 |
| Atomaton Sub-Issue Closed | `api graphql` | 12 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-93` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Check** | (all) | 14 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Check | `api repos/:repo/releases/latest` | 7 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 5407 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 12:00 | 11 | 121 | Atomaton Patrol: 20, Atomaton Deploy: 1, Atomaton PR Closed: 9, Atomaton Check: 1, Atomaton Deploy Entry: 1, Atomaton Validate PR: 39, Atomaton Update: 41, Atomaton New Release: 3, Atomaton PR Entry: 6 |
| 2026-12-22 13:00 | 3 | 22 | Atomaton Patrol: 20, Atomaton New Release: 2 |
| 2026-12-22 14:00 | 3 | 22 | Atomaton Patrol: 20, Atomaton New Release: 2 |
| 2026-12-22 15:00 | 3 | 22 | Atomaton Patrol: 20, Atomaton New Release: 2 |
| 2026-12-22 16:00 | 61 | 4725 | Atomaton Manual Comment: 153, Atomaton Validate PR: 236, Atomaton Run Watch: 212, Atomaton Runner: 3746, Atomaton Check: 14, Atomaton Sub-Issue Closed: 1, Atomaton Patrol: 213, Atomaton New Release: 2, Atomaton Entry: 148 |
| 2026-12-22 17:00 | 35 | 3210 | Atomaton Manual Comment: 32, Atomaton Validate PR: 208, Atomaton Check: 10, Atomaton Runner: 2680, Atomaton Run Watch: 109, Atomaton Sub-Issue Closed: 27, Atomaton Patrol: 142, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51090762768#1** |  |  | 10 | 0 |
| 51090762768 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51090762768 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51090762768 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51090762768 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51091749612#1** |  |  | 2 |  |
| 51091749612 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51091749612 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51083528384#1** |  |  | 10 | 0 |
| 51083528384 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51083528384 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51083528384 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51083528384 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51078548223#1** |  |  | 2 |  |
| 51078548223 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51078548223 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51077552263#1** |  |  | 10 | 0 |
| 51077552263 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51077552263 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51077552263 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51077552263 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51070639256#1** |  |  | 10 | 0 |
| 51070639256 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51070639256 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51070639256 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51070639256 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51065935335#1** |  |  | 2 |  |
| 51065935335 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51065935335 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51064938351#1** |  |  | 10 | 0 |
| 51064938351 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51064938351 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51064938351 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51064938351 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51058872954#1** |  |  | 10 | 0 |
| 51058872954 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51058872954 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51058872954 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51058872954 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51055552343#1** |  |  | 1 |  |
| 51055552343 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51055465053#1** |  |  | 9 |  |
| 51055465053 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51055465053 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/06bb093fa85b7a663950229cdab828bac0a67d67/check-runs` | 1 |  |
| 51055465053 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51055465053 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51055465053 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51055465053 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51055465053 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51055465053 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| **51055119151#1** |  |  | 1 |  |
| 51055119151 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| **51055466114#1** |  |  | 1 |  |
| 51055466114 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51054837565#1** |  |  | 39 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51054837565 | Atomaton Validate PR / validate | `pr view` | 4 |  |
| 51054837565 | Atomaton Validate PR / validate | `release download` | 4 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/commits/06bb093fa85b7a663950229cdab828bac0a67d67/check-runs` | 2 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/compare/179f2f5f4e87cee79523ef50d49b1ab1eb7c560b...06bb093fa85b7a663950229cdab828bac0a67d67` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `issue list` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51054837565 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| 51054837565 | Atomaton Validate PR / machinery | `release download` | 2 |  |
| 51054837565 | Atomaton Validate PR / machinery | `api repos/:repo/compare/179f2f5f4e87cee79523ef50d49b1ab1eb7c560b...06bb093fa85b7a663950229cdab828bac0a67d67` | 1 |  |
| 51054837565 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51054710640#1** |  |  | 41 |  |
| 51054710640 | Atomaton Update / update | `pr view` | 22 |  |
| 51054710640 | Atomaton Update / update | `pr list` | 2 |  |
| 51054710640 | Atomaton Update / update | `release download` | 2 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/actions/runs` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/commits/06bb093fa85b7a663950229cdab828bac0a67d67/check-runs` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/compare/main...06bb093fa85b7a663950229cdab828bac0a67d67` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |
| 51054710640 | Atomaton Update / update | `api repos/:repo/rules/branches/main` | 1 |  |
| 51054710640 | Atomaton Update / update | `api user` | 1 |  |
| 51054710640 | Atomaton Update / update | `issue list` | 1 |  |
| 51054710640 | Atomaton Update / update | `pr checks` | 1 |  |
| 51054710640 | Atomaton Update / update | `pr create` | 1 |  |
| 51054710640 | Atomaton Update / update | `pr merge` | 1 |  |
| **51054665442#1** |  |  | 3 |  |
| 51054665442 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51054665442 | Atomaton New Release / notify | `pr list` | 1 |  |
| 51054665442 | Atomaton New Release / notify | `workflow run` | 1 |  |
| **51053405923#1** |  |  | 10 | 0 |
| 51053405923 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51053405923 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51053405923 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51053405923 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51054785611#1** |  |  | 6 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `issue comment` | 1 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51054785611 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51054772427#1** |  |  | 0 |  |
| **51046924245#1** |  |  | 10 | 0 |
| 51046924245 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51046924245 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51046924245 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51046924245 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |

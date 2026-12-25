# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 327 | 5.5% | 65 | 551 | 8 | 8.5 |
| Last 30 days | 470 | 8.3% | 54 | 551 | 8 | 7.4 |
| Last year | 470 | 8.3% | 54 | 551 | 8 | 7.4 |
| All time | 470 | 8.3% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 431 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

84 sessions.

**Ran to an end without a report:** 23 of 81 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**97,974,608 tokens** over 156 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 155 of 156 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 562,436 | 1,072,060 | 1,871,591 | 2,361,037 | 97,974,608 |
| messages per session | 92 | 130 | 202 | 202 | 7,377 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 35 | 41.7% |
| `engineer` | 34 | 40.5% |
| `atomaton` | 14 | 16.7% |
| `architect` | 1 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 600 | 10 | 0 | 1.7% |
| `bash` | 567 | 20 | 12 | 3.5% |
| `grep` | 242 | 12 | 0 | 5% |
| `load_skill` | 143 | 2 | 0 | 1.4% |
| `get_issue_comments` | 103 | 0 | 0 | 0% |
| `check_merge_readiness` | 99 | 0 | 1 | 0% |
| `get_pr` | 88 | 0 | 1 | 0% |
| `commit_and_push` | 78 | 0 | 1 | 0% |
| `get_pr_diff` | 76 | 0 | 0 | 0% |
| `get_issue` | 62 | 4 | 0 | 6.5% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `fetch` | 43 | 1 | 0 | 2.3% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `write` | 40 | 1 | 0 | 2.5% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `glob` | 33 | 0 | 0 | 0% |
| `create_pr` | 31 | 2 | 0 | 6.5% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 20 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `list` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `launch_sub_agent` | 8 | 2 | 0 | 25% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 295 | 52% |
| `edit` | 133 | 23.5% |
| `open` | 89 | 15.7% |
| `verify` | 31 | 5.5% |
| `search` | 19 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 63 | 44.1% |
| `testing` | 46 | 32.2% |
| `object-design` | 25 | 17.5% |
| `invariant-shape` | 5 | 3.5% |
| `screenshot` | 3 | 2.1% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

150 sessions.

**Ran to an end without a report:** 33 of 141 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**114,410,621 tokens** over 209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 207 of 209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,052,609 | 1,583,748 | 2,361,037 | 114,410,621 |
| messages per session | 68 | 130 | 180 | 202 | 10,332 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 40.7% |
| `engineer` | 57 | 38% |
| `atomaton` | 23 | 15.3% |
| `designer` | 6 | 4% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,063 | 46 | 26 | 4.3% |
| `read` | 789 | 28 | 0 | 3.5% |
| `grep` | 287 | 14 | 1 | 4.9% |
| `load_skill` | 164 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 128 | 0 | 1 | 0% |
| `get_issue_comments` | 118 | 1 | 0 | 0.8% |
| `commit_and_push` | 107 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 75 | 15 | 0 | 20% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 18 | 2 | 0 | 11.1% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 610 | 57.4% |
| `edit` | 260 | 24.5% |
| `open` | 117 | 11% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 70 | 42.7% |
| `testing` | 46 | 28% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.7% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## Last year

150 sessions.

**Ran to an end without a report:** 33 of 141 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**114,410,621 tokens** over 209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 207 of 209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,052,609 | 1,583,748 | 2,361,037 | 114,410,621 |
| messages per session | 68 | 130 | 180 | 202 | 10,332 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 40.7% |
| `engineer` | 57 | 38% |
| `atomaton` | 23 | 15.3% |
| `designer` | 6 | 4% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,063 | 46 | 26 | 4.3% |
| `read` | 789 | 28 | 0 | 3.5% |
| `grep` | 287 | 14 | 1 | 4.9% |
| `load_skill` | 164 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 128 | 0 | 1 | 0% |
| `get_issue_comments` | 118 | 1 | 0 | 0.8% |
| `commit_and_push` | 107 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 75 | 15 | 0 | 20% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 18 | 2 | 0 | 11.1% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 610 | 57.4% |
| `edit` | 260 | 24.5% |
| `open` | 117 | 11% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 70 | 42.7% |
| `testing` | 46 | 28% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.7% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## All time

151 sessions.

**Ran to an end without a report:** 33 of 141 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**114,410,621 tokens** over 209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 207 of 209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,052,609 | 1,583,748 | 2,361,037 | 114,410,621 |
| messages per session | 66 | 129 | 180 | 202 | 10,335 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 40.4% |
| `engineer` | 58 | 38.4% |
| `atomaton` | 23 | 15.2% |
| `designer` | 6 | 4% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,063 | 46 | 26 | 4.3% |
| `read` | 789 | 28 | 0 | 3.5% |
| `grep` | 287 | 14 | 1 | 4.9% |
| `load_skill` | 164 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 128 | 0 | 1 | 0% |
| `get_issue_comments` | 118 | 1 | 0 | 0.8% |
| `commit_and_push` | 107 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 75 | 15 | 0 | 20% |
| `write` | 66 | 1 | 0 | 1.5% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 18 | 2 | 0 | 11.1% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 610 | 57.4% |
| `edit` | 260 | 24.5% |
| `open` | 117 | 11% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 70 | 42.7% |
| `testing` | 46 | 28% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.7% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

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

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-shell-mcp/bash@untrusted` | 29 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Manual Comment** | (all) | 497 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 114 |
| Atomaton Manual Comment | `api graphql` | 95 |
| Atomaton Manual Comment | `run list` | 84 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 81 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 47 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Manual Comment | `api rate_limit` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Manual Comment | `label create` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 5 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Manual Comment | `pr list` | 5 |
| **Atomaton Patrol** | (all) | 71 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Patrol | `api graphql` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Validate PR** | (all) | 61 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton Validate PR | `api graphql` | 10 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 4 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-143` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 631 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 22:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-24 23:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 12 | 631 | 168 | Atomaton Manual Comment: 497, Atomaton Patrol: 71, Atomaton New Release: 2, Atomaton Validate PR: 61 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 22:00 | 4948 / 5000 | 4978 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 23:00 | 4991 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4990 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4845 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51696261942#1** |  |  | 41 | 8 | 5 | 2 |
| 51696261942 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51696261942 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51698990355#1** |  |  | 48 | 8 | 8 | 5 |
| 51698990355 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51698990355 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51698990355 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51699576051#1** |  |  | 2 | 0 |  |  |
| 51699576051 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51699576051 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51702726980#1** |  |  | 41 | 8 | 9 | 0 |
| 51702726980 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51702726980 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51703504994#1** |  |  | 99 | 28 | -23 | 9 |
| 51703504994 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51703504994 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51706925423#1** |  |  | 49 | 8 | 5 | 4 |
| 51706925423 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51706925423 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51706925423 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51707730890#1** |  |  | 2 | 0 |  |  |
| 51707730890 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51707730890 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51710207612#1** |  |  | 42 | 8 | 6 | 3 |
| 51710207612 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51710207612 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51710207612 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51713970862#1** |  |  | 99 | 28 | 24 | 18 |
| 51713970862 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51713970862 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51714357023#1** |  |  | 56 | 16 | 5 | 3 |
| 51714357023 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51714357023 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51714357023 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51714701496#1** |  |  | 97 | 28 | 18 | 14 |
| 51714701496 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51714701496 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51715086487#1** |  |  | 2 | 0 |  |  |
| 51715086487 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51715086487 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51715980209#1** |  |  | 99 | 28 | 17 | 8 |
| 51715980209 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51715980209 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51716654910#1** |  |  | 96 | 28 | 20 | 12 |
| 51716654910 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51716654910 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51716654910 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51717090121#1** |  |  | 96 | 28 | 25 | 9 |
| 51717090121 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51717090121 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51717090121 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51717778170#1** |  |  | 10 | 2 |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51717833246#1** |  |  | 15 | 0 | 9 | 0 |
| 51717833246 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51718565758#1** |  |  | 8 | 1 |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 2 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51718902137#1** |  |  | 45 | 8 |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 2 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51718902137 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51719758592#1** |  |  | 8 | 1 |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 2 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |

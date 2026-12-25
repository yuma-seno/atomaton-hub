# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 333 | 5.4% | 65 | 551 | 7 | 8.5 |
| Last 30 days | 476 | 8.2% | 54 | 551 | 8 | 7.4 |
| Last year | 476 | 8.2% | 54 | 551 | 8 | 7.4 |
| All time | 476 | 8.2% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 437 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

86 sessions.

**Ran to an end without a report:** 25 of 83 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**99,410,749 tokens** over 161 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.7% of that prompt was served from cache**, over the 160 of 161 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 537,904 | 1,052,609 | 1,871,591 | 2,361,037 | 99,410,749 |
| messages per session | 91 | 130 | 202 | 202 | 7,479 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 35 | 40.7% |
| `reviewer` | 35 | 40.7% |
| `atomaton` | 15 | 17.4% |
| `architect` | 1 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 607 | 10 | 0 | 1.6% |
| `bash` | 578 | 22 | 12 | 3.8% |
| `grep` | 245 | 12 | 0 | 4.9% |
| `load_skill` | 144 | 2 | 0 | 1.4% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `check_merge_readiness` | 101 | 0 | 1 | 0% |
| `get_pr` | 89 | 0 | 1 | 0% |
| `commit_and_push` | 79 | 0 | 1 | 0% |
| `get_pr_diff` | 77 | 0 | 0 | 0% |
| `get_issue` | 62 | 4 | 0 | 6.5% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `fetch` | 46 | 1 | 0 | 2.2% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `write` | 40 | 1 | 0 | 2.5% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `glob` | 33 | 0 | 0 | 0% |
| `create_pr` | 32 | 2 | 0 | 6.3% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 17 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `list` | 15 | 1 | 0 | 6.7% |
| `search_issues` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 1 | 1 | 12.5% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 299 | 51.7% |
| `edit` | 134 | 23.2% |
| `open` | 95 | 16.4% |
| `verify` | 31 | 5.4% |
| `search` | 19 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 64 | 44.4% |
| `testing` | 46 | 31.9% |
| `object-design` | 25 | 17.4% |
| `invariant-shape` | 5 | 3.5% |
| `screenshot` | 3 | 2.1% |
| `visual-design` | 1 | 0.7% |

## Last 30 days

152 sessions.

**Ran to an end without a report:** 35 of 143 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**115,846,762 tokens** over 214 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 212 of 214 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,044,285 | 1,583,748 | 2,361,037 | 115,846,762 |
| messages per session | 68 | 129 | 180 | 202 | 10,434 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 40.1% |
| `engineer` | 58 | 38.2% |
| `atomaton` | 24 | 15.8% |
| `designer` | 6 | 3.9% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,074 | 48 | 26 | 4.5% |
| `read` | 796 | 28 | 0 | 3.5% |
| `grep` | 290 | 14 | 1 | 4.8% |
| `load_skill` | 165 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 130 | 0 | 1 | 0% |
| `get_issue_comments` | 121 | 1 | 0 | 0.8% |
| `commit_and_push` | 108 | 0 | 2 | 0% |
| `get_pr` | 96 | 1 | 1 | 1% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 76 | 15 | 0 | 19.7% |
| `fetch` | 68 | 2 | 0 | 2.9% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `search_issues` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 614 | 57.2% |
| `edit` | 261 | 24.3% |
| `open` | 123 | 11.5% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 71 | 43% |
| `testing` | 46 | 27.9% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.6% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## Last year

152 sessions.

**Ran to an end without a report:** 35 of 143 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**115,846,762 tokens** over 214 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 212 of 214 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,044,285 | 1,583,748 | 2,361,037 | 115,846,762 |
| messages per session | 68 | 129 | 180 | 202 | 10,434 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 40.1% |
| `engineer` | 58 | 38.2% |
| `atomaton` | 24 | 15.8% |
| `designer` | 6 | 3.9% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,074 | 48 | 26 | 4.5% |
| `read` | 796 | 28 | 0 | 3.5% |
| `grep` | 290 | 14 | 1 | 4.8% |
| `load_skill` | 165 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 130 | 0 | 1 | 0% |
| `get_issue_comments` | 121 | 1 | 0 | 0.8% |
| `commit_and_push` | 108 | 0 | 2 | 0% |
| `get_pr` | 96 | 1 | 1 | 1% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 76 | 15 | 0 | 19.7% |
| `fetch` | 68 | 2 | 0 | 2.9% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `search_issues` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 614 | 57.2% |
| `edit` | 261 | 24.3% |
| `open` | 123 | 11.5% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 71 | 43% |
| `testing` | 46 | 27.9% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.6% |
| `visual-design` | 2 | 1.2% |
| `pipeline-setup` | 1 | 0.6% |

## All time

154 sessions.

**Ran to an end without a report:** 35 of 143 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**115,846,762 tokens** over 214 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.8% of that prompt was served from cache**, over the 212 of 214 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,762 | 1,044,285 | 1,583,748 | 2,361,037 | 115,846,762 |
| messages per session | 66 | 129 | 180 | 202 | 10,440 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 39.6% |
| `engineer` | 60 | 39% |
| `atomaton` | 24 | 15.6% |
| `designer` | 6 | 3.9% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,074 | 48 | 26 | 4.5% |
| `read` | 796 | 28 | 0 | 3.5% |
| `grep` | 290 | 14 | 1 | 4.8% |
| `load_skill` | 165 | 2 | 1 | 1.2% |
| `check_merge_readiness` | 130 | 0 | 1 | 0% |
| `get_issue_comments` | 121 | 1 | 0 | 0.8% |
| `commit_and_push` | 108 | 0 | 2 | 0% |
| `get_pr` | 96 | 1 | 1 | 1% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `get_issue` | 77 | 8 | 0 | 10.4% |
| `create_pr` | 76 | 15 | 0 | 19.7% |
| `fetch` | 68 | 2 | 0 | 2.9% |
| `write` | 66 | 1 | 0 | 1.5% |
| `get_job_log` | 62 | 0 | 0 | 0% |
| `update_pr` | 47 | 1 | 0 | 2.1% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `request_close_issue` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 40 | 1 | 1 | 2.5% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 20 | 1 | 0 | 5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `search_issues` | 15 | 1 | 0 | 6.7% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 614 | 57.2% |
| `edit` | 261 | 24.3% |
| `open` | 123 | 11.5% |
| `verify` | 44 | 4.1% |
| `search` | 32 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 71 | 43% |
| `testing` | 46 | 27.9% |
| `object-design` | 25 | 15.2% |
| `screenshot` | 14 | 8.5% |
| `invariant-shape` | 6 | 3.6% |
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
| `atomaton-github-mcp/request_close_issue` | 1 | 55 | 55.0 | `api graphql` 25, `api repos/:repo/issues/:n/comments` 16, `run list` 4, `api repos/:repo/issues/:n` 3, `issue comment` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `issue close` 1, `issue view` 1, `workflow run` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/merge_pr` | 1 | 36 | 36.0 | `api graphql` 11, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 3, `pr view` 3, `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/pulls` 1, `api repos/:repo/pulls/:n/files` 1, `api repos/:repo/rules/branches/atomaton/issue-143` 1, `pr merge` 1, `workflow run` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 3 | 33 | 11.0 | `api graphql` 6, `pr view` 6, `api repos/:repo/actions/runs` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 3, `api repos/:repo/issues/:n/comments` 3, `api repos/:repo/pulls/:n/files` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 3, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_issue_comments` | 3 | 15 | 5.0 | `api graphql` 12, `issue view` 3 |
| `atomaton-github-mcp/create_pr` | 1 | 15 | 15.0 | `api repos/:repo/issues/:n/comments` 3, `api graphql` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/issues/comments/:n` 1, `api repos/:repo/pulls` 1, `api repos/:repo/pulls/:n/files` 1, `issue comment` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/commit_and_push` | 2 | 14 | 7.0 | `api graphql` 3, `pr list` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs` 1, `api repos/:repo/issues/:n/comments` 1, `api repos/:repo/pulls` 1, `api repos/:repo/pulls/:n/files` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_issue` | 2 | 10 | 5.0 | `api graphql` 8, `issue view` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/update_pr` | 1 | 5 | 5.0 | `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/issues/:n/comments` 1, `pr edit` 1, `pr view` 1 |
| `atomaton-github-mcp/get_job_log` | 2 | 2 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 2 |
| `atomaton-github-mcp/get_workflow_run` | 1 | 2 | 2.0 | `api repos/:repo/actions/runs/:n` 1, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_branch` | 1 | 1 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 1 |
| `atomaton-github-mcp/get_pr` | 1 | 1 | 1.0 | `pr view` 1 |
| `atomaton-github-mcp/get_pr_diff` | 1 | 1 | 1.0 | `api repos/:repo/pulls/:n` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 41 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 17 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1039 |
| Atomaton Runner | `api graphql` | 281 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 207 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 137 |
| Atomaton Runner | `run list` | 96 |
| Atomaton Runner | `pr view` | 48 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 27 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-143` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Runner | `pr list` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 9 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `api repos/:repo/pulls` | 7 |
| Atomaton Runner | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-143` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-143/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-146` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue edit` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Manual Comment** | (all) | 501 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 112 |
| Atomaton Manual Comment | `api graphql` | 111 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 80 |
| Atomaton Manual Comment | `run list` | 72 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 43 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Manual Comment | `label create` | 11 |
| Atomaton Manual Comment | `api rate_limit` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 5 |
| Atomaton Manual Comment | `pr list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Manual Comment | `issue create` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue edit` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 111 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 43 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Patrol | `api graphql` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 80 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api graphql` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 7 |
| Atomaton Validate PR | `pr view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-143` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Check** | (all) | 49 |
| Atomaton Check | `api graphql` | 12 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton Check | `api repos/:repo/issues/:n` | 5 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Check | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c276c5b731e76fd09c6fe9a21889e17295c0382e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |
| Atomaton Check | `issue comment` | 1 |
| Atomaton Check | `issue edit` | 1 |
| Atomaton Check | `label create` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1782 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 3 | 91 | 16 | Atomaton Patrol: 89, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 4 | 190 | 44 | Atomaton Patrol: 89, Atomaton New Release: 2, Atomaton Manual Comment: 99 |
| 2026-12-25 02:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-25 03:00 | 21 | 1648 | 365 | Atomaton Manual Comment: 610, Atomaton Patrol: 115, Atomaton New Release: 2, Atomaton Validate PR: 80, Atomaton Runner: 826, Atomaton Check: 15 |
| 2026-12-25 04:00 | 4 | 299 | 57 | Atomaton Check: 34, Atomaton Runner: 213, Atomaton Patrol: 52 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 4991 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4990 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4977 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4980 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4652 / 5000 | 4803 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4626 / 5000 | 4782 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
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
| **51717778170#1** |  |  | 123 | 23 | 37 | 26 |
| 51717778170 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api graphql` | 35 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 3 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `label create` | 3 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `issue create` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `issue list` | 2 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `issue edit` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51717778170 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51717833246#1** |  |  | 59 | 17 | 24 | 2 |
| 51717833246 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51717833246 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51717833246 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51718565758#1** |  |  | 8 | 1 |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 2 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51718565758 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51718135775#1** |  |  | 133 | 16 | 23 | 27 |
| 51718135775 | Atomaton Runner / run | `api graphql` | 54 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51718135775 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51718135775 | Atomaton Runner / run | `issue view` | 5 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 3 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` | 2 |  |  |  |
| 51718135775 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-143` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/git/refs` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51718135775 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51718653131#1** |  |  | 8 | 0 |  |  |
| 51718653131 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51718653131 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51718653131 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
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
| **51719070956#1** |  |  | 137 | 34 | 28 | 15 |
| 51719070956 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51719070956 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51719070956 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 5 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 5 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` | 3 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51719070956 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51719758592#1** |  |  | 8 | 1 |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 2 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51719758592 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51719891382#1** |  |  | 7 | 0 |  |  |
| 51719891382 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51719891382 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51719891382 | Atomaton Check / signal-validation | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 1 |  |  |  |
| 51719891382 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51719891382 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51719891382 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51719891382 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51719424781#1** |  |  | 134 | 32 | 30 | 18 |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51719424781 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51719424781 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 4 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 3 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` | 1 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51719424781 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51719424781 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51720097828#1** |  |  | 19 | 3 |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 2 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51720097828 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-143` | 1 |  |  |  |
| **51719930179#1** |  |  | 129 | 33 | 27 | 9 |
| 51719930179 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51719930179 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51719930179 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 5 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 5 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51719930179 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51720287945#1** |  |  | 152 | 26 | 32 | 24 |
| 51720287945 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51720287945 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` | 7 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-143` | 7 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-146` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51720287945 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51720564279#1** |  |  | 141 | 15 | 29 | 27 |
| 51720564279 | Atomaton Runner / run | `api graphql` | 53 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51720564279 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-143/check-runs` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51720564279 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51721179724#1** |  |  | 34 | 5 |  |  |
| 51721179724 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51721179724 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api graphql` | 12 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `issue comment` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `issue edit` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `label create` | 1 |  |  |  |
| 51721179724 | Atomaton Check / launch-gate | `workflow run` | 1 |  |  |  |
| 51721179724 | Atomaton Check / signal-validation | `api repos/:repo/commits/c276c5b731e76fd09c6fe9a21889e17295c0382e/check-runs` | 1 |  |  |  |
| **51720872431#1** |  |  | 104 | 24 | 19 | 17 |
| 51720872431 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51720872431 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-143` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `issue edit` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| 51720872431 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51721374552#1** |  |  | 109 | 28 | -362 | -212 |
| 51721374552 | Atomaton Runner / run | `api graphql` | 39 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51721374552 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51721374552 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51721877208#1** |  |  | 52 | 0 | 41 | 5 |
| 51721877208 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 36 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51721877208 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51721877208 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51721877208 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |

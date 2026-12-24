# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 340 | 9.7% | 63 | 551 | 8 | 8.4 |
| Last 30 days | 456 | 8.6% | 53 | 551 | 8 | 7.4 |
| Last year | 456 | 8.6% | 53 | 551 | 8 | 7.4 |
| All time | 456 | 8.6% | 53 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 417 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

88 sessions.

**Ran to an end without a report:** 23 of 82 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**94,923,475 tokens** over 154 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 152 of 154 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 554,959 | 1,056,928 | 1,871,591 | 2,361,037 | 94,923,475 |
| messages per session | 96 | 146 | 202 | 202 | 7,905 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 37 | 42% |
| `reviewer` | 35 | 39.8% |
| `atomaton` | 14 | 15.9% |
| `architect` | 1 | 1.1% |
| `designer` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 673 | 16 | 0 | 2.4% |
| `bash` | 658 | 20 | 12 | 3% |
| `grep` | 239 | 12 | 0 | 5% |
| `load_skill` | 142 | 0 | 0 | 0% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `check_merge_readiness` | 99 | 0 | 1 | 0% |
| `get_pr` | 90 | 0 | 1 | 0% |
| `commit_and_push` | 83 | 0 | 1 | 0% |
| `get_pr_diff` | 76 | 0 | 0 | 0% |
| `get_issue` | 63 | 2 | 0 | 3.2% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `fetch` | 47 | 1 | 0 | 2.1% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `list_workflow_runs` | 41 | 0 | 0 | 0% |
| `write` | 41 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `create_pr` | 35 | 2 | 0 | 5.7% |
| `get_branch` | 32 | 2 | 0 | 6.3% |
| `glob` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 30 | 0 | 0 | 0% |
| `edit` | 27 | 0 | 0 | 0% |
| `merge_pr` | 22 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `create_sub_issue` | 19 | 2 | 0 | 10.5% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `list` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 1 | 1 | 10% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 333 | 50.6% |
| `edit` | 168 | 25.5% |
| `open` | 95 | 14.4% |
| `verify` | 35 | 5.3% |
| `search` | 27 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 61 | 43% |
| `testing` | 44 | 31% |
| `object-design` | 25 | 17.6% |
| `screenshot` | 7 | 4.9% |
| `invariant-shape` | 5 | 3.5% |

## Last 30 days

147 sessions.

**Ran to an end without a report:** 32 of 138 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**108,537,647 tokens** over 202 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 200 of 202 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 451,405 | 1,044,285 | 1,583,748 | 2,361,037 | 108,537,647 |
| messages per session | 66 | 130 | 180 | 202 | 10,074 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.8% |
| `engineer` | 56 | 38.1% |
| `atomaton` | 22 | 15% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,014 | 42 | 25 | 4.1% |
| `read` | 775 | 26 | 0 | 3.4% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 157 | 0 | 1 | 0% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 584 | 57.6% |
| `edit` | 240 | 23.7% |
| `open` | 114 | 11.2% |
| `verify` | 44 | 4.3% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.7% |
| `testing` | 44 | 28% |
| `object-design` | 25 | 15.9% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

## Last year

147 sessions.

**Ran to an end without a report:** 32 of 138 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**108,537,647 tokens** over 202 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 200 of 202 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 451,405 | 1,044,285 | 1,583,748 | 2,361,037 | 108,537,647 |
| messages per session | 66 | 130 | 180 | 202 | 10,074 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.8% |
| `engineer` | 56 | 38.1% |
| `atomaton` | 22 | 15% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,014 | 42 | 25 | 4.1% |
| `read` | 775 | 26 | 0 | 3.4% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 157 | 0 | 1 | 0% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 584 | 57.6% |
| `edit` | 240 | 23.7% |
| `open` | 114 | 11.2% |
| `verify` | 44 | 4.3% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.7% |
| `testing` | 44 | 28% |
| `object-design` | 25 | 15.9% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

## All time

148 sessions.

**Ran to an end without a report:** 32 of 138 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 1 session with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**108,537,647 tokens** over 202 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.5% of that prompt was served from cache**, over the 200 of 202 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 451,405 | 1,044,285 | 1,583,748 | 2,361,037 | 108,537,647 |
| messages per session | 66 | 130 | 180 | 202 | 10,077 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 40.5% |
| `engineer` | 57 | 38.5% |
| `atomaton` | 22 | 14.9% |
| `designer` | 6 | 4.1% |
| `architect` | 3 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,014 | 42 | 25 | 4.1% |
| `read` | 775 | 26 | 0 | 3.4% |
| `grep` | 284 | 14 | 1 | 4.9% |
| `load_skill` | 157 | 0 | 1 | 0% |
| `check_merge_readiness` | 127 | 0 | 1 | 0% |
| `get_issue_comments` | 115 | 1 | 0 | 0.9% |
| `commit_and_push` | 105 | 0 | 2 | 0% |
| `get_pr` | 95 | 1 | 1 | 1.1% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_issue` | 75 | 6 | 0 | 8% |
| `create_pr` | 74 | 15 | 0 | 20.3% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `write` | 65 | 0 | 0 | 0% |
| `get_job_log` | 60 | 0 | 0 | 0% |
| `update_pr` | 46 | 1 | 0 | 2.2% |
| `get_branch` | 45 | 2 | 0 | 4.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `merge_pr` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 8 | 0 | 20% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_workflow_run` | 39 | 1 | 1 | 2.6% |
| `edit` | 36 | 0 | 0 | 0% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 27 | 0 | 0 | 0% |
| `list` | 25 | 1 | 0 | 4% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `get_check_runs` | 19 | 1 | 0 | 5.3% |
| `launch_sub_agent` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_issues` | 14 | 1 | 0 | 7.1% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `search_code` | 5 | 1 | 0 | 20% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 584 | 57.6% |
| `edit` | 240 | 23.7% |
| `open` | 114 | 11.2% |
| `verify` | 44 | 4.3% |
| `search` | 32 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 67 | 42.7% |
| `testing` | 44 | 28% |
| `object-design` | 25 | 15.9% |
| `screenshot` | 13 | 8.3% |
| `invariant-shape` | 6 | 3.8% |
| `pipeline-setup` | 1 | 0.6% |
| `visual-design` | 1 | 0.6% |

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
| **Atomaton Runner** | (all) | 954 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 197 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 125 |
| Atomaton Runner | `run list` | 125 |
| Atomaton Runner | `api graphql` | 102 |
| Atomaton Runner | `pr view` | 79 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 37 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 22 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators` | 14 |
| Atomaton Runner | `pr list` | 14 |
| Atomaton Runner | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 8 |
| Atomaton Runner | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...25b2bd04c7e25335c50f24d2f759983277347153` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 4 |
| Atomaton Runner | `pr edit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ab579da9485d640975bad8cf5c7a164bd0545962` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...e00d54fa2055579c6ef7789326889a1a90c414c4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f229c8a0a30208c05e17c19eabb3ba02b64c0145` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-142` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 469 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 87 |
| Atomaton Validate PR | `run list` | 60 |
| Atomaton Validate PR | `api graphql` | 55 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 38 |
| Atomaton Validate PR | `pr view` | 34 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 26 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Validate PR | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 11 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `issue comment` | 3 |
| **Atomaton Sub-Issue Closed** | (all) | 466 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 385 |
| Atomaton Sub-Issue Closed | `api graphql` | 58 |
| Atomaton Sub-Issue Closed | `pr list` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-80` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Entry** | (all) | 300 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 81 |
| Atomaton Entry | `api graphql` | 78 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 52 |
| Atomaton Entry | `run list` | 36 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Entry | `api rate_limit` | 7 |
| Atomaton Entry | `issue view` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Entry | `label create` | 5 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Entry | `api repos/:repo/issues` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-142` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 200 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Manual Comment | `api graphql` | 42 |
| Atomaton Manual Comment | `run list` | 40 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| **Atomaton Patrol** | (all) | 187 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 104 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Patrol | `api graphql` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Check** | (all) | 57 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Check | `pr view` | 7 |
| Atomaton Check | `run list` | 7 |
| Atomaton Check | `workflow run` | 7 |
| Atomaton Check | `api repos/:repo/commits/ab579da9485d640975bad8cf5c7a164bd0545962/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/f229c8a0a30208c05e17c19eabb3ba02b64c0145/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 1 |

Total: 2633 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 13:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 3 | 74 | 8 | Atomaton Patrol: 72, Atomaton New Release: 2 |
| 2026-12-24 16:00 | 29 | 1153 | 171 | Atomaton Patrol: 95, Atomaton Validate PR: 186, Atomaton PR Closed: 7, Atomaton Manual Comment: 172, Atomaton Check: 27, Atomaton Deploy: 2, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Update: 17, Atomaton Runner: 643 |
| 2026-12-24 17:00 | 48 | 2449 | 753 | Atomaton Patrol: 174, Atomaton Sub-Issue Closed: 466, Atomaton Manual Comment: 200, Atomaton Entry: 300, Atomaton Validate PR: 415, Atomaton Check: 50, Atomaton Runner: 842, Atomaton New Release: 2 |
| 2026-12-24 18:00 | 6 | 269 | 39 | Atomaton Validate PR: 54, Atomaton Patrol: 96, Atomaton Check: 7, Atomaton Runner: 112 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 13:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 14:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4734 / 5000 | 4882 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4560 / 5000 | 4775 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 18:00 | 4534 / 5000 | 4870 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51636949683#1** |  |  | 43 | 8 |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 3 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51636949683 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51636311020#1** |  |  | 76 | 16 | 24 | 13 |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51636311020 | Atomaton Runner / run | `run list` | 11 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api graphql` | 7 |  |  |  |
| 51636311020 | Atomaton Runner / run | `pr view` | 7 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 3 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/compare/main...d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51636311020 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51637311299#1** |  |  | 8 | 1 |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51637311299 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51637454514#1** |  |  | 8 | 0 |  |  |
| 51637454514 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51637454514 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51637454514 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51637564252#1** |  |  | 42 | 11 |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 3 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637564252 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51637693981#1** |  |  | 39 | 11 |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 2 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637693981 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51638191746#1** |  |  | 8 | 1 |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51638191746 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51638290494#1** |  |  | 7 | 0 |  |  |
| 51638290494 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51638290494 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51638290494 | Atomaton Check / signal-validation | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 1 |  |  |  |
| 51638290494 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51638290494 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51638290494 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51638290494 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51638335157#1** |  |  | 7 | 1 |  |  |
| 51638335157 | Atomaton Validate PR / validate | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |  |  |  |
| 51638335157 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51638335157 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638335157 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51638335157 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638335157 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51638380079#1** |  |  | 7 | 1 |  |  |
| 51638380079 | Atomaton Validate PR / validate | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |  |  |  |
| 51638380079 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51638380079 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638380079 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51638380079 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638380079 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51637152749#1** |  |  | 129 | 27 | 37 | 22 |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51637152749 | Atomaton Runner / run | `run list` | 19 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51637152749 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51637152749 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 3 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/compare/main...25b2bd04c7e25335c50f24d2f759983277347153` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/commits/d363fe3b5bf85a9f3c3bd3f941e4b0159bbd9c16/check-runs` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51637152749 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51638569036#1** |  |  | 39 | 10 |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 2 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638569036 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51637907254#1** |  |  | 69 | 14 | 23 | 14 |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 51637907254 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api graphql` | 7 |  |  |  |
| 51637907254 | Atomaton Runner / run | `pr view` | 7 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 3 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/compare/main...25b2bd04c7e25335c50f24d2f759983277347153` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51637907254 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51638706066#1** |  |  | 119 | 31 | 26 | 10 |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51638706066 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51638706066 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 5 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/compare/main...25b2bd04c7e25335c50f24d2f759983277347153` | 3 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51638706066 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51639695688#1** |  |  | 8 | 1 |  |  |
| 51639695688 | Atomaton Validate PR / validate | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 2 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51639695688 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51639820534#1** |  |  | 7 | 0 |  |  |
| 51639820534 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51639820534 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51639820534 | Atomaton Check / signal-validation | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 1 |  |  |  |
| 51639820534 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51639820534 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51639820534 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51639820534 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51639856955#1** |  |  | 7 | 1 |  |  |
| 51639856955 | Atomaton Validate PR / validate | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 2 |  |  |  |
| 51639856955 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51639856955 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51639856955 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51639856955 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51639856955 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51639269780#1** |  |  | 112 | 27 | 26 | 10 |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51639269780 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51639269780 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 3 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/compare/main...e00d54fa2055579c6ef7789326889a1a90c414c4` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/commits/25b2bd04c7e25335c50f24d2f759983277347153/check-runs` | 1 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51639269780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51639269780 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51640061270#1** |  |  | 39 | 10 |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/commits/e00d54fa2055579c6ef7789326889a1a90c414c4/check-runs` | 2 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640061270 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51640484353#1** |  |  | 96 | 0 | 108 | 17 |
| 51640484353 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51640484353 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 79 |  |  |  |
| 51640484353 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51640484353 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51640484353 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51640484353 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51640484353 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |

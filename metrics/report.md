# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 350 | 3.7% | 65 | 551 | 7 | 8.7 |
| Last 30 days | 502 | 7.8% | 54 | 551 | 8 | 7.4 |
| Last year | 502 | 7.8% | 54 | 551 | 8 | 7.4 |
| All time | 502 | 7.8% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 463 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

90 sessions.

**Ran to an end without a report:** 25 of 89 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**108,858,013 tokens** over 172 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 170 of 172 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 532,072 | 1,090,776 | 2,361,037 | 2,884,366 | 108,858,013 |
| messages per session | 92 | 126 | 202 | 202 | 7,771 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 37 | 41.1% |
| `engineer` | 36 | 40% |
| `atomaton` | 16 | 17.8% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 673 | 10 | 0 | 1.5% |
| `bash` | 568 | 23 | 10 | 4% |
| `grep` | 272 | 16 | 0 | 5.9% |
| `load_skill` | 159 | 2 | 0 | 1.3% |
| `get_issue_comments` | 110 | 0 | 0 | 0% |
| `check_merge_readiness` | 108 | 0 | 1 | 0% |
| `get_pr` | 90 | 0 | 0 | 0% |
| `commit_and_push` | 81 | 0 | 0 | 0% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_issue` | 64 | 4 | 0 | 6.3% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `glob` | 34 | 0 | 0 | 0% |
| `create_pr` | 33 | 2 | 0 | 6.1% |
| `edit` | 33 | 0 | 0 | 0% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 18 | 0 | 0 | 0% |
| `list` | 18 | 1 | 0 | 5.6% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `search_public_issues` | 6 | 0 | 0 | 0% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 1 | 0 | 25% |
| `sync_branch` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 289 | 50.9% |
| `edit` | 122 | 21.5% |
| `open` | 109 | 19.2% |
| `verify` | 32 | 5.6% |
| `search` | 16 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 71 | 44.7% |
| `testing` | 51 | 32.1% |
| `object-design` | 28 | 17.6% |
| `invariant-shape` | 5 | 3.1% |
| `screenshot` | 3 | 1.9% |
| `visual-design` | 1 | 0.6% |

## Last 30 days

161 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**126,900,365 tokens** over 228 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 225 of 228 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 126,900,365 |
| messages per session | 69 | 129 | 180 | 202 | 11,219 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 40.4% |
| `engineer` | 62 | 38.5% |
| `atomaton` | 25 | 15.5% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,125 | 51 | 26 | 4.5% |
| `read` | 904 | 32 | 0 | 3.5% |
| `grep` | 321 | 18 | 1 | 5.6% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 141 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 115 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 28 | 1 | 0 | 3.6% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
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
| `other` | 629 | 55.9% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.5% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

161 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**126,900,365 tokens** over 228 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 225 of 228 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 126,900,365 |
| messages per session | 69 | 129 | 180 | 202 | 11,219 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 40.4% |
| `engineer` | 62 | 38.5% |
| `atomaton` | 25 | 15.5% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,125 | 51 | 26 | 4.5% |
| `read` | 904 | 32 | 0 | 3.5% |
| `grep` | 321 | 18 | 1 | 5.6% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 141 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 115 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 28 | 1 | 0 | 3.6% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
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
| `other` | 629 | 55.9% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.5% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

163 sessions.

**Ran to an end without a report:** 36 of 152 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**126,900,365 tokens** over 228 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89% of that prompt was served from cache**, over the 225 of 228 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 126,900,365 |
| messages per session | 69 | 129 | 180 | 202 | 11,225 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 65 | 39.9% |
| `engineer` | 64 | 39.3% |
| `atomaton` | 25 | 15.3% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,125 | 51 | 26 | 4.5% |
| `read` | 904 | 32 | 0 | 3.5% |
| `grep` | 321 | 18 | 1 | 5.6% |
| `load_skill` | 182 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 141 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 115 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `create_pr` | 79 | 15 | 0 | 19% |
| `get_job_log` | 68 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `get_workflow_run` | 44 | 1 | 1 | 2.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `edit` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `glob` | 36 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list` | 28 | 1 | 0 | 3.6% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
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
| `other` | 629 | 55.9% |
| `edit` | 273 | 24.3% |
| `open` | 141 | 12.5% |
| `verify` | 49 | 4.4% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 42.9% |
| `testing` | 51 | 28% |
| `object-design` | 28 | 15.4% |
| `screenshot` | 16 | 8.8% |
| `invariant-shape` | 6 | 3.3% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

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
| `atomaton-github-mcp/check_merge_readiness` | 11 | 119 | 10.8 | `pr view` 22, `api graphql` 18, `api repos/:repo/actions/runs` 11, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 11, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/pulls/:n/files` 11, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/rules/branches/main` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1 |
| `atomaton-github-mcp/request_close_issue` | 4 | 117 | 29.3 | `api graphql` 57, `api repos/:repo/issues/:n/comments` 26, `api repos/:repo/issues/:n` 10, `issue comment` 6, `issue view` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue close` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1 |
| `atomaton-github-mcp/merge_pr` | 3 | 102 | 34.0 | `api graphql` 28, `api repos/:repo/issues/:n/comments` 23, `pr view` 9, `api repos/:repo/issues/:n` 8, `workflow run` 4, `api repos/:repo/actions/runs` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 3, `api repos/:repo/pulls` 3, `api repos/:repo/pulls/:n/files` 3, `pr merge` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/rules/branches/main` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_pr` | 4 | 57 | 14.3 | `api repos/:repo/issues/:n/comments` 13, `api graphql` 6, `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/comments/:n` 5, `api repos/:repo/collaborators` 4, `api repos/:repo/pulls/:n/files` 4, `issue comment` 4, `pr create` 4, `run list` 4, `workflow run` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/commit_and_push` | 8 | 44 | 5.5 | `pr list` 8, `api graphql` 6, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/files` 5, `run list` 5, `workflow run` 5, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 9 | 43 | 4.8 | `api graphql` 34, `issue view` 9 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/update_pr` | 7 | 35 | 5.0 | `api repos/:repo/collaborators` 7, `api repos/:repo/issues/:n` 7, `api repos/:repo/issues/:n/comments` 7, `pr edit` 7, `pr view` 7 |
| `atomaton-github-mcp/get_issue` | 5 | 24 | 4.8 | `api graphql` 19, `issue view` 5 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_workflow_run` | 4 | 8 | 2.0 | `api repos/:repo/actions/runs/:n` 4, `api repos/:repo/actions/runs/:n/jobs` 4 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_pr` | 7 | 7 | 1.0 | `pr view` 7 |
| `atomaton-github-mcp/get_job_log` | 6 | 6 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 6 |
| `atomaton-github-mcp/get_pr_diff` | 6 | 6 | 1.0 | `api repos/:repo/pulls/:n` 6 |
| `atomaton-search-mcp/search_issues` | 1 | 6 | 6.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues` 1 |
| `atomaton-github-mcp/get_check_runs` | 2 | 2 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/get_branch` | 1 | 1 | 1.0 | `api repos/:repo/branches/atomaton/issue-143` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 120 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 100 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 33 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 22 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 134 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 62 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Patrol | `api graphql` | 16 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 92 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/ec61ef98632207ecb86971904095407fc964c7e8...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/statuses` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton PR Closed** | (all) | 21 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 1 |
| **Atomaton Update** | (all) | 19 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Check** | (all) | 15 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton Manual Comment** | (all) | 10 |
| Atomaton Manual Comment | `run list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| **Atomaton Deploy** | (all) | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 298 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 11 | 219 | 30 | Atomaton Patrol: 123, Atomaton Validate PR: 58, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 7, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Deploy Entry: 1 |
| 2026-12-25 14:00 | 15 | 361 | 67 | Atomaton Manual Comment: 98, Atomaton Patrol: 136, Atomaton Validate PR: 75, Atomaton PR Closed: 7, Atomaton Check: 6, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 4, Atomaton Update: 33 |
| 2026-12-25 15:00 | 11 | 164 | 28 | Atomaton Patrol: 121, Atomaton Validate PR: 22, Atomaton PR Closed: 7, Atomaton Check: 6, Atomaton Deploy: 1, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1 |
| 2026-12-25 16:00 | 24 | 236 | 36 | Atomaton Patrol: 120, Atomaton Validate PR: 66, Atomaton PR Closed: 14, Atomaton Deploy Entry: 2, Atomaton Check: 18, Atomaton Deploy: 2, Atomaton PR Entry: 12, Atomaton New Release: 2 |
| 2026-12-25 17:00 | 25 | 311 | 28 | Atomaton PR Closed: 28, Atomaton Validate PR: 101, Atomaton Deploy Entry: 3, Atomaton PR Entry: 5, Atomaton Check: 15, Atomaton Deploy: 3, Atomaton Patrol: 134, Atomaton New Release: 3, Atomaton Update: 19 |
| 2026-12-25 18:00 | 1 | 10 | 2 | Atomaton Manual Comment: 10 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 4923 / 5000 | 4973 / 5000 | 30 / 30 | 10 / 10 | 4922 / 5000 | 4943 / 5000 |
| 2026-12-25 14:00 | 4883 / 5000 | 4971 / 5000 | 30 / 30 | 10 / 10 | 4813 / 5000 | 4926 / 5000 |
| 2026-12-25 15:00 | 4964 / 5000 | 4987 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 16:00 | 4965 / 5000 | 4983 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 17:00 | 4906 / 5000 | 4967 / 5000 | 30 / 30 | 10 / 10 | 4772 / 5000 | 4916 / 5000 |
| 2026-12-25 18:00 | unknown | unknown | unknown | unknown | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51819018938#1** |  |  | 7 | 0 |  |  |
| 51819018938 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51819018938 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51819053005#1** |  |  | 99 | 14 | 38 | 6 |
| 51819053005 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 35 |  |  |  |
| 51819053005 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51819053005 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51819053005 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api graphql` | 8 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51819053005 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51819053005 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51819281543#1** |  |  | 13 | 3 |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 2 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51819281543 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51819391488#1** |  |  | 19 | 0 |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51819391488 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51819391488 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51819391488 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `api repos/:repo/statuses/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51819391488 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51819532908#1** |  |  | 0 | 0 |  |  |
| **51819498808#1** |  |  | 7 | 0 |  |  |
| 51819498808 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/61ffb0e65a02eedd22a6b3758ef87722ad8715da/check-runs` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51819498808 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51819499352#1** |  |  | 1 | 0 |  |  |
| 51819499352 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51819543403#1** |  |  | 18 | 1 |  |  |
| 51819543403 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51819543403 | Atomaton Validate PR / machinery | `api repos/:repo/compare/ec61ef98632207ecb86971904095407fc964c7e8...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 2 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `api repos/:repo/compare/ec61ef98632207ecb86971904095407fc964c7e8...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51819543403 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51819588208#1** |  |  | 1 | 0 |  |  |
| 51819588208 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51819537409#1** |  |  | 3 | 0 |  |  |
| 51819537409 | Atomaton New Release / notify | `api rate_limit` | 1 |  |  |  |
| 51819537409 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51819537409 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| **51819766833#1** |  |  | 8 | 0 |  |  |
| 51819766833 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51819766833 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51820289034#1** |  |  | 39 | 5 |  |  |
| 51820289034 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51820289034 | Atomaton Validate PR / machinery | `api repos/:repo/compare/ec61ef98632207ecb86971904095407fc964c7e8...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 2 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/statuses` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/compare/ec61ef98632207ecb86971904095407fc964c7e8...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api rate_limit` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/statuses` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...a384cd3880fb8fcc232284b6191d5d8bb8ad34c9` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51820289034 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51820550026#1** |  |  | 7 | 0 |  |  |
| 51820550026 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/a384cd3880fb8fcc232284b6191d5d8bb8ad34c9/check-runs` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51820550026 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51820550193#1** |  |  | 1 | 0 |  |  |
| 51820550193 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51820612555#1** |  |  | 1 | 0 |  |  |
| 51820612555 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51822584826#1** |  |  | 35 | 0 | 30 | 0 |
| 51822584826 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 27 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51823079815#1** |  |  | 9 | 1 |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 2 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51823534658#1** |  |  | 13 | 3 |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 2 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51823534658 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51823662787#1** |  |  | 7 | 0 |  |  |
| 51823662787 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51823662787 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51825941888#1** |  |  | 10 | 2 |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |

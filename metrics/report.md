# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 486 | 1.4% | 68 | 3,171 | 8 | 9.3 |
| Last 30 days | 749 | 5.3% | 61 | 3,171 | 8 | 8.4 |
| Last year | 749 | 5.3% | 61 | 3,171 | 8 | 8.4 |
| All time | 749 | 5.3% | 61 | 3,171 | 8 | 8.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 709 |
| `failed` | 34 |
| `context_limit` | 6 |

## Last 7 days

123 sessions.

**Ran to an end without a report:** 38 of 122 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**134,498,697 tokens** over 201 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 199 of 201 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 529,557 | 1,205,725 | 2,615,537 | 4,894,851 | 134,498,697 |
| messages per session | 92 | 125 | 152 | 159 | 10,702 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 52 | 42.3% |
| `reviewer` | 47 | 38.2% |
| `atomaton` | 20 | 16.3% |
| `designer` | 3 | 2.4% |
| `architect` | 1 | 0.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 1,044 | 18 | 0 | 1.7% |
| `bash` | 903 | 40 | 18 | 4.4% |
| `grep` | 338 | 12 | 0 | 3.6% |
| `load_skill` | 227 | 2 | 0 | 0.9% |
| `check_merge_readiness` | 137 | 0 | 1 | 0% |
| `commit_and_push` | 111 | 0 | 0 | 0% |
| `fetch` | 110 | 2 | 0 | 1.8% |
| `get_pr` | 96 | 0 | 0 | 0% |
| `get_issue_comments` | 92 | 0 | 1 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `get_job_log` | 81 | 2 | 0 | 2.5% |
| `write` | 65 | 1 | 0 | 1.5% |
| `update_pr` | 64 | 3 | 0 | 4.7% |
| `get_workflow_run` | 56 | 1 | 1 | 1.8% |
| `create_pr` | 51 | 2 | 0 | 3.9% |
| `get_issue` | 48 | 3 | 0 | 6.3% |
| `edit` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `glob` | 41 | 2 | 0 | 4.9% |
| `merge_pr` | 37 | 1 | 0 | 2.7% |
| `merge_base_into_branch` | 34 | 2 | 0 | 5.9% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `request_close_issue` | 30 | 1 | 0 | 3.3% |
| `list` | 26 | 1 | 0 | 3.8% |
| `get_branch` | 24 | 2 | 0 | 8.3% |
| `publish_draft` | 24 | 0 | 0 | 0% |
| `search_public_issues` | 23 | 0 | 0 | 0% |
| `search_issues` | 18 | 0 | 0 | 0% |
| `get_check_runs` | 16 | 0 | 0 | 0% |
| `create_sub_issue` | 13 | 2 | 0 | 15.4% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 4 | 0 | 33.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `launch_sub_agent` | 6 | 2 | 0 | 33.3% |
| `mark_ready_for_review` | 6 | 0 | 0 | 0% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly` | 3 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 1 | 0 | 33.3% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 506 | 56% |
| `edit` | 211 | 23.4% |
| `open` | 120 | 13.3% |
| `verify` | 43 | 4.8% |
| `search` | 23 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 40.1% |
| `testing` | 66 | 29.1% |
| `object-design` | 46 | 20.3% |
| `invariant-shape` | 9 | 4% |
| `screenshot` | 8 | 3.5% |
| `environment` | 2 | 0.9% |
| `reference-repos` | 2 | 0.9% |
| `visual-design` | 2 | 0.9% |
| `agent-prompt-surface` | 1 | 0.4% |

## Last 30 days

224 sessions.

**Ran to an end without a report:** 57 of 215 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**186,967,444 tokens** over 315 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 312 of 315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,844 | 1,100,488 | 2,430,040 | 4,894,851 | 186,967,444 |
| messages per session | 77 | 129 | 160 | 202 | 16,557 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 39.3% |
| `reviewer` | 88 | 39.3% |
| `atomaton` | 35 | 15.6% |
| `designer` | 9 | 4% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,648 | 75 | 39 | 4.6% |
| `read` | 1,476 | 41 | 0 | 2.8% |
| `grep` | 464 | 19 | 1 | 4.1% |
| `load_skill` | 313 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 210 | 0 | 1 | 0% |
| `commit_and_push` | 171 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 136 | 1 | 1 | 0.7% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 104 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 81 | 3 | 0 | 3.7% |
| `get_workflow_run` | 68 | 1 | 1 | 1.5% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `list_workflow_runs` | 55 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 966 | 58.6% |
| `edit` | 401 | 24.3% |
| `open` | 174 | 10.6% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 40.9% |
| `testing` | 87 | 27.8% |
| `object-design` | 56 | 17.9% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Last year

224 sessions.

**Ran to an end without a report:** 57 of 215 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**186,967,444 tokens** over 315 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 312 of 315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,844 | 1,100,488 | 2,430,040 | 4,894,851 | 186,967,444 |
| messages per session | 77 | 129 | 160 | 202 | 16,557 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 39.3% |
| `reviewer` | 88 | 39.3% |
| `atomaton` | 35 | 15.6% |
| `designer` | 9 | 4% |
| `architect` | 4 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,648 | 75 | 39 | 4.6% |
| `read` | 1,476 | 41 | 0 | 2.8% |
| `grep` | 464 | 19 | 1 | 4.1% |
| `load_skill` | 313 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 210 | 0 | 1 | 0% |
| `commit_and_push` | 171 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 136 | 1 | 1 | 0.7% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 104 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 81 | 3 | 0 | 3.7% |
| `get_workflow_run` | 68 | 1 | 1 | 1.5% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `list_workflow_runs` | 55 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 966 | 58.6% |
| `edit` | 401 | 24.3% |
| `open` | 174 | 10.6% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 40.9% |
| `testing` | 87 | 27.8% |
| `object-design` | 56 | 17.9% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## All time

232 sessions.

**Ran to an end without a report:** 57 of 215 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 8 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**186,967,444 tokens** over 315 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 312 of 315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,844 | 1,100,488 | 2,430,040 | 4,894,851 | 186,967,444 |
| messages per session | 71 | 128 | 160 | 202 | 16,600 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 92 | 39.7% |
| `reviewer` | 92 | 39.7% |
| `atomaton` | 35 | 15.1% |
| `designer` | 9 | 3.9% |
| `architect` | 4 | 1.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,648 | 75 | 39 | 4.6% |
| `read` | 1,476 | 41 | 0 | 2.8% |
| `grep` | 464 | 19 | 1 | 4.1% |
| `load_skill` | 313 | 2 | 1 | 0.6% |
| `check_merge_readiness` | 210 | 0 | 1 | 0% |
| `commit_and_push` | 171 | 0 | 2 | 0% |
| `fetch` | 157 | 4 | 0 | 2.5% |
| `get_issue_comments` | 155 | 1 | 1 | 0.6% |
| `get_pr` | 136 | 1 | 1 | 0.7% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `create_pr` | 107 | 15 | 0 | 14% |
| `get_job_log` | 104 | 2 | 0 | 1.9% |
| `write` | 101 | 1 | 0 | 1% |
| `get_issue` | 96 | 8 | 0 | 8.3% |
| `update_pr` | 81 | 3 | 0 | 3.7% |
| `get_workflow_run` | 68 | 1 | 1 | 1.5% |
| `merge_pr` | 68 | 1 | 0 | 1.5% |
| `edit` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 56 | 10 | 0 | 17.9% |
| `list_workflow_runs` | 55 | 0 | 0 | 0% |
| `get_branch` | 52 | 2 | 0 | 3.8% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `glob` | 50 | 2 | 0 | 4% |
| `list` | 42 | 1 | 0 | 2.4% |
| `get_pr_reviews` | 34 | 0 | 0 | 0% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `search_issues` | 27 | 1 | 0 | 3.7% |
| `get_check_runs` | 25 | 1 | 0 | 4% |
| `search_public_issues` | 25 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 17 | 7 | 1 | 41.2% |
| `create_root_issue` | 16 | 4 | 0 | 25% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `search_code` | 12 | 1 | 0 | 8.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 966 | 58.6% |
| `edit` | 401 | 24.3% |
| `open` | 174 | 10.6% |
| `verify` | 66 | 4% |
| `search` | 41 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 40.9% |
| `testing` | 87 | 27.8% |
| `object-design` | 56 | 17.9% |
| `screenshot` | 21 | 6.7% |
| `invariant-shape` | 12 | 3.8% |
| `visual-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `on-demand-audit`
- `project-bootstrap`
- `secrets-in-a-check`
- `vector-design`
- `web-search`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 65 | 608 | 9.4 | `pr view` 78, `api graphql` 71, `api repos/:repo/actions/runs` 65, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 65, `api repos/:repo/issues/:n/comments` 65, `api repos/:repo/pulls/:n/files` 65, `api repos/:repo/rules/branches/main` 58, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/19222fb6defa30acd7fb916bc259f865d16c99db/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...19222fb6defa30acd7fb916bc259f865d16c99db` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4e250334a61ec6e5f1f3bb8f45977ee30dd68c21/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5774c1ada19b73c440979ce9c408f26c189fdb95/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/5d8dd20886c437d86bb7143bd7faade34208c270/check-runs` 1, `api repos/:repo/commits/7dd6ab9f136668e8e9783abb5cf9b147722af152/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/92e486cca20c5c27a9ca665ab80420397415c375/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/a0fe578cf169620b8806bba3bdbbc6a2def9d33e/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/commits/fb90f74f81adc2b5b515dc2bf4e47daec1f7b577/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...4e250334a61ec6e5f1f3bb8f45977ee30dd68c21` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5774c1ada19b73c440979ce9c408f26c189fdb95` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...5d8dd20886c437d86bb7143bd7faade34208c270` 1, `api repos/:repo/compare/main...7dd6ab9f136668e8e9783abb5cf9b147722af152` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...92e486cca20c5c27a9ca665ab80420397415c375` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...a0fe578cf169620b8806bba3bdbbc6a2def9d33e` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...ca6cbf9a3fce24a3540beb8a14f8f2d876cda0d7` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `api repos/:repo/compare/main...fb90f74f81adc2b5b515dc2bf4e47daec1f7b577` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 20 | 437 | 21.9 | `api repos/:repo/issues/:n/comments` 101, `api graphql` 76, `api repos/:repo/issues/:n` 30, `workflow run` 30, `pr view` 24, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/rules/branches/main` 16, `api repos/:repo/pulls` 14, `pr merge` 14, `workflow view` 12, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/git/refs/heads/atomaton/issue-169` 4, `issue comment` 4, `api repos/:repo/git/refs/heads/atomaton/issue-189` 2, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/5a8ce2582a001cc9b0deb4ef5825af13f17bd79a/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/88c6ada0adce341e3914e0ae8c4daff0858119e3/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/d47035a961ec44ffd2ba92343e060eed1876ddd3/check-runs` 1, `api repos/:repo/commits/e922a72ed3aa20e9e8148fb68679d5ed2749b484/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/f0557cc65da2d5c43c8b01f9f434d1bb767feb97/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...5a8ce2582a001cc9b0deb4ef5825af13f17bd79a` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...88c6ada0adce341e3914e0ae8c4daff0858119e3` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...b411ae2ffee8709f1bd64ef0630c6bd87d323694` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...d47035a961ec44ffd2ba92343e060eed1876ddd3` 1, `api repos/:repo/compare/main...e922a72ed3aa20e9e8148fb68679d5ed2749b484` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f0557cc65da2d5c43c8b01f9f434d1bb767feb97` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/create_pr` | 22 | 282 | 12.8 | `api repos/:repo/issues/:n/comments` 67, `api graphql` 24, `api repos/:repo/issues/:n` 23, `api repos/:repo/issues/comments/:n` 23, `api repos/:repo/collaborators` 22, `api repos/:repo/pulls/:n/files` 22, `issue comment` 22, `pr create` 22, `run list` 22, `workflow run` 22, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 17 | 224 | 13.2 | `api graphql` 86, `api repos/:repo/issues/:n` 37, `api repos/:repo/issues/:n/comments` 34, `issue comment` 19, `issue view` 17, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `issue close` 4, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1 |
| `atomaton-github-mcp/commit_and_push` | 46 | 203 | 4.4 | `pr list` 46, `api repos/:repo/issues/:n/comments` 25, `api repos/:repo/pulls/:n/files` 24, `run list` 24, `workflow run` 24, `api graphql` 23, `api repos/:repo/actions/runs/:n/jobs` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-189` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-195` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-197` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 32 | 129 | 4.0 | `api graphql` 97, `issue view` 32 |
| `atomaton-github-mcp/update_pr` | 26 | 125 | 4.8 | `api repos/:repo/collaborators` 25, `api repos/:repo/issues/:n` 25, `api repos/:repo/issues/:n/comments` 25, `pr edit` 25, `pr view` 25 |
| `atomaton-github-mcp/merge_base_into_branch` | 15 | 88 | 5.9 | `pr list` 14, `api repos/:repo/issues/:n/comments` 12, `api repos/:repo/pulls/:n/files` 12, `pr view` 12, `run list` 12, `workflow run` 12, `api repos/:repo/actions/runs/:n/jobs` 9, `api graphql` 5 |
| `atomaton-github-mcp/get_issue` | 22 | 86 | 3.9 | `api graphql` 64, `issue view` 22 |
| `atomaton-search-mcp/search_issues` | 11 | 77 | 7.0 | `api repos/:repo/issues/:n/comments` 57, `api repos/:repo/issues` 17, `api rate_limit` 3 |
| `atomaton-github-mcp/get_workflow_run` | 23 | 46 | 2.0 | `api repos/:repo/actions/runs/:n` 23, `api repos/:repo/actions/runs/:n/jobs` 23 |
| `atomaton-github-mcp/create_root_issue` | 3 | 39 | 13.0 | `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 7, `api graphql` 6, `api repos/:repo/collaborators` 3, `issue list` 3, `issue comment` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/issues/:n/labels` 1, `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` 1, `label create` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_pr` | 37 | 37 | 1.0 | `pr view` 37 |
| `atomaton-github-mcp/get_pr_diff` | 35 | 35 | 1.0 | `api repos/:repo/pulls/:n` 35 |
| `atomaton-github-mcp/get_job_log` | 32 | 32 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 32 |
| `atomaton-github-public-mcp/search_public_issues` | 16 | 32 | 2.0 | `api rate_limit` 16, `api search/issues` 16 |
| `atomaton-github-mcp/get_pr_reviews` | 21 | 21 | 1.0 | `pr view` 21 |
| `atomaton-github-public-mcp/read_public_thread` | 8 | 19 | 2.4 | `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/reviews` 3 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 12 | 12 | 1.0 | `api repos/:repo/actions/runs` 8, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy-entry.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` 1, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 1 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 6 | 6 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/atomaton/issue-189` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_check_runs` | 5 | 5 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.50/check-runs` 1 |
| `atomaton-github-mcp/list_prs` | 2 | 3 | 1.5 | `pr list` 2, `api graphql` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 670 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 536 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 158 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 78 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 55 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 26 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 18 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 17 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 15 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 7 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 110 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `pr view` | 13 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f8b1b190c0c4c6d2d4ad248f025db7f5247518fc/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...f8b1b190c0c4c6d2d4ad248f025db7f5247518fc` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f8b1b190c0c4c6d2d4ad248f025db7f5247518fc/statuses` | 1 |
| **Atomaton Patrol** | (all) | 59 |
| Atomaton Patrol | `api graphql` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |

Total: 169 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-30 13:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-30 14:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-30 15:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-30 16:00 | 3 | 92 | 16 | Atomaton Patrol: 90, Atomaton New Release: 2 |
| 2026-12-30 17:00 | 3 | 93 | 16 | Atomaton Patrol: 91, Atomaton New Release: 2 |
| 2026-12-30 18:00 | 6 | 127 | 21 | Atomaton Patrol: 17, Atomaton Validate PR: 110 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 13:00 | 4964 / 5000 | 4973 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 14:00 | 4986 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 15:00 | 4982 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 16:00 | 4985 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 17:00 | 4986 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 18:00 | 4990 / 5000 | 4997 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52756754651#1** |  |  | 2 | 0 |  |  |
| 52756754651 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52756754651 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52760704435#1** |  |  | 41 | 8 | 10 | 3 |
| 52760704435 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52760704435 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52760704435 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52760704435 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52760704435 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52760704435 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52760704435 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52766220240#1** |  |  | 49 | 8 | 8 | 2 |
| 52766220240 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52766220240 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52766220240 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52766220240 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52766220240 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52766220240 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52766220240 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52766220240 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52767006701#1** |  |  | 2 | 0 |  |  |
| 52767006701 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52767006701 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52771011083#1** |  |  | 41 | 8 | 10 | -2 |
| 52771011083 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52771011083 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52771011083 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52771011083 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52771011083 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52771011083 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52771011083 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52776644607#1** |  |  | 49 | 8 | 4 | 4 |
| 52776644607 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52776644607 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52776644607 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52776644607 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52776644607 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52776644607 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52776644607 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52776644607 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52777402331#1** |  |  | 2 | 0 |  |  |
| 52777402331 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52777402331 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52781835566#1** |  |  | 41 | 8 | 5 | 4 |
| 52781835566 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52781835566 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52781835566 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52781835566 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52781835566 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52781835566 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52781835566 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52787718371#1** |  |  | 49 | 8 | 4 | 4 |
| 52787718371 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52787718371 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52787718371 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52787718371 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52787718371 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52787718371 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52787718371 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52787718371 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52788598024#1** |  |  | 2 | 0 |  |  |
| 52788598024 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52788598024 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52792779065#1** |  |  | 41 | 8 | 6 | 3 |
| 52792779065 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52792779065 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52792779065 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52792779065 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52792779065 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52792779065 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52792779065 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52798361381#1** |  |  | 49 | 8 | 6 | 6 |
| 52798361381 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52798361381 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52798361381 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52798361381 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52798361381 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52798361381 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52798361381 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52798361381 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52799120741#1** |  |  | 2 | 0 |  |  |
| 52799120741 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52799120741 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52803527747#1** |  |  | 42 | 8 | 6 | -9 |
| 52803527747 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api graphql` | 4 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52803527747 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52803527747 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 52803527747 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52803527747 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52803527747 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52803527747 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52809305839#1** |  |  | 17 | 0 | 3 | 2 |
| 52809305839 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52809305839 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52809305839 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52809305839 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52809305839 | Atomaton Patrol / dashboard | `api graphql` | 9 |  |  |  |
| 52809305839 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52810388030#1** |  |  | 14 | 1 |  |  |
| 52810388030 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `api repos/:repo/commits/f8b1b190c0c4c6d2d4ad248f025db7f5247518fc/check-runs` | 2 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...f8b1b190c0c4c6d2d4ad248f025db7f5247518fc` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52810388030 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52810931032#1** |  |  | 28 | 7 |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/commits/f8b1b190c0c4c6d2d4ad248f025db7f5247518fc/check-runs` | 2 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/commits/f8b1b190c0c4c6d2d4ad248f025db7f5247518fc/statuses` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...f8b1b190c0c4c6d2d4ad248f025db7f5247518fc` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52810931032 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52811756383#1** |  |  | 14 | 1 |  |  |
| 52811756383 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` | 2 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52811756383 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52812248823#1** |  |  | 27 | 6 |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` | 2 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/statuses` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52812248823 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **52812332463#1** |  |  | 27 | 6 |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/check-runs` | 2 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1e26f589a1594ba3e5d5ac14de199f23179bb8f/statuses` | 1 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/compare/df22d4bb8abf7db8c6384a5e037bef64fd0d9144...d1e26f589a1594ba3e5d5ac14de199f23179bb8f` | 1 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52812332463 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |

# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 352 | 3.7% | 66 | 551 | 7 | 8.8 |
| Last 30 days | 504 | 7.7% | 54 | 551 | 8 | 7.4 |
| Last year | 504 | 7.7% | 54 | 551 | 8 | 7.4 |
| All time | 504 | 7.7% | 54 | 551 | 8 | 7.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 465 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

92 sessions.

**Ran to an end without a report:** 26 of 91 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**109,583,619 tokens** over 173 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the 171 of 173 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 532,072 | 1,090,776 | 2,361,037 | 2,884,366 | 109,583,619 |
| messages per session | 92 | 126 | 202 | 202 | 7,937 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 38 | 41.3% |
| `engineer` | 37 | 40.2% |
| `atomaton` | 16 | 17.4% |
| `architect` | 1 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 711 | 10 | 0 | 1.4% |
| `bash` | 573 | 25 | 10 | 4.4% |
| `grep` | 273 | 16 | 0 | 5.9% |
| `load_skill` | 166 | 2 | 0 | 1.2% |
| `get_issue_comments` | 110 | 0 | 0 | 0% |
| `check_merge_readiness` | 109 | 0 | 1 | 0% |
| `get_pr` | 90 | 0 | 0 | 0% |
| `commit_and_push` | 82 | 0 | 0 | 0% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `fetch` | 65 | 2 | 0 | 3.1% |
| `get_issue` | 64 | 4 | 0 | 6.3% |
| `update_pr` | 53 | 1 | 0 | 1.9% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `list_workflow_runs` | 43 | 0 | 0 | 0% |
| `write` | 40 | 1 | 0 | 2.5% |
| `glob` | 36 | 0 | 0 | 0% |
| `edit` | 35 | 0 | 0 | 0% |
| `create_pr` | 34 | 2 | 0 | 5.9% |
| `get_branch` | 33 | 2 | 0 | 6.1% |
| `merge_base_into_branch` | 31 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `merge_pr` | 23 | 0 | 0 | 0% |
| `request_close_issue` | 23 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `get_check_runs` | 18 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 3 | 0 | 27.3% |
| `get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 10 | 0 | 0 | 0% |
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
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 291 | 50.8% |
| `edit` | 122 | 21.3% |
| `open` | 109 | 19% |
| `verify` | 35 | 6.1% |
| `search` | 16 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 44% |
| `testing` | 53 | 31.9% |
| `object-design` | 30 | 18.1% |
| `invariant-shape` | 6 | 3.6% |
| `screenshot` | 3 | 1.8% |
| `visual-design` | 1 | 0.6% |

## Last 30 days

163 sessions.

**Ran to an end without a report:** 37 of 154 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**127,625,971 tokens** over 229 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 226 of 229 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 127,625,971 |
| messages per session | 69 | 129 | 180 | 202 | 11,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 66 | 40.5% |
| `engineer` | 63 | 38.7% |
| `atomaton` | 25 | 15.3% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,130 | 53 | 26 | 4.7% |
| `read` | 942 | 32 | 0 | 3.4% |
| `grep` | 322 | 18 | 1 | 5.6% |
| `load_skill` | 189 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 142 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 116 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `create_pr` | 80 | 15 | 0 | 18.8% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `edit` | 44 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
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
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 631 | 55.8% |
| `edit` | 273 | 24.2% |
| `open` | 141 | 12.5% |
| `verify` | 52 | 4.6% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 80 | 42.3% |
| `testing` | 53 | 28% |
| `object-design` | 30 | 15.9% |
| `screenshot` | 16 | 8.5% |
| `invariant-shape` | 7 | 3.7% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## Last year

163 sessions.

**Ran to an end without a report:** 37 of 154 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**127,625,971 tokens** over 229 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 226 of 229 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 127,625,971 |
| messages per session | 69 | 129 | 180 | 202 | 11,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 66 | 40.5% |
| `engineer` | 63 | 38.7% |
| `atomaton` | 25 | 15.3% |
| `designer` | 6 | 3.7% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,130 | 53 | 26 | 4.7% |
| `read` | 942 | 32 | 0 | 3.4% |
| `grep` | 322 | 18 | 1 | 5.6% |
| `load_skill` | 189 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 142 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 116 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `create_pr` | 80 | 15 | 0 | 18.8% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `edit` | 44 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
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
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 631 | 55.8% |
| `edit` | 273 | 24.2% |
| `open` | 141 | 12.5% |
| `verify` | 52 | 4.6% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 80 | 42.3% |
| `testing` | 53 | 28% |
| `object-design` | 30 | 15.9% |
| `screenshot` | 16 | 8.5% |
| `invariant-shape` | 7 | 3.7% |
| `visual-design` | 2 | 1.1% |
| `pipeline-setup` | 1 | 0.5% |

## All time

165 sessions.

**Ran to an end without a report:** 37 of 154 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 2 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**127,625,971 tokens** over 229 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 226 of 229 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,056,928 | 2,133,107 | 2,884,366 | 127,625,971 |
| messages per session | 69 | 129 | 180 | 202 | 11,391 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 66 | 40% |
| `engineer` | 65 | 39.4% |
| `atomaton` | 25 | 15.2% |
| `designer` | 6 | 3.6% |
| `architect` | 3 | 1.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,130 | 53 | 26 | 4.7% |
| `read` | 942 | 32 | 0 | 3.4% |
| `grep` | 322 | 18 | 1 | 5.6% |
| `load_skill` | 189 | 2 | 1 | 1.1% |
| `check_merge_readiness` | 142 | 0 | 1 | 0% |
| `get_issue_comments` | 126 | 1 | 0 | 0.8% |
| `commit_and_push` | 116 | 0 | 2 | 0% |
| `get_pr` | 102 | 1 | 1 | 1% |
| `fetch` | 89 | 3 | 0 | 3.4% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `create_pr` | 80 | 15 | 0 | 18.8% |
| `get_issue` | 80 | 8 | 0 | 10% |
| `get_job_log` | 69 | 0 | 0 | 0% |
| `write` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 54 | 1 | 0 | 1.9% |
| `get_branch` | 46 | 2 | 0 | 4.3% |
| `get_workflow_run` | 45 | 1 | 1 | 2.2% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `edit` | 44 | 0 | 0 | 0% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 8 | 0 | 19.5% |
| `glob` | 38 | 0 | 0 | 0% |
| `publish_draft` | 37 | 0 | 0 | 0% |
| `list` | 33 | 1 | 0 | 3% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `get_check_runs` | 21 | 1 | 0 | 4.8% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `search_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 3 | 0 | 25% |
| `get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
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
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 631 | 55.8% |
| `edit` | 273 | 24.2% |
| `open` | 141 | 12.5% |
| `verify` | 52 | 4.6% |
| `search` | 33 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 80 | 42.3% |
| `testing` | 53 | 28% |
| `object-design` | 30 | 15.9% |
| `screenshot` | 16 | 8.5% |
| `invariant-shape` | 7 | 3.7% |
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
| `atomaton-github-mcp/get_issue` | 6 | 27 | 4.5 | `api graphql` 21, `issue view` 6 |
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
| `atomaton-files-mcp/read` | 134 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 100 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 35 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 22 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Manual Comment** | (all) | 108 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Manual Comment | `api graphql` | 24 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 17 |
| Atomaton Manual Comment | `run list` | 16 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 107 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 43 |
| Atomaton Patrol | `api graphql` | 15 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Validate PR** | (all) | 104 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api graphql` | 9 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Check** | (all) | 6 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 339 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 11 | 219 | 30 | Atomaton Patrol: 123, Atomaton Validate PR: 58, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 7, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Deploy Entry: 1 |
| 2026-12-25 14:00 | 15 | 361 | 67 | Atomaton Manual Comment: 98, Atomaton Patrol: 136, Atomaton Validate PR: 75, Atomaton PR Closed: 7, Atomaton Check: 6, Atomaton Deploy Entry: 1, Atomaton Deploy: 1, Atomaton New Release: 4, Atomaton Update: 33 |
| 2026-12-25 15:00 | 11 | 164 | 28 | Atomaton Patrol: 121, Atomaton Validate PR: 22, Atomaton PR Closed: 7, Atomaton Check: 6, Atomaton Deploy: 1, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1 |
| 2026-12-25 16:00 | 24 | 236 | 36 | Atomaton Patrol: 120, Atomaton Validate PR: 66, Atomaton PR Closed: 14, Atomaton Deploy Entry: 2, Atomaton Check: 18, Atomaton Deploy: 2, Atomaton PR Entry: 12, Atomaton New Release: 2 |
| 2026-12-25 17:00 | 30 | 364 | 40 | Atomaton PR Closed: 28, Atomaton Validate PR: 101, Atomaton Deploy Entry: 4, Atomaton PR Entry: 10, Atomaton Check: 21, Atomaton Deploy: 4, Atomaton Patrol: 174, Atomaton New Release: 3, Atomaton Update: 19 |
| 2026-12-25 18:00 | 6 | 222 | 50 | Atomaton Manual Comment: 108, Atomaton Patrol: 32, Atomaton Validate PR: 82 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 4923 / 5000 | 4973 / 5000 | 30 / 30 | 10 / 10 | 4922 / 5000 | 4943 / 5000 |
| 2026-12-25 14:00 | 4883 / 5000 | 4971 / 5000 | 30 / 30 | 10 / 10 | 4813 / 5000 | 4926 / 5000 |
| 2026-12-25 15:00 | 4964 / 5000 | 4987 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 16:00 | 4965 / 5000 | 4983 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 17:00 | 4906 / 5000 | 4967 / 5000 | 30 / 30 | 10 / 10 | 4772 / 5000 | 4916 / 5000 |
| 2026-12-25 18:00 | 4885 / 5000 | 4969 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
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
| **51822584826#1** |  |  | 75 | 12 | 54 | 2 |
| 51822584826 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 27 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51822584826 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api graphql` | 7 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51822584826 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51822948741#1** |  |  | 0 | 0 |  |  |
| **51823031434#1** |  |  | 5 | 0 |  |  |
| 51823031434 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51823031434 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51823031434 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51823031434 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51823031434 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51823079815#1** |  |  | 9 | 1 |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 2 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51823079815 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51823171065#1** |  |  | 6 | 0 |  |  |
| 51823171065 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51823171065 | Atomaton Check / signal-validation | `api repos/:repo/commits/f62f68cde6644dafbf81697a9e334f627f11e6b8/check-runs` | 1 |  |  |  |
| 51823171065 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51823171065 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51823171065 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51823171065 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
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
| **51823662390#1** |  |  | 1 | 0 |  |  |
| 51823662390 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51823697551#1** |  |  | 1 | 0 |  |  |
| 51823697551 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51825941888#1** |  |  | 108 | 34 | 25 | 12 |
| 51825941888 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api graphql` | 24 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `issue view` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51825941888 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51826570269#1** |  |  | 32 | 0 | 20 | 3 |
| 51826570269 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51826570269 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 16 |  |  |  |
| 51826570269 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51826570269 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51826570269 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51826570269 | Atomaton Patrol / dashboard | `api graphql` | 8 |  |  |  |
| 51826570269 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51827047368#1** |  |  | 8 | 1 |  |  |
| 51827047368 | Atomaton Validate PR / validate | `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` | 2 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51827047368 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51827341428#1** |  |  | 40 | 8 |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` | 2 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51827341428 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51827643766#1** |  |  | 8 | 1 |  |  |
| 51827643766 | Atomaton Validate PR / validate | `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` | 2 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51827643766 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51827983031#1** |  |  | 26 | 6 |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` | 2 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51827983031 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |

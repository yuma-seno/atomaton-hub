# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 485 | 2.7% | 65 | 1,119 | 7 | 9.0 |
| Last 30 days | 640 | 6.1% | 58 | 1,119 | 8 | 8.1 |
| Last year | 640 | 6.1% | 58 | 1,119 | 8 | 8.1 |
| All time | 640 | 6.1% | 58 | 1,119 | 8 | 8.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 601 |
| `failed` | 33 |
| `context_limit` | 6 |

## Last 7 days

129 sessions.

**Ran to an end without a report:** 39 of 128 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**148,801,502 tokens** over 228 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.1% of that prompt was served from cache**, over the 226 of 228 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 529,557 | 1,177,801 | 2,430,040 | 4,894,851 | 148,801,502 |
| messages per session | 92 | 126 | 180 | 202 | 11,244 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 51 | 39.5% |
| `reviewer` | 51 | 39.5% |
| `atomaton` | 22 | 17.1% |
| `designer` | 3 | 2.3% |
| `architect` | 2 | 1.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 1,089 | 23 | 0 | 2.1% |
| `bash` | 903 | 39 | 16 | 4.3% |
| `grep` | 364 | 16 | 0 | 4.4% |
| `load_skill` | 233 | 2 | 0 | 0.9% |
| `check_merge_readiness` | 154 | 0 | 1 | 0% |
| `get_issue_comments` | 127 | 0 | 1 | 0% |
| `commit_and_push` | 117 | 0 | 0 | 0% |
| `get_pr` | 109 | 0 | 0 | 0% |
| `get_pr_diff` | 103 | 0 | 0 | 0% |
| `get_job_log` | 96 | 0 | 0 | 0% |
| `fetch` | 82 | 3 | 0 | 3.7% |
| `write` | 73 | 1 | 0 | 1.4% |
| `get_issue` | 71 | 4 | 0 | 5.6% |
| `update_pr` | 69 | 1 | 0 | 1.4% |
| `get_workflow_run` | 59 | 1 | 1 | 1.7% |
| `create_pr` | 51 | 2 | 0 | 3.9% |
| `edit` | 50 | 0 | 0 | 0% |
| `glob` | 46 | 2 | 0 | 4.3% |
| `list_workflow_runs` | 44 | 0 | 0 | 0% |
| `merge_base_into_branch` | 42 | 1 | 0 | 2.4% |
| `get_branch` | 38 | 2 | 0 | 5.3% |
| `merge_pr` | 34 | 1 | 0 | 2.9% |
| `request_close_issue` | 32 | 1 | 0 | 3.1% |
| `list` | 30 | 1 | 0 | 3.3% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `get_check_runs` | 21 | 0 | 0 | 0% |
| `publish_draft` | 20 | 0 | 0 | 0% |
| `create_sub_issue` | 18 | 2 | 0 | 11.1% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 3 | 0 | 21.4% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_code` | 8 | 1 | 0 | 12.5% |
| `delegate` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `sync_branch` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `search_remote_code` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 500 | 55.4% |
| `edit` | 204 | 22.6% |
| `open` | 130 | 14.4% |
| `verify` | 48 | 5.3% |
| `search` | 21 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 101 | 43.3% |
| `testing` | 70 | 30% |
| `object-design` | 42 | 18% |
| `invariant-shape` | 9 | 3.9% |
| `screenshot` | 7 | 3% |
| `environment` | 2 | 0.9% |
| `visual-design` | 2 | 0.9% |

## Last 30 days

202 sessions.

**Ran to an end without a report:** 51 of 193 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**166,946,885 tokens** over 285 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 282 of 285 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,090,776 | 2,430,040 | 4,894,851 | 166,946,885 |
| messages per session | 72 | 128 | 160 | 202 | 14,722 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 80 | 39.6% |
| `engineer` | 77 | 38.1% |
| `atomaton` | 32 | 15.8% |
| `designer` | 9 | 4.5% |
| `architect` | 4 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,460 | 67 | 32 | 4.6% |
| `read` | 1,322 | 45 | 0 | 3.4% |
| `grep` | 413 | 18 | 1 | 4.4% |
| `load_skill` | 256 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 188 | 0 | 1 | 0% |
| `commit_and_push` | 152 | 0 | 2 | 0% |
| `get_issue_comments` | 143 | 1 | 1 | 0.7% |
| `get_pr` | 121 | 1 | 1 | 0.8% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `fetch` | 106 | 4 | 0 | 3.8% |
| `write` | 99 | 1 | 0 | 1% |
| `create_pr` | 98 | 15 | 0 | 15.3% |
| `get_job_log` | 96 | 0 | 0 | 0% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `update_pr` | 70 | 1 | 0 | 1.4% |
| `edit` | 60 | 0 | 0 | 0% |
| `get_workflow_run` | 59 | 1 | 1 | 1.7% |
| `merge_pr` | 57 | 1 | 0 | 1.8% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 52 | 9 | 0 | 17.3% |
| `get_branch` | 51 | 2 | 0 | 3.9% |
| `glob` | 48 | 2 | 0 | 4.2% |
| `publish_draft` | 47 | 0 | 0 | 0% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `list` | 40 | 1 | 0 | 2.5% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 840 | 57.5% |
| `edit` | 355 | 24.3% |
| `open` | 162 | 11.1% |
| `verify` | 65 | 4.5% |
| `search` | 38 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 42.2% |
| `testing` | 70 | 27.3% |
| `object-design` | 42 | 16.4% |
| `screenshot` | 20 | 7.8% |
| `invariant-shape` | 10 | 3.9% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

## Last year

202 sessions.

**Ran to an end without a report:** 51 of 193 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**166,946,885 tokens** over 285 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 282 of 285 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,090,776 | 2,430,040 | 4,894,851 | 166,946,885 |
| messages per session | 72 | 128 | 160 | 202 | 14,722 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 80 | 39.6% |
| `engineer` | 77 | 38.1% |
| `atomaton` | 32 | 15.8% |
| `designer` | 9 | 4.5% |
| `architect` | 4 | 2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,460 | 67 | 32 | 4.6% |
| `read` | 1,322 | 45 | 0 | 3.4% |
| `grep` | 413 | 18 | 1 | 4.4% |
| `load_skill` | 256 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 188 | 0 | 1 | 0% |
| `commit_and_push` | 152 | 0 | 2 | 0% |
| `get_issue_comments` | 143 | 1 | 1 | 0.7% |
| `get_pr` | 121 | 1 | 1 | 0.8% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `fetch` | 106 | 4 | 0 | 3.8% |
| `write` | 99 | 1 | 0 | 1% |
| `create_pr` | 98 | 15 | 0 | 15.3% |
| `get_job_log` | 96 | 0 | 0 | 0% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `update_pr` | 70 | 1 | 0 | 1.4% |
| `edit` | 60 | 0 | 0 | 0% |
| `get_workflow_run` | 59 | 1 | 1 | 1.7% |
| `merge_pr` | 57 | 1 | 0 | 1.8% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 52 | 9 | 0 | 17.3% |
| `get_branch` | 51 | 2 | 0 | 3.9% |
| `glob` | 48 | 2 | 0 | 4.2% |
| `publish_draft` | 47 | 0 | 0 | 0% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `list` | 40 | 1 | 0 | 2.5% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 840 | 57.5% |
| `edit` | 355 | 24.3% |
| `open` | 162 | 11.1% |
| `verify` | 65 | 4.5% |
| `search` | 38 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 42.2% |
| `testing` | 70 | 27.3% |
| `object-design` | 42 | 16.4% |
| `screenshot` | 20 | 7.8% |
| `invariant-shape` | 10 | 3.9% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

## All time

206 sessions.

**Ran to an end without a report:** 51 of 193 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**166,946,885 tokens** over 285 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.9% of that prompt was served from cache**, over the 282 of 285 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 462,663 | 1,090,776 | 2,430,040 | 4,894,851 | 166,946,885 |
| messages per session | 71 | 128 | 160 | 202 | 14,744 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 81 | 39.3% |
| `reviewer` | 80 | 38.8% |
| `atomaton` | 32 | 15.5% |
| `designer` | 9 | 4.4% |
| `architect` | 4 | 1.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,460 | 67 | 32 | 4.6% |
| `read` | 1,322 | 45 | 0 | 3.4% |
| `grep` | 413 | 18 | 1 | 4.4% |
| `load_skill` | 256 | 2 | 1 | 0.8% |
| `check_merge_readiness` | 188 | 0 | 1 | 0% |
| `commit_and_push` | 152 | 0 | 2 | 0% |
| `get_issue_comments` | 143 | 1 | 1 | 0.7% |
| `get_pr` | 121 | 1 | 1 | 0.8% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `fetch` | 106 | 4 | 0 | 3.8% |
| `write` | 99 | 1 | 0 | 1% |
| `create_pr` | 98 | 15 | 0 | 15.3% |
| `get_job_log` | 96 | 0 | 0 | 0% |
| `get_issue` | 87 | 8 | 0 | 9.2% |
| `update_pr` | 70 | 1 | 0 | 1.4% |
| `edit` | 60 | 0 | 0 | 0% |
| `get_workflow_run` | 59 | 1 | 1 | 1.7% |
| `merge_pr` | 57 | 1 | 0 | 1.8% |
| `request_close_issue` | 54 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 52 | 9 | 0 | 17.3% |
| `get_branch` | 51 | 2 | 0 | 3.9% |
| `glob` | 48 | 2 | 0 | 4.2% |
| `publish_draft` | 47 | 0 | 0 | 0% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `list` | 40 | 1 | 0 | 2.5% |
| `create_sub_issue` | 31 | 5 | 0 | 16.1% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `get_check_runs` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `search_issues` | 22 | 1 | 0 | 4.5% |
| `launch_sub_agent` | 19 | 2 | 0 | 10.5% |
| `sync_branch` | 16 | 6 | 1 | 37.5% |
| `create_root_issue` | 15 | 3 | 0 | 20% |
| `search_public_issues` | 15 | 0 | 0 | 0% |
| `mark_ready_for_review` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 13 | 0 | 0 | 0% |
| `get_issue_family` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_code` | 9 | 1 | 0 | 11.1% |
| `delegate` | 4 | 1 | 0 | 25% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 4 | 0 | 0 | 0% |
| `search_remote_code` | 4 | 1 | 0 | 25% |
| `delegate_large` | 3 | 1 | 0 | 33.3% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 840 | 57.5% |
| `edit` | 355 | 24.3% |
| `open` | 162 | 11.1% |
| `verify` | 65 | 4.5% |
| `search` | 38 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 42.2% |
| `testing` | 70 | 27.3% |
| `object-design` | 42 | 16.4% |
| `screenshot` | 20 | 7.8% |
| `invariant-shape` | 10 | 3.9% |
| `visual-design` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `pipeline-setup` | 1 | 0.4% |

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
| `atomaton-github-mcp/check_merge_readiness` | 49 | 464 | 9.5 | `pr view` 62, `api graphql` 56, `api repos/:repo/actions/runs` 49, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 49, `api repos/:repo/issues/:n/comments` 49, `api repos/:repo/pulls/:n/files` 49, `api repos/:repo/rules/branches/main` 42, `api repos/:repo/rules/branches/atomaton/issue-143` 7, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 3, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 3, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 3, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 3, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 3, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 3, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 3, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 2, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 2, `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` 2, `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` 2, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 2, `api repos/:repo/commits/b73d0f6eca89ee0165af6ec4f19cecaa9b026816/check-runs` 2, `api repos/:repo/commits/e5813d712621bb800472b8e47f65993d56da3b69/check-runs` 2, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 2, `api repos/:repo/compare/atomaton/issue-143...e5813d712621bb800472b8e47f65993d56da3b69` 2, `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` 2, `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` 2, `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` 2, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 2, `api repos/:repo/compare/main...b73d0f6eca89ee0165af6ec4f19cecaa9b026816` 2, `api repos/:repo/commits/016c55d11be214b6bc0f479bd7680c73e79e3ce3/check-runs` 1, `api repos/:repo/commits/10c958c848bf068f5c1a1fcbe3c6adc39de23523/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/167cd4795a60e562d2dea583216ba2b6cc19cfd1/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/1c31e68091b7c551dd8295a173441503b53d760f/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/53d216d27d5ec9aed9eb920b1d98eedaf904b1e0/check-runs` 1, `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` 1, `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` 1, `api repos/:repo/commits/8881127c7ff721e91b409906e5e90711a9e37989/check-runs` 1, `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` 1, `api repos/:repo/commits/8e0480ece4251b1f90e4c4d1b08b801b72412be9/check-runs` 1, `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/ceec8415a993b04c9fd199e99f2f0e79f9900efe/check-runs` 1, `api repos/:repo/commits/cfe394eb2f66da843e63c89383ff3376ce9f6f88/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/e2d5c659e86368c0609f55dd6d22b073ab0f0bcf/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/commits/ef4252a94852ff74f7a4b4dac5de1ca781710bfa/check-runs` 1, `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` 1, `api repos/:repo/commits/f7c818dcfe7a07e93884a7efa2a5008a116600f7/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...10c958c848bf068f5c1a1fcbe3c6adc39de23523` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...ef4252a94852ff74f7a4b4dac5de1ca781710bfa` 1, `api repos/:repo/compare/main...016c55d11be214b6bc0f479bd7680c73e79e3ce3` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...167cd4795a60e562d2dea583216ba2b6cc19cfd1` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...1c31e68091b7c551dd8295a173441503b53d760f` 1, `api repos/:repo/compare/main...53d216d27d5ec9aed9eb920b1d98eedaf904b1e0` 1, `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` 1, `api repos/:repo/compare/main...5ad8a01046477f1c92eaa0a5f49699b39a565aa7` 1, `api repos/:repo/compare/main...8881127c7ff721e91b409906e5e90711a9e37989` 1, `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` 1, `api repos/:repo/compare/main...8e0480ece4251b1f90e4c4d1b08b801b72412be9` 1, `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...ceec8415a993b04c9fd199e99f2f0e79f9900efe` 1, `api repos/:repo/compare/main...cfe394eb2f66da843e63c89383ff3376ce9f6f88` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...e2d5c659e86368c0609f55dd6d22b073ab0f0bcf` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/compare/main...f462a92a1d14d3ab5e5450801778f090e8915a46` 1, `api repos/:repo/compare/main...f7c818dcfe7a07e93884a7efa2a5008a116600f7` 1, `run list` 1 |
| `atomaton-github-mcp/merge_pr` | 13 | 296 | 22.8 | `api repos/:repo/issues/:n/comments` 68, `api graphql` 55, `api repos/:repo/issues/:n` 20, `workflow run` 19, `pr view` 18, `api repos/:repo/actions/runs` 12, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 12, `api repos/:repo/pulls/:n/files` 12, `api repos/:repo/rules/branches/main` 10, `api repos/:repo/pulls` 9, `pr merge` 9, `api repos/:repo/collaborators/yuma-seno/permission` 7, `workflow view` 7, `api repos/:repo/git/refs/heads/atomaton/issue-169` 3, `issue comment` 3, `api repos/:repo/rules/branches/atomaton/issue-143` 2, `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` 1, `api repos/:repo/commits/14466659f261e40ceb5c1fa7234bf21d5d25d935/check-runs` 1, `api repos/:repo/commits/16ae8c03acce68ba62b2c41febaefecb439c6cd9/check-runs` 1, `api repos/:repo/commits/239a82d0beda74aacf59d7a64319ce68e958bd9f/check-runs` 1, `api repos/:repo/commits/4ec3e80cd014291f064ca8201bcc67977ccab6d2/check-runs` 1, `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` 1, `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` 1, `api repos/:repo/commits/93bc36f132952689b39284b76d98e64bfaea4d17/check-runs` 1, `api repos/:repo/commits/abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87/check-runs` 1, `api repos/:repo/commits/cff78fa7df92705bcad069596d0f601caa682ad3/check-runs` 1, `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` 1, `api repos/:repo/commits/ebc8c0421ce963805b8c08c06510c19ba634d526/check-runs` 1, `api repos/:repo/compare/atomaton/issue-143...239a82d0beda74aacf59d7a64319ce68e958bd9f` 1, `api repos/:repo/compare/atomaton/issue-143...4ec3e80cd014291f064ca8201bcc67977ccab6d2` 1, `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` 1, `api repos/:repo/compare/main...14466659f261e40ceb5c1fa7234bf21d5d25d935` 1, `api repos/:repo/compare/main...16ae8c03acce68ba62b2c41febaefecb439c6cd9` 1, `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` 1, `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` 1, `api repos/:repo/compare/main...93bc36f132952689b39284b76d98e64bfaea4d17` 1, `api repos/:repo/compare/main...abf5ca3dbb857ddc9f874459c9c27bc7c1ad2f87` 1, `api repos/:repo/compare/main...cff78fa7df92705bcad069596d0f601caa682ad3` 1, `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` 1, `api repos/:repo/compare/main...ebc8c0421ce963805b8c08c06510c19ba634d526` 1, `api repos/:repo/git/refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/refs/heads/atomaton/issue-182` 1 |
| `atomaton-github-mcp/create_pr` | 16 | 209 | 13.1 | `api repos/:repo/issues/:n/comments` 49, `api graphql` 18, `api repos/:repo/issues/:n` 17, `api repos/:repo/issues/comments/:n` 17, `api repos/:repo/collaborators` 16, `api repos/:repo/pulls/:n/files` 16, `issue comment` 16, `pr create` 16, `run list` 16, `workflow run` 16, `api repos/:repo/actions/runs/:n/jobs` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/request_close_issue` | 12 | 188 | 15.7 | `api graphql` 76, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/issues/:n` 28, `issue comment` 14, `issue view` 12, `run list` 4, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 3, `issue close` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1 |
| `atomaton-github-mcp/commit_and_push` | 32 | 143 | 4.5 | `pr list` 32, `api graphql` 18, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/pulls/:n/files` 16, `run list` 16, `workflow run` 16, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-143` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-141` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-147` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-151` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-170` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-175` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-github-mcp/get_issue_comments` | 23 | 93 | 4.0 | `api graphql` 70, `issue view` 23 |
| `atomaton-github-mcp/update_pr` | 18 | 90 | 5.0 | `api repos/:repo/collaborators` 18, `api repos/:repo/issues/:n` 18, `api repos/:repo/issues/:n/comments` 18, `pr edit` 18, `pr view` 18 |
| `atomaton-github-mcp/merge_base_into_branch` | 10 | 64 | 6.4 | `pr list` 10, `api repos/:repo/issues/:n/comments` 9, `api repos/:repo/pulls/:n/files` 9, `pr view` 9, `run list` 9, `workflow run` 9, `api repos/:repo/actions/runs/:n/jobs` 8, `api graphql` 1 |
| `atomaton-github-mcp/get_issue` | 13 | 55 | 4.2 | `api graphql` 42, `issue view` 13 |
| `atomaton-search-mcp/search_issues` | 7 | 40 | 5.7 | `api repos/:repo/issues/:n/comments` 30, `api repos/:repo/issues` 9, `api rate_limit` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 39 | 19.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/issues/:n` 4, `issue comment` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/ref/heads/atomaton/issue-143` 2, `workflow run` 2, `issue edit` 1, `label create` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_workflow_run` | 15 | 30 | 2.0 | `api repos/:repo/actions/runs/:n` 15, `api repos/:repo/actions/runs/:n/jobs` 15 |
| `atomaton-github-mcp/create_root_issue` | 2 | 30 | 15.0 | `api repos/:repo/issues/:n/comments` 10, `api graphql` 6, `api repos/:repo/issues/:n` 4, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `issue comment` 1 |
| `atomaton-github-mcp/get_pr_diff` | 26 | 26 | 1.0 | `api repos/:repo/pulls/:n` 26 |
| `atomaton-github-mcp/get_job_log` | 25 | 25 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 25 |
| `atomaton-github-mcp/get_pr` | 24 | 24 | 1.0 | `pr view` 24 |
| `atomaton-github-public-mcp/search_public_issues` | 9 | 18 | 2.0 | `api rate_limit` 9, `api search/issues` 9 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 14 | 14 | 1.0 | `pr view` 14 |
| `atomaton-github-public-mcp/read_public_thread` | 6 | 14 | 2.3 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/edit_sub_issue_body` | 1 | 8 | 8.0 | `api graphql` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `issue edit` 1 |
| `atomaton-github-mcp/get_branch` | 5 | 5 | 1.0 | `api repos/:repo/branches/atomaton/issue-179` 3, `api repos/:repo/branches/atomaton/issue-143` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_check_runs` | 4 | 4 | 1.0 | `api repos/:repo/commits/atomaton/issue-143/check-runs` 2, `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` 1, `api repos/:repo/commits/6aa0a0cce9a0a947580309b46aa945d4569e9d1a/check-runs` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 2 | 2 | 1.0 | `api repos/:repo/pulls/:n/comments` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 2 | 2 | 1.0 | `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1 |
| `atomaton-github-mcp/list_prs` | 1 | 2 | 2.0 | `api graphql` 1, `pr list` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 531 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 364 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 113 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 37 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 24 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 21 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 16 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 5 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 3379 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 685 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 408 |
| Atomaton Runner | `run list` | 401 |
| Atomaton Runner | `api graphql` | 378 |
| Atomaton Runner | `pr view` | 201 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 113 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 110 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 106 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 89 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 75 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 66 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 65 |
| Atomaton Runner | `api rate_limit` | 54 |
| Atomaton Runner | `workflow run` | 54 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 51 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 48 |
| Atomaton Runner | `pr list` | 40 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 38 |
| Atomaton Runner | `api repos/:repo/collaborators` | 33 |
| Atomaton Runner | `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` | 14 |
| Atomaton Runner | `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...06ff3deaa1c91e0739b0f0411716a0dd0c7da446` | 10 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` | 9 |
| Atomaton Runner | `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` | 9 |
| Atomaton Runner | `api repos/:repo/compare/main...0a2b1edbdf5aace3c49ec2fac079c18008ae008f` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` | 8 |
| Atomaton Runner | `issue comment` | 7 |
| Atomaton Runner | `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...61e24398746c5598429f1bb74bc79c42ee9938a6` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `label create` | 6 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 5 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `pr edit` | 5 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-179` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...5a6a9d166687215579c26d26ea4b261019431e8e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...9ac925623312452728db0b2c5360f69d3cfd4c85` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-179` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` | 2 |
| Atomaton Runner | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/965c9c1442019f9e0142afa79cc2b4161f062ffd/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-182` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Validate PR** | (all) | 812 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 124 |
| Atomaton Validate PR | `run list` | 88 |
| Atomaton Validate PR | `pr view` | 79 |
| Atomaton Validate PR | `api graphql` | 60 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 51 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 49 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 39 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 37 |
| Atomaton Validate PR | `workflow run` | 34 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 28 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 28 |
| Atomaton Validate PR | `workflow view` | 21 |
| Atomaton Validate PR | `release download` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/465d0c0986e410981ab554cffeb97f281cbc3fb5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/965c9c1442019f9e0142afa79cc2b4161f062ffd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/65707933152b9fda8dca2501b7091ab3cacb9aa8...9b2607c0ea7e58fe6df3c6888c57cb1270d16484` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d47aa5c7ea250b02fc8dd22af7e70dd75181a481...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `issue list` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3f56051316e5977f5521b962b8142ba9f58a217c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/583b8b47d423b6c62555737907218c54f7822637/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/84f204aeaf05433aa07ded1ad1f6be7b943fe1b6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...9b2607c0ea7e58fe6df3c6888c57cb1270d16484` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Patrol** | (all) | 480 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 273 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 89 |
| Atomaton Patrol | `api graphql` | 42 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 11 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/465d0c0986e410981ab554cffeb97f281cbc3fb5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/965c9c1442019f9e0142afa79cc2b4161f062ffd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Manual Comment** | (all) | 291 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Manual Comment | `run list` | 49 |
| Atomaton Manual Comment | `api graphql` | 44 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 31 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/4-settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl/settings.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl2/people-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-desktop.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/impl3/rows-mobile.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/1-active.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/2-needs.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/3-done.png` | 1 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton-hub/business-docs/designs/:n/v2/4-settings.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-169` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton Merge Queue** | (all) | 232 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 64 |
| Atomaton Merge Queue | `pr view` | 25 |
| Atomaton Merge Queue | `api graphql` | 16 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 12 |
| Atomaton Merge Queue | `workflow run` | 10 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 9 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Merge Queue | `issue comment` | 8 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 6 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 4 |
| Atomaton Merge Queue | `pr merge` | 4 |
| Atomaton Merge Queue | `run list` | 4 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Merge Queue | `workflow view` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...cf8883b1bae4fc6eeccbde5f3fcec670a374b066` | 2 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 2 |
| Atomaton Merge Queue | `api rate_limit` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/465d0c0986e410981ab554cffeb97f281cbc3fb5/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/965c9c1442019f9e0142afa79cc2b4161f062ffd/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/9b2607c0ea7e58fe6df3c6888c57cb1270d16484...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...465d0c0986e410981ab554cffeb97f281cbc3fb5` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...6612ceffdf018a7abb6b60a2aae60c7f2f10ba36` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...932def811c41381f80fcc9302824583e3c245902` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...965c9c1442019f9e0142afa79cc2b4161f062ffd` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...9b2607c0ea7e58fe6df3c6888c57cb1270d16484` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...eb46e84a526eabe025979a54795283cdd690d131` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-169` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-174` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-181` | 1 |
| Atomaton Merge Queue | `api repos/:repo/statuses/f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |
| **Atomaton Check** | (all) | 136 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 24 |
| Atomaton Check | `pr view` | 20 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 17 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Check | `run list` | 13 |
| Atomaton Check | `workflow run` | 13 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Check | `api repos/:repo/commits/5a6a9d166687215579c26d26ea4b261019431e8e/check-runs` | 3 |
| Atomaton Check | `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/8ae7fa2f8e10ae0204ecfe5f00aec4acfd30efb4/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/06ff3deaa1c91e0739b0f0411716a0dd0c7da446/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3f56051316e5977f5521b962b8142ba9f58a217c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/465d0c0986e410981ab554cffeb97f281cbc3fb5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/583b8b47d423b6c62555737907218c54f7822637/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5ad8a01046477f1c92eaa0a5f49699b39a565aa7/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/61e24398746c5598429f1bb74bc79c42ee9938a6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6612ceffdf018a7abb6b60a2aae60c7f2f10ba36/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84f204aeaf05433aa07ded1ad1f6be7b943fe1b6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/932def811c41381f80fcc9302824583e3c245902/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/965c9c1442019f9e0142afa79cc2b4161f062ffd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9ac925623312452728db0b2c5360f69d3cfd4c85/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/eb46e84a526eabe025979a54795283cdd690d131/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f462a92a1d14d3ab5e5450801778f090e8915a46/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 54 |
| Atomaton Sub-Issue Closed | `api graphql` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-181` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-182` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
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
| Atomaton Update | `api repos/:repo/statuses/9b2607c0ea7e58fe6df3c6888c57cb1270d16484` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 5421 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 12:00 | 3 | 48 | 0 | Atomaton Patrol: 46, Atomaton New Release: 2 |
| 2026-12-26 13:00 | 13 | 528 | 102 | Atomaton Patrol: 108, Atomaton Entry: 112, Atomaton Validate PR: 45, Atomaton Runner: 204, Atomaton Check: 7, Atomaton New Release: 2, Atomaton Manual Comment: 38, Atomaton PR Closed: 12 |
| 2026-12-26 14:00 | 27 | 1246 | 295 | Atomaton Patrol: 155, Atomaton Manual Comment: 223, Atomaton Validate PR: 151, Atomaton Check: 29, Atomaton Runner: 686, Atomaton New Release: 2 |
| 2026-12-26 15:00 | 63 | 2933 | 618 | Atomaton Validate PR: 346, Atomaton Check: 62, Atomaton Runner: 1935, Atomaton Deploy: 4, Atomaton Patrol: 253, Atomaton Entry: 1, Atomaton Manual Comment: 281, Atomaton PR Closed: 28, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 112 | 5245 | 1166 | Atomaton Validate PR: 766, Atomaton Manual Comment: 461, Atomaton Deploy: 3, Atomaton Runner: 3191, Atomaton Check: 111, Atomaton Patrol: 398, Atomaton Entry: 291, Atomaton New Release: 2, Atomaton Merge Queue: 22 |
| 2026-12-26 17:00 | 72 | 2980 | 605 | Atomaton Validate PR: 365, Atomaton Merge Queue: 210, Atomaton Check: 65, Atomaton Deploy: 3, Atomaton Runner: 1593, Atomaton Patrol: 480, Atomaton Sub-Issue Closed: 54, Atomaton Manual Comment: 177, Atomaton PR Closed: 7, Atomaton Deploy Entry: 0, Atomaton New Release: 4, Atomaton Update: 19, Atomaton Entry: 3 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 12:00 | 4989 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4863 / 5000 | 4935 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4777 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 4433 / 5000 | 4810 / 5000 | 22 / 30 | 10 / 10 | 4709 / 5000 | 4968 / 5000 |
| 2026-12-26 16:00 | 4102 / 5000 | 4647 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 17:00 | 3823 / 5000 | 4534 / 5000 | 30 / 30 | 10 / 10 | 4753 / 5000 | 4874 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51982249973#1** |  |  | 15 | 1 |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...cf8883b1bae4fc6eeccbde5f3fcec670a374b066` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51982249973 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51982249407#1** |  |  | 8 | 1 |  |  |
| 51982249407 | Atomaton Validate PR / validate | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 2 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51982249407 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51982400686#1** |  |  | 7 | 1 |  |  |
| 51982400686 | Atomaton Validate PR / validate | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 2 |  |  |  |
| 51982400686 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51982400686 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51982400686 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51982400686 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51982400686 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51982406542#1** |  |  | 3 | 0 |  |  |
| 51982406542 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51982406542 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51982406542 | Atomaton Check / signal-validation | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 1 |  |  |  |
| **51982436222#1** |  |  | 18 | 3 |  |  |
| 51982436222 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 2 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51982436222 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51982521125#1** |  |  | 16 | 4 |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 3 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51982521125 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51981926455#1** |  |  | 133 | 30 | 104 | 48 |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51981926455 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51981926455 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51981926455 | Atomaton Runner / run | `workflow run` | 5 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 3 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51981926455 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/commits/0a2b1edbdf5aace3c49ec2fac079c18008ae008f/check-runs` | 1 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51981926455 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51981926455 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51982537973#1** |  |  | 58 | 9 |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 14 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `pr view` | 6 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api graphql` | 4 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `workflow run` | 3 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/statuses` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/commits/9b2607c0ea7e58fe6df3c6888c57cb1270d16484/check-runs` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/commits/cf8883b1bae4fc6eeccbde5f3fcec670a374b066/check-runs` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/compare/9b2607c0ea7e58fe6df3c6888c57cb1270d16484...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...9b2607c0ea7e58fe6df3c6888c57cb1270d16484` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...cf8883b1bae4fc6eeccbde5f3fcec670a374b066` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/git/refs/heads/atomaton/issue-174` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `api repos/:repo/statuses/f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `pr merge` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51982537973 | Atomaton Merge Queue / advance | `workflow view` | 1 |  |  |  |
| **51982617690#1** |  |  | 1 | 0 |  |  |
| 51982617690 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51982653994#1** |  |  | 18 | 1 |  |  |
| 51982653994 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51982653994 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d47aa5c7ea250b02fc8dd22af7e70dd75181a481...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 2 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `api repos/:repo/compare/d47aa5c7ea250b02fc8dd22af7e70dd75181a481...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51982653994 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51982828338#1** |  |  | 7 | 0 |  |  |
| 51982828338 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51982828338 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51982627542#1** |  |  | 98 | 29 | 58 | 19 |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51982627542 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-174` | 1 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51982627542 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51982627542 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51982627542 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51983032967#1** |  |  | 24 | 4 |  |  |
| 51983032967 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51983032967 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d47aa5c7ea250b02fc8dd22af7e70dd75181a481...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 2 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/compare/d47aa5c7ea250b02fc8dd22af7e70dd75181a481...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51983032967 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51982564235#1** |  |  | 126 | 32 | 103 | 34 |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51982564235 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51982564235 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/commits/5e0a19fe829b629c130cb35cbe2a62892a53a589/check-runs` | 6 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/compare/main...5e0a19fe829b629c130cb35cbe2a62892a53a589` | 4 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-179` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51982564235 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51983161142#1** |  |  | 21 | 4 |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `pr view` | 4 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/statuses` | 2 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 2 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api rate_limit` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...f220f1d782773d9df1aaeb896c07ed34e28a6762` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51983161142 | Atomaton Merge Queue / advance | `pr merge` | 1 |  |  |  |
| **51983213201#1** |  |  | 7 | 0 |  |  |
| 51983213201 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/f220f1d782773d9df1aaeb896c07ed34e28a6762/check-runs` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51983213201 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51983215376#1** |  |  | 135 | 0 | 146 | 14 |
| 51983215376 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51983215376 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 123 |  |  |  |
| 51983215376 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 6 |  |  |  |
| 51983215376 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51983215376 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51983215376 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51983418610#1** |  |  | 8 | 1 |  |  |
| 51983418610 | Atomaton Validate PR / validate | `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` | 2 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51983418610 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51983553315#1** |  |  | 7 | 1 |  |  |
| 51983553315 | Atomaton Validate PR / validate | `api repos/:repo/commits/b411ae2ffee8709f1bd64ef0630c6bd87d323694/check-runs` | 2 |  |  |  |
| 51983553315 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51983553315 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51983553315 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51983553315 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51983553315 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51983647094#1** |  |  | 3 | 0 |  |  |
| 51983647094 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51983647094 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |

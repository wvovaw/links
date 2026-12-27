# Ledger

Working ledger for the **current delivery cycle**, maintained by the orchestrator. It is the
orchestrator's recovery map after compaction and the user's view of progress while work runs.

Copy this template to `LEDGER.md` in the coordinator's workspace at cycle start. The root file is
gitignored and orchestrator-local: never commit it, never put it on a task branch, and never edit it
from a worker worktree. It survives branch switches, rebases and worktree merges in the coordinator
checkout because git does not track it. Workers get the decisions and context they need from their
task brief, not from this file.

Orca is the source of truth for the Task graph, dependencies, dispatch ids and dispatch state
(`orca orchestration task-list`, `worker-list`, `dispatch-show`, `dispatch-show --task`). This
ledger maps plan tasks to Orca Task ids and is the orchestrator's recovery map and evidence/notes
log. Start work only from `task-list --ready`; reconcile the table against Orca on every wake and
after compaction.

- One file, one cycle: when the cycle is merged, move the plan to `docs/plans/archive/` and delete
  `LEDGER.md`, `DECISIONS.md` and the cycle's `.scratch/tasks|reports|reviews` files. Specs
  (`docs/specs/`) stay permanent.
- Update the task table on every wake and append to the progress log; never rewrite earlier lines.
- Decisions themselves live in `DECISIONS.md`. The ledger records which `D-xxx` applies and keeps
  operational notes, deferred findings and open questions.
- After a context compaction, trust this ledger, `orca orchestration task-list` / `worker-list` and
  `git log` over memory, and resume from the last unfinished line.

## Identity

- Plan: `docs/plans/YYYY-MM-DD-<topic>.md`
- Spec: `docs/specs/YYYY-MM-DD-<topic>-design.md`
- Orca Run: `<run_id>`
- Coordinator workspace: `<absolute path>` (branch `<branch>`, base commit `<sha>`)

## Tasks

| Plan task | Orca task | Title | Deps | Worker / dispatch | Branch / PR | Status | Review | Decision |
| --------- | --------- | ----- | ---- | ----------------- | ----------- | ------ | ------ | -------- |
| T1        | `task_…`  |       |      | `ctx_…`           |             |        |        |          |

Status values: `pending`, `running`, `awaiting-review`, `fixing`, `accepted`, `blocked`, `merged`.

## Pre-flight scan

Shared files/interfaces (one row per pair of tasks that share a file or interface):

| Tasks | Shared file/interface | Check | Finding / ruling |
| ----- | --------------------- | ----- | ---------------- |
|       |                       |       |                  |

Self-consistency (one row per task: tests specified vs code specified, files created vs files
touched):

| Task | Check | Finding |
| ---- | ----- | ------- |
|      |       |         |

## Deferred findings and parked items

P2 notes and parked findings that the final whole-branch review must triage:

- `T<N>` — `<finding>` — parked / deferred, see `D-xxx` if ruled.

## Notes and open questions

- Orchestrator notes that are not decisions: blockers, questions for the user, links to evidence.

## Progress log

Append only, one line per event:

- `<task>`: Orca task `<task_id>` created (deps: `<blocking plan tasks>`); brief `.scratch/tasks/<task-id>.md`.
- `<task>`: dispatched `<dispatch_id>` (`<role>`, `<model>`); branch `<branch>`, worktree `<path>`.
- `<task>`: `worker_done` — status, commits, tests; evidence checked.
- `<task>`: review by `<dispatch_id>` — `BLOCK | OK with notes | OK`; P1 list.
- `<task>`: fix round `<r>/5` — findings addressed / open; re-review verdict.
- `<task>`: accepted; PR `<number>` based on `<base>`.
- `<task>`: merged; children `<tasks>` rebased/retargeted.
- Cycle: final review `<dispatch_id>` — verdict; cleanup done.

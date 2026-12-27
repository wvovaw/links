---
name: orca-orchestration
description: >
  Run work as the orchestrator: a design spec, an implementation plan, and an Orca Run with a Task
  DAG of supervised workers in their own worktrees, fresh read-only review, a capped fix loop,
  Orca task state and a cycle decision log. Use when planning or executing multi-task, parallel or
  stacked work with Orca.
---

# Orca orchestration

Durable rules, artifact locations and role definitions are in
[`docs/orchestration.md`](../../../docs/orchestration.md). Role prompts are in
[`.agents/roles/`](../../roles/). This skill is the procedure.

## Before the first worker

1. Resolve the Orca executable: `$ORCA_CLI_COMMAND`, else `orca-ide` on Linux, else `orca`. Never
   run bare `orca` on Linux (it is the screen reader).
2. Run `ORCA skills get orchestration` once and follow that version-matched guide. Load its
   references when relevant: `coordinator-loop` for Task DAGs, `parallel-start` for several workers
   at once, `recovery-and-cleanup` for failed/unknown workers, `placement-and-remote` for another
   machine or project.
3. Read the approved spec (`docs/specs/`) and plan (`docs/plans/`). If the user wants new work,
   follow `docs/planning.md`: interview, spec approval, plan approval, then execution.
4. Self-review the plan: spec coverage, step ambiguity, cross-task type consistency, review focus
   and proportion. Fix the plan inline.
5. Create the cycle decision log from its template if absent by copying
   `docs/templates/DECISIONS.md` to `DECISIONS.md` in the coordinator workspace. It is gitignored and
   local to that workspace; never commit it or put it on a task branch. Read it so you do not reopen
   settled decisions. Task state lives in Orca Tasks, not in a ledger file.
6. Create the Run and one Task per plan task:

```text
ORCA orchestration run-create --environment local --objective "<cycle goal>"
ORCA orchestration task-create --environment local --task-title "<task>" \
  --spec-file <path> --deps '["<parent_task_id>"]'
```

7. Run the pre-flight conflict scan (every pair of tasks sharing a file/interface, every task's
   internal consistency) and append the tables to the active plan under `## Pre-flight scan`. Rule on
   each conflict before dispatch — the spec is the binding authority — and record the decision in
   `DECISIONS.md`. Orca Tasks are the single task tracker: plan blocking edges become `--deps`, and
   you start a worker only for a task `task-list --ready` reports. Keep task state current in Orca
   (`task-update --id <task_id> --status <status> --result '<outcome, commit, PR>'` when the
   coordinator records acceptance; active workers use `task-update --note` for progress). Use Orca
   decision gates (`gate-create --task <task_id> --question … --options …`, `gate-list`,
   `gate-resolve`) when a decision blocks a task.
8. Write each task brief to `.scratch/tasks/<task-id>.md` in the coordinator workspace from the
   plan section. It must be self-contained: `Goal`, `Role` path (`.agents/roles/implementer.md`), base
   branch and worktree, scope and out-of-scope, files/interfaces, acceptance criteria with evidence,
   required skills, verification commands, budget, report path (`.scratch/reports/<task-id>.md` in
   the worker's worktree), the task-relevant decisions quoted from `DECISIONS.md` (workers in other
   worktrees cannot see that file), decision protocol and report format. Never paste the whole plan
   or files into the brief.

## Dispatch

On every wake, start the tasks `task-list --ready` shows. Start independent workers together (load
`parallel-start`), up to about four at once, then end the turn so Orca can wake you.

```text
ORCA orchestration worker-start --environment local --task <task_id> \
  --worktree new-child --name <short-task-name> --repo <selector> \
  --base-branch <parent-branch> --agent opencode2 \
  --model <role.model> --effort <role.effort>
```

- Read `model`/`effort` from the role frontmatter (implementer: `opencode-go/deepseek-v4.1-flash`
  `high`; reviewer: `openrouter/meta/muse-ember-1.1` `xhigh`). Override for a task only when
  complexity justifies it (cheap model for mechanical work, stronger for a stuck fix loop) and
  record it in the task result (or `DECISIONS.md` if it is a real choice).
- Let Orca create worktrees; never create one by hand for a worker. Use an exact `--repo` when the
  coordinator workspace is not the repository checkout.
- The brief starts with: `You are the <role> worker. Read .agents/roles/<role>.md and follow it.`
- Never wrap workers in shell scripts with lock files, `pgrep` loops or delimiter signals. Orca
  gives `worker_done`, `worker-read`, `worker-list`, `send`, `dispatch-show`.
- The orchestrator does not implement or fix code itself. It plans, dispatches, adjudicates and
  records.

## While work runs

- Worker questions arrive as wakes. Answer with
  `ORCA orchestration reply --id <message_id> --body '<answer>'`. If the decision changes product
  scope, visual direction, public contracts, budget or adds an external dependency, ask the user
  first (keep the worker waiting with `send --thread-id`). After answering a task-level fork, append
  a `D-xxx` entry to `DECISIONS.md` yourself.
- Orca (`task-list --full`, `worker-list`, `dispatch-show`, `gate-list`) is the source of truth for
  task graph, statuses, results, dispatches and blocking decisions; update it via `task-update` and
  `gate-*` rather than keeping a duplicate ledger. Only the orchestrator writes `DECISIONS.md`; it
  lives in the coordinator workspace, is never committed and never appears in worker worktrees.
- After context compaction, read `DECISIONS.md`, the plan/spec, `task-list --full`, `worker-list`,
  `dispatch-show`, `gate-list` and `git log` instead of trusting memory; never re-dispatch a
  completed task.
- Keep worker replies short; read reports from `.scratch/reports/<task-id>.md` in the worker
  worktree and keep review packages in `.scratch/reviews/` in the coordinator workspace.

## Review loop

On `worker_done`:

1. Check evidence in the reply/report: commit, files, commands and results. Re-run a check only for
   a gap or contradiction. Record the accepted result in the Orca Task via `task-update`.
2. Build a review package in `.scratch/reviews/<task-id>.diff` with the commit list, stat and
   `git diff <base>...<head>` plus the brief and report paths.
3. Start a fresh read-only reviewer worker (`--agent opencode2`,
   `--model openrouter/meta/muse-ember-1.1 --effort xhigh`) in the task worktree with the brief,
   report path (`.scratch/reports/<task-id>.md`), review package path, spec path and the
   task-relevant decisions quoted from `DECISIONS.md` (the reviewer's worktree does not contain
   that file). Tell it to read `.agents/roles/reviewer.md`, which follows
   `.agents/skills/code-review/SKILL.md`.
4. On `BLOCK`: send the P1 findings verbatim to the **same** implementer dispatch
   (`send --to dispatch:<id> --subject '<task> fixes' --body '<findings>'`). The implementer verifies
   each finding, may push back with evidence, fixes valid ones, re-runs covering tests and updates
   the report. Send the fix diff (`<previous head>...<new head>`) to the **same** reviewer dispatch
   for a scoped re-review.
5. Repeat up to five fix rounds (`1–3` same implementer; at the cap the orchestrator adjudicates
   each open finding — park with a reasoned ruling or rule on the smallest change, recorded in
   `DECISIONS.md`). P2 findings never enter the fix loop: fix only when small and scope-neutral,
   otherwise defer with a `D-xxx` entry in `DECISIONS.md` for the final review.
6. Accept on `OK`/`OK with notes`, update the Orca Task (`task-update --id <task_id> --status completed
   --result '<commit, PR, verdict>'`), and open the PR with the stack parent as base (or let the
   implementer do it if the brief allows). Evidence goes to the PR body/comments or CI.

## Finish the cycle

- After a parent PR merges, rebase/retarget its children immediately, rebuild the GitHub stack and
  verify each child diff contains only its own changes. A cleanup task starts from real `master`
  after dependent stacks merge.
- After all tasks are accepted, run the final whole-branch review: fresh reviewer worker over
  `merge-base..HEAD` with the deferred/parked `D-xxx` entries from `DECISIONS.md`. Send the full
  finding list to one fix worker, then one scoped re-review; no second fix wave — residual findings
  go to the user.
- When the user has merged the work, verify `master`, move the plan to `docs/plans/archive/`, delete
  the coordinator-local `DECISIONS.md` and the cycle's `.scratch/tasks|reviews` files. Leave
  `docs/specs/` in place. If the coordinator workspace is ever replaced mid-cycle, copy those
  ignored files to the new workspace first.

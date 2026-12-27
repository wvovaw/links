---
name: orca-orchestration
description: >
  Run multi-task, parallel and stacked work in this repo as an Orca Run with a Task DAG of
  supervised workers: self-contained task specs, Orca-managed worktrees, a fresh read-only review
  loop, orchestrator-owned decisions and stack-safe merges. Use when a plan has dependent or
  independent tasks, stacked PRs, or when asked to orchestrate work with Orca workers instead of
  doing everything in one session.
---

# Orca orchestration

Durable rules (roles, decisions, stacks, shared files, evidence, composition with Superpowers)
live in [`docs/orchestration.md`](../../../docs/orchestration.md). This skill is the procedure.
Superpowers keeps ownership of brainstorming, spec/plan writing and TDD/verification practices;
this skill replaces its execution transport (`subagent-driven-development` / `executing-plans`)
once the plan is turned into Orca Tasks.

## Before the first worker

1. Resolve the Orca executable per the installed orchestration skill: `$ORCA_CLI_COMMAND`, else
   `orca-ide` on Linux, else `orca`. Never run bare `orca` on Linux — there it is the screen reader.
2. Run `ORCA skills get orchestration` once and follow that version-matched guide. Load its
   references when the situation matches: `coordinator-loop` for Task DAGs, `parallel-start` for
   several workers at once, `recovery-and-cleanup` for failed/unknown workers,
   `placement-and-remote` for another machine or project.
3. Decide what is a task and what is not: anything that edits code, takes more than a short turn or
   needs its own branch is a task with its own Orca worker. Quick bounded read-only checks can stay
   as native subagents in the coordinator.
4. Write the plan's task specs as files (one per task). A spec is self-contained: goal, scope and
   out-of-scope, base branch, acceptance criteria with evidence, required commands/open
   verification, constraints (budget, shared-file ownership, no push/PR unless allowed, no
   background processes left running) and the decision protocol below.

## Start the Run and its Task graph

```text
ORCA orchestration run-create --environment local --objective "<cycle goal>"
ORCA orchestration task-create --environment local --task-title "<task>" \
  --spec-file <path> --deps '["<parent_task_id>"]'
ORCA orchestration task-list --environment local --ready --brief
```

Roots have no `--deps`; a child lists its parent task id. On every wake, start the tasks
`task-list --ready` shows. Start independent workers together (load the `parallel-start`
reference), up to about four at once, then end the turn so Orca can wake you.

```text
ORCA orchestration worker-start --environment local --task <task_id> \
  --worktree new-child --name <short-task-name> --repo <selector> \
  --base-branch <parent-branch> --agent opencode2 \
  --model <model> --effort <level>
```

- Let Orca create worktrees; never make one yourself for a worker. Pass an exact `--repo` when the
  coordinator's workspace is not the repository checkout, and `--base-branch` to stack a child on
  its parent branch.
- Models: implementer `opencode-go/deepseek-v4.1-flash` at `high`; reviewer
  `openrouter/meta/muse-ember-1.1` at `xhigh`. A reviewer is always a fresh worker, never a
  follow-up to the implementer.
- Never wrap workers in shell scripts with lock files, `pgrep` loops or delimiter signals
  (`E1_DONE`). Orca gives you `worker_done`, `worker-read`, `worker-list` and `send`.

## Questions and decisions

Put the decision protocol in every task spec: a worker that hits a serious fork must ask the
coordinator instead of choosing silently — `ask` and end its turn as a supervised Orca worker, or
`DECISION NEEDED: <question>` with options and a recommendation in a final report.

- A question wake from a worker is answered with
  `ORCA orchestration reply --id <message_id> --body '<answer>'`; if the user must decide, ask the
  user first and keep the worker waiting (`send --to dispatch:<id> --thread-id <message_id> ...`).
- After answering a task-level decision, append a `D-xxx` entry to `DECISIONS.md` yourself (see
  its format). Decisions already fixed by the spec or plan are cited, not re-logged.

## Review loop

When a worker reports `worker_done`:

1. Check its evidence: commit, changed files, commands and results. Re-run a check only if the
   report has a gap or contradiction.
2. Start a fresh read-only reviewer worker on the task branch/commit with the diff range
   (`git diff <base>...<head>`) and the spec + standards paths. It returns
   `Verdict: BLOCK | OK with notes | OK`.
3. `BLOCK`: send the P1 fixes to the **same** implementer dispatch
   (`send --to dispatch:<id> --subject '...' --body '...'`), then send the fix commit to the same
   reviewer dispatch for re-review. Repeat until `OK` or `OK with notes`.
4. Accept, then open the PR with the stack parent as its base (or tell the implementer to do so if
   the brief allows it). Put evidence in the PR body/comments; no `/tmp` links.

## After a merge

When a parent PR merges, immediately rebase and retarget every child branch/PR on the new base,
rebuild the GitHub stack and verify each child diff contains only its own changes. A cleanup task
starts from the real `master` after dependent stacks are merged — not from a temporary integration
branch. Verify the final state on `master`.

## Task spec template

```markdown
Goal: what to build/fix.
Base: branch and base commit; work only in your worktree.
Scope: exact files/areas in scope; out of scope.
Acceptance: concrete criteria, each with evidence type.
Verification: commands to run (pnpm verify floor) and browser checks if UI.
Constraints: budget, shared-file ownership (never edit shared locales unless assigned),
no push/PR unless allowed, stop any dev server/watcher before reporting.
Decisions: do not settle serious forks silently. Ask the coordinator and wait ...
Report: outcome, changed files, commands + results, risks, next step.
```

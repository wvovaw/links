# Orchestration

How work is organised in this repository. The **orchestrator** is the central figure: the
user-facing chat owns the plan, the Orca Run and its Task graph, accepts evidence, answers worker
questions and keeps the cycle artifacts. Workers are flexible agents launched through Orca; the
procedure lives in [`.agents/skills/orca-orchestration/SKILL.md`](../.agents/skills/orca-orchestration/SKILL.md).

## Artifacts

| Artifact                 | Location                                        | Lifetime                       | Owner                    |
| ------------------------ | ----------------------------------------------- | ------------------------------ | ------------------------ |
| Design spec              | `docs/specs/YYYY-MM-DD-<topic>-design.md`       | permanent                      | orchestrator + user      |
| Implementation plan      | `docs/plans/YYYY-MM-DD-<topic>.md`              | one cycle, archived on merge   | orchestrator + user      |
| Plan archive             | `docs/plans/archive/`                           | permanent                      | repo                     |
| Role prompts             | `.agents/roles/<role>.md`                       | permanent                      | repo                     |
| Orca Run / Tasks / gates | Orca runtime (`run-*`, `task-*`, `gate-*`)      | one cycle                      | Orca (source of truth)   |
| Decision log             | `DECISIONS.md` (coordinator workspace, ignored) | one cycle, deleted when merged | orchestrator             |
| Cycle template           | `docs/templates/DECISIONS.md`                   | permanent                      | repo                     |
| Run scratch              | `.scratch/` (ignored, coordinator workspace)    | one run, deleted at cycle end  | orchestrator             |
| PR evidence              | PR body/comments, CI artifacts                  | permanent                      | implementer/orchestrator |

### Specs

A spec is written before implementation and approved by the user. It records intent and why, goals,
non-goals and anti-goals, constraints, the approaches considered with their trade-offs, decisions
already made, and what is left to the builder. It is not a plan: it says what must be true, not how
to type it. Format and naming are in [`docs/specs/README.md`](specs/README.md); the interview → spec →
plan regulation is in [`docs/planning.md`](planning.md).

### Plans and tasks

A plan is written from the approved spec and approved before execution. Every plan has:

- **Header:** goal, architecture, spec link, global constraints (exact values copied from the spec),
  review focus (the failure modes or input classes most likely to bite, each with a test in the
  owning task).
- **Stack topology:** branches and PR bases; a task is one PR within its declared budget.
- **Tasks:** each task names files and interfaces (what it consumes and produces), scope and out of
  scope, acceptance criteria with evidence, required checks, budget and steps. Steps carry the exact
  test assertion or signature they pin, not a transcript of the implementation.
- **Self-review:** before dispatch, the orchestrator checks spec coverage, step ambiguity, type
  consistency between tasks, review focus and proportion, then fixes the plan inline.

The plan is the active task list for one cycle. Before dispatch, the orchestrator writes a
self-contained task brief for each task into `.scratch/tasks/` from the plan section, adding the role
path, worktree/branch, report path and decision protocol. Specs are permanent; plans move to
`docs/plans/archive/` when the cycle is merged; briefs and reports are scratch and deleted at cycle
end.

### Tasks and decisions

- **Orca Run/Tasks are the single task tracker.** Each plan task becomes one Orca Task with its
  blocking edges as `--deps`; the orchestrator starts workers only for tasks `task-list --ready`
  reports. Task status (`pending`, `ready`, `dispatched`, `completed`, `failed`, `blocked`), task
  specs/results, dispatch ids and worker progress notes live in Orca, not in a duplicate file:
  `task-list --full` shows specs and results, `task-update --id <task_id> --status … --result …`
  records the coordinator's acceptance/result, active workers use `task-update --note` for passive
  progress, and `worker-list` / `dispatch-show` / `worker-read` cover dispatches. No custom task
  ledger duplicates them.
- **Decision gates** (`gate-create --task <task_id> --question … --options …`, `gate-list`,
  `gate-resolve`) live in Orca for decisions that block a task; worker `ask` remains the normal path
  for questions. Once settled, a real fork is recorded in `DECISIONS.md`.
- **`DECISIONS.md` is the only custom cycle log.** It records every fork the orchestrator settled
  itself (or after asking the user), with why, alternatives and impact, plus deferred/parked review
  rulings that the final whole-branch review must triage. It starts from
  `docs/templates/DECISIONS.md` and lives at the root of the **coordinator's workspace**;
  gitignored, local and never committed. Only the orchestrator writes it; workers never edit or read
  it.
- **The pre-flight conflict scan** is appended to the active plan (`docs/plans/...`) under
  `## Pre-flight scan`; conflicts are ruled before dispatch with the spec as the binding authority
  and each ruling is recorded in `DECISIONS.md`.
- **Recovery after compaction** needs no custom file: read `DECISIONS.md`, the plan/spec,
  `orca orchestration task-list --full`, `worker-list`, `dispatch-show`, `gate-list` and
  `git log`, then resume. Never re-dispatch a completed task from memory.

### Cycle files across branches and worktrees

Branch switches, rebases and merges must never touch the cycle log, so the decision log is not a
tracked file:

- `DECISIONS.md` and the coordinator's `.scratch/tasks|reviews/` live in the coordinator's own
  workspace (the checkout or worktree the orchestrator chat runs in). They are listed in
  `.gitignore`, so `git switch`, `git rebase`, `git merge` and `git pull` in that workspace leave
  them alone; task branches and PRs never contain them and cannot conflict on them.
- Workers run in separate Orca worktrees and never see those files. The orchestrator puts the task's
  relevant decisions and constraints into the task brief, and sends any new decision to a running
  worker with `send`; reviewer briefs carry the decisions that constrain the review. Worker
  escalations arrive by Orca mail (`ask`); the orchestrator records the answer in `DECISIONS.md`
  and passes it back.
- An implementer writes its report to `.scratch/reports/<task-id>.md` in its own worktree (ignored
  there too); the reviewer reads it there, and the task result in Orca notes the commit range and
  worktree path. The orchestrator's review package lives in `.scratch/reviews/<task-id>.diff` and is
  passed by absolute path.
- Keep the coordinator workspace on its own branch/checkout and never check out task branches in
  it. If the coordinator workspace is replaced, copy `DECISIONS.md` and `.scratch/` to the new
  workspace before discarding the old one. Do not run `git clean -fdx` in the coordinator workspace
  while a cycle is active: it deletes ignored cycle files.
- One coordinator chat and one cycle per workspace; two concurrent cycles use two coordinator
  workspaces so their `DECISIONS.md` files cannot overwrite each other.

### Work scratch

`.scratch/` is the repo's gitignored scratch space. In the coordinator workspace it holds
`.scratch/tasks/` (task briefs) and `.scratch/reviews/` (diff packages); an implementer worktree
holds its own `.scratch/reports/` for its report. Artifacts are handed to workers by file path,
never pasted wholesale into dispatches. Never reference `.scratch/` or `/tmp` from a PR; final
evidence belongs in the PR or CI.

## Roles

Role prompts live in [`.agents/roles/`](../.agents/roles/): plain markdown files independent of any
harness's subagent config. The repository has no `.opencode/agents/` or `.pi/agents/` rosters; Orca
starts a top-level worker session and the brief tells it which role file to follow. Every skill a
brief, role or doc names is vendored in [`.agents/skills/`](../.agents/skills/), so no task depends
on a user-global skill or another machine's setup.

- **Orchestrator** — plans, scans the plan, creates the Run/Tasks, dispatches workers, answers
  questions, records decisions, checks evidence, runs the review loop, opens and
  retargets PRs, runs the final whole-branch review and closes the cycle. It does not implement or
  fix code itself: controller fixes skip review and pollute coordination context.
- **Implementer** — one task, its own worktree/branch; writes code/tests and commits, runs the
  gate, reports evidence. Escalates serious forks instead of choosing silently.
- **Reviewer** — fresh read-only worker per task; follows
  [`.agents/skills/code-review/SKILL.md`](../.agents/skills/code-review/SKILL.md) (two axes:
  Standards and Spec) and returns `Verdict: BLOCK | OK with notes | OK`.
- **Scaling roles** — add a `<role>.md` in `.agents/roles/` with `name`, `description`, `model`,
  `effort` frontmatter and the prompt; reference it from this file and the orchestration skill.
  Future roles such as `scout`, `researcher`, `orchestrator` or `debugger` are added the same way.

Role frontmatter holds the default launch options (`model`, `effort`) passed to `worker-start`. The
orchestrator may pick a cheaper model for a purely mechanical task or a stronger one when a fix loop
keeps failing, following the model-selection principle below, and records the override in the task
result (or `DECISIONS.md` when it is a real choice).

## Flow

1. **Spec** — the orchestrator helps the user settle the design and writes the spec; the user
   approves it before planning.
2. **Plan** — the orchestrator writes and self-reviews the plan; the user approves it before
   execution.
3. **Run setup** — `orca orchestration run-create`, one `task-create` per plan task with its
   blocking edges as `--deps`, then the pre-flight scan: every pair of tasks sharing a file/interface
   and every task's internal consistency is appended to the active plan under `## Pre-flight scan`.
   Conflicts are ruled before dispatch, with the spec as the binding authority; rulings are recorded
   in `DECISIONS.md`.
4. **Dispatch** — start the tasks `task-list --ready` shows, at most about four independent workers
   at once, each in its own Orca worktree (`new-child`, `--base-branch` parent). Workers report
   `worker_done`; questions arrive by Orca wake and are answered with `reply`.
5. **Review** — for each `worker_done`, check the evidence (re-run only for a gap or contradiction),
   write a review package (`git diff <base>...<head>` plus report), and start a fresh read-only
   reviewer worker. P1 findings go to the same implementer dispatch; the fix is re-reviewed by the
   same reviewer on the scoped fix diff.
6. **Fix loop** — five rounds maximum per task. Rounds 1–3 resume the original implementer; if
   still open at the cap, the orchestrator adjudicates each finding: park it with a reasoned ruling
   or rule on the smallest change, recorded in `DECISIONS.md`. P2 items are fixed if small or
   deferred with a `D-xxx` ruling. The orchestrator never edits code itself.
7. **Accept and PR** — once the verdict is `OK` or `OK with notes` and evidence is present, accept
   and open the PR (or let the implementer do it if the brief allows) with the stack parent as base.
8. **Merge discipline** — after any parent PR merges, immediately rebase/retarget children on the
   new base, rebuild the stack and verify each child diff contains only its own changes. A cleanup
   task starts from real `master` after dependent stacks merge, never from a temporary integration
   branch.
9. **Final whole-branch review** — after all tasks of a stack/cycle are accepted, a fresh reviewer
   worker reviews the complete diff, including the deferred/parked `D-xxx` entries in `DECISIONS.md`.
   Fixes are one worker for the whole finding list, followed by one scoped re-review; there is no
   second fix wave — residual findings go to the user.
10. **Finish** — when the user has merged the work, verify the final state on `master`, move the
    plan to `docs/plans/archive/`, delete `DECISIONS.md` and the cycle's `.scratch/` files, and
    leave specs in place.

## Decisions

A subagent that hits a serious fork must not pick silently: it asks the coordinator (`ask` and end
turn) with the question, options and recommendation, and waits.

- Task-level forks inside the approved scope are decided by the orchestrator, answered, and
  appended to `DECISIONS.md` as `D-xxx`.
- Forks that change product scope, visual direction, public contracts, task budget or add an
  external dependency go to the user first; the entry records the question and the resolution.
- Choices already fixed by the spec, plan or an existing decision are cited, not re-logged.
- In a fix loop, a finding that contradicts the plan text is a ruling opportunity: weigh it against
  the spec, rule, and record the decision before acting on it.
- Irreversible or destructive actions, security-sensitive actions and outward side effects (push to
  a shared branch, merge, publish) always stop for the user.

## Shared files and evidence

- `apps/web/src/shared/locales/*` is the collision point for parallel stacks. Either a foundation
  task delivers the strings before parallel work starts, or one task owns the locale files and
  other stacks are serialised around it. Parallel tasks never edit shared locales they do not own.
- `pnpm verify` is the floor for any task touching packages; UI tasks report browser checks as text
  or computed values, not screenshots read into the coordinator session.
- P2 findings are report-only: fix only when small (roughly ten lines) and scope-neutral; otherwise
  record as deferred tech debt for the final review.
- Workers stop dev servers, watchers and other background processes they start before reporting.
- Evidence lives in the PR body/comments or CI; never link ephemeral `/tmp` or `.scratch/` files.

## Practices

The workflow keeps these practices:

- Spec before build and user approval of spec and plan.
- Plans that pin interfaces, global constraints and a review-focus list instead of prose.
- A pre-flight conflict scan before the first task and rulings recorded before execution.
- Orca Tasks as durable task state and `DECISIONS.md` as durable decision memory across context
  compaction; files for briefs, reports and diff packages so the orchestrator's context stays for
  coordination.
- Fresh implementer and fresh read-only reviewer per task, a whole-branch final review, and a
  capped fix loop with explicit adjudication.
- TDD evidence (RED then GREEN) where the task requires it; verification with fresh evidence before
  any completion claim.
- Skeptical review reception: the implementer verifies findings and may push back with evidence
  instead of complying blindly.
- Independent domains only in parallel; worktree isolation for every task; cleanup of scratch
  artifacts when the work is merged.

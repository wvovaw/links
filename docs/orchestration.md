# Orchestration

How multi-task, parallel and stacked work is organised in this repository. The step-by-step
procedure lives in [`.agents/skills/orca-orchestration/SKILL.md`](../.agents/skills/orca-orchestration/SKILL.md);
this file holds the durable rules.

## Roles

- **Coordinator** — the user-facing chat. Owns the plan, the Orca Run and its Task graph, accepts
  evidence, answers worker questions and maintains `DECISIONS.md`.
- **Implementer worker** — one supervised Orca session per task in its own Orca-managed worktree.
  Writes code, tests and commits, runs the task gates, reports back. Does not push or open PRs
  unless the task brief says so.
- **Reviewer** — a fresh read-only worker per task, separate from the implementer. Reviews the task
  diff against the spec and repository standards and returns a verdict.

The active role roster for this flow is [`.opencode/agents/`](../.opencode/agents/):
`implementer`, `reviewer`, `scout` and `researcher`. The Pi roster in `.pi/agents/` is left as
configured and is not part of the Orca flow. Bounded read-only checks that are not a task of their
own may run as native subagents inside the coordinator; anything that edits code, runs long or
needs its own worktree is an Orca worker.

## Decisions

`DECISIONS.md` is the orchestrator's decision log for one delivery cycle. Its lifecycle and format
are defined at the top of that file.

- A subagent that hits a serious fork — API or architecture choice, new external dependency, scope
  ambiguity, conflicting spec/evidence, budget overflow, shared-file ownership — must not pick
  silently. It asks the coordinator (`ask` and end turn for an Orca worker; `DECISION NEEDED:` for
  a native subagent) with the question, options and its recommendation, and waits.
- The orchestrator answers. If the spec, plan or an existing decision already settles the point, it
  cites that and resumes the worker. If the fork is task-level and inside the approved scope, it
  decides, answers, and appends a `D-xxx` entry to `DECISIONS.md` itself.
- If the fork changes product scope, visual direction, public contracts, the task budget or adds an
  external dependency, the orchestrator asks the user first, then records the question and the
  outcome as the decision.
- `DECISIONS.md` is removed once the cycle is merged. Do not link it from permanent docs.

## Composition with Superpowers

Superpowers (declared in `.pi/settings.json`, with specs and plans in `docs/superpowers/`) stays
the planning and quality layer; this flow owns execution transport.

- `brainstorming` and `writing-plans` still produce the spec and plan in `docs/superpowers/` before
  execution starts. Orca orchestration turns that plan into a Run and Tasks.
- `test-driven-development`, `verification-before-completion`, `receiving-code-review` and
  `systematic-debugging` remain per-task practices inside workers.
- Do not run Superpowers `subagent-driven-development` or `executing-plans` alongside Orca workers
  for the same plan: that would double-dispatch every task and create a second ledger. Those skills
  apply only when work really executes as native subagents in one session.
- Superpowers' "Rulings, not stalls" belongs to the orchestrator: the orchestrator decides
  task-level forks and records them in `DECISIONS.md` instead of `.superpowers/sdd/*/progress.md`.
  Its four stop conditions (irreversible/destructive action, security-sensitive action, outward
  side effect such as push/merge/publish, plan broken enough that every path is a guess) still go
  to the user.
- Superpowers `using-git-worktrees` detects an existing linked worktree and does not create another;
  workers in Orca-managed worktrees follow that. The coordinator does not create worktrees by hand.
- `requesting-code-review`'s generic reviewer dispatch is replaced by the read-only reviewer worker
  from `.opencode/agents/reviewer.md`; do not run a second independent review of the same task.

## Stacks and merges

- One task is one PR, based on the previous branch of its stack, within the task budget declared in
  the plan; report before splitting instead of silently exceeding it.
- As soon as a parent PR is merged, rebase and retarget the children on the new base and rebuild
  the GitHub stack; verify each child diff contains only its own changes and that every PR is
  mergeable. Never leave a PR based on an already-merged feature branch.
- Squash-merges rewrite history, so long-lived stacked branches must be synced after every merge
  rather than waiting for the end of the cycle.
- A final cleanup task starts from the real `master` after the dependent stacks are merged. Do not
  park it on a temporary integration branch unless that branch is explicitly part of the plan and
  the final state on `master` is verified.

## Shared files

- `apps/web/src/shared/locales/*` is the main collision point for parallel stacks. Either the strings
  a stack needs are delivered by a foundation task before parallel work starts, or a task brief
  names itself as the owner of the locale files and other stacks are serialised around it.
  Parallel tasks do not edit shared locale files they do not own.

## Evidence and gates

- `pnpm verify` is the floor for any task touching packages; UI tasks also report browser checks as
  text/computed values, not screenshots read into the coordinator session.
- Evidence belongs in the PR body, PR comments or CI artifacts — never ephemeral `/tmp` links.
- P1 findings must be fixed in the same task session and re-reviewed. P2 findings are report-only:
  fix only when the change is small (roughly ten lines) and does not widen scope, otherwise record
  them as notes or follow-up tech debt.
- Workers stop any dev server, watcher or other background process they start before reporting
  done.

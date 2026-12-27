# Decisions

Decision log for the **current delivery cycle**, written by the orchestrator while the work is in
progress and read by the user at the end to see which forks came up and how they were resolved.

Copy this template to `DECISIONS.md` in the coordinator's workspace at cycle start. The root file is
gitignored and orchestrator-local: never commit it, never put it on a task branch, and never edit it
from a worker worktree. Task-relevant decisions are quoted in the task brief or sent to the worker
by the orchestrator.

- This file lives for one cycle only. It is not permanent documentation: when all work of the cycle
  is merged, move the plan to `docs/plans/archive/` and delete this file and the cycle's `.scratch/`
  files.
- Log only decisions made during execution — forks the orchestrator had to settle because the
  spec, the plan or the task brief did not. Decisions already fixed in the spec or plan do not
  belong here (user plan-time decisions for the redesign are archived in
  [`docs/plans/archive/2026-12-26-redesign-console-decisions.md`](../plans/archive/2026-12-26-redesign-console-decisions.md)).
- Subagents do not settle serious forks silently: they ask the orchestrator. The orchestrator
  answers, then appends the decision here. Forks that change product scope, visual direction,
  public contracts, task budget or add an external dependency are taken to the user first; the
  entry records the question and the resolution.
- Deferred or parked review findings are judgements too: record the fix/defer/park ruling here as a
  `D-xxx` entry so the final whole-branch review can find it.
- Entries are appended at the bottom and never rewritten; a superseded entry stays with a note.

## Format

```markdown
## D-xxx — Short title

- **Decision:** one sentence.
- **Why:** the constraint or evidence that forced a choice.
- **Alternatives:** options considered and why rejected.
- **Impact:** files, tasks, PRs or follow-ups affected.
```

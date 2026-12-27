# Implementation plans

One plan per feature or cycle: `YYYY-MM-DD-<topic>.md`. A plan is written from an approved spec in
[`../specs/`](../specs/) and approved by the user before execution. The orchestrator turns its tasks
into Orca Tasks and dispatch briefs.

Plans are **active-cycle documents**, not permanent docs. When the cycle is merged, move the plan
file to [`archive/`](archive/) together with any decision archive; `DECISIONS.md` and the cycle's
`.scratch/` files are deleted. The archive keeps a historical record without cluttering
the active plan directory.

Every plan starts with:

- **Goal**, **Architecture** and **Spec** (path to the design doc).
- **Global Constraints** — project-wide requirements with exact values copied from the spec; every
  task inherits them.
- **Review Focus** — the failure modes or input classes the spec implies but no task's tests cover,
  each with a test added to the owning task.

Each task names:

- **Branch/base** — the stack parent and PR base.
- **Files** — exact paths to create, modify and test.
- **Interfaces** — consumes/produces signatures and names that later tasks rely on.
- **Scope and out-of-scope**, acceptance criteria with evidence, budget, and required verification.
- **Steps** — exact assertions, signatures and commands; not a transcript of the code.

Before dispatch the orchestrator runs the plan self-review (spec coverage, step ambiguity, type
consistency, review focus, proportion) and appends the pre-flight conflict scan to the plan under
`## Pre-flight scan`; conflicts are ruled in `DECISIONS.md`.
The full interview → spec → plan regulation is in [`../planning.md`](../planning.md); the execution
workflow is in [`../orchestration.md`](../orchestration.md).

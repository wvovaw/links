# Design specs

Written designs live here, one file per topic: `YYYY-MM-DD-<topic>-design.md`. The orchestrator
writes a spec after the interview with the user and gets it approved before an implementation plan
is written. A plan's `Spec:` header points at one of these files, so a design and the plan built from
it travel together.

The design covers intent and the why, goals, non-goals, anti-goals, constraints, the approaches that
were considered with their trade-offs, the decisions already made, and what is left to the builder.
It is approved before anything is built. Specs are permanent repo documentation; plans are active
for one cycle and archived after merge.

The interview → spec → plan regulation is in [`../planning.md`](../planning.md); the execution
workflow, including Orca tasks and the decisions log, is in [`../orchestration.md`](../orchestration.md).
Implementation plans live in [`../plans/`](../plans/).

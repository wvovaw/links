---
name: grill-me
description: A relentless interview to sharpen a plan or design.
disable-model-invocation: true
---

Load the `grilling` skill with the `skill` tool and follow it.

In this repository:

- When the subject touches the codebase, docs or glossary, prefer [`grill-with-docs`](../grill-with-docs/SKILL.md),
  which also runs `domain-modeling` and updates `docs/GLOSSARY.md` as terms settle.
- Once the interview ends with a confirmed shared understanding, continue with the regulation in
  `docs/planning.md`: write the spec to `docs/specs/YYYY-MM-DD-<topic>-design.md`, get it approved,
  then write and approve the plan in `docs/plans/YYYY-MM-DD-<topic>.md`.

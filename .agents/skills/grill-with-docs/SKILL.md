---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates and updates the project docs (glossary, spec, ADRs) as we go.
disable-model-invocation: true
---

Load the `grilling` and `domain-modeling` skills with the `skill` tool and follow both.

In this repository that means:

- `docs/planning.md` is the source of truth for the interview → spec → plan flow.
- Challenge terms against `docs/GLOSSARY.md` and update it inline as terms resolve; keep it a
  glossary only, with canonical terms and `_Avoid_` synonyms.
- Permanent architecture decisions that belong to a feature go into the owning spec in
  `docs/specs/`; a hard-to-reverse decision not tied to one spec goes into `docs/adr/NNNN-slug.md`
  using the rules in `.agents/skills/domain-modeling/SKILL.md`. Never use the root `DECISIONS.md` for
  those: it is the orchestrator's one-cycle log and is deleted when the cycle is merged.
- When the frontier is empty and the user confirms shared understanding, write the spec to
  `docs/specs/YYYY-MM-DD-<topic>-design.md` for approval, then the plan to
  `docs/plans/YYYY-MM-DD-<topic>.md`; details and templates are in `docs/planning.md`,
  `docs/specs/README.md` and `docs/plans/README.md`.

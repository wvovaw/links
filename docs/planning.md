# From conversation to spec and plan

How a loose idea becomes an approved design spec, then an approved implementation plan, and then
Orca Tasks. The orchestrator owns this process; the user owns every decision.

The interview stage uses the project **`grill-me`** skill (which invokes **`grilling`**); use
**`grill-with-docs`** when code or docs are in play, since it also runs **`domain-modeling`**. These
skills are vendored in [`.agents/skills/`](../.agents/skills/) and work from a clean clone. If a
skill is unavailable, follow the same rules manually.

## 1. Interview (grilling)

Start before any planning or implementation, preferably in a fresh conversation or after reading
the relevant code and [`GLOSSARY.md`](GLOSSARY.md).

- Treat the idea as a **design tree**: every decision branches into decisions that depend on it.
- Work in **rounds**. Each round asks the whole **frontier** — every question whose prerequisites are
  already settled — numbered, with a recommended answer, so that "yes" accepts the recommendation.
  Wait for the answers before computing the next frontier; never ask a question whose prerequisite
  is still open in the same round.
- **Facts are the agent's job**: read the code, docs, tests and environment yourself (or dispatch a
  read-only research subagent) instead of asking the user what you can look up.
- **Decisions are the user's job**: put choices to the user and wait. Push back and ask follow-ups
  when an answer is vague. "I don't know" is a real answer.
- If a question cannot be answered by talking (visual feel, shape of an interaction, a layout), stop
  grilling and run the project **`prototype`** skill (`.agents/skills/prototype/`) to build a
  throwaway prototype first; then return to the interview.
- Use the project [`domain-modeling`](../.agents/skills/domain-modeling/SKILL.md) skill while
  grilling: challenge terms against [`GLOSSARY.md`](GLOSSARY.md), sharpen overloaded words, and
  update the glossary inline as each term resolves — canonical spelling, one or two sentences, and
  rejected synonyms under `_Avoid_` if confusion is likely.
- The session ends when the frontier is empty, every fact is looked up and nothing is left silently
  assumed, and the user confirms the shared understanding. Grilling itself writes no workspace
  files; it produces a clearer idea in the conversation.

## 2. Spec

Synthesise the interview into one file: `docs/specs/YYYY-MM-DD-<topic>-design.md` (see
[`specs/README.md`](specs/README.md)). Do not interview again; use what was already discussed and
verified in code. Use the glossary vocabulary throughout.

Draft in this order:

- **Problem statement** — the problem from the user's perspective.
- **Solution** — the solution from the user's perspective.
- **Goals / non-goals / anti-goals** — what must change, what must not, and the failure modes the
  design must avoid.
- **User stories** — a thorough numbered list: "As an <actor>, I want <feature>, so that <benefit>".
- **Constraints** — project-wide requirements with exact values (contracts, ports, budgets, hard
  invariants).
- **Approaches considered** — options with trade-offs and the chosen direction, or why rejected.
- **Decisions already made** — settled choices the builder must not reopen.
- **Seams and contracts** — where the feature will be tested (highest existing seam preferred) and
  the module/API/type boundaries; check the proposed seams with the user.
- **Testing decisions** — what makes a good test here, which modules are tested, prior art in the
  codebase.
- **Out of scope** and **open questions for the builder**.

Do not put file-by-file instructions or working code in a spec; those go stale fast. If a prototype
encoded a decision more precisely than prose (state machine, reducer, schema, type shape), inline
the decision-rich part and say it came from a prototype.

Present the spec to the user. **Implementation starts only after the user approves it.** Changes to
an approved spec go through the user and are noted in the spec.

## 3. Plan

Write `docs/plans/YYYY-MM-DD-<topic>.md` from the approved spec (see
[`plans/README.md`](plans/README.md)). One plan per feature or cycle; plans are active-cycle
documents and move to `docs/plans/archive/` when the cycle is merged.

- **Task breakdown**: split the work into **vertical tracer-bullet slices** — each slice cuts a
  narrow but complete path through the layers, is demoable or verifiable on its own, and fits one
  fresh context window. Each task declares its **blocking edges** (the tasks that must finish
  first). Prefactoring that makes the change easy is its own early task.
- **Wide refactors** are the exception: sequence them as **expand → contract** (add the new form
  beside the old; migrate call sites in green batches; remove the old form once no caller remains).
  Only when even batches cannot stay green alone do they share an integration branch with a final
  integrate-and-verify task.
- **Task contents**: branch/base, files, interfaces (consumes/produces), scope and out-of-scope,
  acceptance criteria with evidence, required checks, budget, and steps that pin exact test
  assertions, signatures and commands (not a code transcript).
- **Header**: goal, architecture, spec link, global constraints copied from the spec, review focus
  (the five failure modes or input classes most likely to bite, each with a test in the owning
  task), and stack/PR topology.
- **Self-review** before showing it: spec coverage, step ambiguity, cross-task type/interface
  consistency, review focus coverage, proportion.
- **Quiz the user** on the breakdown: granularity, blocking edges, whether any tasks should be
  merged or split. **Execution starts only after the user approves the plan.**

## 4. Handoff to orchestration

After plan approval, the orchestrator starts the Run: one Orca Task per plan task with its
blocking edges as dependencies (Orca Tasks are the single task tracker), the pre-flight conflict scan
appended to the plan under `## Pre-flight scan`, task briefs in `.scratch/tasks/`, and role prompts
from `.agents/roles/`. Briefs name only skills present in `.agents/skills/` (UI tasks may name
`ui-taste`, `frontend-design` or `prototype`). Decisions and deferred/parked findings go to
`DECISIONS.md`. Execution, review, the fix loop and cycle finish are defined in
[`orchestration.md`](orchestration.md).

If the implementation reveals a conflict inside the plan, the **spec is the binding authority**; the
orchestrator rules, records a decision in `DECISIONS.md`, and updates the plan so later tasks follow
it.

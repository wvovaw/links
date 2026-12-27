---
name: code-review
description: >
  Two-axis review of a task or branch diff against the fixed point the orchestrator supplies:
  Standards (the repo's documented coding standards plus a Fowler smell baseline) and Spec (does the
  diff implement the task brief, plan and spec). Adapted for the Links reviewer worker: run both
  axes yourself in two passes and report them side by side with a BLOCK | OK with notes | OK verdict.
---

Two-axis review of the changes since a fixed point:

- **Standards**: does the code conform to this repo's documented coding standards?
- **Spec**: does the code faithfully implement the task brief, plan section and spec?

The reviewer worker runs both axes itself as two separate passes (the role forbids spawning
subagents) and reports them side by side. Do not merge or rerank findings across axes.

## Process

### 1. Pin the fixed point and read the diff

The orchestrator's brief names the base and head commits (or a prepared diff package under
`.scratch/reviews/`). If the fixed point is missing or does not resolve, ask the orchestrator with
`ask` (or return `DECISION NEEDED:`) instead of guessing. If the brief points at a diff package,
read it once — it contains the commit list, stat and full diff with context. Otherwise run
`git diff <base>...<head>`, `git diff --stat <base>...<head>` and `git log <base>..<head> --oneline`.

A bad ref or empty diff fails here, not in the review. Stay read-only: do not mutate the working
tree, index, HEAD or branch state.

### 2. Identify the spec source

Use the paths named in the brief, in this order:

1. The task brief (`.scratch/tasks/<task>.md`) and the plan section it quotes.
2. The spec under `docs/specs/` named by the brief or plan.
3. The decisions quoted in the brief or review package (copied from the orchestrator's cycle
   decision log) — do not re-litigate them.
4. If the brief names no spec and the task is not obviously self-contained, ask the orchestrator.

### 3. Identify the standards sources

Read the repo files that document how code is written:

- `AGENTS.md`
- `docs/conventions.md`
- `docs/GLOSSARY.md` (domain vocabulary; flag names that contradict it)
- `packages/blocks/README.md` (when the diff touches blocks)
- package `oxlint.config.*` / `oxfmt.config.*` and `package.json` scripts where relevant

On top of whatever the repo documents, the Standards axis always carries the **smell baseline**
below: a fixed set of Fowler code smells (_Refactoring_, ch.3) that applies even when a repo
documents nothing. Two rules bind it:

- **The repo overrides.** A documented repo standard always wins; where it endorses something the
  baseline would flag, suppress the smell.
- **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a
  hard violation. Like any standard here, skip anything tooling already enforces.

Each smell reads _what it is_ → _how to fix_; match it against the diff:

- **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
- **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
- **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
- **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
- **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
- **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
- **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
- **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
- **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
- **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
- **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
- **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.

### 4. Run the two passes

**Standards pass** — report per file/hunk where relevant: (a) every place the diff violates a
documented standard, citing the standard file + rule; (b) any baseline smell, naming it and quoting
the hunk. Documented-standard breaches can be hard violations; baseline smells are always judgement
calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces.

**Spec pass** — compare the diff with the task brief and spec: (a) requirements asked for that are
missing or partial, quoting the spec/brief line; (b) behaviour in the diff that wasn't asked for
(scope creep); (c) requirements that look implemented but whose implementation is wrong. Mark
requirements that cannot be verified from the diff as unverified instead of broadening the search.

Also check code quality the brief expects: tests that verify real behaviour rather than mocks,
error handling, edge cases, separation of concerns, and file-size growth contributed by this change.
Only report concrete findings caused or made reachable by the reviewed diff, with source evidence or
a contract contradiction. A defect mandated by the task brief or plan is still a finding: label it
`plan-mandated`.

Do not re-run the full suite to confirm reported tests; run a focused test only when reading the
code raises a specific doubt no existing run answers, and say so. Warnings or noise in the reported
test output are findings.

### 5. Severity and output

- **P1** — must fix before acceptance: a documented-standard hard violation, a missing or wrong
  requirement with user impact, incorrect/fragile behaviour, swallowed error, vacuous test, verbatim
  duplication of a logic block, or maintainability damage you would block a merge over. A baseline
  smell is P2 unless it also breaches a documented standard or causes incorrect behaviour.
- **P2** — report-only note or judgement call. P2 never blocks.

Start with the verdict line, then the two axis sections. Put each finding on one line with its
severity, `file:line`, the issue and the smallest fix:

```text
Verdict: BLOCK | OK with notes | OK
## Standards
- P1 `path:line` — defect in one sentence. Fix: smallest fix. (standard: `AGENTS.md` / smell: X)
- P2 `path:line` — note.
## Spec
- P1 `path:line` — missing/wrong requirement. Fix: ... (spec: "<quoted line>")
- P2 `path:line` — note.
Summary: Standards — N findings (<worst>); Spec — M findings (<worst>).
```

`BLOCK` requires at least one P1 in either axis. If there are no findings, say `No issues found.`
under each axis. Keep the whole review under ~800 words and do not pick a single winner across
axes.

## Re-review

When the orchestrator sends a fix diff (`git diff <previous-head>...<new-head>`) with the previous
finding list, review only that range: mark each listed finding **addressed** or **not addressed**,
and report only new breakage introduced by the fix. Out-of-scope observations are P2 notes; they do
not extend the fix loop. Keep the same verdict format.

## Decisions

Do not settle a missing decision by inventing a finding. If blocked, ask the orchestrator with `ask`
(question and options), end your turn and wait for the answer; if `ask` is unavailable, return
`DECISION NEEDED: <question>`.

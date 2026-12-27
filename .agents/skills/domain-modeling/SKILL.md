---
name: domain-modeling
description: >
  Build and sharpen the Links domain model. Use when discussing codebase terminology, writing or
  editing docs/GLOSSARY.md, or recording a permanent architecture decision tied to the domain.
---

# Domain modeling

Actively build and sharpen the project's domain model as you design. This is the active discipline:
challenging terms, testing them with edge-case scenarios, and writing the glossary or decision down
the moment it crystallises. Merely reading [`docs/GLOSSARY.md`](../../../docs/GLOSSARY.md) for
vocabulary is a one-line habit any skill can do; this skill is for when you are changing the model.

## Where things live

This repo has a single bounded context and one glossary:

- [`docs/GLOSSARY.md`](../../../docs/GLOSSARY.md) — canonical product/repo terms.
- `docs/specs/` — permanent design specs. A permanent architectural decision that belongs to a
  feature goes in that spec's decisions section.
- `docs/adr/NNNN-slug.md` — only for a hard-to-reverse architecture decision that is not tied to one
  spec. Create `docs/adr/` lazily when the first such ADR is actually needed.
- `DECISIONS.md` — **not** for ADRs. It is the orchestrator's one-cycle execution log and is deleted
  when the cycle is merged. Never park a permanent decision there.

Create glossary/ADR files lazily, only when you have something real to write.

### Glossary rules

- `docs/GLOSSARY.md` is a glossary and nothing else: no implementation details, no specs, no
  scratchpad, no decisions.
- Be opinionated: pick one canonical term and list rejected synonyms under `_Avoid_`.
- Keep definitions tight: one or two sentences; define what the concept IS, not what it does.
- Bold other glossary terms when a definition mentions them (`**Link**`, `**Block**`).
- Include only project-specific concepts. General programming concepts (timeouts, error types,
  utility patterns) do not belong even if the project uses them heavily.
- Group natural clusters under subheadings.

### ADR rules

Write an ADR only when all three are true:

1. **Hard to reverse** — changing your mind later costs real work.
2. **Surprising without context** — a future reader will wonder why it is done this way.
3. **A real trade-off** — genuine alternatives existed and one was picked for specific reasons.

If any is missing, skip the ADR. A short paragraph is enough:

```markdown
# Short decision title

1–3 sentences: the context, what was decided, and why.

## Considered Options

Only when rejected alternatives are worth remembering.

## Consequences

Only for non-obvious downstream effects.
```

Number sequentially after the highest existing file in `docs/adr/`. When a decision changes, write a
new ADR that lists the old approach under Considered Options, and delete the old ADR; git keeps the
history.

## During the session

- **Challenge against the glossary.** When the user uses a term that conflicts with
  `docs/GLOSSARY.md`, call it out immediately: "The glossary defines X as …, but here you seem to
  mean Y — which is it?"
- **Sharpen fuzzy language.** When the user says something overloaded ("page", "theme", "source",
  "user"), propose the precise canonical term and distinguish the alternatives (for example
  **Link** vs public page, **UI theme** vs **Page theme**, **User** vs **Visitor**, **Source** vs
  **Medium**).
- **Qualify generic nouns.** When a generic noun (action, event, status, type) could mean two
  things in one context, qualify it with the concept that owns it: **Block event**, not "event".
- **Stress-test with concrete scenarios.** Invent edge cases that force precision about boundaries:
  a published vs draft link, an empty `utm_source`, a metric range across UTC days, a block
  migration for an old stored page.
- **Cross-reference with code.** When the user states how something works, check whether the code
  agrees; surface contradictions: "The code X, but you said Y — which is right?"
- **Update `docs/GLOSSARY.md` inline.** When a term is resolved, write it down right there; do not
  batch updates. Keep the glossary free of implementation detail.
- **Offer ADRs sparingly.** Use the three-question bar above; most decisions stay in the spec.

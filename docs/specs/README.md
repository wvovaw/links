# Specs

A spec is the current truth about a part of the product: what it does, its rules and its
contracts. It is not a plan and not an iteration design doc. Specs are living documents: update
the spec in the same change that changes the product; delete a spec when the area no longer exists
(git history keeps the old text). Use no dates or version numbers in the name:
`docs/specs/<area>.md`.

One spec per durable product area (for example analytics, blocks, links, product UI). A spec
records:

- **Scope** — which part of the product it covers and what it deliberately does not.
- **Product rules / behavior** — normative statements of how the product behaves, in the vocabulary
  of [`../GLOSSARY.md`](../GLOSSARY.md); use testable wording where possible.
- **Domain model** — entities, fields, states and their invariants; link to code or schema where
  useful, never restate versions.
- **Contracts** — public URLs, APIs, events, payloads and UI/X contracts other parts depend on.
- **Constraints / invariants** — rules that must not be broken (data retention, security, i18n,
  accessibility, performance), with the source of truth linked.
- **Out of scope** — boundaries that are easy to assume otherwise.
- **Open questions** — only genuinely unresolved points; an approved spec has none that block
  implementation, or names the owner and decision point.

## Authority and changes

- A spec is the default source of truth for the product as it currently is.
- During an iteration, an approved design doc may change a spec rule only where it lists that
  change explicitly under **Spec changes** (which spec file and section, the old rule and the new
  one). Everything not listed stays as written in the spec.
- If a plan, design doc or implementation contradicts the spec without such a listed change, it is
  a defect; the master resolves it before accepting the work.
- Apply the design doc's **Spec changes** in the same PR that ships the behaviour change, then the
  spec is the single current truth again.

A spec describes the product as it currently is. It does not record why a change was proposed,
goals, non-goals, anti-goals, approaches considered, rejected alternatives or implementation steps.
Those belong to the iteration's design doc ([`../designs/`](../designs/)) and plan
([`../plans/`](../plans/)).

The current specs, one per durable product area:

- [`analytics.md`](analytics.md) — collection, visitor hash, dashboards.
- [`blocks.md`](blocks.md) — block schema, catalog, migrations, page theme.
- [`constructor.md`](constructor.md) — the owner-facing editor.
- [`links.md`](links.md) — the link entity, links list, sharing, public page.
- [`product-ui.md`](product-ui.md) — the console design system.

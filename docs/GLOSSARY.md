# Glossary

Canonical terms for this repository. Keep definitions short and point to the code or doc that owns
the detail. When writing a spec, plan, task brief, commit or code name, use these terms instead of
guessing synonyms. Maintained with the project `domain-modeling` skill
([`.agents/skills/domain-modeling/SKILL.md`](../.agents/skills/domain-modeling/SKILL.md)).

## Product and domain

- **User** (also **owner**) — an authenticated account that owns links and uses the console. Never
  use "user" for an anonymous person reading a public page; that is a **Visitor**.
  _Avoid_: client, customer, visitor.
- **Link** (UI copy also says **page**) — the entity a user builds and publishes: a row in `links`
  with a title, unique slug, ordered blocks, SEO fields, page theme and status. Use `link` / `Link`
  in code, specs and plans for the entity.
  _Avoid_: multilink, bio link, site.
- **Slug** — the unique short segment in the public URL `/<slug>`. It identifies the link; it is not
  the link's title or its database UUID.
- **Block** — one typed piece of content inside a link (for example `Button`, `ContactForm`,
  `Gallery`, `Picture`). Blocks live in `packages/blocks` as a versioned schema with a factory,
  registry entry, metadata (`BLOCK_META`), icon allowlist and migration function.
  _Avoid_: widget, section, element.
- **Block version / block migration** — a per-block schema version and the step-by-step upgrade in
  `migrateBlock` that aligns older stored pages with the current schema; see
  `packages/blocks/README.md`.
- **Constructor** — the owner-facing editor for a link: block palette, block tree, canvas/phone
  preview and inspector. Code lives in the `multilinks-constructor` widget.
- **Public page** (also **visitor page**) — the page rendered at `/<slug>` for visitors. It is
  styled only by page theme variables and block components under `src/shared/blocks/components/`;
  those components must not use `@links/ui` or its UnoCSS preset utilities.
  _Avoid_: site, landing page, user page.
- **Landing page** — the public marketing page of Links itself. It presents the product and leads
  to the **Product UI**; it is not a **Public page**.
  _Avoid_: main page, home page, user page.
- **Preview** — the owner-facing preview of a link inside the constructor or preview page; it is
  not the public URL until the link is published.
- **Product UI** (also **console**) — the authenticated app chrome: auth, dashboard, links list,
  constructor, stats and account screens. It uses `@links/ui` and follows the console design.
- **Link status** — `FRESH` (never saved past creation), `DRAFT` (edited, not published) or
  `PUBLISHED` (public page served at its slug).
- **Share surface** — the share dialog/widget on the links list: channel presets, UTM fields, URL
  copy and QR code. Channel presets fill `utm_source`/`utm_medium` with values the backend classifies.
  _Avoid_: share link (ambiguous with the link entity), QR dialog.
- **Stats dashboard** — owner-facing analytics pages: overview widgets, per-link stats and activity.

## Design system

- **`@links/ui`** — the shared Vue component library and UnoCSS preset (`packages/ui`). Product UI
  consumes it from built `dist/`, so library edits need a build before web sees them.
- **`@links/blocks`** — shared block factory, registry, schemas, types and page theme definitions
  (`packages/blocks`), also consumed from `dist/`.
- **UI theme** — the product console's light/dark/auto mode, stored on `data-theme` and managed by
  `entities/ui-theme`. _Avoid_: "theme" unqualified when Page theme could be meant.
- **Page theme** (`PageTheme`) — the per-link styling chosen by the owner and stored on the link;
  independent from the product UI theme. _Avoid_: "theme" unqualified, UI theme.
- **Semantic tokens** — the console design roles (`--canvas`, `--surface`, `--ink`, `--muted`,
  `--line`, `--line-strong`, `--accent`, `--on-accent`, `--accent-soft`, `--field-bg`, `--success`).
  New code uses these instead of raw colours.
- **Moon tokens** — legacy Dragon Ball–named variables (`--piccolo`, `--goku`, `--beerus`, …) from
  the old Moon design system. They are compatibility aliases mapped to semantic tokens and are
  removed at the cleanup stage.
- **Console design** — the sharp, light-first, monochrome product design selected in
  `docs/specs/2026-12-26-strict-console-redesign-design.md`; "I" is its light base, "H" its dark
  theme, "G" its graph-paper direction for the **Landing page**.

## Analytics and forms

- **Page view** — one visit event for a public page, stored with its source facts; aggregated at
  read time.
- **Block event / click** — a click on a block (for example a button or link) on a public page.
- **Visitor** — a distinct visitor per UTC day, derived from a **visitor hash**: a 16-hex-character
  hash of IP, user agent and a daily salt. No raw IP or user agent is stored. Because the salt
  rotates daily, a range's visitor count is the **sum of its daily counts**, not a distinct count
  across the range. _Avoid_: user, unique person across a range.
- **Source** — where a visit came from: `utm_source`, `utm_medium`, `utm_campaign`, referrer host and
  whether the referrer is internal. `utm` tags are trimmed, lowercased and capped; empty tags are
  absent, not labels. _Avoid_: channel (that is a **Share surface** preset), traffic type.
- **Medium** — classification of a source: explicit `utm_medium` when present, otherwise the
  referring host is classified at read time as `search`, `social` or `referral`. _Avoid_: source
  type, channel.
- **Form submission** — a stored reply from a public page form: kind `contact` (name, email,
  message) or `subscribe` (email), tied to a link and block. No IP or cookie is stored with it.
- **Bruno collection** — `apps/backend/.bruno`, the HTTP checks for real backend behaviour.

## Workflow

- **Orchestrator** — the user-facing chat that owns the spec, plan, Orca Run/Tasks, workers,
  decisions, review loop and PRs. It does not implement code itself.
- **Worker** — a supervised Orca agent session launched for one task or review, in its own worktree.
- **Role** — a prompt file in `.agents/roles/` that a worker follows (`implementer`, `reviewer`).
- **Spec** — approved design document in `docs/specs/` (permanent).
- **Plan** — approved task breakdown in `docs/plans/` (active for one cycle, archived on merge).
- **Task brief** — self-contained dispatch prompt for one task in `.scratch/tasks/`.
- **Decision log** — decisions the orchestrator took in `DECISIONS.md` for one cycle.
- **Orca Task** — one task of a Run in Orca: holds status, dependencies, dispatch and result; the
  single task tracker for a cycle. **Decision gate** — an Orca question that blocks a task until resolved.

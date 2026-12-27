# Strict console redesign — implementation plan

Spec: `docs/superpowers/specs/2026-12-26-strict-console-redesign-design.md`
Prototype reference: branch `prototype/ui-redesign`, `docs/superpowers/prototypes/2026-12-26-ui-redesign/`
(variant **I** = light base, **H** = dark theme; **G** is reserved for the future landing page).
Decisions archive (made during planning): `docs/plans/2026-12-26-redesign-console-decisions.md`;
active-cycle orchestrator log: `DECISIONS.md`.

## Delivery rules

- Work goes in small stacked PRs; each task is one PR with at most ~1,000 changed lines of code
  (tests and docs included). If a task cannot fit, stop and report before splitting it.
- Stack topology: every task branch is created from its **base** branch (the previous task in its
  stack). Stack roots branch from the setup branch `feat/redesign-console`. PR bases follow the same
  parent branches, so each PR diff shows only its own task.
- Each subagent runs in its own git worktree under `/tmp/opencode/worktrees/<task-id>` and its own
  OpenCode session. The main session is the orchestrator: it checks acceptance criteria and gates,
  passes the diff to the read-only reviewer, filters reviewer findings to evidenced issues, sends
  real fixes back to the same implementer session, then accepts and opens the PR.
- Required skills: every implementer dispatch names the exact skills to load with the `skill` tool:
  `ponytail` always, plus `vue-best-practices`, `unocss`, `vue-testing-best-practices` and
  `vue-pinia-best-practices` when the task touches those areas. Reviewer uses the `code-review`
  skill (`~/.agents/skills/code-review`) read-only.
- Serious forks (API/architecture/frontend structure, new external dependency, scope ambiguity) are
  escalated to the orchestrator; the orchestrator records the decision in `DECISIONS.md`.
- Verification floor: `pnpm verify` in the task worktree (lint, fmt, build, test). `apps/web`
  consumes libraries from `dist/`, so `pnpm --filter @links/ui lib:build` must pass before web
  checks. UI tasks also need a browser check (computed styles/text read back; screenshots are
  attached to the PR, not read into the orchestrator session).
- Public user pages, their block components and their theme system are not redesigned in this plan.
  The only public-page edits allowed are compatibility pins that keep their current appearance when
  the product font/tokens change (A1).
- PR bodies use `.github/pull_request_template.md`; evidence for every acceptance criterion is a
  test/command, file path, computed check, or screenshot link.

## Stack map

```
master
└─ S0  feat/redesign-console              setup: spec, plan, agents, decisions, PR template
   └─ A1 feat/redesign-tokens             foundation tokens + fonts + preset + public pin
      └─ A2 feat/redesign-form-controls   Button, Input family, Form
         └─ A3 feat/redesign-choice-controls  Select/RichSelect, Checkbox, Switch, Slider, Radio*, TagsInput
            └─ A4 feat/redesign-overlays  Dialog, Sheet, Drawer, menus, Tooltip, Popover, Toast
               └─ A5 feat/redesign-surfaces  Card, Tag, Skeleton, Separator, Avatar, Alert, Progress, ScrollArea
                  └─ A6 feat/redesign-data-navigation  Table, Pagination, Tabs, Toggle(+Group), Accordion, Collapsible, FileUpload
                     └─ B1 feat/redesign-shell     app shell: top bar, nav, user, theme, layout
                        ├─ C1 feat/redesign-auth       sign-in / sign-up
                        │  └─ C2 feat/redesign-account account pages + profile forms
                        ├─ D1 feat/redesign-dashboard  stats widgets + dashboard pages
                        │  └─ D2 feat/redesign-links    links list + create-link/share surfaces
                        └─ E1 feat/redesign-constructor-topbar
                           └─ E2 feat/redesign-constructor-canvas
                              └─ E3 feat/redesign-constructor-inspector
                                 └─ E4 feat/redesign-constructor-theme
                                    └─ F1 feat/redesign-cleanup (after C2/D2/E4 accepted)
```

Stacks C, D and E are independent after B1 and may run in parallel. Cleanup F1 is the final task
and is created once the other stacks are accepted; it is based on E4 (the integration point) and
verifies the whole tree after all stacks are present.

---

## S0 — Setup (already prepared on `feat/redesign-console`)

- **Branch/base:** `feat/redesign-console` → `master`.
- **Contents:** spec, this plan, `DECISIONS.md`, `.opencode/agents/*`, PR template.
- **Acceptance:** `git diff master...HEAD --stat` shows only docs/agent/plan files; implementer,
  researcher, scout and reviewer agents load and smoke-test with their configured models.
- **Evidence:** agent smoke sessions and PR body.

## Stack A — Foundation

### A1 — Semantic tokens, themes, mono font, preset

- **Branch/base:** `feat/redesign-tokens` ← `feat/redesign-console`.
- **Scope:**
  - Rewrite `packages/ui/src/lib/css/theme.css` around semantic tokens for light (I) and dark (H):
    `canvas`, `surface`, `ink`/text, `muted`, `line`, `line-strong`, `accent`, `on-accent`,
    `accent-soft`, `field-bg`, `success`, `danger`. Use one source with `light-dark()` and
    `color-scheme` driven by `:root[data-theme="light"|"dark"|"auto"]` (keep the existing
    `data-theme` contract). Remove the three duplicated token copies.
  - Map legacy Moon tokens (`--piccolo`, `--goku`, `--gohan`, `--bulma`, `--trunks`, `--beerus`,
    `--goten`, `--heles`, `--zeno`, support colours, radius/shadow tokens) onto semantic roles so
    untouched screens still render. Square geometry: existing `rounded-moon-*` tokens resolve to
    `0`; define the hard-shadow token used by primary actions.
  - Extend `packages/ui/src/lib/preset/index.ts` with new semantic colour utilities
    (`bg-canvas`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `border-line-strong`,
    `bg-accent`, `text-accent`, `text-on-accent`, `bg-accent-soft`, `bg-field`, …), `font-mono`
    mapped to JetBrains Mono, new shadow/radius helpers, while keeping legacy Moon utility names
    working until F1.
  - Self-host JetBrains Mono (latin + cyrillic; regular/medium/semibold weights actually used) in
    `apps/web/src/shared/public/fonts/` with OFL license; add `@font-face` in
    `apps/web/app/styles/global.css`; switch `app.vue` body to the console surface/text/font
    classes. Keep DM Sans available for public pages and docs.
  - Pin the public page shell so the font change cannot alter visitor pages: set DM Sans on the
    public `<main>`/`.link` default (existing legacy pages inherited DM Sans from the body) and keep
    themed pages on their inline `--links-font`.
- **Acceptance criteria:**
  - Light, dark and `auto` flip all semantic roles via `data-theme`; no duplicate per-theme token
    blocks remain in `theme.css`.
  - Legacy Moon token names still resolve (mapped to semantic values); existing screens don't
    break at build/test.
  - JetBrains Mono is served locally from the app, covers latin + cyrillic, and is the computed font
    of the app body; no runtime request for JetBrains Mono to Google Fonts.
  - The public page still computes DM Sans for a legacy page and its theme injection is unchanged.
  - `pnpm verify` green (including `@links/ui` build before web checks).
- **Budget:** ≤ ~700 changed lines (font binaries excluded from the code count).

### A2 — Core form controls: Button, Input family, Form

- **Branch/base:** `feat/redesign-form-controls` ← `feat/redesign-tokens`.
- **Scope:** restyle `packages/ui` Button (`Button.vue`), Input family (`Input.vue`, `TextArea.vue`,
  `InsertInput.vue`, `InputLabel.vue`, `InputHint.vue`, `input.css`), Form namespace labels/error
  states. Keep every exported component/prop including legacy `color`/`variant` props; map them to
  console roles. Square controls, field surface, strong hairline borders, accent focus ring, primary
  pill→square CTA with the hard offset shadow, disabled/error states.
- **Acceptance criteria:** all existing Button variants/colors still accepted and map to semantic
  tokens; inputs use square corners and visible focus/error states; no literal legacy palette
  colours in these files; `pnpm verify` green; component behaviour tests (if any) pass.
- **Budget:** ≤ ~900 changed lines.

### A3 — Choice controls: Select/RichSelect, Checkbox, Switch, Slider, Radio*, TagsInput

- **Branch/base:** `feat/redesign-choice-controls` ← `feat/redesign-form-controls`.
- **Scope:** restyle `Select`, `RichSelect`, `Select/select.css`, `InsertSelect.vue`, `Checkbox`,
  `Switch`, `Slider`, `RadioGroup`, `RadioItem`, `TagsInput` for the console: square triggers and
  popovers, hairline borders, accent selection/focus, compact mono labels, no pills. Preserve APIs
  and keyboard/ARIA behaviour.
- **Acceptance criteria:** these controls use semantic tokens only; square geometry and accent
  focus/selected states; existing labels/roles remain for tests; `pnpm verify` green.
- **Budget:** ≤ ~900 changed lines.

### A4 — Overlays and feedback: Dialog, Sheet, Drawer, menus, Tooltip, Popover, Toast

- **Branch/base:** `feat/redesign-overlays` ← `feat/redesign-choice-controls`.
- **Scope:** restyle `Dialog`, `Sheet`, `Drawer`, `DropdownMenu`, `Menu`, `Tooltip`, `Popover`,
  `Toast` to the console language: square panels, surface/line-strong borders, tonal headers,
  undersized/no soft radii, hard offset or crisp edge treatment, readable mono content, focus-visible
  states. Keep Reka behaviour, exported namespaces, animations names working.
- **Acceptance criteria:** all overlays open/close via existing tests/API; panels are square and
  token-coloured; dark theme works; `pnpm verify` green.
- **Budget:** ≤ ~950 changed lines.

### A5 — Surfaces and feedback primitives

- **Branch/base:** `feat/redesign-surfaces` ← `feat/redesign-overlays`.
- **Scope:** restyle `Card`, `Tag`, `Skeleton`, `Separator`, `Avatar`, `Alert`, `Progress`,
  `ScrollArea` to the console: square/tight, hairline borders, tonal surfaces, hard-shadow only on
  emphasized actions not cards, accent/status tags. Keep APIs.
- **Acceptance criteria:** no soft card shadows or pills remain in these components; tokens only;
  `pnpm verify` green.
- **Budget:** ≤ ~700 changed lines.

### A6 — Data display and navigation primitives

- **Branch/base:** `feat/redesign-data-navigation` ← `feat/redesign-surfaces`.
- **Scope:** restyle `Table`, `Pagination`, `Tabs`, `ToggleGroup`, `Toggle`, `Accordion`,
  `Collapsible`, `FileUpload`: hairline rows/headers, uppercase-free mono labels, underlined tab
  states, square pagination/toggles, file dropzone in console style. Keep APIs and test selectors.
- **Acceptance criteria:** table/tabs/pagination states match the console (active underline/rule,
  no pills); `pnpm verify` green.
- **Budget:** ≤ ~900 changed lines; split before exceeding the PR limit.

## Stack B — App shell

### B1 — Console app shell

- **Branch/base:** `feat/redesign-shell` ← `feat/redesign-data-navigation`.
- **Scope:** rebuild `app/layouts/default.vue` + `widgets/top-navbar` + `widgets/user-dropdown-menu`
  - `entities/session/ui/user-dropdown` + `features/ui-theme/ui/toggle-theme.vue` +
    `features/localization/ui/change-language.vue` into the 48px console top bar from prototype I:
    square brand mark + lowercase `links / studio` wordmark, inline mono nav
    (`dashboard / links / account`) with active 2px accent underline, right side saved/theme/language
    and user chip or sign-in link; responsive mobile navigation; update `--navbar-height`.
- **Acceptance criteria:** light/dark/auto and logged-in/out states render correctly; navigation
  routes unchanged; mobile layout has no overflow; existing tests pass; `pnpm verify` green;
  screenshot attached.
- **Budget:** ≤ ~800 changed lines.

## Stack C — Auth and account (after B1)

### C1 — Auth pages and forms

- **Branch/base:** `feat/redesign-auth` ← `feat/redesign-shell`.
- **Scope:** restyle `pages/sign-in`, `pages/sign-up`, `features/auth/ui/sign-in-form`,
  `sign-up-form`, sign-out button as needed: one quiet console column/card on canvas with square
  bordered panel, mono labels, accent CTA hard shadow, error focus/disabled states. Move hardcoded
  English strings in these files into `shared/locales/en-US.ts` + `ru-RU.ts`.
- **Acceptance criteria:** both locales render; forms still validate and submit; tests pass;
  `pnpm verify`; screenshot attached.
- **Budget:** ≤ ~700 changed lines.

### C2 — Account pages and profile forms

- **Branch/base:** `feat/redesign-account` ← `feat/redesign-auth`.
- **Scope:** restyle `pages/account` root/nav and `account-general-page`/`account-danger-page`,
  `features/user/ui/profile-settings-form`, `profile-settings-form-skeleton`, `avatar-upload` in
  console style; danger zone in accent/danger treatment; move hardcoded strings into both locales.
- **Acceptance criteria:** settings still load/save; both locales; tests pass; `pnpm verify`;
  screenshot attached.
- **Budget:** ≤ ~700 changed lines.

## Stack D — Dashboard and links (after B1)

### D1 — Stats dashboard widgets and pages

- **Branch/base:** `feat/redesign-dashboard` ← `feat/redesign-shell`.
- **Scope:** restyle `widgets/stats-dashboard/ui/*` (`range-picker`, `totals-cards`,
  `traffic-chart`, `series-chart`, `sources-table`), `pages/index/ui/index-page.vue`,
  `pages/links-stats/ui/link-stats-page.vue`: console metric tiles (one ink hero tile + surface
  tiles), square range control, accent chart line/bars via semantic tokens, hairline tables,
  readable dark/light series. Keep analytics behaviour, i18n keys and tests.
- **Acceptance criteria:** both dashboard screens render in light/dark with tokens only; chart
  series/toggles work; existing tests updated only for intentional selector/label changes;
  `pnpm verify` green; screenshot attached.
- **Budget:** ≤ ~900 changed lines.

### D2 — Links list, create-link and share surfaces

- **Branch/base:** `feat/redesign-links` ← `feat/redesign-dashboard`.
- **Scope:** restyle `widgets/multilinks-list/ui/*`, `pages/links/ui/links-list-page.vue`,
  `entities/links/ui/create-new-link-dialog`, `features/links/ui/create-new-link-form`,
  `widgets/link-share/*` if affected: console page header, square primary CTA, hairline table with
  square monogram tiles and status tags, pagination, empty state, dialogs/forms in console style;
  move hardcoded UI strings into both locales.
- **Acceptance criteria:** list creates/copies/deletes as before; both locales; tests pass;
  `pnpm verify`; screenshot attached.
- **Budget:** ≤ ~900 changed lines; split if needed.

## Stack E — Constructor (after B1)

### E1 — Constructor shell: top bar and block tree

- **Branch/base:** `feat/redesign-constructor-topbar` ← `feat/redesign-shell`.
- **Scope:** restructure `widgets/multilinks-constructor/multilinks-constructor.vue` and
  `ui/toolbar/*` into console constructor layout: 48px workspace header (back, page title/slug,
  publish switch, undo/redo, saved state, save, stats), left block tree listing page blocks with
  numbered active rows + add-block button, right inspector column, center canvas; mobile sheet
  trigger. Keep store actions and testids.
- **Acceptance criteria:** add/select/reorder/save/publish still work; header state matches store
  (dirty/saved, undo/redo disabled states); tests pass; `pnpm verify`; screenshot attached.
- **Budget:** ≤ ~850 changed lines.

### E2 — Constructor canvas and block editing

- **Branch/base:** `feat/redesign-constructor-canvas` ← `feat/redesign-constructor-topbar`.
- **Scope:** restyle `ui/workspace/workspace.vue`, `page-renderer.vue`, `page-block.vue`,
  `insert-block-button.vue`, `page-block-actions/*`, `link-name-preview.vue`,
  `shared/ui/phone-mockup/phone-mockup.vue` (or replace its styling) to the dotted console canvas,
  square hairline phone frame with corner marks, dashed accent selected block, focused inline
  action bar, insert markers, hidden-block badge/empty state; add-block palette sheet in console
  style; keep drag/drop, link suppression and testids.
- **Acceptance criteria:** selection, insert, duplicate/delete, drag reorder and hidden block states
  still work; selected outline/actions use accent tokens in both themes; tests pass; `pnpm verify`;
  screenshot attached.
- **Budget:** ≤ ~900 changed lines.

### E3 — Constructor inspector, block fields and page properties

- **Branch/base:** `feat/redesign-constructor-inspector` ← `feat/redesign-constructor-canvas`.
- **Scope:** restyle `block-properties-editor.vue`, `options-section.vue`, `fields/*` (text, textarea,
  url, number, boolean, date, color, select, list, image), `page-properties-editor.vue` as console
  inspector: underlined tabs, lowercase mono labels, square inputs, section rules, accent focus.
  Move hardcoded constructor strings in touched files into both locales (add keys to `en-US.ts` and
  `ru-RU.ts`).
- **Acceptance criteria:** every field still reads/writes store values, image upload still works,
  both locales; field tests pass; `pnpm verify`; screenshot attached.
- **Budget:** ≤ ~950 changed lines; split fields into a sibling task if the diff exceeds the limit.

### E4 — Constructor theme editor, palette and secondary panels

- **Branch/base:** `feat/redesign-constructor-theme` ← `feat/redesign-constructor-inspector`.
- **Scope:** restyle `theme-editor.vue` (square swatch grid, accent chips, range controls, select
  fields), `blocks-list.vue` add-block palette (search, category groups, console rows/tiles,
  i18n), `submissions-list.vue`, `block-stats.vue`, `workspace.vue` palette sheet wiring; move
  remaining hardcoded constructor strings in touched files into both locales.
- **Acceptance criteria:** theme changes update page preview live; palette adds blocks; submissions/
  stats still load; both locales; tests pass; `pnpm verify`; screenshot attached.
- **Budget:** ≤ ~850 changed lines.

## Stack F — Cleanup (after C2, D2, E4 accepted)

### F1 — Remove legacy tokens and finish docs

- **Branch/base:** `feat/redesign-cleanup` ← `feat/redesign-constructor-theme` (verify the full tree
  with all other stacks merged/cherry-picked as needed).
- **Scope:** scan and migrate remaining legacy Moon colour/radius/shadow utilities out of app
  screens and `@links/ui`; drop legacy aliases from `theme.css` and `preset` (except tokens still
  needed by docs/public compatibility, documented in DECISIONS if kept); update
  `docs/conventions.md`/component docs for the console tokens and font; check no public page
  appearance drift; run full `pnpm verify` and browser pass over auth, dashboard, links and
  constructor in both themes.
- **Acceptance criteria:** no app screen or `@links/ui` component relies on removed legacy tokens;
  `pnpm verify` green; public page computed font/theme unchanged; browser checks recorded.
- **Budget:** ≤ ~700 changed lines.

## Out of scope for this plan

- Landing page based on variant G (reserved reference only).
- Public page block redesign / theme presets / backend or analytics changes.
- New product features or new runtime dependencies.

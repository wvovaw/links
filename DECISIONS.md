# Decisions

Working log of design, architecture and process decisions made by the orchestrator during the
strict console redesign. New entries are appended; superseded entries stay with a note.

## D-001 — Chosen visual direction

**Decision:** Use prototype **I (Night console, light)** as the base for the app chrome, constructor
and product screens. Dark theme follows **H (Night console, dark)** values. **G (Graph paper /
sketch)** is reserved as a visual reference for a future landing page and is not built in this
redesign.

**Context:** I combines the strict, sharp, sketch-like console language with light-first
readability. Prototypes A–H are archived on the local branch `prototype/ui-redesign` under
`docs/superpowers/prototypes/2026-12-26-ui-redesign/` (not pushed to origin, per user request).

## D-002 — Public user pages stay untouched

**Decision:** The public pages, their theme presets, block defaults and footer keep their current
look. When the product font changes from DM Sans to JetBrains Mono, the public page shell pins DM
Sans so legacy pages without a stored theme inherit the same font as before.

**Context:** `apps/web` currently sets the product font on `Body`; legacy public pages inherit it.
This is an explicit non-goal of the spec.

## D-003 — Rework `@links/ui` in place

**Decision:** Keep the existing `@links/ui` package and component exports/APIs, replace Moon tokens
with semantic tokens in place and keep Moon-named CSS variables as compatibility aliases until the
cleanup task. No parallel v2 kit.

**Context:** Incremental screen migration is only possible if untouched screens keep rendering
while the kit moves to the console language.

## D-004 — PR stack topology and limits

**Decision:** One setup PR (`feat/redesign-console` → `master`) carries the spec, this file, the
plan, the PR template and the `.opencode` agent definitions. Task PRs form phase stacks starting
from the setup branch: foundation stack (A1–A6) → shell (B1) → parallel stacks for auth/account
(C1–C2), dashboard/links (D1–D2) and constructor (E1–E3) → cleanup (F1).

Each task is one PR, based on the previous branch of its stack (`gh pr create --base <parent>`), and
stays within ~1000 changed lines of code. PR descriptions use the repository PR template: a 1–5
sentence summary, acceptance criteria with evidence links, and a screenshot for UI work when
available.

## D-005 — Orchestration and subagents

**Decision:** The main session is the orchestrator; it plans, scopes, accepts, filters reviewer
findings, records decisions and opens PRs. Subagents are project definitions in `.opencode/agents/`:

- `implementer` — `opencode-go/deepseek-v4.1-flash#high`, loads `ponytail` plus task-relevant project
  skills, writes code/tests/commits in its own git worktree, escalates serious forks with
  `DECISION NEEDED:`.
- `researcher` — `openrouter/meta/muse-ember-1.1#high`, read-only.
- `scout` — `opencode/deepseek-v4.1-flash-free#high` (free OpenCode model; OpenCode Go free
  endpoints are region-blocked or require the training-data opt-in).
- `reviewer` — `openrouter/meta/muse-ember-1.1#xhigh`, read-only, invokes the global `code-review`
  skill (`~/.agents/skills/code-review`).

Superpowers workflows and the pre-existing `.pi/agents` roster are not used. Each subagent works in
its own git worktree under `/tmp/opencode/worktrees/<task-id>`; reviews run in a
separate detached worktree of the task commit.

## D-006 — Muse Ember via OpenRouter

**Decision:** Muse Ember 1.1 is used through the OpenRouter provider. The OpenRouter API key comes
from the user's `pi` auth and is stored only in the user-global OpenCode config
(`~/.config/opencode/opencode.jsonc`), never in the repository.

**Context:** `opencode-go/muse-ember-1.1` and `opencode/muse-ember-1.1-free` both answer
`403 RegionError: This model is not available in your country`; `google-vertex` has no credentials.
`openrouter/meta/muse-ember-1.1` responds normally and is used for `researcher` and `reviewer`.
`scout` uses the free OpenCode model `opencode/deepseek-v4.1-flash-free#high`.

## D-007 — Cleanup after migration

**Decision:** Moon token aliases and dead preset entries are removed only in the cleanup task after
all app screens have migrated. The public page font pin and the `no-ui-kit.test.ts` rule stay
green throughout.

## D-008 — F1 integration base and cleanup exceptions

**Decision:** Task F1 (`feat/redesign-cleanup`) branches from `feat/redesign-integration` (E4 + C2 +
D2 merged for full-tree verification because the parallel stacks are unmerged) and its PR targets
that integration branch. F1 removes every legacy Moon colour, radius and shadow token from
`theme.css` and the Uno preset, including the Averta typeface, with no retained CSS-variable or
preset aliases. The component `color` prop values (`piccolo`, `hit`, `krillin`, `roshi`, `chichi`)
remain API names only and map purely to semantic classes; the `text-moon-*` font-size scale, the
`hard` shadow, the `console` radius and the DM Sans public-page pin stay.

**Context:** The plan allows F1 to keep a minimal alias set for docs/public compatibility and
requires documenting it. The sole compatibility exception is the docs-site mapping in
`packages/ui/docs/assets/css/global.css`, which resolves the inline `var(--piccolo)`-style swatches
in `packages/ui/docs/content/docs/components/*.md` (editing those tables reflows them through
oxfmt) for exactly `bulma`, `chichi`, `hit`, `krillin`, `piccolo` and `roshi`; `theme.css` and the
preset remain free of legacy aliases. No other removed token is referenced by the app, the public
page theme or the docs examples; only the component prop enumeration and the type-size scale names
remain as intentional API carries. The orchestrator accepts F1 as one PR at 897 changed lines
(262 added, 635 deleted; binary font deletions are listed by git as `-`/`-` and are not counted),
under the hard ~1,000-line cap and over the ~700-line plan target.

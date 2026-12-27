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
its own git worktree under `/home/wvovaw/Dev/my/links-worktrees/<task-id>`; reviews run in a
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

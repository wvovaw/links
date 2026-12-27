# AGENTS.md

Entry point for agents. Repo-specific knowledge lives in [`docs/conventions.md`](docs/conventions.md).

## What the repo is

A multilink page builder: a user assembles a public page out of blocks (link, image, text, …) in a
constructor and publishes it under a short slug. A NestJS API plus a Nuxt frontend, with two shared
workspace libraries — a UI kit and a blocks factory.

## Workspace layout

| Path                 | Package          | What it is                                                       |
| -------------------- | ---------------- | ---------------------------------------------------------------- |
| `apps/backend`       | `@links/backend` | NestJS API                                                       |
| `apps/landing`       | `@links/landing` | Static Vite landing page for `/` and `/ru/`                      |
| `apps/web`           | `@links/web`     | Nuxt frontend: constructor, public pages, docs                   |
| `packages/ui`        | `@links/ui`      | Vue component library + UnoCSS preset, built with unbuild/mkdist |
| `packages/blocks`    | `@links/blocks`  | block factory/registry and block schema migrations               |
| `packages/codestyle` | `codestyle`      | shared oxlint + oxfmt configs                                    |

## Where the truth lives

Never restate these in prose — link the file instead:

- runtime version → `.nvmrc`
- package manager version → `package.json#packageManager`
- allowed native builds → `onlyBuiltDependencies` in `pnpm-workspace.yaml`
- dependency versions → each package's `package.json` and `pnpm-lock.yaml`

Documentation in this repo contains **no runtime or package version numbers**.

## Commands

| Command          | Meaning                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `pnpm install`   | workspace install (does **not** build the libraries — run `pnpm build`) |
| `pnpm dev`       | parallel dev servers: backend, web, ui docs, blocks watcher             |
| `pnpm build`     | recursive build in dependency order, `@links/ui` included               |
| `pnpm lint`      | lint, **read-only**                                                     |
| `pnpm lint:fix`  | lint with autofix — edits files                                         |
| `pnpm fmt`       | format check, **read-only**                                             |
| `pnpm fmt:write` | format write — edits files                                              |
| `pnpm test`      | recursive tests                                                         |
| `pnpm verify`    | `lint` + `fmt` + `build` + `test` — the gate                            |

Target one package with `pnpm --filter <name> …`. Recursive scripts silently skip packages that do
not define them.

## Hard invariants

1. `apps/web` consumes `@links/ui` and `@links/blocks` **from their built dist**. Editing library
   sources requires a rebuild before web sees the change — and so does running the web tests, which
   load the UI preset through `uno.config.ts`.
2. Backend schema changes go through TypeORM migrations only — `synchronize` is off.
3. Block schema changes follow the backward-compatibility flow in `packages/blocks/README.md`.
4. `lint` / `fmt` never write. When you mean to change files, use `lint:fix` / `fmt:write`.
5. One documentation directory: lowercase `docs/` at the root. Docs contain no version numbers.
6. No Vue component under `apps/web/src/shared/blocks/components/` uses `@links/ui` — neither its
   components nor its UnoCSS preset utilities. A visitor's page is styled only by the page theme
   variables; controls meant for blocks live in `src/shared/blocks/components/controls/`.

## Working rules

- State what you will do, then do it. Smallest change that fully solves the task.
- Before saying something works, run it. `pnpm verify` is the floor for anything touching packages;
  runtime behaviour also gets exercised — the API through its Bruno collection
  (`apps/backend/.bruno`), the constructor and a public page in a browser.
- Browser verification reports text, not pixels: a selector, a computed style, a value read back. Never
  `read` a screenshot into the session — it stays in the context and is re-sent with every later
  request. Take it inside a worker whose context ends with the run, or leave it for the user to open.
- A worker's report is what you act on. Open its report or diff only to get evidence for a finding
  you are fixing right now — not to re-read a verdict you already have.
- Docs describe the repo as it is: a behaviour change and its doc change are one commit.
- Conventional commits — enforced by husky + commitlint.

## Agent tooling

- All skills needed by the workflow are vendored in [`.agents/skills/`](.agents/skills/) and
  committed, so a clone works without user-global skills or another machine's setup. Locked external
  skills (`skills-lock.json`, installed with `npx skills add <owner/repo@skill>`, project scope — no
  `-g`): Vue best practices/testing/Pinia, NestJS, UnoCSS, ponytail. Also vendored here:
  `frontend-design`, `ui-taste`, `prototype`. Matt Pocock's workflow skills are vendored and adapted
  to our docs: `grill-me`, `grilling`, `grill-with-docs`, `domain-modeling`, `code-review`,
  `writing-for-agents`. Project skills: `orca-orchestration`. Requirements in skills, roles, briefs
  and docs refer only to skills in `.agents/skills/`.
- The orchestrator owns multi-task, parallel and stacked work as an Orca Run with a Task DAG of
  supervised workers. Roles are prompts in [`.agents/roles/`](.agents/roles/), not harness subagent
  configs. Procedure in
  [`.agents/skills/orca-orchestration/SKILL.md`](.agents/skills/orca-orchestration/SKILL.md), durable
  rules in [`docs/orchestration.md`](docs/orchestration.md), interview → spec → plan regulation in
  [`docs/planning.md`](docs/planning.md), specs in [`docs/specs/`](docs/specs/), active plans in
  [`docs/plans/`](docs/plans/), domain vocabulary in [`docs/GLOSSARY.md`](docs/GLOSSARY.md).
- Task state lives in Orca Run/Tasks (deps, statuses, results, dispatch ids, decision gates), not in
  a custom ledger. The orchestrator copies `DECISIONS.md` from `docs/templates/` into its own
  workspace per cycle; it is gitignored and local to that workspace, serves one cycle only and is
  deleted when the cycle is merged. Plans move to `docs/plans/archive/`; specs stay.

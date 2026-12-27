# Conventions and traps

Knowledge that is expensive to rediscover. Versions are deliberately absent — they live in
`.nvmrc`, each `package.json` and `pnpm-lock.yaml`.

## Writing docs

- English markdown, one topic per file, real paths. **No version numbers in prose** — link `.nvmrc`,
  `package.json#packageManager`/`engines`, or a package's `package.json` instead.
- Lowercase `docs/` at the repo root is the only documentation directory. `AGENTS.md` stays short;
  detail belongs here, procedures in `.agents/skills/`.
- Docs describe the repo as it is. When behaviour changes, the doc change ships with the same
  commit.

## Tooling

- **Agent skills are vendored in `.agents/skills/`** and committed; any skill a brief, role or doc
  requires must exist there. Matt Pocock's workflow skills are adapted to this repo's
  `docs/specs/`, `docs/plans/`, `docs/GLOSSARY.md`, `docs/templates/` and `.scratch/` layout. When
  writing agent-facing docs/skills, use the project `writing-for-agents` skill. When touching UI,
  `ui-taste`, `frontend-design` and `prototype` are project-local; an approved spec/design contract
  overrides their generic aesthetic defaults.
- **oxlint + oxfmt**, not eslint/prettier. Each package extends the shared `codestyle` package via
  its own `oxlint.config.*` / `oxfmt.config.*` and passes it explicitly with `--config`.
- `lint` / `fmt` are read-only; `lint:fix` / `fmt:write` are the writing variants. CI runs the
  read-only pair, so a "green local lint" that reformatted files is a false green.
- `pnpm -r <script>` silently **skips** packages that do not define the script. Add it to the
  package before wiring it at the root.
- This Node line ships without corepack: if `pnpm` is missing, install the version named by
  `package.json#packageManager` with `npm i -g` into that runtime.
- `pnpm` runs dependency install scripts only for packages allowlisted in `onlyBuiltDependencies`
  (`pnpm-workspace.yaml`); a native dependency missing from it installs without its binary. A
  user-level `ignore-scripts=true` in `~/.npmrc` disables every install script, so `prepare` (husky)
  silently does nothing and a fresh store produces binary-less natives. Check that first when a hook
  stops firing.
- No root `.npmrc`: packages see only what they declare. An undeclared import may work by hoisting
  and break later.
- Conventional commits are enforced by husky + commitlint on `commit-msg`.
- `apps/web` tests with vitest + happy-dom + `@nuxt/test-utils`; `apps/backend` with vitest +
  `@nestjs/testing` + supertest against an in-memory better-sqlite3 (`apps/backend/test/`). The
  Bruno collection in `apps/backend/.bruno` remains the check for real HTTP and file behaviour.
- **Backend tests compile through SWC** (`unplugin-swc` in `vitest.config.mts`), not esbuild: NestJS
  DI reads `design:paramtypes`, which esbuild cannot emit. Same reason makes `import type`
  mandatory for type-only imports — SWC has no type information, so a plain import of a type
  survives into the runtime graph and fails to resolve. That includes migrations, which TypeORM
  loads through Node rather than through the test bundler.
- **A toolchain change can leave a poisoned `node_modules`.** Stale symlinks into a `.pnpm` path
  that no longer exists make resolution die with `ENOENT ... realpath` on a package that looks
  installed. `find node_modules -maxdepth 2 -xtype l` finds them; the fix is
  `rm -rf node_modules packages/*/node_modules apps/*/node_modules && pnpm install`. CI starts
  clean, so this failure is local-only and easy to misread as a regression.

## Workspace packages are consumed via dist

`apps/web` imports `@links/ui` and `@links/blocks` from their built `dist/`. Editing library sources
requires a rebuild before web sees the change:

```bash
pnpm --filter @links/ui lib:build      # unbuild/mkdist
pnpm --filter @links/blocks build      # tsdown
```

Root `pnpm build` is recursive and ordered, so it builds both libraries before web. `pnpm install`
does **not** build them — `prepare` fires for installed dependencies, not workspace links — so a
fresh clone must be built before anything importing the preset runs, the web tests included.

## apps/web (Nuxt) — two directories per feature

- Nuxt defaults live in `app/`: thin route shells in `app/pages/...` with `definePageMeta` and
  middleware that render page components from the FSD tree.
- Real page components live in `src/{pages,features,entities,widgets,shared}`, imported through the
  aliases `~pages`, `~features`, `~entities`, `~widgets`, `~shared` (see `nuxt.config.ts`).
- Adding a route = a shell in `app/pages/<route>/index.vue` **and** a component in
  `src/pages/<route>/ui/<name>-page.vue`.
- i18n: `src/shared/locales/en-US.ts` and `ru-RU.ts`; default `en`, strategy `prefix_and_default`.
- The API is reached through runtime config `public.backendUrl` (env `NUXT_PUBLIC_BACKEND_URL`, see
  `.env.example`); uploaded images resolve against it, `public.baseUrl` builds public link URLs.
- Blocks render by resolving a component per block name
  (`src/shared/blocks/use-blocks-resolver.ts`); a block receives `properties` and falls back to theme
  CSS variables for unset values.
- **A Vue component under `src/shared/blocks/components/` never uses `@links/ui`** — not its
  components, not its UnoCSS preset utilities (the `text-*`/`bg-*` palette tokens). The page a
  visitor reads belongs to the link, not to the constructor: its look comes from the page theme
  variables in `src/shared/blocks/theme.css` and `page-theme.ts`, and
  `src/shared/blocks/components/no-ui-kit.test.ts` enforces the rule. Native controls that read
  those variables live in `src/shared/blocks/components/controls/` (input, textarea, button, label).
- Content (MDC docs) lives in `apps/web/content/`; `packages/ui/docs/` is a separate Nuxt site.

## apps/backend — data and migrations

- TypeORM over **better-sqlite3**, writing a gitignored `data.sqlite` next to the package. Options
  live in `src/database/database.config.ts`, shared by `TypeOrmModule.forRoot` and the CLI data
  source (`src/data-source.ts`).
- `synchronize: false`: schema changes only through migrations in `src/migrations/`. The app applies
  pending migrations on boot; the CLI data source does not, so generate/revert stay explicit.
- Dev loop, from `apps/backend`: edit entities, then `pnpm migration:generate src/migrations/<Name>`,
  then `migration:run` / `migration:revert` / `migration:show`. Generation diffs against the
  _current_ database, so run pending migrations first.
- A `data.sqlite` predating migrations has no `migrations` table and collides with the baseline —
  delete the file and let migrations rebuild it.
- Env is read straight from `process.env`, each variable at its point of use with an inline default.

| Variable             | Read in                                                            |
| -------------------- | ------------------------------------------------------------------ |
| `PORT`               | `main.ts`                                                          |
| `FRONTEND_URL`       | `main.ts` (CORS origin)                                            |
| `DATABASE_PATH`      | `database/database.config.ts`                                      |
| `UPLOADS_PATH`       | `storage/local-storage.service.ts`                                 |
| `IMAGES_PATH`        | `storage/local-storage.service.ts`                                 |
| `ASSETS_PATH`        | `storage/local-storage.service.ts`                                 |
| `MAX_IMAGE_BYTES`    | `storage/local-storage.service.ts` — multer's upload limit         |
| `MAX_VIDEO_BYTES`    | `storage/local-storage.service.ts` — largest video upload          |
| `MAX_AUDIO_BYTES`    | `storage/local-storage.service.ts` — largest audio upload          |
| `MAX_DOCUMENT_BYTES` | `storage/local-storage.service.ts` — largest pdf upload            |
| `JWT_SECRET`         | `auth/auth.tokens.ts` — required in production                     |
| `ANALYTICS_SALT`     | `analytics/visitor-hash.ts` — optional, falls back to `JWT_SECRET` |
| `NODE_ENV`           | `auth/auth.controller.ts` — gates the secure refresh cookie        |

- Auth: JWT access tokens plus cookie-based refresh sessions. Uploads go through multer into
  `apps/backend/uploads` (gitignored): images under `IMAGES_PATH`, and the video, audio and pdf files
  the asset endpoints accept under `ASSETS_PATH`. A file's extension comes from its declared
  mimetype, never from the name the uploader gave it.
- Accepted types are an allowlist on the server, and a picker offers exactly what that allowlist
  stores — `image/*` would offer files the API answers 400 for:
  - images: `image/png`, `image/jpeg` (and the legacy `image/jpg` spelling), `image/webp`, `image/gif`.
    An svg is deliberately not stored: it is scriptable when served same-origin.
  - assets: `video/mp4`, `video/webm`, `audio/mpeg`, `audio/ogg`, `audio/mp4`, `application/pdf`.

  `image-field.vue` carries the image list as `IMAGE_ACCEPT`; a new type has to be added to both.

- Analytics stores one row per event and aggregates at read time: `page_views` (one per page load) and
  `block_events` (one per click). Nothing identifies a visitor — the visitor hash is the address, the
  user agent and a salt that rotates at UTC midnight, so a range's distinct count is the **sum of its
  days**, and a query grouping by day must count visitors per day rather than over the range.
- Neither event table is pruned. They grow with traffic, and a retention decision is still open.
- The backend expects **exactly one** trusted proxy hop (`trust proxy` in `configure-app.ts`). Without
  it `req.ip` is the proxy's address for every visitor, the hash collapses to one value, and every page
  reports a single unique visitor however much traffic it gets.

## blocks versioning

`packages/blocks/README.md` documents the mandatory backward-compatibility flow: bump
`BLOCK_VERSION` in the factory, add a step to `migrateBlock`, handle the version change in
components. Read it before touching block schemas.

## apps/landing — static marketing page

- Separate Vite + vanilla TypeScript package; owns exact `/` (English) and `/ru/` (Russian). All
  assets live under `/_landing/`; every other origin path belongs to Nuxt.
- Independent of `apps/web`, `@links/ui` and `@links/blocks`: it shares only `codestyle` and the
  workspace gate, and imports nothing from them.
- `%APP_URL%` (Nuxt origin for sign-in links; dev default `http://localhost:3000`, production default
  empty for same-origin relative links) and `%SITE_URL%` (default `http://localhost:4173`) are
  resolved at build/dev time by `build/html-env.ts`; unknown `%NAME%` placeholders fail the build.
- Copy lives inline in the two HTML entries; the TypeScript entry only adds motion progressive
  enhancement.

## Ports

Backend, web, the UI docs site, the landing page and the blocks watcher all run from `pnpm dev`;
ports are the ones configured per package, and `NUXT_PUBLIC_BACKEND_URL` must agree with the
backend's port. Nuxt stays on `3000`, backend on `3001`, UI docs on `3002`; the landing uses dev
`5173` and preview `4173`.

## Orchestration

Multi-task, parallel and stacked work is led by the orchestrator as an Orca Run with a Task DAG:
see [`docs/orchestration.md`](orchestration.md) for the rules and
[`.agents/skills/orca-orchestration/SKILL.md`](../.agents/skills/orca-orchestration/SKILL.md) for the
procedure, and the interview → spec → plan regulation is in [`docs/planning.md`](planning.md). Specs
live in [`docs/specs/`](specs/) and are permanent; active plans live in [`docs/plans/`](plans/) and
move to [`docs/plans/archive/`](plans/archive/) when the cycle is merged. Role prompts are in
[`.agents/roles/`](../.agents/roles/), domain vocabulary in [`docs/GLOSSARY.md`](GLOSSARY.md). The
task state lives in Orca Run/Tasks (statuses, results, dispatches, decision gates) with no custom
ledger; the orchestrator copies `DECISIONS.md` (decisions it took) from `docs/templates/` into its
own workspace at cycle start. It is a gitignored coordinator-local file, serves one cycle only and
is deleted when the cycle is merged, so it never appears on task branches or in worker worktrees.
Workers get the decisions they need quoted in their brief and escalate serious forks to the
orchestrator instead of choosing silently.

## Roles

Role prompts are plain markdown in [`.agents/roles/`](../.agents/roles/), one file per role with
`name`, `description`, `model` and `effort` frontmatter. The orchestrator reads the frontmatter for
default launch options and points the worker at the role file in its task brief; Orca starts a
top-level agent session, so there are no `.opencode/agents/` or `.pi/agents/` rosters and no
harness-specific subagent config to keep in sync.

A role file is a prompt, not an enforcement boundary. Read-only roles are enforced by their brief,
the review of their output and the absence of write work in their task. Add new roles by creating
`<role>.md` in `.agents/roles/` and referencing it from `docs/orchestration.md` and the orchestration
skill; keep the prompt harness-neutral.

Model and effort defaults live in the role frontmatter. The orchestrator passes them on
`worker-start`; overriding for one task is allowed when task complexity or a stuck fix loop warrants
it, and the override is recorded in the task result (or `DECISIONS.md` if it is a real choice).

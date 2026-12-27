# @links/landing

Static landing page for Links, built with Vite and vanilla TypeScript at `apps/landing`. It owns
exact `/` (English) and `/ru/` (Russian) and stays independent of `apps/web`, `@links/ui` and
`@links/blocks`: it shares only the `codestyle` configs and the root workspace gate.

## Commands

Run from the repository root:

| Command                                  | Purpose                             |
| ---------------------------------------- | ----------------------------------- |
| `pnpm --filter @links/landing dev`       | Vite dev server on `5173`           |
| `pnpm --filter @links/landing preview`   | Preview the built `dist/` on `4173` |
| `pnpm --filter @links/landing build`     | Build the static site into `dist/`  |
| `pnpm --filter @links/landing typecheck` | TypeScript check                    |
| `pnpm --filter @links/landing test`      | Typecheck followed by Vitest        |
| `pnpm --filter @links/landing lint`      | oxlint check, read-only             |
| `pnpm --filter @links/landing lint:fix`  | oxlint with autofix                 |
| `pnpm --filter @links/landing fmt`       | oxfmt check, read-only              |
| `pnpm --filter @links/landing fmt:write` | oxfmt write                         |

### Ports

| Service         | Port   |
| --------------- | ------ |
| Landing dev     | `5173` |
| Landing preview | `4173` |
| Nuxt web        | `3000` |
| Backend         | `3001` |
| UI docs         | `3002` |

## Environment

`build/html-env.ts` resolves `%APP_URL%` and `%SITE_URL%` in both HTML entries during dev and build;
any other `%NAME%` placeholder fails the build. Both variables are documented in `.env.example` and
can be set in the shell or a local `.env` file.

| Variable   | Purpose                                                                                     | Default                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `APP_URL`  | Origin of the Nuxt app for sign-in links (`/sign-in` in English, `/ru/sign-in` in Russian). | `http://localhost:3000` in development; empty in production builds, so links stay same-origin relative. |
| `SITE_URL` | Origin for absolute canonical, `hreflang` alternate and Open Graph URLs.                    | `http://localhost:4173`                                                                                 |

## Build and hosting contract

`pnpm --filter @links/landing build` writes `apps/landing/dist/` with only:

- `dist/index.html` — English page, served at exact `/`;
- `dist/ru/index.html` — Russian page, served at `/ru/`;
- `dist/_landing/assets/` — hashed JS and CSS;
- `dist/_landing/fonts/` — self-hosted WOFF2 subsets and OFL license files;
- `dist/_landing/favicon.svg`.

The host is expected to:

1. Serve `dist/index.html` for exact `/` and `dist/ru/index.html` for `/ru/`.
2. Redirect `/ru` to `/ru/` at the host level.
3. Serve everything under `/_landing/` from `dist/_landing/`.
4. Send every other request on the origin to the Nuxt app — including `/<slug>`, `/dashboard`,
   `/links`, `/account`, `/sign-in`, `/sign-up`, `/preview/...` and their `/ru/...` paths.

No landing build file exists outside `dist/index.html`, `dist/ru/index.html` and `dist/_landing/`.
Reverse-proxy and deployment configuration are out of scope for this package and documented here,
not implemented.

## Fonts and licenses

The page self-hosts latin and cyrillic WOFF2 subsets declared with `unicode-range` in
`src/styles/fonts.css`: Golos Text for body and display text, Caveat for handwritten accents and
JetBrains Mono for micro-labels. The fonts and the SIL Open Font License texts for all three
families live side by side in `public/_landing/fonts/` and are copied to `dist/_landing/fonts/`.
There are no requests to third-party font or script hosts.

## Motion and performance

The copy lives inline in the two HTML entries, so the page is readable and every link works without
JavaScript. `src/main.ts` only adds progressive enhancement: it checks reduced motion and supported
mechanisms, then marks the document with `data-motion-ready` (`css` or `js`).

- Under `prefers-reduced-motion: reduce` motion stays off, the assembly scene is static and the
  final composition is visible immediately.
- With JavaScript disabled or a failed bundle, the CSS default state shows the complete page and the
  final assembly composition — nothing starts hidden.
- Pencil strokes draw with SVG stroke properties; stickers move with 3D transforms; only `transform`,
  `opacity`, `filter` and SVG stroke properties animate.
- Scroll-driven CSS timelines are used where supported, with a passive-scroll and
  IntersectionObserver fallback. Scroll progress is passive and never hijacks scrolling.
- On desktop the assembly stage is sticky inside a taller wrapper; narrower layouts collapse it to a
  static composition without horizontal overflow.
- Every visual is HTML, CSS or inline SVG. There are no raster images, no animation dependency and no
  third-party requests.

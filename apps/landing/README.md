# @links/landing

Static landing page for Links, served at `/` (English) and `/ru/` (Russian). It is a separate Vite
plus vanilla TypeScript application in `apps/landing` that owns only those two routes: the page is
static HTML with inline copy and a small motion bundle. It does not import `apps/web`, `@links/ui`
or `@links/blocks`; it shares only the workspace `codestyle` configs. The visual direction is
console, light: warm paper canvas, square hairline geometry, JetBrains Mono everywhere, a single
signal-red accent and one hard offset shadow on the primary sign-in action.

## Commands

Run from the repository root with a package filter, or from `apps/landing` directly.

| Command                                  | Purpose                                                                 |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `pnpm --filter @links/landing dev`       | Vite dev server on port `5173`                                          |
| `pnpm --filter @links/landing preview`   | Serve the production build on port `4173`                               |
| `pnpm --filter @links/landing build`     | Build both locale entries to `apps/landing/dist/`                       |
| `pnpm --filter @links/landing typecheck` | TypeScript check with no emit                                           |
| `pnpm --filter @links/landing test`      | Typecheck plus the Vitest suite over HTML, tokens, build env and motion |
| `pnpm --filter @links/landing lint`      | oxlint check, read-only                                                 |
| `pnpm --filter @links/landing lint:fix`  | oxlint with autofix                                                     |
| `pnpm --filter @links/landing fmt`       | oxfmt check, read-only                                                  |
| `pnpm --filter @links/landing fmt:write` | oxfmt write                                                             |

The landing dev server uses `5173` and preview uses `4173`. The Nuxt dev server stays on `3000`, the
backend on `3001` and the UI docs on `3002`. `pnpm verify` at the repository root runs the workspace
`lint`, `fmt`, `build` and `test` gates.

## Environment

| Variable   | Purpose                                                       | Default                                                                                                                                    |
| ---------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `APP_URL`  | Origin of the Nuxt app for sign-in links.                     | `http://localhost:3000` in development; empty string in production builds, so links stay same-origin relative (`/sign-in`, `/ru/sign-in`). |
| `SITE_URL` | Origin for canonical, alternate and Open Graph metadata URLs. | `http://localhost:4173`                                                                                                                    |

`build/html-env.ts` resolves `%APP_URL%` and `%SITE_URL%` in both HTML entries at build and dev time;
an unknown `%NAME%` placeholder fails the build. `.env.example` documents both variables. Every
sign-in anchor has `data-app-link` and points to the localized sign-in path (`/sign-in` in English,
`/ru/sign-in` in Russian); there is no sign-up link and no session detection.

## Build and hosting contract

`dist/` has exactly this layout:

```
dist/index.html          English page, served at exact /
dist/ru/index.html       Russian page, served at /ru/
dist/_landing/assets/    hashed JS and CSS
dist/_landing/fonts/     JetBrains Mono WOFF2 subsets and OFL license
dist/_landing/favicon.svg
```

No build file is emitted outside `dist/index.html`, `dist/ru/index.html` and `dist/_landing/`. The
host must apply these rules:

- `/` serves `dist/index.html` and `/ru/` serves `dist/ru/index.html`.
- `/ru` redirects to `/ru/` at host level.
- Everything under `/_landing/` serves the matching file from `dist/_landing/`.
- All other paths on the origin belong to Nuxt, including `/<slug>`, `/dashboard`, `/links`,
  `/account`, `/sign-in`, `/sign-up`, `/preview/...` and their `/ru/...` counterparts.

The landing never emits or depends on `/_nuxt/`, and it owns no route other than `/` and `/ru/`.
Reverse-proxy and deployment configuration is out of scope for this package and is not implemented
here; this contract is what a host integration implements.

## Fonts and license

JetBrains Mono is self-hosted in `public/_landing/fonts/` as WOFF2 latin and cyrillic subsets across
four weights, with the OFL license beside them in `JetBrainsMono-OFL.txt`. `src/styles/fonts.css`
declares the faces under `/_landing/fonts/`; there are no third-party font, script or asset requests.
All illustrations, icons, frames and phone mockups are drawn in HTML, CSS and inline SVG.

## Performance and motion

- The source HTML and CSS show the complete page sharp and visible; JavaScript is not required to
  read any section, see the focus composition or use the links. `src/main.ts` adds the
  `data-motion-ready` attribute only after feature detection and only when reduced motion is not
  requested.
- Motion is a progressive enhancement over that static state. CSS scroll-driven animations
  (`view()` timelines) run where supported, with an IntersectionObserver and
  `requestAnimationFrame` scroll-progress fallback; there is no animation dependency.
- The focus scene reveals sections with shallow opacity, blur and translate sharpen, moves the accent
  focus frame to the active block, updates the localized step readout (`section 01 / 04` in English,
  `секция 01 / 04` in Russian), marks the active step with a dashed accent outline and draws the
  decorative SVG hairlines with `stroke-dashoffset`.
- Only `transform`, `opacity`, `filter` and SVG stroke properties animate; no layout property is
  animated and the page does not hijack scrolling.
- `prefers-reduced-motion: reduce` turns all motion off and shows the sharp static composition with
  the frame on step 01. Narrow viewports down to `320px` stay single-column without horizontal
  overflow and use the same static step 01 composition.
- SEO metadata, canonical and alternate URLs are generated into both HTML entries from `SITE_URL`,
  and inline copy both locales with correct `lang` attributes. Vitest suites in `tests/` and
  `build/html-env.test.ts` cover the HTML contract, content/SEO parity, palette tokens, build env
  placeholders and motion helpers.

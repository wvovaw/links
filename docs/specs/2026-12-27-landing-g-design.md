# Landing page G: graph paper / sketch

## Why

Links has no front door. A person who hears about the product opens the root address and is sent to
`/sign-in`, whether they already have an account or not. The product itself — a builder for a page
that gathers someone's socials, sites, content, products and forms in one place — is explained
nowhere, and none of its capabilities are visible before signing in.

The landing page is the public marketing page of Links itself. It is not a **Public page** on
`/<slug>`: that is a page an owner builds. The landing page presents the product and sends the
visitor to sign in, which is where creating a page starts.

This spec covers variant **G — graph paper / sketch**. Variant **I — console, light** is built in
parallel on its own branch and gets its own spec; the two branches are independent and one of them is
merged after comparison.

## Solution

A separate static application in `apps/landing`, visually in the sketch language reserved as
direction G in the console redesign spec: cream graph paper, ink borders, red-pencil accents,
handwritten notes and paper cards. The visitor gets one long page that states what Links is for,
shows how it works in three steps, displays the product capabilities, brings the visual idea to life
with a scroll scene where 3D paper stickers assemble into a finished phone page, and ends with the
same single call to action.

The page exists in English at `/` and Russian at `/ru/`. Its content is static HTML, readable and
complete without JavaScript; a small vanilla TypeScript bundle adds the scroll choreography and SVG
pencil strokes as progressive enhancement. Every link on the page leads to the app's sign-in page in
the visitor's locale; the sign-in page already contains the path to registration, and a signed-in
visitor is redirected by the app's `guest` middleware to the dashboard.

## Goals

1. A visitor at `/` (or `/ru/`) understands within the first screen what Links is and who it is for,
   and finds the way to sign in without scrolling through the whole page.
2. The page shows the real capabilities of the product — blocks, page themes, forms and replies,
   stats and sources, sharing with UTM tags and QR codes — in both languages.
3. The page carries the graph-paper / sketch visual direction as a production page, not as an
   interactive prototype: readable body copy, usable controls, visible focus, responsive down to a
   narrow phone.
4. The scroll choreography is the signature of the page: handwritten pencil strokes draw in as
   sections appear, and paper stickers with CSS 3D depth assemble into a phone/page mockup while
   scrolling; the page remains fully readable without JavaScript and with reduced motion.
5. Both locale pages are static, self-contained HTML with correct `lang`, title, description,
   canonical and alternate metadata; fonts and scripts are served only from the landing's own asset
   prefix, with no requests to third-party font hosts.
6. The package participates in the workspace checks (`lint`, `fmt`, `build`, `test`) and stays
   independent of `apps/web`, `@links/ui` and `@links/blocks`.

## Non-goals

- No variant I design, theme switcher, light/dark/auto UI theme or theme toggle. The G page is
  light-only paper.
- No sign-up link or separate registration entry point on the landing: the only destination is the
  localized sign-in page (`/sign-in`, `/ru/sign-in`).
- No session detection, "open console" state or backend call from the landing.
- No pricing, blog, testimonials, FAQ, changelog, waitlist, email capture, separate feature pages or
  anchor-driven multi-page navigation.
- No edits to the **Product UI**, **Public page** renderer, blocks, themes, analytics or backend.
  The dashboard move from `/` to `/dashboard` is already on the base branch and is not repeated here.
- No production deployment or reverse-proxy configuration; the hosting contract is documented, not
  implemented as infrastructure in this cycle.
- No heavy animation libraries, WebGL, raster illustrations, generated photography, video or
  third-party embeds.
- No A/B testing, analytics tracking or consent banner on the landing page.

## Anti-goals

- **Content hidden until JavaScript runs.** A visitor without JS, with a failed bundle or with
  reduced motion must still read every section, see the static final composition and use every link.
  Animations never start from `opacity: 0` in CSS that applies without the enhancement class.
- **Sketch as a usability tax.** Handwritten Caveat is only an accent for notes and decorative
  labels, never long body copy or controls; body text stays in Golos Text. Contrast, focus rings,
  keyboard order and touch targets are not sacrificed for the style.
- **Motion as a toll on scrolling.** No scroll hijacking, no horizontal overflow, no layout jumps
  from animated properties; only transforms, opacity, filters and SVG stroke drawing move.
- **A second design system or leaked console tokens.** The landing has its own small token set from
  the G prototype; it does not import `@links/ui` presets or the console's semantic tokens.
- **Mixing languages or hosts.** The English page contains no Russian copy and the Russian page no
  English copy (except the language-switch label, marked with its own `lang`); fonts and scripts
  never come from Google Fonts or another third-party origin.
- **Asset collision with the app or public pages.** No landing asset is served from `/` outside the
  agreed `/_landing/` prefix, and the landing never depends on `/_nuxt/`.

## Constraints

### Product and content

- Audience: anyone who wants to gather their online artifacts — socials, sites, articles, products,
  music — in one place, show them and convert their audience.
- One long page; section order and copy are fixed in the copy deck below and approved with this
  spec. Both locales have the same sections, same order and same meaning.
- Sections, in order, with their HTML hook values:
  1. `header` — brand mark and wordmark, language switch, sign-in link.
  2. `hero` — offer, lead, primary sign-in CTA, scroll hint, sketch composition with phone mockup
     and stickers.
  3. `how` — three steps.
  4. `features` — five capability cards.
  5. `assembly` — the scroll scene: scattered stickers assemble into a finished page/phone mockup.
  6. `cta` — repeated heading, short line and sign-in CTA.
  7. `footer` — brand line and sign-in link.
- Every sign-in anchor has `data-app-link` and points to `%APP_URL%` plus the localized path:
  English `/sign-in`, Russian `/ru/sign-in`. There is no `href` containing `sign-up` anywhere.
- Language switch is a plain link marked `data-locale-link`: from `/` to `/ru/` labelled `Русский`
  with `hreflang="ru"` and `lang="ru"`; from `/ru/` to `/` labelled `English` with `hreflang="en"`
  and `lang="en"`.
- The first focusable element is a skip link to `#main`; `<main id="main">` wraps the page content.
- A simple SVG favicon derived from the brand mark is served from `/_landing/favicon.svg`; there is
  no OG image in this version.

### URL, build and hosting contract

- `apps/landing` is a workspace package (`@links/landing`). It is built by Vite as a multi-page
  static application with two HTML entries: `index.html` at `/` (English) and `ru/index.html` at
  `/ru/` (Russian).
- Output layout of `apps/landing/dist/`:
  - `index.html` → served at exact `/`;
  - `ru/index.html` → served at `/ru/`; `/ru` redirects to `/ru/` on the host;
  - everything else under `/_landing/...` (hashed JS/CSS under `/_landing/assets/`, fonts under
    `/_landing/fonts/`, favicon at `/_landing/favicon.svg`).
- No landing build file is emitted outside `dist/index.html`, `dist/ru/index.html` and
  `dist/_landing/`. The hosting rule that falls back from `/` and `/ru/` to the static app while
  sending all other paths to the Nuxt app is documented in the package README and out of scope for
  implementation.
- Build-time environment:
  - `APP_URL` — origin of the Nuxt app for sign-in links. Default while developing
    (`mode === "development"`): `http://localhost:3000`. Default for a production build: empty
    string, so links stay same-origin relative (`/sign-in`, `/ru/sign-in`). `.env.example`
    documents both variables.
  - `SITE_URL` — origin used for absolute canonical, alternate and Open Graph URLs. Default:
    `http://localhost:4173`.
- Placeholders `%APP_URL%` and `%SITE_URL%` are resolved at build time (and in dev) by a small
  transform with no extra HTML plugin dependency; an unknown `%NAME%` placeholder fails the build or
  test instead of silently shipping.
- Dev server port: `5173`; preview port: `4173`. The Nuxt dev server stays on `3000`, backend on
  `3001`, UI docs on `3002`.
- Page metadata for both locales: `<title>`, `<meta name="description">`, Open Graph `og:title`,
  `og:description`, `og:url`, `og:type="website"`, canonical link, and alternate links for `en`,
  `ru` and `x-default` pointing at `%SITE_URL%` paths with the locale prefixes.

### Design contract (direction G)

- Reference: variant G in the strict-round prototype on branch `prototype/ui-redesign` —
  `docs/superpowers/prototypes/2026-12-26-ui-redesign/strict.html` and its `README.md`. The
  prototype is a visual reference, not code to copy; the landing is built fresh.
- Palette (light paper only, no dark theme):

  | Role        | Value                   |
  | ----------- | ----------------------- |
  | paper       | `#fbf7ea`               |
  | canvas      | `#f5f0df`               |
  | surface     | `#fffdf6`               |
  | ink         | `#1b2432`               |
  | muted       | `#6d6a5f`               |
  | line        | `rgba(27, 36, 50, 0.2)` |
  | accent      | `#e5482e`               |
  | accent-soft | `#ffe98a`               |
  | bolt        | `#ffd84d`               |
  | success     | `#2e7d4f`               |
  | field-bg    | `#fbf8ee`               |

- Typography: Golos Text as the body and display-ui face; Caveat for handwritten headings, notes and
  sticker labels; JetBrains Mono for micro-labels and metadata. No content is written in all caps.
- Geometry: square-ish paper controls with a small corner radius (about 3px), ink borders around
  `1.5–2px`, hard offset shadows (`2px 2px 0` ink/accent) rather than soft blurs, graph-paper grid
  backgrounds on the hero and assembly stage, paper cards and sticky-note accents rotated by a degree
  or two where they are decorative.
- Brand mark follows G: square ink tile with the link glyph and a yellow bolt dot outlined in ink;
  wordmark `Links` in Caveat.
- All illustrations, icons, stickers and phone mockups are built from HTML/CSS/inline SVG. No raster
  images.
- Fonts are self-hosted WOFF2 with latin and cyrillic subsets, copied from the prototype's
  `fonts-strict/` assets: Golos Text 400/500/600/700, Caveat 500/700, JetBrains Mono 400/500/600.
  OFL license files for all three families live beside the fonts. No runtime request to Google Fonts.
- Layout is responsive: desktop hero and assembly scene use two columns / a wide stage; tablet
  collapses gracefully; at a narrow phone width (down to `320px`) everything is a single column with
  no horizontal scrolling and touch targets at least `40px` high where they are controls.
- Accessibility floor: semantic landmarks, one `h1` per page, visible `:focus-visible` outline on
  every interactive element, skip link, `aria-hidden="true"` on purely decorative SVGs and sticker
  decorations, contrast for body text and controls at WCAG AA on the paper palette.

### Motion contract

- No animation dependency: CSS scroll-driven animations where supported
  (`animation-timeline: scroll()` / `view()`), an IntersectionObserver fallback, CSS custom-property
  progress updated on scroll where needed, CSS 3D transforms, and SVG stroke drawing. No GSAP,
  Three.js or WebGL.
- Progressive enhancement: source HTML and CSS show the complete page and the final assembly
  composition by default. The TypeScript entry adds an enhancement class/attribute only when it is
  ready and only after feature detection; if the script fails or is disabled, nothing is invisible.
- Signature motion:
  - Pencil strokes: decorative SVG paths (underlines, arrows, circles) draw with
    `stroke-dasharray`/`stroke-dashoffset` as their section enters the viewport; text itself remains
    real HTML text, not paths.
  - 3D stickers: paper stickers (icons, block chips, notes) use `perspective` and
    `transform-style: preserve-3d` with translate/rotate transforms and parallax tied to scroll.
  - Assembly scene: on desktop the stage is sticky inside a taller wrapper; scroll progress moves
    stickers from a scattered arrangement into the phone/page mockup. On narrow screens and with
    reduced motion the scene renders as a static final composition with only an optional light
    reveal.
- Reduced motion: under `prefers-reduced-motion: reduce` all non-essential motion is off and the
  final state is shown immediately; no infinite loops, no parallax.
- Only `transform`, `opacity`, `filter` and SVG stroke properties are animated; never geometry
  properties that cause layout. No scroll hijacking, no scroll-locking, no horizontal overflow.
- Scroll progress and observers must be passive and cleaned up where applicable; the page remains
  interactive while animations run.

## Copy deck

Both locales are approved copy. Section hooks are in parentheses; decorative sticker labels are
marked as such.

### English (`/`)

- Meta title: `Links — everything you make on one page`
- Meta description: `Gather your socials, sites, content, products and forms on one page. Ready-made blocks, your own theme, replies and source stats.`
- Skip link: `Skip to content`
- Header (`header`): wordmark `Links`; language switch `Русский`; sign-in link `sign in`.
- Hero (`hero`):
  - Handwritten eyebrow: `everything you make, one page`
  - H1: `Put everything you make on one page`
  - Lead: `Socials, sites, posts, products, music and forms in one place. Build a page from blocks in minutes, make it feel like you, and see who came and where from.`
  - CTA: `sign in`
  - Scroll hint: `scroll down`
- How it works (`how`):
  - Micro-label: `how it works`
  - H2: `Three steps to your page`
  - Step 01 — `Build`: `Add links to your socials and sites, pictures, video, music, products, a map and forms from ready-made blocks.`
  - Step 02 — `Style`: `Pick a background, accent, font, corner radius and button style. The page fits your taste.`
  - Step 03 — `Share`: `Publish at a short address, share a link tagged for each channel or show a QR code.`
- Features (`features`):
  - Eyebrow: `all inside`
  - H2: `What a page is made of`
  - 01 — `Block constructor`: `Links, socials, galleries, video, music, a map, FAQ, products, a countdown — add, reorder and edit without code.`
  - 02 — `Your own theme`: `Background, accent, font, radius, scrim and button style — every page gets its own character.`
  - 03 — `Forms and replies`: `Take messages and collect email addresses right on the page; replies are stored with you.`
  - 04 — `Stats and sources`: `See views, visitors per day and clicks by block — and where people came from: search, social, referrals, campaigns.`
  - 05 — `Tagged shares and QR codes`: `Copy a link with UTM tags for each channel or show a QR code.`
- Assembly (`assembly`):
  - Handwritten eyebrow: `put it together`
  - H2: `From scattered pieces to a finished page`
  - Lead: `Stickers, links, pictures and forms come together into a tidy page as you scroll.`
  - Decorative sticker labels: `links`, `gallery`, `form`, `stats`, `QR`, `reviews`, `products`, `music`, `video`, `map`, `FAQ`.
- Final CTA (`cta`):
  - H2: `Ready to build your page?`
  - Line: `Sign in and add your first block — the rest comes together quickly.`
  - CTA: `sign in`
- Footer (`footer`): `Links — pages built from blocks`; sign-in link `sign in`.

### Russian (`/ru/`)

- Meta title: `Links — всё, что ты делаешь, на одной странице`
- Meta description: `Собери соцсети, сайты, контент, товары и формы на одной странице. Готовые блоки, своя тема, заявки и статистика источников.`
- Skip link: `К содержанию`
- Header (`header`): wordmark `Links`; language switch `English`; sign-in link `войти`.
- Hero (`hero`):
  - Handwritten eyebrow: `всё своё — на одной странице`
  - H1: `Собери всё, что делаешь в интернете, на одной странице`
  - Lead: `Соцсети, сайты, статьи, товары, музыка и формы — в одном месте. Собери страницу из блоков за пару минут, задай ей своё настроение и смотри, кто пришёл и откуда.`
  - CTA: `войти`
  - Scroll hint: `листай ниже`
- How it works (`how`):
  - Micro-label: `как это работает`
  - H2: `Три шага — и страница готова`
  - Step 01 — `Собери`: `Добавь ссылки на соцсети и сайты, картинки, видео, музыку, товары, карту и формы — из готовых блоков.`
  - Step 02 — `Оформи`: `Выбери фон, акцент, шрифт, радиус и стиль кнопок. Страница подстроится под тебя.`
  - Step 03 — `Поделись`: `Опубликуй по короткому адресу, отправь ссылку с метками под конкретный канал или покажи QR-код.`
- Features (`features`):
  - Eyebrow: `всё уже внутри`
  - H2: `Из чего состоит страница`
  - 01 — `Конструктор блоков`: `Ссылки, соцсети, галереи, видео, музыка, карта, FAQ, товары, обратный отсчёт — добавляй, меняй местами и редактируй без кода.`
  - 02 — `Своя тема`: `Фон, акцент, шрифт, радиус, подложка и стиль кнопок — у каждой страницы свой характер.`
  - 03 — `Формы и заявки`: `Принимай сообщения и собирай почту прямо на странице: ответы сохраняются у тебя.`
  - 04 — `Статистика и источники`: `Смотри просмотры, посетителей по дням и клики по блокам — и откуда пришли люди: поиск, соцсети, рефералы, рассылки.`
  - 05 — `Шаринг с метками и QR-кодом`: `Копируй ссылку с UTM-метками под каждый канал или покажи QR-код.`
- Assembly (`assembly`):
  - Handwritten eyebrow: `собери как конструктор`
  - H2: `Из разбросанных кусочков — в готовую страницу`
  - Lead: `Стикеры, ссылки, картинки и формы сами собираются в аккуратную страницу, пока ты листаешь.`
  - Decorative sticker labels: `ссылки`, `галерея`, `форма`, `статистика`, `QR`, `отзывы`, `товары`, `музыка`, `видео`, `карта`, `FAQ`.
- Final CTA (`cta`):
  - H2: `Готово собрать свою страницу?`
  - Line: `Войди и добавь первый блок — остальное соберётся само.`
  - CTA: `войти`
- Footer (`footer`): `Links — страницы из блоков`; sign-in link `войти`.

## Approaches considered

**A. A separate static package built with Vite and vanilla TypeScript (chosen).** Two static HTML
entries keep the page indexable and readable without JS, the TypeScript bundle only owns motion,
and the package is isolated from the Nuxt app, its i18n plugin, `@links/ui` tokens and the blocks
system. Cost: the two locales duplicate markup and the package has its own small build setup.

**B. Add the landing as a Nuxt page in `apps/web`.** Reuses i18n and the dev server, but pulls in
the console's layout, UnoCSS preset and theme bootstrapping, makes the landing share a bundle and
deployment with the product, and would still have to fight the public-page route at `/<slug>` on
the same root. Rejected.

**C. Build the landing as a **Link** made of **Blocks** and render it with the public page
renderer.** Dogfoods the product, but the renderer is constrained to page themes and block schemas;
marketing layout, sticky scroll scenes and custom sketch graphics would become fake block types.
Rejected.

**D. A client-rendered single HTML page switching locales in JS, or a prerender pipeline over
locale dictionaries.** Either gives up no-JS content or adds machinery the two static entries do not
need. Rejected in favour of A's two HTML entries with copy inline.

**E. Motion with GSAP/ScrollTrigger and Three.js.** Capable of more elaborate 3D, but adds weight,
runtime cost and a second animation model for effects that CSS scroll timelines, 3D transforms and
SVG strokes can express. Rejected; CSS/SVG only, with an IntersectionObserver and JS-progress
fallback.

**F. Variant I instead of G, or both in one page.** Out of scope for this branch: I gets its own
branch, spec and plan; both variants share only the decisions in this spec that are variant-neutral.

## Decisions already made

- Direction G (graph paper / sketch) for this branch; direction I (console, light) is a sibling
  branch built in parallel; only one is merged later.
- Separate application `apps/landing`, vanilla TypeScript + Vite, not Nuxt, not blocks, not using
  `@links/ui`.
- Root domain ownership: landing serves `/` and `/ru/`; Nuxt owns `/dashboard`, `/links`,
  `/account`, `/sign-in`, `/sign-up`, `/preview/...`, `/<slug>` and their `/ru/...` counterparts;
  the dashboard move is already committed on the base branch.
- Landing assets live under `/_landing/`; `APP_URL` and `SITE_URL` configure links and metadata.
- Two static HTML pages with inline copy; shared CSS and one vanilla TS motion bundle.
- Locales: English at `/` (default), Russian at `/ru/`; language switch is a plain link.
- One destination for all landing links: the localized sign-in page; no sign-up link and no session
  detection.
- Copy in both languages is part of this spec and approved before implementation.
- Light-only paper direction; no theme toggle.
- Code-drawn graphics only; self-hosted Golos Text, Caveat and JetBrains Mono with cyrillic subsets
  and OFL licenses; no external font or script requests.
- Animation without heavy libraries: CSS scroll-driven, IntersectionObserver fallback, CSS 3D, SVG
  strokes; transform/opacity/filter/stroke only; mobile simplification; reduced motion off.
- Tests: a small Vitest smoke suite over the static HTML and build/motion helpers; browser checks
  read computed styles and text; root `pnpm verify` is the floor.
- Production deployment and reverse-proxy configuration are out of scope for this cycle; the
  hosting contract is documented.

## Seams and contracts

- Package boundary: `apps/landing` is a workspace package with its own `lint`, `fmt`, `build`,
  `test`, `dev` and `preview` scripts, and no imports from `apps/web`, `@links/ui` or
  `@links/blocks`. It may use the shared `codestyle` configs.
- Static build seam: `pnpm --filter @links/landing build` produces the documented `dist/` layout;
  the highest test seam for content and SEO is the source HTML files plus the build-time placeholder
  transform.
- HTML contract: stable section hooks `data-section="hero|how|features|assembly|cta"` (with
  `header`/`footer` landmarks); `data-app-link` on every sign-in anchor; `data-locale-link` on the
  language switch; `data-step` on the three steps; `data-feature` on the five capability cards;
  `data-motion-scene="assembly"`, `data-sticker` on assembly pieces and `data-draw` on pencil SVG
  paths for motion tests.
- Build helper seam: pure functions resolve `%APP_URL%`/`%SITE_URL%` placeholders and compose the
  localized sign-in href (`en` → `/sign-in`, `ru` → `/ru/sign-in`) so both tests and the Vite HTML
  transform use one implementation.
- Motion helper seam: a pure `motionMode` decision (`off`, `css` or `js` from reduced-motion,
  scroll-driven support and IntersectionObserver support) and a `clamp01` progress helper are
  unit-tested; actual choreography is verified in the browser by reading computed values.
- No backend, API, cookie, storage or Nuxt runtime seam is touched by the landing.

## Testing decisions

- Good tests here protect facts that break silently: locale routing and sign-in hrefs, section and
  card parity between languages, metadata/canonical/alternate links, placeholder resolution, the
  asset prefix, and motion fallback decisions. They do not test pixels or exact animation timing.
- Vitest tests use `happy-dom` to parse the two source HTML files and ordinary Node assertions for
  build/motion helpers. Browser verification reads back text, computed styles, overflow and network
  entries (no screenshots in the orchestrator session).
- Prior art: web tests are Vitest with `happy-dom`; the workspace's `codestyle` configs and
  `pnpm verify` gate apply unchanged.

## Out of scope

- Production hosting and proxy configuration; redirect `/ru` → `/ru/` at the host level.
- OG image generation and raster marketing assets.
- Variant I, shared layout between variants, or picking the winner.
- Product UI/Public page/blocks/backend changes.
- Analytics, A/B tests, marketing tracking scripts, cookie banners.

## Open questions for the builder

- Exact choreography and timings inside the motion contract; the builder experiments, the spec fixes
  the visible outcomes and constraints.
- Specific spacing scale and breakpoints, as long as the design contract and the `320px` floor hold.
- Whether the header is sticky or static; if sticky, it must not cover anchored content or focus.
- Exact decorative SVG shapes for icons, stickers and pencil marks, in the prototype's sketch idiom.

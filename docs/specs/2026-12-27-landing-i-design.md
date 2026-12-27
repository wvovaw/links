# Landing page I: console, light

## Why

Links has no front door. A person who hears about the product opens the root address and is sent to
`/sign-in`, whether they already have an account or not. The product itself — a builder for a page
that gathers someone's socials, sites, content, products and forms in one place — is explained
nowhere, and none of its capabilities are visible before signing in.

The landing page is the public marketing page of Links itself. It is not a **Public page** on
`/<slug>`: that is a page an owner builds. The landing page presents the product and sends the
visitor to sign in, which is where creating a page starts.

This spec covers variant **I — console, light**. Variant **G — graph paper / sketch** has its own
spec and plan, built in parallel; the two implementations are independent and one of them is merged
after comparison.

## Solution

A separate static application in `apps/landing`, visually in the console design direction **I**
chosen for the product: a warm scientific-paper light canvas, hairline rules, square corners,
JetBrains Mono everywhere, technical micro-labels and a single signal-red accent with one hard offset
shadow on the primary action. The visitor gets one long page that states what Links is for, shows
how it works in three steps, displays the product capabilities, brings the console idea to life with
a scroll scene where the page comes into focus under a technical frame with live readouts, and ends
with the same single call to action.

The page exists in English at `/` and Russian at `/ru/`. Its content is static HTML, readable and
complete without JavaScript; a small vanilla TypeScript bundle adds the focus reveal, the moving
frame and SVG hairline strokes as progressive enhancement. Every link on the page leads to the app's
sign-in page in the visitor's locale; the sign-in page already contains the path to registration,
and a signed-in visitor is redirected by the app's `guest` middleware to the dashboard.

## Goals

1. A visitor at `/` (or `/ru/`) understands within the first screen what Links is and who it is for,
   and finds the way to sign in without scrolling through the whole page.
2. The page shows the real capabilities of the product — blocks, page themes, forms and replies,
   stats and sources, sharing with UTM tags and QR codes — in both languages.
3. The page carries the console design direction I as a production page: mono voice, square
   geometry, hairline rules, a single hard-shadow action, readable body copy, visible focus and
   responsive layout down to a narrow phone.
4. The scroll choreography is the signature of the page: sections come into focus as the visitor
   scrolls, an accent focus frame with corner marks locks on to the active block or section and
   technical readouts follow; the page remains fully readable without JavaScript and with reduced
   motion.
5. Both locale pages are static, self-contained HTML with correct `lang`, title, description,
   canonical and alternate metadata; fonts and scripts are served only from the landing's own asset
   prefix, with no requests to third-party font hosts.
6. The package participates in the workspace checks (`lint`, `fmt`, `build`, `test`) and stays
   independent of `apps/web`, `@links/ui` and `@links/blocks`.

## Non-goals

- No variant G design, sketch paper, handwritten fonts, 3D stickers, theme switcher, light/dark/auto
  UI theme or theme toggle; the I page is light-only.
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
  reduced motion must still read every section, see the sharp final composition and use every link.
  Animations never start from `opacity: 0` or a blur in CSS that applies without the enhancement
  class.
- **Terminal costume over usability.** Monospace is a design voice, not a reason for tiny grey text:
  labels meet contrast and size floors, no content is written in all caps, controls keep accessible
  names, focus is always visible and touch targets stay usable on mobile.
- **Motion as a toll on scrolling.** No scroll hijacking, no horizontal overflow, no layout jumps
  from animated properties; only transforms, opacity, filters and SVG stroke drawing move.
- **A second design system or legacy tokens.** The landing has its own small token set from the I
  light palette; it does not import `@links/ui` presets, the console's component library, or legacy
  Moon token names.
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
  1. `header` — brand mark and lowercase wordmark, language switch, sign-in link.
  2. `hero` — offer, lead, primary sign-in CTA, scroll hint, console-style phone/page mockup with
     technical metadata and dotted canvas.
  3. `how` — three steps.
  4. `features` — five capability cards.
  5. `focus` — the scroll scene: the page under a technical focus frame, with blocks coming into
     focus and a live step readout.
  6. `cta` — repeated heading, short line and sign-in CTA.
  7. `footer` — brand line and sign-in link.
- Every sign-in anchor has `data-app-link` and points to `%APP_URL%` plus the localized path:
  English `/sign-in`, Russian `/ru/sign-in`. There is no `href` containing `sign-up` anywhere.
- Language switch is a plain link marked `data-locale-link`: from `/` to `/ru/` labelled `Русский`
  with `hreflang="ru"` and `lang="ru"`; from `/ru/` to `/` labelled `English` with `hreflang="en"`
  and `lang="en"`.
- The first focusable element is a skip link to `#main`; `<main id="main">` wraps the page content.
- A simple square SVG favicon derived from the console brand mark is served from
  `/_landing/favicon.svg`; there is no OG image in this version.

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

### Design contract (direction I)

- References: variant I in the strict-round prototype on branch `prototype/ui-redesign` —
  `docs/superpowers/prototypes/2026-12-26-ui-redesign/strict.html` (`#variant-I`) and its
  `README.md`; the token table and design rules in
  `docs/specs/2026-12-26-strict-console-redesign-design.md` (direction I, light base). The prototype
  is a visual reference, not code to copy; the landing is built fresh.
- Palette (light console, no dark theme):

  | Role        | Value                     |
  | ----------- | ------------------------- |
  | canvas      | `#f2f1ec`                 |
  | surface     | `#ffffff`                 |
  | ink         | `#111111`                 |
  | muted       | `#6c6961`                 |
  | line        | `#dcdad3`                 |
  | line-strong | `#282826`                 |
  | accent      | `#d63218`                 |
  | on-accent   | `#ffffff`                 |
  | accent-soft | `rgba(214, 50, 24, 0.09)` |
  | field-bg    | `#f8f7f3`                 |
  | success     | `#1b7a4b`                 |
  | hard        | `#111111`                 |

- Typography: JetBrains Mono is the only face — chrome, headings, labels, data and micro-metadata —
  self-hosted with latin and cyrillic subsets. No content is written in all caps. Micro-labels are
  lowercase monospace (`// blocks`, `section 02 / 04`, `block 05 / 09`). The hierarchy stays
  compact: the hero heading is the largest text on the page but not a poster display; section
  headings stay close to body scale. No fallback grotesque.
- Geometry: square corners (`border-radius: 0`) on controls, cards, frames and the phone mockup; no
  pills. Elevation comes from hairline borders and tonal surfaces; only the primary sign-in action
  carries the single hard offset shadow (`2px 2px 0` hard) and presses into it. Cards do not float;
  no soft shadows, no decorative gradients.
- Canvas and technical marks: dotted grid surfaces for the hero/stage
  (`radial-gradient` dots, about `14px` pitch); the phone preview is a square hairline frame with
  small accent corner marks; the active/focused block uses a dashed accent outline with an offset
  and small corner ticks; technical readouts and coordinate/zoom-style metadata stay quiet mono
  micro-labels.
- Brand mark follows the console design contract: square ink tile with the link glyph and an offset
  accent pixel; wordmark lowercase `links` in mono.
- All illustrations, icons, frames and phone mockups are built from HTML/CSS/inline SVG. No raster
  images.
- Fonts are self-hosted WOFF2 with latin and cyrillic subsets: JetBrains Mono 400/500/600/700 from
  `apps/web/src/shared/public/fonts/`, with the OFL license file beside them. No runtime request to
  Google Fonts.
- Layout is responsive: desktop hero and focus scene use two columns / a wide sticky stage; tablet
  collapses gracefully; at a narrow phone width (down to `320px`) everything is a single column with
  no horizontal scrolling and touch targets at least `40px` high where they are controls.
- Accessibility floor: semantic landmarks, one `h1` per page, visible `:focus-visible` outline on
  every interactive element, skip link, `aria-hidden="true"` on purely decorative SVGs and technical
  readouts that duplicate visible content, contrast for body text and controls at WCAG AA on the
  light palette.

### Motion contract

- No animation dependency: CSS scroll-driven animations where supported
  (`animation-timeline: scroll()` / `view()`), an IntersectionObserver fallback, passive scroll
  progress updated with `requestAnimationFrame` where needed, and SVG stroke drawing. No GSAP,
  Three.js or WebGL.
- Progressive enhancement: source HTML and CSS show the complete page sharp and the final focus
  composition by default. The TypeScript entry adds an enhancement class/attribute only when it is
  ready and only after feature detection; if the script fails or is disabled, nothing is invisible
  or blurred by default.
- Signature motion ("focus"):
  - Focus reveal: sections and cards sharpen into place as they enter the viewport — a small
    `filter: blur()` to `0`, slight translate and opacity; the effect is quick and shallow so text
    is never left blurry while being read.
  - Focus frame: an accent corner-bracket frame with hairline crosshair/edges moves to the active
    block/step in the sticky scroll stage as progress advances; the corresponding block row or
    marker gets the dashed accent outline/corner ticks, and the localized step readout
    (`section 02 / 04` / `секция 02 / 04`) updates to the active step.
  - Hairline strokes: decorative SVG lines, brackets and crosshairs draw with
    `stroke-dasharray`/`stroke-dashoffset` as the stage enters.
  - Stage mechanics: on desktop the stage is sticky inside a taller wrapper and progress is driven
    by scroll; the scene has four focus steps (`data-focus-step`), each with its own target block
    and readout. On narrow screens and with reduced motion the scene renders as a static sharp
    composition with the frame on the first step and no sticky movement.
- Reduced motion: under `prefers-reduced-motion: reduce` all non-essential motion is off and the
  final sharp state is shown immediately; no infinite loops, no blur, no frame movement.
- Only `transform`, `opacity`, `filter` and SVG stroke properties are animated; never geometry
  properties that cause layout. No scroll hijacking, no scroll-locking, no horizontal overflow.
- Scroll progress and observers must be passive and cleaned up where applicable; the page remains
  interactive while animations run.

## Copy deck

Both locales are approved copy. Section hooks are in parentheses; decorative labels are marked as
such. The copy is shared with the G variant except for the focus scene, which describes this
variant's motion.

### English (`/`)

- Meta title: `Links — everything you make on one page`
- Meta description: `Gather your socials, sites, content, products and forms on one page. Ready-made blocks, your own theme, replies and source stats.`
- Skip link: `Skip to content`
- Header (`header`): wordmark `links`; language switch `Русский`; sign-in link `sign in`.
- Hero (`hero`):
  - Micro-label: `everything you make, one page`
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
- Focus scene (`focus`):
  - Micro-label: `under the lens`
  - H2: `Every block comes into focus`
  - Lead: `Scroll through the page as the constructor sees it: sections sharpen into place, the frame locks on to the active block and the readouts follow.`
  - Step readout format: `section {n} / {total}` (initial state `section 01 / 04`).
  - Decorative block labels: `links`, `gallery`, `form`, `stats`, `QR`, `reviews`, `products`, `music`, `video`, `map`, `FAQ`.
- Final CTA (`cta`):
  - H2: `Ready to build your page?`
  - Line: `Sign in and add your first block — the rest comes together quickly.`
  - CTA: `sign in`
- Footer (`footer`): `Links — pages built from blocks`; sign-in link `sign in`.

### Russian (`/ru/`)

- Meta title: `Links — всё, что ты делаешь, на одной странице`
- Meta description: `Собери соцсети, сайты, контент, товары и формы на одной странице. Готовые блоки, своя тема, заявки и статистика источников.`
- Skip link: `К содержанию`
- Header (`header`): wordmark `links`; language switch `English`; sign-in link `войти`.
- Hero (`hero`):
  - Micro-label: `всё своё — на одной странице`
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
- Focus scene (`focus`):
  - Micro-label: `под фокусом`
  - H2: `Каждый блок попадает в фокус`
  - Lead: `Листай страницу глазами конструктора: секции наводятся на резкость, рамка цепляется за активный блок, показатели следуют за ним.`
  - Step readout format: `секция {n} / {total}` (initial state `секция 01 / 04`).
  - Decorative block labels: `ссылки`, `галерея`, `форма`, `статистика`, `QR`, `отзывы`, `товары`, `музыка`, `видео`, `карта`, `FAQ`.
- Final CTA (`cta`):
  - H2: `Готово собрать свою страницу?`
  - Line: `Войди и добавь первый блок — остальное соберётся само.`
  - CTA: `войти`
- Footer (`footer`): `Links — страницы из блоков`; sign-in link `войти`.

## Approaches considered

**A. A separate static package built with Vite and vanilla TypeScript (chosen).** Two static HTML
entries keep the page indexable and readable without JS, the TypeScript bundle only owns motion,
and the package is isolated from the Nuxt app, its i18n plugin, `@links/ui` component library and
the blocks system. Cost: the two locales duplicate markup and the package has its own small build
setup.

**B. Add the landing as a Nuxt page in `apps/web`.** Reuses i18n and the dev server, but pulls in
the console's layout, UnoCSS preset and theme bootstrapping, shares a bundle and deployment with the
product, and would still have to fight the public-page route at `/<slug>` on the same root.
Rejected.

**C. Build the landing as a **Link** made of **Blocks** and render it with the public page
renderer.** Dogfoods the product, but the renderer is constrained to page themes and block schemas;
marketing layout, sticky focus scenes and technical framing would become fake block types.
Rejected.

**D. A client-rendered single HTML page switching locales in JS, or a prerender pipeline over
locale dictionaries.** Either gives up no-JS content or adds machinery the two static entries do not
need. Rejected in favour of A's two HTML entries with copy inline.

**E. Motion with GSAP/ScrollTrigger and Three.js.** Capable of more elaborate choreography, but adds
weight, runtime cost and a second animation model for effects that CSS scroll timelines, filters,
SVG strokes and transform-driven frames can express. Rejected; CSS/SVG only, with an
IntersectionObserver and `requestAnimationFrame` progress fallback.

**F. How to express I in motion.** Terminal typing, blinking cursors and glitch effects were
considered and rejected: they read as a costume and fight readability. The chosen interpretation is
the product's own working idea — the constructor's precise frame, focus lock and technical readouts
— applied to a landing page. Dark theme H is out of scope: I is the light base.

**G. Variant G instead of I, or both in one page.** Out of scope for this spec; G has its own spec
and plan. Both variants share the variant-neutral decisions below.

## Decisions already made

- Direction I (console, light) for this spec; direction G (graph paper / sketch) has its own spec
  and plan built in parallel; only one is merged later.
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
- Copy in both languages is part of this spec and approved before implementation; it matches G
  except for the focus scene.
- Light-only console direction; no dark theme toggle.
- Code-drawn graphics only; self-hosted JetBrains Mono with cyrillic subsets and OFL license; no
  external font or script requests.
- Animation without heavy libraries: CSS scroll-driven, IntersectionObserver fallback, focus
  reveal, moving focus frame with readout, SVG strokes; transform/opacity/filter/stroke only; mobile
  simplification; reduced motion off.
- Tests: a small Vitest smoke suite over the static HTML and build/motion helpers; browser checks
  read computed styles, text and network; root `pnpm verify` is the floor.
- Production deployment and reverse-proxy configuration are out of scope for this cycle; the
  hosting contract is documented.

## Seams and contracts

- Package boundary: `apps/landing` is a workspace package with its own `lint`, `fmt`, `build`,
  `test`, `dev` and `preview` scripts, and no imports from `apps/web`, `@links/ui` or
  `@links/blocks`. It may use the shared `codestyle` configs.
- Static build seam: `pnpm --filter @links/landing build` produces the documented `dist/` layout;
  the highest test seam for content and SEO is the source HTML files plus the build-time placeholder
  transform.
- HTML contract: stable section hooks `data-section="hero|how|features|focus|cta"` (with
  `header`/`footer` landmarks); `data-app-link` on every sign-in anchor; `data-locale-link` on the
  language switch; `data-step` on the three steps; `data-feature` on the five capability cards;
  focus scene hooks `data-motion-scene="focus"`, `data-focus-frame`, four `data-focus-step` elements,
  `data-meta="step"` for the localized readout, and `data-draw` on hairline SVG paths.
- Build helper seam: pure functions resolve `%APP_URL%`/`%SITE_URL%` placeholders and compose the
  localized sign-in href (`en` → `/sign-in`, `ru` → `/ru/sign-in`) so both tests and the Vite HTML
  transform use one implementation.
- Motion helper seam: pure functions are unit-tested: `resolveMotion` (`off`, `css` or `js` from
  reduced-motion, scroll-driven support and IntersectionObserver support), `clamp01` progress
  clamping, and `activeSceneStep(progress, count)` mapping progress to the active focus step. Actual
  choreography is verified in the browser by reading computed values and the readout text.
- No backend, API, cookie, storage or Nuxt runtime seam is touched by the landing.

## Testing decisions

- Good tests here protect facts that break silently: locale routing and sign-in hrefs, section and
  card parity between languages, metadata/canonical/alternate links, placeholder resolution, the
  asset prefix, and motion fallback/step decisions. They do not test pixels or exact animation
  timing.
- Vitest tests use `happy-dom` to parse the two source HTML files and ordinary Node assertions for
  build/motion helpers. Browser verification reads back text, computed styles, overflow and network
  entries (no screenshots in the orchestrator session).
- Prior art: web tests are Vitest with `happy-dom`; the workspace's `codestyle` configs and
  `pnpm verify` gate apply unchanged.

## Out of scope

- Production hosting and proxy configuration; redirect `/ru` → `/ru/` at the host level.
- OG image generation and raster marketing assets.
- Variant G, shared layout between variants, or picking the winner.
- Product UI/Public page/blocks/backend changes.
- Dark theme H and theme switching.
- Analytics, A/B tests, marketing tracking scripts, cookie banners.

## Open questions for the builder

- Exact choreography and timings inside the motion contract: how the focus frame eases between
  steps, how much blur the reveal uses, and how fast the readout swaps. The spec fixes outcomes and
  constraints; the builder experiments.
- Specific spacing scale and breakpoints, as long as the design contract and the `320px` floor hold.
- Whether the header is sticky or static; if sticky, it must not cover anchored content or focus.
- Exact decorative SVG shapes, block icons and technical marks in the console idiom.

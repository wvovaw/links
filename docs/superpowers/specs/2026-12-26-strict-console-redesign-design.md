# Strict console redesign: sharp, monochrome, light-first UI

## Why

The product chrome was stretched over Moon DS: Dragon Ball token names (`--piccolo`, `--goku`,
`--beerus`), three duplicated copies of light/dark/auto tokens, soft shadows and pills everywhere, a
flat 14–24px type hierarchy and a generic admin layout. Over the years it stopped feeling like a
product and started reading like a themed template.

The redesign replaces that visual world with a deliberately strict, technical, sketch-like console.
It is not a costume: the sharp geometry, monospace voice, hairline rules and exposed canvas
scaffolding make the constructor feel like a precise instrument, while the creator's page stays the
colourful object inside the frame.

Two prototype rounds were built and archived on the `prototype/ui-redesign` branch at
`docs/superpowers/prototypes/2026-12-26-ui-redesign/`:

- **I — Night console, light** is chosen as the base for the app chrome, constructor and product
  screens.
- **G — Graph paper / sketch** is reserved as the visual reference for a future landing page; it is
  not built in this redesign.
- **H — Night console, dark** is the same console in dark mode and defines the dark token values.
- A–D (first round) and E, F are rejected and live on the prototype branch for context.

## Goals

1. Replace the Moon design layer in `@links/ui` with a semantic token system: one source for light,
   dark and auto, self-hosted JetBrains Mono, sharp geometry, no legacy colour names in new code.
2. Restyle the `@links/ui` components in place while keeping their exported API and component
   namespaces, so screens can migrate one at a time.
3. Introduce the console app shell (top bar, block tree, dotted canvas, dashed phone frame,
   technical inspector) and a full-bleed constructor.
4. Restyle the dashboard, links list, auth and account screens on the new tokens, and move
   hardcoded English strings in touched screens into both locales.
5. Keep the public user pages, their theme system and their blocks untouched in this pass.
6. Keep the prototype archive available for reference; reserve G for a later landing page.

## Non-goals

- Public page rendering, page theme presets, block defaults, public page footer and block
  components under `src/shared/blocks/components/`.
- Backend, API, analytics collection, block schema or migrations.
- Building the landing page from G.
- New product features, new chart/drag dependencies or a full i18n audit.
- Removing the old Moon tokens in the first migration step (aliases stay until the cleanup stage).

## Anti-goals

- **Soft defaults creeping back in.** Pill buttons, 20px rounded cards, gradients, glassmorphism and
  soft card shadows are replaced by square corners, hairline borders, tonal surfaces and one hard
  offset shadow on primary actions only.
- **Terminal costume over usability.** Monospace labels still meet contrast and size floors, focus
  is always visible, controls keep accessible names, sheets/dialogs remain keyboard-usable and
  touch targets stay usable on mobile. The technical look never comes at the cost of reading or
  operating the UI.
- **Hard-coded colours per screen.** Widgets and screens name semantic tokens; dark mode is the same
  console with flipped tokens, matching H.
- **Accidental public-page drift.** `apps/web` currently puts the product font and background on
  `Body`; legacy pages inherit their font from there. The public shell must be pinned so the
  redesign cannot change how existing pages look.
- **A second design system.** No parallel "v2" component library; the existing package is reworked
  in place with compatibility aliases.

## Constraints

- `apps/web` consumes `@links/ui` and `@links/blocks` from their built `dist/`; token or preset
  changes need `pnpm --filter @links/ui lib:build` before web builds and tests.
- `apps/web/src/shared/blocks/components/no-ui-kit.test.ts` forbids block components from using
  `@links/ui` or its preset utilities; keep the rule green.
- Existing behaviour tests assert labels, roles and `data-testid`s. Preserve them; if a label must
  change, change the locale files and the tests together.
- The theme contract stays `data-theme="light" | "dark" | "auto"` via `~entities/ui-theme`.
- Cyrillic is mandatory for every product typeface. Prototype fonts are self-hosted WOFF2 (latin +
  cyrillic subsets); no runtime Google Fonts request in the app.
- Docs stay English, no version numbers in prose.

## Approaches considered

**A. Rework the tokens and components inside `@links/ui`, keep component APIs, migrate screens in
stages (chosen).** One library, one preset, incremental screens and a legacy alias layer that lets
untouched screens keep rendering while they wait for their stage.

**B. A parallel v2 component set next to the existing one.** Clean isolation, but two sets of
buttons/inputs/tables to maintain and every migrated screen has to switch imports; visual drift
between old and new screens lasts longer.

**C. Recolour the current screens only, keep layouts.** Cheapest, but the admin template structure
and the constructor's dated panel/phone layout are the main part of what felt old; this would
change the paint and leave the problems.

## Design contract (chosen direction I, with H as dark)

### Colour

Semantic roles, not Moon names:

| Role            | Light (I)                 | Dark (H)                  |
| --------------- | ------------------------- | ------------------------- |
| `--canvas`      | `#F2F1EC`                 | `#0E0E0E`                 |
| `--surface`     | `#FFFFFF`                 | `#121212`                 |
| `--ink` / text  | `#111111`                 | `#F2F0EA`                 |
| `--muted`       | `#6C6961`                 | `#8A867D`                 |
| `--line`        | `#DCDAD3`                 | `#242424`                 |
| `--line-strong` | `#282826`                 | `#3A3A3A`                 |
| `--accent`      | `#D63218`                 | `#FF4B2B`                 |
| `--on-accent`   | `#FFFFFF`                 | `#0A0A0A`                 |
| `--accent-soft` | `rgba(214, 50, 24, 0.09)` | `rgba(255, 75, 43, 0.12)` |
| `--field-bg`    | `#F8F7F3`                 | `#0D0D0D`                 |
| `--success`     | `#1B7A4B`                 | `#3DD68C`                 |

Danger uses the accent red in the light console and the brighter accent in dark, unless a distinct
destructive token is needed for contrast; surfaces are flat tonal steps, never gradients. Legacy
Moon tokens map onto these semantic roles during migration and are removed at cleanup.

### Typography

- **JetBrains Mono** is the product voice: chrome, navigation, headings, labels, inputs, buttons,
  data and micro-metadata (latin + cyrillic subsets, self-hosted).
- Micro-labels are often lowercase monospace (`label`, `link`, `// blocks`, `block 05 / 09`), but no
  content is written in all caps.
- Page titles are compact (`15–20px`), not display-poster sizes; the app frame stays quiet.
- Dense long-form passages inside the app (if any) may reveal a fallback grotesque later; the
  default for the console is mono. Public pages and docs keep their own typography.

### Geometry, depth and motion

- Controls, inputs, panels, modals and the phone frame use **square corners** (radius `0`); no pills.
- Elevation comes from hairline borders and tonal surfaces. Primary buttons carry the single hard
  offset shadow (`2px 2px 0`) and press into it; cards do not float.
- Selected blocks use a dashed accent outline with an offset and small corner marks; technical
  labels name the selection (`05 / button`).
- Canvas surfaces carry a fine dot grid; the phone preview is framed with a hairline square frame
  plus subtle corner marks. Dimension readouts and coordinates stay as quiet mono metadata.
- Motion is short (`120–180ms`), uses translate/opacity only where it communicates state (press,
  tab change, selection), and respects `prefers-reduced-motion`.

### Layout and components

- **App shell:** 48px top bar with square brand mark, lowercase wordmark, inline mono nav
  (`dashboard / links / account`), active state as a 2px accent underline, saved state, undo/redo
  and square Save. No dark sidebar; no pill nav.
- **Constructor:** full-height under its own bar; three columns: block tree (≈244px, numbered rows
  with active accent rule), dotted canvas with the framed phone preview, inspector (≈336px) with
  underlined tabs and boxed inputs. Theme and page panels follow the same language; G's paper-card
  theme panel is not used in the app.
- **Dashboard / links / account:** same top bar, page title in mono, square controls, tables with
  hairline rows and numbered or monogram tiles, accent links and status tags.
- **Auth:** one quiet console card/form column on the canvas; no decorative gradient headlines.
- **Mobile:** the shell collapses to a top bar plus a bottom or inline tab strip; the constructor
  keeps the preview first and opens the tree/inspector in a sheet. Exact pattern is left to the
  builder.
- Component API stays (`UIButton`, `UIInput`, `UICard`, `UIDialog`, `UISheet`, `UITable`,
  `UISelect`, `UITabs`, `UIToggleGroup`, `UITooltip`, `UIToast`, `UISlider`, `UISwitch`, etc.);
  variants are remapped inside the kit and old colour props keep working through aliases.
- Brand mark: square ink tile with the link glyph and an offset accent pixel; wordmark lowercase
  `links` in mono.

### i18n

New or moved strings go into both `apps/web/src/shared/locales/en-US.ts` and `ru-RU.ts`. The
technical metadata (`block 05 / 09`, `x / y / zoom`) is either localized or stays as format strings
with translated labels; no new hardcoded English in touched screens.

## Stages

1. **Foundation and kit** — semantic tokens with one light/dark/auto source, self-hosted mono font,
   Uno preset names, restyled `@links/ui` components, legacy token aliases, component docs refresh.
2. **App shell** — top bar, nav, theme toggle, user chip, page frame; migrate `default.vue`,
   `top-navbar`, user menu.
3. **Constructor** — top bar, block tree, canvas and phone frame, selection and actions, inspector
   fields, page/theme panels, add-block palette, mobile sheet.
4. **Product screens** — dashboard and stats widgets, links list, auth pages, account pages; move
   remaining hardcoded strings in these screens into locales.
5. **Cleanup** — remove Moon aliases and dead tokens, pin public shell typography/background, update
   docs, run `pnpm verify` and exercise the API through Bruno and the UI in a browser.

## Tests

- Existing `@links/ui`, web and blocks tests stay green; behaviour tests keep their selectors and
  labels unless the locale change is intentional and tested.
- Token/theme tests verify light, dark and auto flip semantic roles and that legacy aliases still
  resolve during migration.
- Screen tests cover the new constructor interactions (selection, insert marker, save state,
  palette, theme panel) using roles/test ids, not pixels.
- Verification floor: `pnpm verify`; runtime check through Bruno and the browser (computed styles and
  text read back, not screenshots in the main session).

## What is left to the builder

- Component-by-component restyle mapping and the exact legacy alias table for Moon tokens.
- Whether dense body copy inside the app keeps mono or introduces a fallback grotesque after a
  readability pass.
- Mobile navigation and constructor sheet layout details.
- Chart styling on the new tokens (accent line/bars, hairline grid, readable tooltips) and table
  density on narrow screens.
- Migration sequencing within each stage and the final list of removed legacy tokens.

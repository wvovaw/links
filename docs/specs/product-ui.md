# Product UI

## Scope

The console's design system: the semantic tokens, typography, geometry and the app shell that the
authenticated product UI is built from. Code lives in `packages/ui` (the `@links/ui` component
library, its UnoCSS preset and `theme.css`) and `apps/web/src/widgets/top-navbar/`. Public pages are
not covered here — they are styled only by the page theme (see [`blocks.md`](blocks.md)).

## Design tokens

`packages/ui/src/lib/css/theme.css` is one source for light and dark, resolved through
`light-dark()` driven by the `data-theme` contract on `<html>` (`light` | `dark` | `auto`, managed
by `apps/web/src/entities/ui-theme`). Semantic roles: `--canvas`, `--surface`, `--ink`, `--muted`,
`--line`, `--line-strong`, `--accent`, `--on-accent`, `--accent-soft`, `--field-bg`, `--success`,
`--danger`, `--overlay`. New code names these semantic tokens, never a literal colour.

Legacy Moon tokens (`--piccolo`, `--goku`, `--beerus`, …) are compatibility aliases mapped onto the
semantic roles and remain only until the cleanup stage; they must not appear in new code.

## Typography

- **JetBrains Mono** is the product voice — chrome, navigation, headings, labels, inputs, buttons,
  data and micro-metadata — self-hosted with latin + cyrillic subsets; no runtime Google Fonts
  request.
- Micro-labels are often lowercase monospace (`label`, `link`, `// blocks`, `block 05 / 09`); no
  content is written in all caps. Page titles are compact, not display-poster sizes.
- Cyrillic is mandatory for every product typeface.

## Geometry, depth, motion

- Controls, inputs, panels, modals and the phone frame use **square corners** (radius `0`); no
  pills. Elevation comes from hairline borders and tonal surfaces. The single hard offset shadow
  (`2px 2px 0`) is reserved for primary actions, which press into it; cards do not float.
- Selected blocks use a dashed accent outline with an offset and small corner marks, with technical
  labels naming the selection. Canvas surfaces carry a fine dot grid; the phone preview is framed
  with a hairline square frame plus corner marks. Dimension readouts and coordinates are quiet mono
  metadata.
- Motion is short, uses translate/opacity only where it communicates state (press, tab change,
  selection), and respects `prefers-reduced-motion`.

## App shell and screens

- **App shell:** 48px top bar with a square brand mark, lowercase wordmark, inline mono nav
  (`dashboard / links / account`), active state as a 2px accent underline, saved state, undo/redo and
  a square Save. No dark sidebar, no pill nav.
- **Dashboard / links / account:** the same top bar, a mono page title, square controls, tables with
  hairline rows and monogram or numbered tiles, accent links and status tags.
- **Auth:** one quiet console card/form column on the canvas; no decorative gradient headlines.
- **Mobile:** the shell collapses to a top bar plus a bottom or inline tab strip; the constructor
  keeps the preview first and opens the tree/inspector in sheets.

## Components and invariants

- `@links/ui` is the single component library, reworked in place — no parallel "v2" set. Component
  APIs and namespaces stay (`UIButton`, `UIInput`, `UICard`, `UIDialog`, `UISheet`, `UITable`,
  `UISelect`, `UITabs`, `UIToggleGroup`, `UITooltip`, `UIToast`, `UISlider`, `UISwitch`, …); variants
  are remapped inside the kit and legacy colour props keep working through aliases.
- `apps/web` consumes `@links/ui` from its built `dist/`; a token or preset change needs a
  `@links/ui` build before the web app or its tests see it.
- Accessibility is a floor, not a compromise of the look: labels still meet contrast and size,
  focus is always visible, controls keep accessible names, sheets/dialogs remain keyboard-usable and
  touch targets stay usable on mobile.
- i18n: new or moved strings go into both `apps/web/src/shared/locales/en-US.ts` and `ru-RU.ts`;
  touched screens carry no new hardcoded English. Existing behaviour tests assert labels, roles and
  `data-testid`s, so a label change changes the locale files and the tests together.
- The public shell is pinned: the product font and background must not leak into legacy public pages.

## Out of scope

Public page rendering, page theme presets, block defaults, the public footer and block components
under `apps/web/src/shared/blocks/components/`; the backend, analytics collection, block schema and
migrations; building the reserved landing-page direction ("G").

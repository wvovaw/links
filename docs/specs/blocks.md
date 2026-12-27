# Blocks

## Scope

The block system: every typed piece of content a link is built from, how a block's schema is
versioned and migrated, and the per-link page theme. Code lives in `packages/blocks` (schemas,
factory, registry, migrations, theme) and `apps/web/src/shared/blocks/components/` (the visitor-side
renderers). This spec covers the blocks themselves, not the constructor that edits them (see
[`constructor.md`](constructor.md)).

## Domain model

A **Block** (`IBlock` in `packages/blocks/src/types.ts`) is `{ id, name, properties, version,
visibility? }`. `name` is one of the closed set `BLOCK_NAMES`; `properties` is a map of name →
property. A block also has a schema module (`BlockModuleSchema`) with a factory (`createBlock`), a
migration (`migrateBlock`) and a `BLOCK_VERSION`.

The catalog is 19 blocks: `Avatar`, `Button`, `ContactForm`, `Countdown`, `Divider`,
`EmailCapture`, `Faq`, `Gallery`, `Heading`, `Map`, `Music`, `Paragraph`, `Picture`, `Products`,
`QrCode`, `SocialIcons`, `Spacer`, `Testimonials`, `Video`. Each has a `BlockMeta` in
`packages/blocks/src/types.ts` — label, description, icon, category (`Content`, `Media`, `Links`,
`Social`, `Commerce`, `Layout`) and search keywords. The palette groups blocks by category.

Property types (`BlockProperty`): `text`, `number`, `boolean` (`switch` | `checkbox`), `select`
(single or `isMultiple`), `color`, `url`, `image`, `date` (optionally `withTime`), and `list` (a
repeating group of rows). A `list`'s `itemFields` is a flat array of scalar properties each carrying
a stable `key`; `minItems` / `maxItems` bound the editor. Helpers `listRows`, `itemFieldsOf`,
`requiredItemKeys` and `completeRows` (`packages/blocks/src/list.ts`) read stored rows defensively:
block JSON is unvalidated, so a missing or malformed value reads as empty rather than throwing.

`IBlockVisibility` schedules whether a block is on the page at all: `hidden`, `from`, `to` — ISO
instants, `from` inclusive, `to` exclusive. A bound the parser cannot read is ignored.

The **Page theme** (`PageTheme` in `packages/blocks/src/theme.ts`) is the typed replacement for the
client-authored CSS string older pages keep in `links.background`. Fields: `backgroundPreset` (a
`BACKGROUND_PRESETS` id), `overlayOpacity` (0–1), `accent` and `text` (hex colours), `fontPreset`
(`dm-sans` | `system`), `radius` (integer), `buttonVariant` (`solid` | `outline` | `ghost`),
`colorScheme` (`light` | `dark`). The backend validates the whole theme at once against this closed
set (`UpdateThemeDto` in `apps/backend/src/links/dto/theme.dto.ts`).

## Product rules / behavior

- **Layout is one column.** A page is a single 640px stacked column (`.link__container`); a block may
  lay out a grid _inside_ itself, but there are no container or column blocks.
- **Embeds are provider-specific, not a generic embed block.** `Video` offers YouTube, Vimeo,
  TikTok; `Music` offers Spotify, SoundCloud, Apple Music, YouTube Music; `Map` renders a place from
  an address. Each has a `url` (or `address`) field plus provider/aspect/playback options.
- **Monetisation points at external checkouts.** `Products` holds rows of product, price and a link
  to someone else's checkout; there is no owned cart, order or payment.
- **Social icons use fixed slots, not a list.** `SocialIcons` has one `url` property per network
  (`telegram`, `instagram`, `youtube`, `tiktok`, `x`, `vk`, `whatsapp`, `email`); an empty slot draws
  nothing, plus `variant` (`filled` | `outline` | `plain`), `size` and `align`.
- **`Button` is the link card.** It grows a thumbnail, subtitle and icon (`LINK_ICONS`) instead of
  gaining a sibling block, and its link opens in a new tab by default (`new-tab` switch, default
  `true`).
- **`Gallery` is a grid or a carousel.** `layout` is `grid` | `carousel`; `columns` offers 1–4;
  `aspect` is `1:1` | `4:3` | `16:9`. Each row has `image`, `alt`, `link` and its own `new-tab`
  switch (default `true`). A row whose link is not a web address renders as a plain element, never an
  anchor. The renderer (`apps/web/src/shared/blocks/components/gallery-block.vue`) reads the retired
  `strip` value as `carousel` — public pages never run `migrateBlock`, so only the renderer keeps
  legacy pages sideways until the constructor rewrites them.
- **Image corners follow the page theme.** The gallery block has no radius of its own; its items
  round to `--links-page-radius`.
- **Blocks are styleable only by the page theme.** Visitor-side block components under
  `apps/web/src/shared/blocks/components/` must not use `@links/ui` or its UnoCSS preset utilities;
  `src/shared/blocks/components/no-ui-kit.test.ts` enforces this. Chrome inside a block (gallery
  chevrons/dots, product "Buy") is hardcoded English.

## Migration and versioning

`packages/blocks/README.md` owns the backward-compatibility flow: change `createBlock`, bump
`BLOCK_VERSION`, add a step to `migrateBlock`, handle the version in the component. `checkBlockUpToDate`
(`packages/blocks/src/utils.ts`) compares a stored block's version to its module's; the constructor
runs `migrateBlock` on outdated blocks when a page is opened (`setupStore` in
`apps/web/src/widgets/multilinks-constructor/model/constructor.store.ts`). Public pages never run
migrations. Migrations mutate stored property objects in place so a page keeps the values it had.

## Contracts

- `PageTheme` is validated server-side (`UpdateThemeDto`), and the same constants
  (`BACKGROUND_PRESETS`, `FONT_PRESETS`, `BUTTON_VARIANTS`, `COLOR_SCHEMES`) are shared from
  `@links/blocks`, so frontend and backend never disagree about what a theme may contain.
- Block icons are generated at build time: every icon in `BLOCK_META` must also be in `BLOCK_ICONS`
  (`packages/blocks/src/types.ts`), and constructor view icons must be in the web app's
  `uno.config.ts` safelist, or the icon renders as an empty box with no error.
- `apps/web` consumes `@links/blocks` from its built `dist/`; a schema change needs a rebuild before
  the web app or its tests see it.

## Out of scope

Bento/grid page layouts and container/column blocks; an owned checkout, orders, stock or payouts;
rich-text editing (`Paragraph` is plain text); custom HTML/JS blocks and third-party embeds that need
a vendor SDK; internal sub-pages under one slug; AI chat blocks.

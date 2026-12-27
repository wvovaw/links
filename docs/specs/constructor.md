# Constructor

## Scope

The owner-facing editor for a link: the block tree, the canvas with its phone preview, the inspector
with the properties panel, and the store that holds the page being edited. Code lives in
`apps/web/src/widgets/multilinks-constructor/`.

## Layout

The constructor is full-height under its own top bar and, on desktop, three columns
(`apps/web/src/widgets/multilinks-constructor/multilinks-constructor.vue`): a **block tree**
(≈244px, numbered rows with an active accent rule), a dotted **canvas** holding the framed phone
preview, and an **inspector** (≈336px) with underlined tabs and boxed inputs. On mobile the tree and
the inspector open in `UISheet`s (left and bottom respectively); the preview stays first.

The inspector hosts one **properties panel** with three views, switched by the toolbar
(`ui/properties-panel/views.ts`): `blocks` (block properties), `page` (page properties) and `theme`
(theme editor). A view's icon reaches the template as data, so it must be named in
`uno.config.ts#safelist` — the extractor cannot see it.

## Editing a block

- **Insert in place.** `addBlock(name, index = blocks.length)` splices the new block at `index` and
  selects it (`model/constructor.store.ts`). `PageBlock` renders an insertion control on its top
  edge (and the last block also on its bottom edge); the control lives _inside_ the `PageBlock`
  wrapper, because the drag library takes every direct child of the blocks root as a drag node. An
  empty page shows a dashed "Add your first block" area. The block tree's add action appends after
  the last block.
- **Selection.** Adding a block switches the panel to `blocks`; a plain click-to-select does not
  switch views.
- **List rows** (`ui/block-properties-editor/fields/list-field.vue`) collapse behind a header with
  `Row N`, a one-line summary (the first non-empty item field's value; an image contributes the last
  segment of its stored name) and a required-field marker naming blank required fields. Rows are
  reka-ui `AccordionRoot type="multiple"` items — independent toggles, no `@formkit/drag-and-drop`,
  no drag handle. Up/down buttons swap a row with its neighbour (disabled at the ends); duplicate and
  remove sit beside them. The open set is editor UI state, keyed by position and never persisted.

## Store

`model/constructor.store.ts` holds the link id, title, slug, publish status, `blocks`, `theme`
(`null` means the page has no stored theme and keeps its legacy `background`), `background`, `seo`
and the selected block id. Undo/redo is `useDebouncedRefHistory` over `blocks`. On save it collects
attachment file ids (`imageFileIds` / `assetFileIds`) by walking `image` properties and `list` rows
that hold image fields, and persists content then theme. On setup it runs `checkBlockUpToDate` /
`migrateBlock` over every stored block. Leaving the route with unsaved changes asks for confirmation.

## Out of scope

The constructor does not persist the active panel view (no URL, no storage); its own strings are
localised only where touched (the block tree, panel and fields use i18n keys; block chrome inside
the page preview stays hardcoded English). The block panel's click count reads the analytics
endpoint once when it opens and shows clicks only — never views.

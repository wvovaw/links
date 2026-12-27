# Links

## Scope

The link entity and its lifecycle, the owner's links list as a dashboard, sharing a page, and what
is served at the public URL. Code lives in `apps/backend/src/links/`, `apps/backend/src/public/`,
`apps/web/src/widgets/{multilinks-list,link-share}/` and `apps/web/src/pages/links/`.

## Domain model

A **Link** (`apps/backend/src/links/link.entity.ts`) is a row in `links` with a uuid `id`, a unique
`slug`, a `title`, `blocks` (JSON), `seo` (JSON), `background` (the legacy client-authored CSS
string), `theme` (`PageTheme | null`), `status`, an `owner`, and `createdAt` / `updatedAt`.

- **Slug** — the unique short segment in the public URL `/<slug>`. Pattern
  `^[a-z0-9]+(?:-[a-z0-9]+)*$`, minimum 3 characters; unique across all links.
- **Status** (`apps/backend/src/links/link-status.ts`) — `FRESH` (never saved past creation),
  `DRAFT` (edited, not published) or `PUBLISHED` (public page served at its slug). A new link starts
  `FRESH`; any content or metadata save moves `FRESH` → `DRAFT` unless the request sets a status.

## Contracts

Owner API (`/links`, `AuthGuard`):

- `POST /links` — create; slug availability checked first.
- `GET /links` — the owner's list, newest first.
- `GET /links/slug/:slug/availability` — `{ available }`.
- `GET /links/:id` — one link (404 if not owned). The DTO (`toLinkDto`) adds `updatedAt` as an ISO
  string.
- `GET /links/:id/submissions` — the page's form submissions (see analytics/forms).
- `PATCH /links/:id/content` — `blocks`, `status`, and attachment file ids.
- `PATCH /links/:id/theme` — the whole `PageTheme`, validated.
- `PATCH /links/:id/metadata` — `title`, `seo`, `status`.
- `PATCH /links/:id/slug` — rename; availability checked unless unchanged.
- `DELETE /links/:id` — removes the page and its attachment bytes.

Public API: `GET /public/links/:slug` returns the public DTO (`title`, `slug`, `blocks`, `seo`,
`background`, `theme`) for a `PUBLISHED` page only — a draft or unknown slug is 404.

**Attachments.** A page names its uploaded files by id; saving syncs `block_images` and
`block_assets` rows to the ids the page still names (dropped files are deleted, kept files kept). A
page may name only files its owner uploaded; a file with no upload record may keep an existing claim
but no page may newly claim it. Deleting a page deletes the bytes it names.

## The links list as a dashboard

`/links` (`apps/web/src/pages/links/ui/links-list-page.vue`) reads the overview and the owner's list
on mount and joins them by id (`apps/web/src/widgets/multilinks-list/model/rows.ts`): a header
(icon, "Links", subtitle) with a range picker defaulting to `30d`, four metric cards (clicks,
visitors, CTR, views — each with a delta and a sparkline), and a "Your Links" card. Each row shows a
monogram tile, the page with its slug and status tag, the public link with a copy button, clicks,
visitors, and the page's own `updatedAt` (never a client-invented time). The table is paged
client-side over the list that has already arrived — no server-side pagination. A page the overview
has no numbers for reads as zeros; a failed overview renders the failed card, not a dashboard of
zeros.

## Sharing

`Share` (in the row's actions, `apps/web/src/widgets/multilinks-list/ui/link-actions.vue`) opens a
dialog (`apps/web/src/widgets/link-share/`) that builds the tagged link client-side — no table, no
endpoint, nothing stored. It offers channel presets (Telegram, Instagram, VK, newsletter, partner,
and a custom/own-tag entry), three editable inputs prefilled by the preset (`utm_source`,
`utm_medium`, `utm_campaign`), the resulting URL with a **Copy** button, and the same URL as a QR
code. Preset mediums are values the backend already classifies (`social`, `email`, `referral`). An
empty field is omitted, so sharing without tags is the plain page link. Copy uses
`navigator.clipboard.writeText`, and on failure selects the URL so the owner can copy by hand. The
QR reuses `qrSvg()` (`apps/web/src/shared/blocks/qr.ts`), which refuses non-colour values and
returns `null` (no QR) when a value is over capacity.

## Out of scope

Stored or renameable share sources, a source list per owner, custom domains, a short `?s=` redirect,
attribution windows, editing tags after the fact; page thumbnails (the monogram tile is the
stand-in); server-side pagination.

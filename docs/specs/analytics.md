# Analytics

## Scope

Owner-facing analytics: what a public page records about its own traffic, how that data is stored
and aggregated, and the dashboards the owner reads. Code lives in `apps/backend/src/analytics/`,
`apps/backend/src/public/`, `apps/web/src/widgets/stats-dashboard/` and
`apps/web/src/pages/{index,links-stats}/`.

## Domain model

Two event tables, one row per event, aggregated at read time — never counter columns or rollup
tables.

- **`page_views`** — one row per page load. Columns: `id` (uuid), `linkId` (FK → `links`,
  `ON DELETE CASCADE`), `utmSource` / `utmMedium` / `utmCampaign` (nullable, lowercased, capped),
  `referrerHost` (nullable, lowercased, `www.` stripped), `referrerInternal` (boolean, default
  false), `visitorHash` (non-null), `createdAt`. Indexes `(linkId, createdAt)` and
  `(linkId, visitorHash)`.
- **`block_events`** — one row per click. The same six source columns plus `blockId`, `kind`
  (`click` | `view`), and a **nullable** `visitorHash`. Only `click` is ever written; `view` is a
  value nothing produces. A row written before the source columns existed has no hash and no source:
  it counts as a click, zero distinct clickers, and `direct`.

Source facts are stored raw; the label is derived at read time. `toSourceColumns`
(`apps/backend/src/analytics/source.ts`) lowercases and trims, caps `utm_*` at 100 characters and
`referrerHost` at 253, and strips a leading `www.`. An empty tag is an absent tag.

`classifySource` (`apps/backend/src/analytics/stats.ts`) resolves the label in order: `utmSource`
if present (medium = `utmMedium` else `referral`); else `referrerHost` with its medium classified by
`mediumOfHost` as `search`, `social` or `referral`; else `internal` when `referrerInternal`; else
`direct`. The host→medium map is a static list applied at read time, so growing it relabels history
without a migration.

## The visitor hash

The only visitor artefact stored anywhere is a 16-hex hash
(`apps/backend/src/analytics/visitor-hash.ts`):

```
sha256(ip | userAgent.slice(0, 256) | dailySalt).slice(0, 16)
dailySalt = sha256((ANALYTICS_SALT ?? JWT_SECRET ?? "links-dev") + "|" + YYYY-MM-DD)
```

- The salt rotates at UTC midnight, so yesterday's hashes cannot be matched to today's. A range's
  visitor count is therefore the **sum of its daily distinct counts**, not distinct people over the
  range; the UI labels the metric `Visitors (per day)` and days are UTC end to end.
- `ip` comes from `req.ip`, which needs exactly one trusted proxy hop (`trust proxy` in
  `apps/backend/src/configure-app.ts`); without it every visitor collapses into one hash.
- No IP or user agent is stored or logged; the hash never carries a readable part of its input.

## Collection

Two unauthenticated public writes, both resolving the page first (a draft or unknown slug is 404)
and both never throwing:

- `POST /public/links/:slug/views` — body is the source DTO only; records one page view, answers
  `{ ok: true }`.
- `POST /public/links/:slug/events` — body is `{ blockId, kind }` plus source fields. `blockId` is
  validated against the page the server just loaded, never trusted from the body.

The source DTO names every field, which is what makes the global `forbidNonWhitelisted` pipe answer
400 to an `ip` or `userAgent` smuggled into the body. On the client
(`apps/web/src/shared/blocks/analytics.ts`), the page view fires on mount guarded by the `slug`
prop (so the owner's preview and the constructor report nothing); source is read once per page load
from `location.search` and `document.referrer`.

Rate limits are two `SlidingWindow`s (one minute): clicks at 60 per block / 300 per page, views at
10 per visitor-hash / 300 per page. Forms use a third at 30 per form / 300 per page. A window key is
content except the view key, which is `linkId:visitorHash`. The window self-evicts: entries whose
timestamps have all aged out are dropped on the next `admit` (`apps/backend/src/common/sliding-window.ts`).

## Reads

All owner reads live in `AnalyticsController` (`/analytics`, `AuthGuard`), ownership settled before
any query runs.

- `GET /analytics/overview?from&to` — the portfolio. Starts from the owner's **links**, so a page
  nobody opened is a row of zeros. Returns `{ totals, previous, timeseries, sources, links[] }` where
  each `links[]` row is `{ id, slug, title, views, visitors, clicks, spark[] }`.
- `GET /analytics/links/:id?from&to` — one page: `{ totals, previous, timeseries, sources, blocks[] }`
  where `blocks[]` is `{ blockId, clicks, visitors }` (clicks plus distinct clickers; no views).
- `GET /analytics/activity?limit=` — the live feed across the owner's pages, newest first, no range.
  Returns `{ items: [{ id, kind, linkId, slug, title, blockId, source, medium, at }] }`; a view has
  `blockId: null`. `limit` defaults to 10 and is clamped to 50; a zero, negative or non-integer
  `limit` is a 400.

`from`/`to` are ISO-8601 and each side is optional (absent = unbounded). `previous` is non-null only
when both bounds are present, and covers the same-length window immediately before the range
(`apps/backend/src/analytics/range.ts`); `all time` sends neither bound and gets no delta.

## Numbers and how they stay explainable

- `totals = { views, visitors, clicks }`. Visitors is `COUNT(DISTINCT visitorHash)` per day; on a
  multi-day range it is the sum of daily uniques. The overview's headline `totals.visitors` comes
  from the merged daily series, not the per-page rows — a person who opened two pages today is one
  visitor on the dashboard and one on each page's own screen.
- The timeseries is sparse: a day with no events has no row; the client fills the range it asked for.
- No derived number crosses the wire — CTR is `clicks / views`, computed where it is displayed.
  A day with no views has no CTR (0, never `NaN`).
- `sources[].visitors` is per source and its sum can exceed `totals.visitors`; a source's share is
  therefore computed from views, never visitors.
- A count delta is relative (`round((cur − prev) / prev × 100)`), a CTR delta is percentage points;
  `prev = 0` prints no delta at all (`apps/web/src/widgets/stats-dashboard/model/delta.ts`).

## Screens

The home overview (`/`, `apps/web/src/pages/index/ui/index-page.vue`) renders a range picker, metric
cards (clicks, visitors, views; CTR is shown on the per-page screen and the links list), a traffic
chart, the sources table and the links table. The per-page screen
(`/links/[id]/stats`, `apps/web/src/pages/links-stats/`) adds the page's title, slug and
edit/open actions, and a blocks table naming each block. Both use the shared `stats-dashboard`
widgets (`TotalsCards`, `TrafficChart`, `SourcesTable`, `RangePicker`, `SeriesChart`); the range
presets are `7d`, `30d`, `all` (`30d` counts the current day as its last). The chart is an area
chart over `@unovis/vue` with a metric toggle (views / visitors / clicks); metric cards carry an
icon, the number, a delta and a per-card sparkline. Empty, loading and failed states are distinct.

The activity read (`GET /analytics/activity`) and the client `getActivity` are implemented and
tested but not yet rendered on any screen.

## Out of scope

Third-party collectors (Umami, Metrica) or a script tag for one; cookies, `localStorage`,
cross-day identity, IP or user-agent storage; bot/crawler filtering; device/browser/geo breakdowns;
a retention or pruning job (the tables grow); real-time refresh, export, alerts, funnels;
`utm_content`/`utm_term`; sessions (no `visitId`, no time-on-page).

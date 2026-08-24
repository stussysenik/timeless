## Why

The feed page (`src/routes/index.tsx`) is over-built: hero stats, a deal carousel, a 3-mode view switcher (list/gallery/reader), a hand-rolled command bar, and a presets bar all compete with the actual product — the car listings and their images. The information architecture should be listing-focused and image-forward, with restrained mono-accented typography matching the stussysenik.com quality bar. `@ark-ui/solid` is a dependency but 100% unused; the feed is the place to wire it in.

## What Changes

- **Strip heavy chrome**: remove the hero stats block, `DealCarousel`/`DealCard`, the 3-mode view switcher, the presets bar, and the hand-rolled `CommandBar`.
- **Introduce Ark UI** for the two real control surfaces: a **Combobox** (search + preset selection, replacing CommandBar) and a **Select** (sort key).
- **Image-forward gallery grid**: a single gallery view of `ListingCard` components — big photograph, overlaid make/model, price, specs, longevity ring, deal badge. No more list/reader modes.
- **New `ListingCard` component** (`src/components/ListingCard.tsx`): pure presentational, image-dominant, restrained mono typography.
- **Delete dead code**: `src/components/CommandBar.tsx`, `src/components/CarThumb.tsx`, and the inline `FeedRow`/`FeedCard`/`ReaderRow`/`DealCarousel`/`DealCard`/`PresetsBar` components (all in `index.tsx`).
- **CSS refinement**: tighten text gaps, margins, vertical rhythm; add image-forward card styles; align spacing to the design system tokens.
- **Keyboard**: retain `/` to focus search and `⌘K` for the combobox; drop the now-obsolete view-mode shortcuts (`g`/`l`/`t`).

## Capabilities

### New Capabilities
- `ark-feed-controls`: Ark UI Combobox (search + presets) and Select (sort) as the feed's only control surfaces, replacing the hand-rolled CommandBar and native selects.
- `image-forward-listing-card`: a pure presentational image-dominant card component with overlaid metadata and restrained mono typography.

### Modified Capabilities
- `feed-page`: the feed's IA changes from a chrome-heavy multi-mode layout to a single image-forward gallery grid. Requirements around view modes and the deal carousel are removed.

## Impact

- **Code**: `src/routes/index.tsx` (major rewrite, ~475 → ~150 LOC), `src/components/ListingCard.tsx` (new), deletion of `CommandBar.tsx` + `CarThumb.tsx`, `src/styles/app.css` (card styles + spacing refinement).
- **API**: none — the `/api/cars` contract is unchanged.
- **Dependencies**: `@ark-ui/solid` moves from unused to actively used (Combobox, Select, createListCollection).
- **E2E guardrails**: the home feed DOM changes significantly — selectors for `.hero`, `.deal-carousel`, `.mode-switch`, `.command-bar`, `.feed-row`, `.feed-card`, `.db-table` will all be removed. Cypress specs targeting those must be updated to the new `.listing-card` / `.feed-controls` surface.

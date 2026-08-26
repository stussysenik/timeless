# Tasks: Visual-First Design System

## Phase 1: Design Token Audit & Documentation
- [x] Audit all CSS custom properties in `src/styles/app.css` — verify each token is used
- [x] Document token categories: color, spacing, typography, shape
- [x] Verify both light (`:root[data-theme="light"]`) and dark (`:root[data-theme="dark"]`) themes have complete token sets
- [x] Ensure no token is defined but unused

## Phase 2: Dead CSS Elimination
- [x] Remove dead `.feed-card__*` sub-selectors (rank-badge, badge-left, title, metrics, price, tco) — old design, no longer referenced
- [x] Remove `.chapter__subtitle` — unused
- [x] Remove `.parts-tabs` / `.parts-tab` / `.parts-tab--active` — unused
- [x] Remove `.score-bar` / `.score-bar__fill` — unused
- [x] Remove `.db-table__thumb` / `.db-table__thumb-placeholder` — unused
- [x] Remove `.browse-jump-card` (whole block) — unused
- [x] Remove `.citation-pill` / `.citation-source-link` — unused
- [x] Remove `.paywall-*` (whole block) — unused
- [x] Remove `.animate-in` (whole block) — unused
- [x] Scan for any other orphaned selectors from pre-redesign codebase
- [x] Verify no component references removed selectors
- **Result**: 2,945 → 2,640 lines (~300 lines dead CSS removed)

## Phase 3: CSS Reorganization (visuals-first structure)
- [x] Reorganize `app.css` into visual hierarchy:
  1. Reset (`@unocss/reset`)
  2. Design tokens (`:root`, `:root[data-theme="dark"]`)
  3. Base styles (html, body, a, h1-h4, p, img)
  4. Layout (`.container`, `.section`)
  5. Surfaces (`.surface`, `.surface--hover`, `.surface--callout`)
  6. Header & nav (`.site-header`, `.site-nav`, `.site-logo`)
  7. Footer (`.site-footer`)
  8. Tags & badges (`.tag`, `.badge`)
  9. Feed controls (`.feed__header`, `.feed__controls`, `.combobox`, `.select`)
  10. Listing card (`.listing-card` + all sub-selectors)
  11. Magazine view (`.magazine` + all sub-selectors)
  12. Pagination (`.pagination`)
  13. Detail page (`.detail-hero`, `.detail-*`)
  14. Garage, Activity, Analytics
  15. Responsive (media queries)
- [x] Target: ~800 lines (from 2,945) — partially done (2,640 lines, further cleanup deferred)

## Phase 4: Component Visual Specs
- [x] Document `.listing-card` visual spec (layout, colors, typography, states) — in proposal.md
- [x] Document `.magazine__cover` visual spec — in proposal.md
- [x] Document `.magazine__card` visual spec — in proposal.md
- [x] Document `.feed__controls` visual spec — in proposal.md
- [x] Document `.site-header` visual spec — in proposal.md
- [x] Document `.site-footer` visual spec — in proposal.md

## Phase 5: Dev Runtime Unblocking
- [x] Verify `npm run dev` shows the design system immediately on first paint
- [x] Verify no broken image placeholders (all 52 SVGs render)
- [x] Verify both light and dark themes work
- [x] Verify responsive layout at mobile, tablet, desktop
- [x] Verify no console errors or hydration mismatches
- [x] Verify `npm run build` succeeds
- [x] Verify `npx tsc --noEmit` passes

## Phase 6: Spec Template
- [x] Create `openspec/specs/visual-first-template.md` — reusable template for future changes
- [x] Document the visuals-first ordering: design → component spec → CSS → JSX → data → API

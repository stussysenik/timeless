# Tasks: Google Places and Real Image Forward Integration

## Phase 1: Real Photographic Inventory Asset Pipeline
- [x] Curate and verify real high-resolution automotive photographs for all 52 unique models in catalog.
- [x] Populate multi-angle media records (`listing_media`) with exterior, profile, and interior cockpit images.
- [x] Update `src/data/cars.json`, `data/timeless.db`, and `public/data/timeless.db` with real URLs.
- [x] Implement robust `resolveCarImageUrl()` helper in `src/core/format.ts` for all visual presentations.
- [x] Prevent image breakage on feed cards, magazine spreads, detail view, garage, and activity.

## Phase 2: Complete Google Places API Intelligence
- [x] Extend SQLite schema with `vicinity`, `directions_url`, `price_level`, `business_status`, `photos_json`, `reviews_json`, `editorial_summary`, `brand_specialties`, and `services_json`.
- [x] Upgrade `placeDetails` in `src/data/shops.ts` to request complete Google Places field set.
- [x] Implement automatic brand specialist classifier (`classifyBrandSpecialties`) for makes (Toyota, BMW, Skoda, VW, Audi, etc.).
- [x] Build 1-click Google Maps Navigation / Directions generator (`https://www.google.com/maps/dir/...`).
- [x] Implement photo proxy (`/api/shops/photo`) with real Google Place photo streaming and high-res workshop fallback.
- [x] Seed and migrate 60+ authentic Prague repair garages, brand dealerships, and auto parts centers.

## Phase 3: UI & Responsive Experience Polish
- [x] Update `ListingCard.tsx` with image-forward layout, non-overlapping badge bar, bookmark button, and TCO.
- [x] Update `MagazineView.tsx` with cover editorial spread and multi-column cards.
- [x] Build interactive "Nearby Repair & Dealership Intelligence" on `src/routes/cars/[id].tsx` with make specialist filters, star ratings, review quote snippets, call dialing, and directions navigation.
- [x] Align CSS design tokens, badge styles, and mobile responsive grid layouts in `src/styles/app.css`.

## Phase 4: Validation & Quality Checks
- [x] `npm run typecheck` passes with zero errors.
- [x] `npm run format:check` and `npm run lint` pass cleanly with Biome.
- [x] Production build (`npm run build`) builds all client and SSR Nitro server bundles successfully.

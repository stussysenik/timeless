## Why

1. **Images Missing**: Car listing artwork and thumbnails were not appearing across the feed grid, magazine view, car detail page, garage, and activity pages because the SQLite database had historical `.jpg` extensions pointing to missing assets while all generated vector artwork on disk is `.svg`.
2. **Google Places API Full Potential**: The repair intelligence and local shop discovery only scraped 1 photo reference and bare address fields without utilizing Google Places API's full capabilities: multi-photo galleries, customer review sentiment/text, price levels, operational status, opening hours with weekday schedules, 1-click Google Maps directions navigation, and car brand specialization (matching mechanics/dealers with the active car make).

## What Changes

- **End-to-End Image Synchronization**:
  - Auto-migrate SQLite `cars.image_url` and `listing_media.media_url` to `.svg` on database boot.
  - Image fallback normalization in `ListingCard`, `MagazineView`, `CarDetail`, `GarageCard`, and `ActivityItem`.
  - SVG proxy fallback in `/api/shops/photo` so missing API keys or failed fetches return crisp themed SVG placeholders instead of broken image icons.

- **Google Places API Maximization**:
  - **Data Layer (`src/data/shops.ts`, `src/data/schema.sql`)**:
    - Extend `shops` schema with `photos_json`, `reviews_json`, `editorial_summary`, `price_level`, `business_status`, `brand_specialties`, `services_json`, `directions_url`.
    - Upgrade `placeDetails` to query Google Places full field list: `place_id,name,types,geometry,formatted_address,vicinity,formatted_phone_number,website,url,rating,user_ratings_total,opening_hours,photos,reviews,editorial_summary,price_level,business_status`.
    - Brand specialist extraction & keyword matching for car makes (BMW, Toyota, Mercedes, Audi, Skoda, etc.).
    - Upgrade `loadShops` with brand filtering, category filtering, multi-photo handling, and customer reviews.
  - **API Endpoints (`src/routes/api/shops/index.ts`, `photo.ts`, `seed.ts`)**:
    - Support query parameters: `brand`, `type`, `min_rating`, `open_now`, `sort_by`.
    - Proxy photo endpoint with crisp SVG fallback and width/height support.
  - **User Experience (`src/routes/cars/[id].tsx`, `src/styles/app.css`)**:
    - Interactive "Nearby Repair & Dealership Intelligence" section.
    - Category pills (All, Mechanics, Dealers, Parts, Body & Tires).
    - Make/Brand Specialist highlight (e.g. "Toyota Specialist").
    - Shop cards with Google rating stars, review count, open/closed schedule indicator, distance, 1-click directions to Google Maps, phone and website links.
    - Customer reviews snippet & photo gallery preview.

## Verification & Validation

- `npm run typecheck` passes with zero errors.
- `npm run build` succeeds cleanly.
- `npm run format:check` and `npm run lint` pass.
- Verified image rendering on feed, detail, garage, and activity routes.
- Verified Google Places data extraction, proxying, and local querying.

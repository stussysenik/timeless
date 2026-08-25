# Data Strategy — Dev-First vs Content-Fit

## The Pipeline

```
┌─────────────────┐     ┌──────────────┐     ┌─────────┐     ┌──────────┐
│  cars.json       │────▶│  SQLite DB   │────▶│  API    │────▶│  Frontend │
│  (content)       │     │  (runtime)   │     │  (server)│     │  (client) │
└─────────────────┘     └──────────────┘     └─────────┘     └──────────┘
   Human-editable        Auto-seeded on boot    Server fns      createResource
   Source of truth       WAL mode               "use server"
```

## Content-Fit: `cars.json`

- **What**: 208 car records — the editorial seed data
- **Role**: Single source of truth for all car content
- **When to edit**: Adding/removing cars, changing prices, updating repair data
- **Format**: JSON array, human-readable, git-diffable
- **Location**: `src/data/cars.json`

## Dev-First: SQLite (`timeless.db`)

- **What**: Runtime projection of `cars.json` + derived tables
- **Role**: Queryable store with indexes, relations, and materialized stats
- **When to edit**: Never directly — always re-seed from JSON
- **Schema**: `src/data/schema.sql` (auto-applied on boot)
- **Location**: `data/timeless.db` (gitignored, rebuilt on every boot)

## The Seed Flow (runs on every boot)

1. **Schema** → `CREATE IF NOT EXISTS` all tables
2. **Seed** → If `cars` table is empty, load all 208 records from `cars.json`
3. **Migrate** → Build `sources`, `listing_observations`, `listing_media` from each car's `image_url` + `source_name`
4. **Materialize** → Compute `market_stats` using deterministic CRC32 hashing

## Deterministic Hashing (CRC32)

Market stats (avg price, min/max, listing count) are **not real** — they're generated from a CRC32 hash of each car's `id`. This gives:

- **Stable**: Same car always gets same market numbers (no random flicker)
- **Distributed**: Different cars get different variance (-12% to +12%)
- **Zero-config**: No external API needed for demo/dev

```typescript
// database.ts — recomputeMarketStats()
const hash = Math.abs(crc32(car.id));
const variancePct = ((hash % 25) - 12) / 100; // -12% to +12%
```

**When real market data replaces this**: Swap `recomputeMarketStats()` to fetch from your data source. The rest of the pipeline stays identical.

## Images

- **Format**: SVG (vector illustrations, not photos)
- **Generation**: `scripts/generate-images.js` — one SVG per unique `image_url`
- **Location**: `public/assets/cars/*.svg`
- **Rendering**: `<img src="/assets/cars/toyota-landcruiser-2005.svg">` — SVG works fine in `<img>` tags
- **Naming**: `{make}-{model}-{year}-{variant}.svg` (matches `image_url` in JSON)

## Re-seeding

To force a clean re-seed (e.g. after editing `cars.json`):

```bash
rm data/timeless.db data/timeless.db-shm data/timeless.db-wal
# Next boot re-creates everything from cars.json
```

## Why This Split?

| Concern | Content (JSON) | Dev (SQLite) |
|---------|---------------|--------------|
| Human editing | ✅ Easy | ❌ Binary |
| Git diffs | ✅ Meaningful | ❌ Not committed |
| Query performance | ❌ Linear scan | ✅ Indexed |
| Relations | ❌ Flat | ✅ JOINs |
| Materialized stats | ❌ Recompute every read | ✅ Computed once |
| Real-time freshness | ❌ Static file | ✅ Can update rows |

**Rule of thumb**: Edit JSON, let the DB be a derived projection.

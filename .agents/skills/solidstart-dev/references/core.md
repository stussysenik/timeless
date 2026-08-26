# Deterministic Core

## Architecture

The `src/core/` directory contains **pure functions** over immutable `Car` arrays. This is the business logic layer — no hidden state, no DB access, no mutation. Every answer is a function of `(cars, params)`.

This mirrors the original PHP `CarService.php` architecture.

## Modules

| Module | Purpose | Key Exports |
|---|---|---|
| `types.ts` | Domain types | `Car`, `RepairItem`, `FilterParams`, `CostProjection`, etc. |
| `atomic.ts` | Powertrain derivation | `deriveAtomic(car) → AtomicProperties` |
| `deals.ts` | Deal scoring | `dealScore(car) → number` |
| `filter.ts` | Filtering | `filterCars(cars, params) → Car[]` |
| `sort.ts` | Sorting | `sortCars(cars, key, dir) → Car[]` |
| `search.ts` | Text search | `searchCars(cars, query) → Car[]` |
| `similar.ts` | Similarity matching | `findSimilarCars(cars, target) → SimilarCar[]` |
| `projection.ts` | Cost projection | `projectCosts(car, annualKm, targetKm) → CostProjection` |
| `format.ts` | Display formatting | `formatPrice(czk)`, `formatKm(km)`, etc. |

## Using the Core

```ts
import { filterCars, sortCars, dealScore, type FilterParams } from "~/core";

const params: FilterParams = {
  min_longevity: 7,
  max_price: 200000,
  make: "Škoda",
  fuel: "petrol",
};

const filtered = filterCars(cars, params);
const sorted = sortCars(filtered, "deal", "asc");
const score = dealScore(sorted[0]);
```

## FilterParams

```ts
interface FilterParams {
  min_longevity?: number;
  max_price?: number;
  max_mileage?: number;
  max_tco?: number;
  make?: string;
  transmission?: string;
  fuel?: string;
  body_type?: string;
  timeless?: boolean;
  preset?: string;        // "snipe" | "bulletproof" | "fewest_parts" | ...
  q?: string;             // text search
  lat?: number;
  lng?: number;
  max_dist_km?: number;
  saved_ids?: string[];   // for "saved" preset
}
```

## Presets

The `preset` param applies curated filter combinations:

| Preset | What it does |
|---|---|
| `snipe` | Best deal scores (high value, low price) |
| `bulletproof` | High longevity, low repair costs |
| `fewest_parts` | Naturally aspirated, simple drivetrain |
| `naturally_aspirated` | Non-turbo engines |
| `timing_chain` | Chain-driven (not belt) |
| `frugal` | Low annual repair cost |
| `low_mileage` | Under 100k km |
| `timeless` | Flagged as timeless picks |
| `suv` | SUV body type |
| `saved` | User's garage (uses `saved_ids`) |

## Sort Keys

```ts
type SortKey = "deal" | "longevity" | "price" | "value" | "mileage" | "year" | "repair" | "newest";
```

## Adding Core Logic

1. Add pure function to appropriate module (or create new one)
2. Export from `src/core/index.ts`
3. Function must be deterministic — same input → same output
4. No side effects, no DB access, no signals
5. Add types to `src/core/types.ts` if needed
6. Test by importing in any route or component

## Key Principle

The core is the **single source of truth** for all car intelligence. Routes and components consume it — they never implement business logic directly.

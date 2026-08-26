# Server Functions & Data Loading

## The Pattern

SolidStart compiles `"use server"` functions into server references callable from the client. This project uses a **simple promise-based pattern** (not `createServerAction`) for data fetching.

### Server Module (`src/data/server.ts`)

```ts
"use server";
import type { Car } from "~/core/types";
import { loadCars } from "./database";

export function fetchCars(): Promise<Car[]> {
  return Promise.resolve(loadCars());
}
```

**Rules:**
- Always `"use server"` at the top
- Return `Promise<T>` even for synchronous data
- Import database functions from `./database` (Node-only, never client-importable)
- Types imported from `~/core/types`

### Client-Side Data Fetching

In routes, use `createResource` with the server function:

```tsx
import { createResource } from "solid-js";
import { fetchCars } from "~/data/server";

export default function Home() {
  const [cars] = createResource(fetchCars, { initialValue: [] });
  // cars() === Car[] | undefined
  // cars.loading === boolean
  // cars.error === Error | undefined
}
```

**With parameters:**

```tsx
const [car] = createResource(
  () => props.params.id,
  (id) => fetchCarById(id)
);
```

### Database Access (`src/data/database.ts`)

The database layer is **server-only** — it uses `better-sqlite3` (native CJS module).

**Key rules:**
- Never import `database.ts` from client code
- Always go through `server.ts` wrapper functions
- The DB connection is a singleton (lazy-loaded via `getDb()`)
- Schema auto-applies on boot (`schema.sql`)
- Seeds from `cars.json` on first run

```ts
// What database.ts exports (server-only)
export function loadCars(): Car[];
export function findCar(cars: Car[], id: string): Car | undefined;
export function lastScrapeAt(): string | null;
export function feedFreshness(): { total_cars: number; today: number; newest_at: string | null; available_now: number };
export function inventoryCoverage(): Array<{ source_key: string; name: string; ... }>;
export function getAnalyticsData(): AnalyticsData;
```

### Mutations (Form Actions)

For mutations (POST/PUT), use `createServerAction` or API routes:

```tsx
// src/routes/api/garage/index.ts
import { APIEvent } from "@solidjs/start/server";

export async function POST(event: APIEvent) {
  const body = await event.request.json();
  // Validate, process, return
  return Response.json({ success: true });
}
```

### Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT                                │
│  Route (.tsx) → createResource(fetchCars) → render          │
│       │                                                      │
│       │ (server function call)                               │
│       ▼                                                      │
│  server.ts ("use server")                                    │
│       │                                                      │
│       │ (Node.js context)                                    │
│       ▼                                                      │
│  database.ts (better-sqlite3)                                │
│       │                                                      │
│       ▼                                                      │
│  SQLite database (.sqlite file)                              │
└─────────────────────────────────────────────────────────────┘
```

### Adding a New Data Source

1. Add function to `src/data/database.ts` (server-only logic)
2. Add wrapper in `src/data/server.ts` with `"use server"`
3. Call from route via `createResource`
4. Add types to `src/core/types.ts` if needed

### Error Handling

Server functions should catch errors and return fallbacks:

```ts
export function fetchCars(): Promise<Car[]> {
  try {
    return Promise.resolve(loadCars());
  } catch {
    return Promise.resolve([]);
  }
}
```

Client-side, use `Show` + `Suspense` for loading/error states:

```tsx
<Suspense fallback={<div>Loading…</div>}>
  <Show when={cars()} fallback={<div>Failed to load</div>}>
    {(data) => <CarGrid cars={data()} />}
  </Show>
</Suspense>
```

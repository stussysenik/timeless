# Stores & State Management

## Signal-Based Stores

This project uses raw `createSignal` with localStorage persistence — no external state library. Each store is a module in `src/store/`.

### Store Pattern

```ts
// src/store/example.ts
import { createMemo, createSignal } from "solid-js";

const STORAGE_KEY = "timeless-example";

function load(): Record<string, Entry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persist(map: Record<string, Entry>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch { /* quota */ }
}

const [signal, setSignal] = createSignal(load());

// Cross-tab sync
if (typeof window !== "undefined") {
  window.addEventListener("storage", () => setSignal(load()));
}

export function useStore() {
  const add = (id: string) => {
    setSignal((prev) => {
      const next = { ...prev, [id]: { ... } };
      persist(next);
      return next;
    });
  };

  const remove = (id: string) => {
    setSignal((prev) => {
      const next = { ...prev };
      delete next[id];
      persist(next);
      return next;
    });
  };

  return { data: signal, add, remove };
}
```

### Existing Stores

| Store | File | Purpose |
|---|---|---|
| Garage | `src/store/garage.ts` | User's saved/wanted/owned cars |
| Location | `src/store/location.ts` | Geolocation, radius, manual coords |
| View Mode | `src/store/view.ts` | Grid vs magazine preference |

### Garage Store (Full Example)

```ts
export type GarageStatus = "wanted" | "owned" | "sold";

export interface GarageEntry {
  car_id: string;
  status: GarageStatus;
  added_at: string;
  verdict: OwnerVerdict | null;
}

export interface OwnerVerdict {
  would_recommend: boolean;
  annual_cost_czk: number | null;
  note: string;
  logged_at: string;
}

export function useGarage() {
  return {
    garage,           // Accessor<GarageMap>
    entries,          // Accessor<GarageEntry[]>
    count,            // Accessor<number>
    has(id),          // (id: string) => boolean
    add(id, status),  // Add entry
    remove(id),       // Remove entry
    toggle(id),       // Toggle presence
    setStatus(id, status),
    setVerdict(id, verdict),
  };
}
```

### Location Store

```ts
export function useLocation() {
  return {
    enabled,          // Accessor<boolean>
    coords,           // Accessor<{lat: number, lng: number} | null>
    radiusKm,         // Accessor<number>
    toggle,           // () => void
    setRadius(km),    // Set search radius
    setManual(lat, lng), // Manual coords
  };
}
```

### View Mode Store

```ts
export function useViewMode() {
  return {
    mode,       // Accessor<"grid" | "magazine">
    setMode(m), // Set view mode
  };
}
```

## Store Conventions

1. **Always use `createSignal`** — no stores proxy, no external libraries
2. **localStorage for persistence** — every store has `load()`/`persist()`
3. **Cross-tab sync** — listen to `storage` event
4. **Export `useX` hook** — never export the signal setter directly
5. **Computed values via `createMemo`** — derived state inside the hook
6. **Unique STORAGE_KEY** — prefix with `timeless-`

## Adding a New Store

1. Create `src/store/<name>.ts`
2. Define types for entries
3. Implement `load()`/`persist()` with localStorage
4. Create signal + storage listener
5. Export `use<Name>()` hook with actions
6. Use in components: `const myStore = useMyStore();`

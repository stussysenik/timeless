---
name: solidstart-dev
description: "SolidStart development assistant — file routing, server functions, data loading, stores, and components. Use when working with SolidStart routes, .tsx files in src/routes/, server-only modules, createResource, createServerAction, or any SolidStart-specific pattern. Apply even when the user just says 'route', 'server function', 'data loading', or 'add a page'."
model: inherit
background: false
allowed-tools: Read, Edit
metadata:
  version: 1.0.0
---

# SolidStart Dev

**Use this skill when:** The user wants to create routes, add pages, work with server functions (`"use server"`), data loading (`createResource`, `createServerAction`), stores, or any SolidStart-specific pattern in this project. Use even when they just say "add a page" or "fetch data" — SolidStart has specific conventions.

**Do NOT use this skill when:** The user is working on pure client-side logic with no SolidStart integration, or when they explicitly want to use a different framework pattern.

## Architecture Overview

This project uses **SolidStart 2.x** with:
- **File-based routing** in `src/routes/`
- **Server functions** via `"use server"` directive (compiled to server references)
- **SQLite** via `better-sqlite3` (server-only, loaded via `createRequire`)
- **UnoCSS** for styling (utility-first, `preset-wind4`)
- **Ark UI Solid** for accessible components
- **Zod-free** — uses TypeScript types + manual validation

## Mandatory Flow

1. **Identify the layer** — Is this a route, server function, store, or component?
2. **Check existing patterns** — Read the relevant reference file below before writing code.
3. **Follow conventions** — Match the existing file structure, naming, and import style exactly.

## Reference Files

| Topic | Read this first |
|---|---|
| File routing, layouts, API routes | [references/routing.md](references/routing.md) |
| Server functions, data loading, mutations | [references/server-functions.md](references/server-functions.md) |
| Stores, signals, localStorage | [references/stores.md](references/stores.md) |
| Components, styling, Ark UI | [references/components.md](references/components.md) |

## Quick Patterns

### Route file (e.g., `src/routes/cars/[id].tsx`)
```tsx
import { RouteSectionProps } from "@solidjs/router";
import { createResource, Show, Suspense } from "solid-js";

export default function CarDetail(props: RouteSectionProps) {
  const [car] = createResource(() => fetchCarById(props.params.id));
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Show when={car()}>{(c) => <div>{c().make}</div>}</Show>
    </Suspense>
  );
}
```

### Server function (e.g., `src/data/server.ts`)
```ts
"use server";
import type { Car } from "~/core/types";
import { loadCars } from "./database";

export function fetchCars(): Promise<Car[]> {
  return Promise.resolve(loadCars());
}
```

### Dynamic segment
- File: `src/routes/cars/[id].tsx`
- Access: `props.params.id`
- Layout: `src/routes/cars/layout.tsx` (optional nested layout)

## Key Conventions

1. **Server-only code** lives in `src/data/` with `"use server"` directive
2. **Database access** is always server-side (better-sqlite3 is Node-only)
3. **Stores** use `createSignal` + localStorage for persistence
4. **Types** are in `src/core/types.ts` — import from `~/core/types`
5. **Styling** uses UnoCSS utility classes (no CSS modules, no styled-components)
6. **Components** are in `src/components/` — PascalCase, `.tsx` extension
7. **Routes** are in `src/routes/` — file-based, supports `[param]` and `[...rest]` segments

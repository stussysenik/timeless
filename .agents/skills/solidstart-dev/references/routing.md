# SolidStart Routing Reference

## File-Based Routing

SolidStart uses file-based routing in `src/routes/`. The directory structure maps directly to URL paths.

### Basic Routes

| File | URL |
|---|---|
| `src/routes/index.tsx` | `/` |
| `src/routes/about.tsx` | `/about` |
| `src/routes/cars/index.tsx` | `/cars` |
| `src/routes/cars/[id].tsx` | `/cars/123` |

### Dynamic Segments

Use `[param]` for dynamic segments:

```tsx
// src/routes/cars/[id].tsx
import { RouteSectionProps } from "@solidjs/router";

export default function CarDetail(props: RouteSectionProps) {
  const id = () => props.params.id;
  // ...
}
```

### Catch-All / Rest Segments

Use `[...rest]` for catch-all routes:

```tsx
// src/routes/docs/[...slug].tsx
import { RouteSectionProps } from "@solidjs/router";

export default function DocPage(props: RouteSectionProps) {
  const slug = () => props.params.slug; // string array
  // ...
}
```

### Layouts

Create a `layout.tsx` in any directory to share UI across child routes:

```
src/routes/
├── layout.tsx          # Root layout (wraps all routes)
├── cars/
│   ├── layout.tsx      # Cars layout (wraps /cars/*)
│   ├── index.tsx       # /cars
│   └── [id].tsx        # /cars/:id
```

Layouts receive `props: RouteSectionProps` and render `{props.children}`.

### API Routes

API routes live in `src/routes/api/` and export HTTP method handlers:

```ts
// src/routes/api/cars/index.ts
import { APIEvent } from "@solidjs/start/server";

export async function GET(event: APIEvent) {
  return Response.json({ cars: [] });
}

export async function POST(event: APIEvent) {
  const body = await event.request.json();
  // ...
  return Response.json({ success: true });
}
```

Supported exports: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`.

### Route Groups

Use `(group-name)` directories to organize routes without affecting the URL:

```
src/routes/
├── (marketing)/
│   ├── index.tsx       # /
│   └── about.tsx       # /about
├── (app)/
│   ├── dashboard.tsx   # /dashboard
│   └── settings.tsx    # /settings
```

### Navigation

Use `<A>` from `@solidjs/router` for client-side navigation:

```tsx
import { A } from "@solidjs/router";

<A href="/cars">Browse Cars</A>
<A href="/cars/123">View Car</A>
```

Use `<Navigate>` or `useNavigate()` for programmatic navigation.

### This Project's Route Structure

```
src/routes/
├── index.tsx           # Home / feed
├── garage.tsx          # User's saved cars
├── activity.tsx        # Activity feed
├── analytics.tsx       # Market analytics
├── methodology.tsx     # How scoring works
├── faq.tsx             # FAQ
├── terms.tsx           # Terms of service
├── privacy.tsx         # Privacy policy
├── cars/
│   └── [id].tsx        # Individual car detail (if exists)
└── api/                # API endpoints
```

## Adding a New Route

1. Create the file in `src/routes/` following the URL structure
2. Export a default function component receiving `RouteSectionProps`
3. Use `Suspense` + `createResource` for async data
4. Use `Show` for conditional rendering
5. Add navigation link in `src/app.tsx` if it's a top-level page

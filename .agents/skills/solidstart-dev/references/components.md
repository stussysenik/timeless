# Components & Styling

## Component Patterns

### Basic Component

```tsx
// src/components/MyComponent.tsx
import { type JSX, splitProps } from "solid-js";

interface Props {
  title: string;
  children?: JSX.Element;
}

export function MyComponent(props: Props) {
  return (
    <div class="p-4">
      <h2 class="text-lg font-bold">{props.title}</h2>
      {props.children}
    </div>
  );
}
```

### Component with Reactive Props

```tsx
import { type Accessor, Show, For } from "solid-js";

interface ListProps {
  items: Accessor<string[]>;
  emptyText?: string;
}

export function ItemList(props: ListProps) {
  return (
    <Show
      when={props.items().length > 0}
      fallback={<p>{props.emptyText ?? "No items"}</p>}
    >
      <ul>
        <For each={props.items()}>{(item) => <li>{item}</li>}</For>
      </ul>
    </Show>
  );
}
```

### Data-Driven Component

```tsx
import { createResource, Suspense, Show } from "solid-js";
import { fetchCars } from "~/data/server";

export function CarList() {
  const [cars] = createResource(fetchCars);

  return (
    <Suspense fallback={<div class="empty-state">Loading…</div>}>
      <Show when={cars()}>
        {(data) => (
          <div class="feed__grid">
            <For each={data()}>{(car) => <ListingCard car={car} />}</For>
          </div>
        )}
      </Show>
    </Suspense>
  );
}
```

## Existing Components

| Component | File | Purpose |
|---|---|---|
| ListingCard | `src/components/ListingCard.tsx` | Car card in feed grid |
| MagazineView | `src/components/MagazineView.tsx` | Magazine-style layout |
| Pagination | `src/components/Pagination.tsx` | Page navigation |
| ScoreRing | `src/components/ScoreRing.tsx` | SVG score indicator |

## Styling with UnoCSS

This project uses **UnoCSS** (`preset-wind4`) — utility-first, Tailwind-compatible.

### Utility Classes

```tsx
// Layout
<div class="flex items-center justify-between gap-3">
<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
<div class="container">  {/* max-width wrapper */}

// Spacing
<div class="p-4 m-2">          {/* padding, margin */}
<div class="px-3 py-2">        {/* axis-specific */}
<div class="gap-3">             {/* flex/grid gap */}

// Typography
<h1 class="text-2xl font-bold">
<p class="text-sm text-gray-500">

// Colors
<div class="bg-white text-black">
<div class="bg-primary text-on-primary">

// Responsive
<div class="flex-col md:flex-row">
<div class="grid-cols-1 lg:grid-cols-4">
```

### Theme System

The project uses `data-theme="dark" | "light"` on `<html>`. Theme is toggled in `app.tsx` and persisted to `localStorage("timeless-theme")`.

```css
/* In styles */
[data-theme="dark"] {
  --color-bg: #1a1a1a;
  --color-text: #f0f0f0;
}

[data-theme="light"] {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
}
```

### CSS Files

Global styles live in `src/styles/`:
- `app.css` — global resets, CSS custom properties
- Import in components or `app.tsx`

### Conditional Classes

Use `classList` for dynamic styling:

```tsx
<button
  class="filter-chip"
  classList={{ "filter-chip--active": isActive() }}
  onClick={toggle}
>
  Click me
</button>
```

## Ark UI Solid

This project uses `@ark-ui/solid` for accessible primitives:

```tsx
import { Combobox, createListCollection } from "@ark-ui/solid";
import { Select } from "@ark-ui/solid";

// Combobox example
const collection = createListCollection({ items: ["A", "B", "C"] });

<Combobox.Root collection={collection}>
  <Combobox.Control>
    <Combobox.Input />
    <Combobox.Trigger />
  </Combobox.Control>
  <Combobox.Positioner>
    <Combobox.Content>
      <For each={collection.items}>
        {(item) => <Combobox.Item item={item}>{item}</Combobox.Item>}
      </For>
    </Combobox.Content>
  </Combobox.Positioner>
</Combobox.Root>
```

## Adding a New Component

1. Create `src/components/ComponentName.tsx`
2. Define typed Props interface
3. Use `Show`, `For`, `Suspense` for control flow
4. Style with UnoCSS utilities
5. Import types from `~/core/types`
6. Import data from `~/data/server` (never from `~/data/database` directly)

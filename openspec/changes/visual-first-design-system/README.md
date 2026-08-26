# Visual-First Design System

Restructure the openspec and CSS architecture so that **visuals are the spec** — design tokens, layout, typography, color, and imagery are defined first, before any data or API work. This unblocks the dev runtime by making the browser the source of truth: what you see *is* the spec made real.

## Goals

1. **CSS is the spec** — design tokens in `app.css` are the single source of truth; the openspec references them, not the other way around
2. **Visuals-first ordering** — every change leads with how it looks, then how it's built
3. **Dead CSS elimination** — remove the ~22 dead `.feed-card` selectors and 7 `.hero` selectors from the old design
4. **Dev runtime unblocked** — `npm run dev` shows the spec immediately, no data layer needed to see the visual result

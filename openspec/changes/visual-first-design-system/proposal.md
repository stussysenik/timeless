## Why

The current openspec structure leads with data → API → UI, treating visuals as an afterthought. This creates a dev runtime experience where you can't see the spec without the full data pipeline running. The CSS is 2,945 lines with dead selectors from old designs (`.feed-card` ×22, `.hero` ×7) that confuse the visual story.

The browser should be the spec. What you see in `npm run dev` should be the design system made real — before any data layer, API endpoint, or business logic exists.

## What Changes

### 1. Design Tokens as Spec (visuals-first foundation)

The CSS custom properties in `src/styles/app.css` become the **single source of truth** for the visual system. Every token is named, documented, and referenced by components — not the other way around.

**Token categories (defined in `:root` and `:root[data-theme="dark"]`):**

| Category | Tokens | Purpose |
|----------|--------|---------|
| Color | `--bg`, `--surface`, `--surface-2`, `--border`, `--border-strong`, `--text`, `--text-secondary`, `--text-tertiary`, `--hover-fill`, `--accent`, `--accent-invert`, `--success`, `--warning`, `--danger` | Full color system for both themes |
| Spacing | `--space-1` through `--space-8` (4px → 64px) | 8-step spacing scale |
| Typography | `--font-sans`, `--font-mono`, `--font-size-xs` through `--font-size-3xl` (13px → 42px) | Type scale with sans + mono families |
| Shape | `--radius` (4px) | Border radius for surfaces |

### 2. Typography Scale (visual hierarchy)

```
xs:   13px — labels, badges, metadata (mono)
sm:   15px — nav links, secondary text
base: 17px — body copy
lg:   21px — card titles
xl:   26px — section headings, card prices
2xl:  32px — page headings
3xl:  42px — hero/feed title
```

**Font families:**
- `--font-sans`: "Inter", system-ui — primary UI text
- `--font-mono`: "JetBrains Mono" — prices, stats, metadata, code-like elements

### 3. Component Visual Specs (what each component looks like)

Each component is specified by its visual properties before any implementation:

#### `.listing-card` — Image-forward car card
- **Container**: flex column, `--surface` bg, `--border` border, `--radius` radius, overflow hidden
- **Hover**: border → `--border-strong`, translateY(-3px), box-shadow
- **Media area**: 16:10 aspect-ratio, `--surface-2` bg, image covers fully
- **Gradient overlay**: bottom-to-top black gradient (88% → 45% → transparent)
- **Badge row**: absolute top-left, mono rank + availability pill
- **Pick button**: absolute top-right, 36×36px, glassmorphism (bg + backdrop-blur)
- **Body**: absolute bottom, white text on gradient, title + specs + price + summary + tags
- **Foot**: ScoreRing + TCO, `--surface` bg, border-top

#### `.magazine__cover` — Editorial cover spread
- **Container**: flex column, `--border` border, `--radius` radius
- **Media**: 16:9 aspect-ratio, full-bleed image
- **Body**: overlaid masthead — kicker, title, pullquote, meta row, tags
- **Foot**: ScoreRing (lg) + TCO

#### `.magazine__card` — Editorial 2-up card
- **Media**: image with rank badge
- **Body**: title, pullquote, specs row, price row, tags + ScoreRing (sm)

#### `.feed__controls` — Search + filter bar
- **Layout**: flex, wrap, gap `--space-3`, stretch items
- **Combobox**: Ark UI, full-width search input with clear + trigger
- **Select**: Ark UI sort dropdown
- **Direction toggle**: mono button, `--surface` bg
- **View toggle**: filter chips (grid/magazine)
- **Location**: "Near me" toggle + radius pills or manual lat/lng inputs

#### `.site-header` — Sticky navigation
- **Mobile**: static, logo + nav + theme toggle + hamburger
- **Desktop**: sticky, blur backdrop, horizontal nav
- **Logo**: "Timeless" + accent dot

### 4. Dead CSS Removal

Remove all selectors from the old design that are no longer referenced:
- `.feed-card` and all sub-selectors (22 rules)
- `.hero` and all sub-selectors (7 rules)
- `.feed-grid` (1 rule)
- Any other orphaned selectors from the pre-redesign codebase

### 5. Visuals-First Spec Ordering (template)

Every future openspec change follows this order:

```
1. Visual Design (tokens, layout, typography, color, imagery)
2. Component Visual Specs (what each component looks like)
3. CSS Implementation (the actual selectors)
4. Component JSX Structure (markup that uses the CSS)
5. Data Layer (what data feeds the component)
6. API Endpoints (how data is fetched)
```

This ensures the dev runtime shows the spec immediately — `npm run dev` renders the visual system before any data exists.

## Capabilities

### New Capabilities
- `visual-first-spec-template`: Standard template for openspec changes that leads with visuals
- `design-token-spec`: CSS custom properties documented as the visual source of truth

### Modified Capabilities
- `app-css`: Restructured from 2,945 lines to ~800 lines, organized by token → base → layout → components, with all dead code removed
- `listing-card`: Visual spec documented before implementation
- `magazine-view`: Visual spec documented before implementation
- `feed-controls`: Visual spec documented before implementation

## Impact

- **Code**: `src/styles/app.css` (2,945 → ~800 lines, dead code removed, organized by visual hierarchy)
- **Spec structure**: All future openspec changes follow visuals-first ordering
- **Dev runtime**: `npm run dev` shows the design system immediately — no data layer needed to see the visual result
- **CSS maintenance**: Tokens are the spec; components reference tokens; no more orphaned selectors

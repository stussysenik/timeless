# Visual-First Spec Template

Every openspec change follows this ordering — **visuals first, implementation second**.

```
1. Visual Design
   ├── Design tokens (colors, spacing, typography, shape)
   ├── Layout & composition
   ├── Imagery & iconography
   └── Interaction states (hover, focus, active, disabled)

2. Component Visual Specs
   ├── What each component looks like (dimensions, colors, typography)
   ├── What each component looks like in each state
   └── How components relate to each other spatially

3. CSS Implementation
   ├── Selectors that realize the visual specs
   ├── Token references (var(--token-name))
   └── Responsive behavior

4. Component JSX Structure
   ├── Markup that uses the CSS classes
   ├── Accessibility attributes
   └── Data binding points

5. Data Layer
   ├── What data feeds the component
   ├── Data shapes and types
   └── Loading/empty/error states

6. API Endpoints
   ├── How data is fetched
   ├── Request/response shapes
   └── Caching strategy
```

## Why This Order?

The browser is the spec. What you see in `npm run dev` should be the design system made real — before any data layer, API endpoint, or business logic exists. This unblocks the dev runtime because:

1. **Visuals are testable immediately** — open the browser, see the spec
2. **CSS is the contract** — components reference tokens, not magic values
3. **Data is an implementation detail** — swap mock data for real data without changing the visual spec
4. **Parallel work** — designers refine CSS while developers build data layers

## Token Reference

All visual properties reference CSS custom properties from `src/styles/app.css`:

```css
/* Color */
var(--bg) var(--surface) var(--surface-2)
var(--border) var(--border-strong)
var(--text) var(--text-secondary) var(--text-tertiary)
var(--hover-fill) var(--accent) var(--accent-invert)
var(--success) var(--warning) var(--danger)

/* Spacing (4px base) */
var(--space-1) /* 4px */  var(--space-2) /* 8px */
var(--space-3) /* 12px */ var(--space-4) /* 16px */
var(--space-5) /* 24px */ var(--space-6) /* 32px */
var(--space-7) /* 48px */ var(--space-8) /* 64px */

/* Typography */
var(--font-sans) var(--font-mono)
var(--font-size-xs)  /* 13px */ var(--font-size-sm)  /* 15px */
var(--font-size-base) /* 17px */ var(--font-size-lg)  /* 21px */
var(--font-size-xl)  /* 26px */ var(--font-size-2xl) /* 32px */
var(--font-size-3xl) /* 42px */

/* Shape */
var(--radius) /* 4px */
```

## Example: Specifying a New Component

```markdown
### Visual Design

A card that displays a car's repair cost projection timeline.

**Tokens used:**
- Background: `--surface`
- Border: `--border` → `--border-strong` on hover
- Title text: `--text` at `--font-size-lg`
- Cost text: `--accent` at `--font-size-xl` (mono)
- Timeline segments: `--success` / `--warning` / `--danger`

### Component Visual Specs

**`.projection-timeline`**
- Container: flex column, `--surface` bg, `--border` border, `--radius` radius
- Padding: `--space-5`
- Gap between items: `--space-3`

**`.projection-timeline__year`**
- Year label: mono, `--font-size-sm`, `--text-secondary`
- Items: flex row, gap `--space-2`

**`.projection-timeline__segment`**
- Height: 8px, border-radius 4px
- Color: varies by cost (success/warning/danger)

### CSS Implementation

```css
.projection-timeline {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--space-5);
  gap: var(--space-3);
}
/* ... etc ... */
```

### Component JSX Structure

```tsx
<div class="projection-timeline">
  <div class="projection-timeline__year">
    <span>Year 1</span>
  </div>
  <!-- ... etc ... -->
</div>
```

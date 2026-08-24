# Timeless — Car Repair Intelligence Gallery

Deterministic 200k km repair intelligence for used car buyers. Built with **SolidStart** + **UnoCSS** + **better-sqlite3**.

## Prerequisites

- **Node.js >= 24**
- npm

## Quick Start

```bash
# Install dependencies
npm install

# Run development server (hot reload)
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Available Scripts

| Command            | Description                                                        |
| ------------------ | ------------------------------------------------------------------ |
| `npm run dev`      | Start Vite dev server with SSR (SolidStart)                        |
| `npm run build`    | Production build to `.output/`                                     |
| `npm run start`    | Run production server (`node .output/server/index.js`)             |
| `npm run preview`  | Preview the production build locally                               |
| `npm run typecheck`| Run TypeScript type checking without emit (`tsc --noEmit`)         |

## Project Structure

```
.
├── data/
│   ├── timeless.db          # SQLite database (auto-created on first boot)
│   └── cars.json            # Seed data (~770KB of car listings + repair items)
├── public/
│   └── favicon.svg
├── src/
│   ├── app.tsx              # Root app shell (router, theme, header/footer)
│   ├── entry-client.tsx     # Client-side hydration entry
│   ├── entry-server.tsx     # SSR entry
│   ├── components/          # Shared UI components (CarThumb, CommandBar, ScoreRing)
│   ├── core/                # Business logic (filter, search, sort, deals, projection, types)
│   ├── data/
│   │   ├── database.ts      # SQLite connection, seeding, queries
│   │   ├── schema.sql       # Database schema (auto-applied on boot)
│   │   ├── cars.json        # Seed data
│   │   └── api*.ts          # API helpers
│   ├── routes/
│   │   ├── index.tsx        # Home / car feed
│   │   ├── cars/[id].tsx    # Car detail page
│   │   ├── analytics/       # Market analytics dashboard
│   │   ├── api/cars/        # JSON API endpoints
│   │   ├── methodology.tsx  # Methodology page
│   │   ├── faq.tsx          # FAQ page
│   │   ├── terms.tsx        # Terms page
│   │   └── privacy.tsx      # Privacy page
│   ├── store/               # Client-side state (picks)
│   └── styles/
│       └── app.css          # UnoCSS entry point
├── vite.config.ts           # Vite + SolidStart + UnoCSS + Nitro config
├── tsconfig.json
└── package.json
```

## Database

The SQLite database (`data/timeless.db`) is **auto-created on first boot** from `src/data/schema.sql` and seeded from `src/data/cars.json`. No manual setup required.

To reset the database:

```bash
rm data/timeless.db data/timeless.db-shm data/timeless.db-wal
```

On next `npm run dev` it will be recreated from scratch.

## Tech Stack

- **[SolidStart](https://solidjs.com/start)** — Full-stack SolidJS framework with SSR
- **[SolidJS](https://www.solidjs.com/)** — Fine-grained reactive UI
- **[UnoCSS](https://unocss.dev/)** — Utility-first CSS engine (Wind4 preset)
- **[better-sqlite3](https://github.com/WiseLibs/better-sqlite3)** — Synchronous SQLite driver
- **[Nitro](https://nitro.unjs.io/)** — Server engine (via Vite plugin)
- **[Vite](https://vitejs.dev/)** — Build tool & dev server
- **[TypeScript](https://www.typescriptlang.org/)** — Strict mode

## Path Aliases

`~/*` maps to `src/*` (configured in `tsconfig.json`).

## License

Private — all rights reserved.

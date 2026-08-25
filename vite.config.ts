import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { solidStart } from "@solidjs/start/config";
import presetWind4 from "@unocss/preset-wind4";
import { nitro } from "nitro/vite";
import UnoCSS from "unocss/vite";
import { defineConfig, searchForWorkspaceRoot } from "vite";

// ── SSG: prerender the static pages + every car detail route ──────────────
// The detail routes are finite (one per car) and fully static-renderable, so we
// enumerate them from the seed at config-eval time. Home + content pages are
// static shells; their data loads client-side via createResource.
const carIds: string[] = (
  JSON.parse(readFileSync(resolve(process.cwd(), "src/data/cars.json"), "utf-8")) as Array<{ id: string }>
).map((c) => `/cars/${c.id}`);

const prerenderRoutes = [
  "/",
  "/methodology",
  "/faq",
  "/terms",
  "/privacy",
  "/garage",
  "/activity",
  "/analytics",
  ...carIds,
];

export default defineConfig({
  plugins: [
    // UnoCSS must run before solidStart so classes are extracted from source
    // JSX rather than Solid's compiled templates, which omit attribute quotes
    UnoCSS({
      mode: "per-module",
      presets: [presetWind4()],
    }),
    solidStart(),
    // Nitro drives the production .output/ build (server functions + prerender).
    // Without it, `vite build` stops at the intermediate dist/ and never emits a
    // deployable bundle. The vercel preset bundles server functions for Vercel.
    nitro({ preset: "vercel" }),
  ],
  server: {
    fs: {
      // solid-start's dev SSR manifest loads collected CSS with `?inline`,
      // and Vite fs-checks those requests, denying UnoCSS's virtual ids
      allow: [searchForWorkspaceRoot(process.cwd()), "/__uno.css", "/__uno.css?inline", "/@unocss"],
    },
  },
  // @solidjs/start's dev-toolbar imports CJS-only deps that Vite 8 serves to the
  // browser without CJS->ESM interop, throwing "does not provide an export
  // named '...'" and breaking client hydration for real users. Pre-bundling
  // them through esbuild gives correct named/default-export interop:
  //  - source-map-js:  `import { SourceMapConsumer }` (named export)
  //  - error-stack-parser: `from "error-stack-parser"` (expects default export)
  optimizeDeps: {
    include: ["source-map-js", "error-stack-parser"],
  },
  // better-sqlite3 is a native CJS module — keep it external so Vite's ESM
  // module runner never tries to evaluate `module.exports` in ESM scope.
  // It's dynamically imported in database.ts, so Node requires it at runtime.
  ssr: {
    external: ["better-sqlite3"],
    noExternal: [],
  },
});

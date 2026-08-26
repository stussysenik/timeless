import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Post-build: copy data files into the function bundle and ensure config.json exists.
// Vercel's filesystem is read-only except /tmp, so the function needs the DB
// file in its bundle to copy to /tmp at runtime.

const funcDir = resolve(".vercel/output/functions/__server.func");
const outputDir = resolve(".vercel/output");

// Copy data files into function bundle
const dataDir = resolve(funcDir, "data");
mkdirSync(dataDir, { recursive: true });

const filesToCopy = [
  ["public/data/timeless.db", "timeless.db"],
  ["src/data/schema.sql", "schema.sql"],
  ["src/data/cars.json", "cars.json"],
];

for (const [src, dest] of filesToCopy) {
  const srcPath = resolve(src);
  if (existsSync(srcPath)) {
    copyFileSync(srcPath, resolve(dataDir, dest));
    console.log(`✓ Copied ${src} → functions/__server.func/data/${dest}`);
  } else {
    console.warn(`⚠ Source not found: ${src}`);
  }
}

// Generate config.json if missing (Vercel routing config)
const configPath = resolve(outputDir, "config.json");
if (!existsSync(configPath)) {
  writeFileSync(
    configPath,
    JSON.stringify(
      {
        version: 3,
        routes: [
          { headers: { "cache-control": "public, max-age=31536000, immutable" }, src: "/_build/assets/(.*)" },
          { handle: "filesystem" },
          { src: "/(.*)", dest: "/__server" },
        ],
      },
      null,
      2,
    ),
  );
  console.log("✓ Generated .vercel/output/config.json");
}

console.log("✓ Post-build complete");

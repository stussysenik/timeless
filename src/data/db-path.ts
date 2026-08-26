import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ESM equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// better-sqlite3 is a native CJS module — load via createRequire
const require = createRequire(import.meta.url);

const IS_VERCEL = process.env.VERCEL === "1";

const TMP_DB_PATH = "/tmp/timeless.db";

let _resolvedDbPath: string | null = null;
let _debugInfo: Record<string, unknown> = {};

/**
 * Resolve a data file (schema.sql, cars.json) by trying multiple paths.
 */
export function resolveDataFile(name: string): string {
  const candidates = [
    resolve(__dirname, "data", name),
    resolve(__dirname, "..", "data", name),
    resolve(__dirname, "..", "..", "data", name),
    resolve(__dirname, "..", "..", "..", "data", name),
    resolve(process.cwd(), "src", "data", name),
    resolve(process.cwd(), "data", name),
    resolve("/var/task", "src", "data", name),
    resolve("/var/task", "data", name),
    resolve("/var/task/functions/__server.func/data", name),
    resolve("/var/task/.vercel/output/functions/__server.func/data", name),
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return resolve(process.cwd(), "src", "data", name);
}

/**
 * Get debug info about the last resolveDbPath call (for diagnostics).
 */
export function getDbDebugInfo(): Record<string, unknown> {
  return _debugInfo;
}

/**
 * Resolve the database path, copying from the bundled asset to /tmp on Vercel.
 */
export function resolveDbPath(): string {
  if (_resolvedDbPath) return _resolvedDbPath;

  if (IS_VERCEL) {
    const candidates = [
      resolve(__dirname, "data", "timeless.db"),
      resolve(__dirname, "..", "data", "timeless.db"),
      resolve(__dirname, "..", "..", "data", "timeless.db"),
      resolve(__dirname, "..", "..", "..", "data", "timeless.db"),
      resolve(process.cwd(), ".vercel", "output", "functions", "__server.func", "data", "timeless.db"),
      resolve(process.cwd(), "public", "data", "timeless.db"),
      resolve("/var/task/functions/__server.func/data/timeless.db"),
      resolve("/var/task/.vercel/output/functions/__server.func/data/timeless.db"),
    ];

    _debugInfo = {
      __dirname,
      cwd: process.cwd(),
      candidates,
      found: null as string | null,
    };

    let sourcePath: string | null = null;
    for (const p of candidates) {
      if (existsSync(p)) {
        sourcePath = p;
        break;
      }
    }

    _debugInfo.found = sourcePath;

    if (!sourcePath) {
      // Last resort: create an empty DB at /tmp
      const DatabaseClass = require("better-sqlite3") as typeof import("better-sqlite3");
      mkdirSync("/tmp", { recursive: true });
      const freshDb = new DatabaseClass(TMP_DB_PATH);
      const schemaPath = resolveDataFile("schema.sql");
      if (existsSync(schemaPath)) {
        freshDb.exec(readFileSync(schemaPath, "utf-8"));
      }
      freshDb.close();
      _resolvedDbPath = TMP_DB_PATH;
      _debugInfo.used = "fresh-db";
      return _resolvedDbPath;
    }

    try {
      mkdirSync("/tmp", { recursive: true });
      copyFileSync(sourcePath, TMP_DB_PATH);
      _debugInfo.used = "copied";
    } catch (e) {
      if (!existsSync(TMP_DB_PATH)) {
        throw new Error(`Failed to copy database to /tmp: ${e}`);
      }
      _debugInfo.used = "existing-tmp";
    }

    _resolvedDbPath = TMP_DB_PATH;
  } else {
    _resolvedDbPath = resolve(process.cwd(), "data", "timeless.db");
  }

  return _resolvedDbPath;
}

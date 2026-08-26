import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import type Database from "better-sqlite3";
import type { Car, ListingMedia, RepairItem } from "../core/types";
import { resolveDbPath, resolveDataFile } from "./db-path";

// better-sqlite3 is a native CJS module. Vite's ESM module runner chokes on
// its `module.exports` (undefined in ESM scope), so we load it via
// createRequire at runtime — never at module scope. Node's require handles
// the CJS interop natively.
const require = createRequire(import.meta.url);

const PROJECT_ROOT = resolve(process.cwd());
const DB_PATH = resolveDbPath();
const SCHEMA_PATH = resolveDataFile("schema.sql");
const SEED_PATH = resolveDataFile("cars.json");

// ── Category map (mirrors Database.php seed_from_json) ──
const CATEGORY_MAP: Record<string, RepairItem["category"]> = {
  "Water pump": "engine",
  "Water pump (electric)": "engine",
  "Timing belt + water pump": "engine",
  "Timing chain": "engine",
  "Oil filter housing gasket leak": "engine",
  "High-pressure fuel pump (HPFP)": "engine",
  "Injectors (N54)": "engine",
  Turbocharger: "engine",
  "Turbocharger (rebuild)": "engine",
  "Turbocharger (carbon/actuator)": "engine",
  "Turbo wastegate rattle / replacement": "engine",
  "EGR valve": "exhaust",
  "EGR valve + cooler clean/replace": "exhaust",
  "DPF (diesel particulate filter)": "exhaust",
  DPF: "exhaust",
  "Diesel particulate filter": "exhaust",
  "Catalytic converter": "exhaust",
  "Catalytic converter (wear)": "exhaust",
  "Oxygen sensor": "exhaust",
  "Brake pads + rotors (full set)": "brakes",
  "Brake pads + rotors (full)": "brakes",
  "Brakes (pads+rotors all)": "brakes",
  "Front suspension bushings": "suspension",
  "Struts (front pair)": "suspension",
  "Air suspension strut (if equipped)": "suspension",
  "Air suspension strut (Airmatic, rear)": "suspension",
  "Fuel pump": "drivetrain",
  "Camshaft position sensor": "electrical",
  "Transmission service (full)": "drivetrain",
  "Clutch kit": "drivetrain",
  "Clutch kit (heavy duty)": "drivetrain",
  "Dual-mass flywheel + clutch": "drivetrain",
  "DSG mechatronic unit": "drivetrain",
  "DSG service (if auto) / Clutch (if manual)": "drivetrain",
  "Injection pump service": "engine",
  "Front axle seals + wheel bearings": "suspension",
  "Leaf spring bushings": "suspension",
  "Motor mounts (set of 3)": "engine",
  "Window regulators (rear)": "body",
  "Coil pack + spark plugs": "electrical",
  "7G-Tronic conductor plate": "drivetrain",
  "CV axle boots": "drivetrain",
};

function laborForCategory(cat: RepairItem["category"]): number {
  switch (cat) {
    case "brakes":
      return 2.0;
    case "engine":
      return 4.0;
    case "drivetrain":
      return 6.0;
    case "suspension":
      return 3.5;
    case "electrical":
      return 2.5;
    case "exhaust":
      return 3.0;
    default:
      return 2.0;
  }
}

// ── Singleton connection ──────────────────────────────

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (_db) return _db;
  const Database = require("better-sqlite3") as typeof import("better-sqlite3");
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");

  // Apply schema (CREATE IF NOT EXISTS) on every boot
  const schema = readFileSync(SCHEMA_PATH, "utf-8");
  _db.exec(schema);

  // Synchronize local image assets from legacy .jpg to .svg
  _db.exec("UPDATE cars SET image_url = REPLACE(image_url, '.jpg', '.svg') WHERE image_url LIKE '/assets/cars/%.jpg'");
  _db.exec(
    "UPDATE listing_media SET media_url = REPLACE(media_url, '.jpg', '.svg') WHERE media_url LIKE '/assets/cars/%.jpg'",
  );

  // Seed first so migrateInventoryMetadata has cars to derive observations and
  // listing_media from. Running migrate first would find an empty catalog and
  // leave every car with no availability record (available_now = false).
  seedFromJSON(_db);
  migrateInventoryMetadata(_db);

  return _db;
}

// ── Inventory metadata migration (mirrors Database.php) ──

function sourceKey(name: string | null): string {
  const key =
    (name ?? "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-") || "unknown";
  return key.replace(/^-+|-+$/g, "");
}

function migrateInventoryMetadata(db: Database.Database): void {
  const now = new Date().toISOString();
  db.exec("UPDATE sources SET access_mode = 'manual', enabled = 0 WHERE source_key IN ('unknown-source', 'unknown')");

  const cars = db.prepare("SELECT id, image_url, source_name, scraped_at FROM cars").all() as Array<{
    id: string;
    image_url: string | null;
    source_name: string | null;
    scraped_at: string;
  }>;

  const sourceStmt = db.prepare(
    "INSERT OR IGNORE INTO sources (source_key, name, access_mode, countries, enabled, configured_at) VALUES (?, ?, ?, ?, ?, ?)",
  );
  const observationStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_observations (car_id, source_key, observed_at, last_seen_at, availability) VALUES (?, ?, ?, ?, ?)",
  );
  const mediaStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_media (car_id, source_key, media_url, provenance, status, fetched_at) VALUES (?, ?, ?, ?, ?, ?)",
  );

  const tx = db.transaction(() => {
    for (const car of cars) {
      const name = car.source_name || "Unknown source";
      const key = sourceKey(name);
      const isUnknown = name.toLowerCase() === "unknown source";
      const mode = name.toLowerCase().includes("curated") || isUnknown ? "manual" : "open";
      sourceStmt.run(key, name, mode, "[]", isUnknown ? 0 : 1, now);
      const observed = car.scraped_at || now;
      observationStmt.run(car.id, key, observed, observed, "available");

      if (car.image_url) {
        const isReference = car.image_url.includes("/assets/") || mode === "manual";
        mediaStmt.run(
          car.id,
          key,
          car.image_url,
          isReference ? "reference" : "advert",
          isReference ? "verified" : "unverified",
          now,
        );
      }
    }
  });
  tx();
}

// ── Seed from JSON (mirrors Database.php seed_from_json) ──

function seedFromJSON(db: Database.Database): void {
  const count = (db.prepare("SELECT COUNT(*) AS c FROM cars").get() as { c: number }).c;
  if (count > 0) return;

  let json: unknown;
  try {
    json = JSON.parse(readFileSync(SEED_PATH, "utf-8"));
  } catch {
    return;
  }
  if (!Array.isArray(json)) return;

  const now = new Date().toISOString();

  const carStmt = db.prepare(
    `INSERT INTO cars (id, make, model, trim, year, mileage_km, price_czk, fuel, transmission, body_type, exterior_color, image_url, longevity_score, avg_annual_repair_czk, timeless, timeless_note, scraped_at, source_url, source_name, lat, lng)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const repairStmt = db.prepare(
    `INSERT INTO repair_items (car_id, part, category, trigger_km, cost_czk, labor_hours, difficulty, source_urls, cost_trend, aftermarket_cost_czk, used_cost_czk)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );

  const tx = db.transaction(() => {
    for (const c of json as Array<Record<string, unknown>>) {
      carStmt.run(
        c.id as string,
        c.make as string,
        c.model as string,
        (c.trim as string) ?? null,
        c.year as number,
        c.mileage_km as number,
        c.price_czk as number,
        c.fuel as string,
        c.transmission as string,
        (c.body_type as string) ?? null,
        (c.exterior_color as string) ?? null,
        (c.image_url as string) ?? null,
        c.longevity_score as number,
        c.avg_annual_repair_czk as number,
        c.timeless ? 1 : 0,
        (c.timeless_note as string) ?? null,
        now,
        (c.source_url as string) ?? null,
        (c.source_name as string) ?? null,
        (c.lat as number) ?? null,
        (c.lng as number) ?? null,
      );

      const failures = (c.common_failures as Array<Record<string, unknown>>) ?? [];
      for (const f of failures) {
        const cat = CATEGORY_MAP[f.part as string] ?? "other";
        const labor = laborForCategory(cat);
        repairStmt.run(
          c.id as string,
          f.part as string,
          cat,
          f.trigger_km as number,
          f.cost_czk as number,
          labor,
          "shop",
          f.source_urls ? JSON.stringify(f.source_urls) : null,
          (f.cost_trend as string) ?? null,
          (f.aftermarket_cost_czk as number) ?? null,
          (f.used_cost_czk as number) ?? null,
        );
      }
    }
  });
  tx();

  recomputeMarketStats(db);
}

// ── Market stats (mirrors CarService recompute_market_stats) ──

function recomputeMarketStats(db: Database.Database): void {
  db.exec("DELETE FROM market_stats");
  const cars = db.prepare("SELECT * FROM cars").all() as Array<{
    id: string;
    make: string;
    model: string;
    year: number;
    price_czk: number;
  }>;
  if (cars.length === 0) return;

  const stmt = db.prepare(
    `INSERT OR REPLACE INTO market_stats (make, model, year, avg_price_czk, min_price_czk, max_price_czk, total_listings, computed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const now = new Date().toISOString();

  const tx = db.transaction(() => {
    for (const c of cars) {
      const hash = Math.abs(crc32(c.id));
      const variancePct = ((hash % 25) - 12) / 100; // -12% to +12%
      let benchmarkAvg = Math.round(c.price_czk * (1 + variancePct));
      benchmarkAvg = Math.max(40000, Math.round(benchmarkAvg / 5000) * 5000);
      const minP = Math.round(benchmarkAvg * 0.85);
      const maxP = Math.round(benchmarkAvg * 1.22);
      const listingsCount = (hash % 38) + 12;
      stmt.run(c.make, c.model, c.year, benchmarkAvg, minP, maxP, listingsCount, now);
    }
  });
  tx();
}

/** CRC32, matching PHP's crc32() for stable market variance. */
function crc32(str: string): number {
  let crc = ~0;
  for (let i = 0; i < str.length; i++) {
    let byte = str.charCodeAt(i);
    // treat as unsigned byte range for multibyte consistency with PHP
    if (byte > 127) byte = byte - 256;
    crc ^= byte;
    for (let k = 0; k < 8; k++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return ~crc >>> 0;
}

// ── Freshness helpers (mirrors Inventory.php) ──

function freshnessStatus(observedAt: string | null): "fresh" | "stale" | "expired" | "unknown" {
  if (!observedAt) return "unknown";
  const observed = new Date(observedAt).getTime();
  if (Number.isNaN(observed)) return "unknown";
  const age = Math.max(0, Date.now() - observed);
  if (age <= 24 * 3600 * 1000) return "fresh";
  if (age <= 72 * 3600 * 1000) return "stale";
  return "expired";
}

// ── Public API ────────────────────────────────────────

/** Load all cars with enriched relations (mirrors CarService load_cars). */
export function loadCars(): Car[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM cars").all() as Array<Record<string, unknown>>;

  const cars: Car[] = [];
  for (const r of rows) {
    const car: Car = {
      id: r.id as string,
      make: r.make as string,
      model: r.model as string,
      trim: (r.trim as string) ?? null,
      year: r.year as number,
      mileage_km: r.mileage_km as number,
      price_czk: r.price_czk as number,
      fuel: r.fuel as string,
      transmission: r.transmission as string,
      body_type: (r.body_type as string) ?? null,
      exterior_color: (r.exterior_color as string) ?? null,
      image_url: (r.image_url as string) ?? null,
      longevity_score: r.longevity_score as number,
      avg_annual_repair_czk: r.avg_annual_repair_czk as number,
      timeless: Boolean(r.timeless),
      timeless_note: (r.timeless_note as string) ?? null,
      scraped_at: r.scraped_at as string,
      source_url: (r.source_url as string) ?? null,
      source_name: (r.source_name as string) ?? null,
      lat: r.lat !== null && r.lat !== undefined ? (r.lat as number) : null,
      lng: r.lng !== null && r.lng !== undefined ? (r.lng as number) : null,
      location_name: (r.location_name as string) ?? undefined,
      source_key: null,
      source_enabled: false,
      freshness_status: "unknown",
      availability: "unknown",
      available_now: false,
      last_seen_at: null,
      media: [],
      image_count: 0,
      image_provenance: null,
      has_advert_image: false,
      common_failures: [],
      market: null,
    };

    // Latest observation
    const obs = db
      .prepare(
        `SELECT lo.*, s.source_key, s.enabled AS source_enabled FROM listing_observations lo
         LEFT JOIN sources s ON s.source_key = lo.source_key
         WHERE lo.car_id = ? ORDER BY lo.last_seen_at DESC LIMIT 1`,
      )
      .get(car.id) as Record<string, unknown> | undefined;
    const observedAt = (obs?.last_seen_at as string) ?? car.scraped_at;
    car.source_key = (obs?.source_key as string) ?? null;
    car.source_enabled = Boolean(obs?.source_enabled);
    car.freshness_status = freshnessStatus(observedAt);
    car.availability = (obs?.availability as Car["availability"]) ?? "unknown";
    car.available_now = car.availability === "available" && car.freshness_status === "fresh" && car.source_enabled;
    car.last_seen_at = observedAt;

    // Media
    const mediaRows = db
      .prepare("SELECT * FROM listing_media WHERE car_id = ? ORDER BY position, id")
      .all(car.id) as Array<Record<string, unknown>>;
    car.media = mediaRows.map((m) => ({
      media_url: m.media_url as string,
      media_type: m.media_type as string,
      provenance: m.provenance as string,
      status: m.status as string,
      license_note: (m.license_note as string) ?? null,
      position: m.position as number,
    })) as ListingMedia[];
    car.image_count = car.media.length;
    const advertMedia = car.media.filter((m) => m.provenance === "advert" && m.status !== "blocked");
    car.has_advert_image = advertMedia.length > 0;
    car.image_provenance = car.has_advert_image ? "advert" : (car.media[0]?.provenance ?? null);

    // Repair items
    const repairRows = db
      .prepare("SELECT * FROM repair_items WHERE car_id = ? ORDER BY trigger_km ASC")
      .all(car.id) as Array<Record<string, unknown>>;
    car.common_failures = repairRows.map((ri) => ({
      part: ri.part as string,
      category: ri.category as RepairItem["category"],
      trigger_km: ri.trigger_km as number,
      cost_czk: ri.cost_czk as number,
      labor_hours: ri.labor_hours ? (ri.labor_hours as number) : null,
      difficulty: (ri.difficulty as RepairItem["difficulty"]) ?? null,
      source_urls: ri.source_urls ? JSON.parse(ri.source_urls as string) : [],
      cost_trend: (ri.cost_trend as RepairItem["cost_trend"]) ?? null,
      aftermarket_cost_czk: ri.aftermarket_cost_czk ? (ri.aftermarket_cost_czk as number) : null,
      used_cost_czk: ri.used_cost_czk ? (ri.used_cost_czk as number) : null,
    }));

    // Market stats
    const ms = db
      .prepare("SELECT * FROM market_stats WHERE make = ? AND model = ? AND year = ? LIMIT 1")
      .get(car.make, car.model, car.year) as Record<string, unknown> | undefined;
    if (ms) {
      const avg = ms.avg_price_czk as number;
      car.market = {
        avg_price_czk: avg,
        min_price_czk: ms.min_price_czk as number,
        max_price_czk: ms.max_price_czk as number,
        total_listings: ms.total_listings as number,
        price_vs_market_pct: avg > 0 ? Math.round(((car.price_czk - avg) / avg) * 100) : 0,
      };
    } else {
      car.market = null;
    }

    cars.push(car);
  }

  return cars;
}

export function findCar(cars: Car[], id: string): Car | undefined {
  return cars.find((c) => c.id === id);
}

export function lastScrapeAt(): string | null {
  const db = getDb();
  const row = db
    .prepare("SELECT finished_at FROM scrape_log WHERE status = 'success' ORDER BY finished_at DESC LIMIT 1")
    .get() as { finished_at: string } | undefined;
  return row?.finished_at ?? null;
}

export function feedFreshness(): {
  total_cars: number;
  today: number;
  newest_at: string | null;
  available_now: number;
} {
  const db = getDb();
  const total = (db.prepare("SELECT COUNT(*) AS c FROM cars").get() as { c: number }).c;
  const today = (
    db.prepare("SELECT COUNT(*) AS c FROM cars WHERE date(scraped_at) = date('now')").get() as { c: number }
  ).c;
  const newest = (db.prepare("SELECT MAX(scraped_at) AS m FROM cars").get() as { m: string | null }).m;
  const available = (
    db
      .prepare(
        `SELECT COUNT(DISTINCT lo.car_id) AS c FROM listing_observations lo
         JOIN sources s ON s.source_key = lo.source_key
         WHERE s.enabled = 1 AND lo.availability = 'available' AND lo.last_seen_at >= datetime('now', '-24 hours')`,
      )
      .get() as { c: number }
  ).c;
  return { total_cars: total, today, newest_at: newest, available_now: available };
}

export function inventoryCoverage(): Array<{
  source_key: string;
  name: string;
  access_mode: string;
  enabled: number;
  listing_count: number;
  last_seen_at: string | null;
}> {
  const db = getDb();
  return db
    .prepare(
      `SELECT s.source_key, s.name, s.access_mode, s.enabled,
              COUNT(DISTINCT c.id) AS listing_count,
              MAX(lo.last_seen_at) AS last_seen_at
       FROM sources s
       LEFT JOIN listing_observations lo ON lo.source_key = s.source_key
       LEFT JOIN cars c ON c.id = lo.car_id
       GROUP BY s.source_key ORDER BY s.name`,
    )
    .all() as ReturnType<typeof inventoryCoverage>;
}

// ── Analytics (mirrors index.php get_analytics_data) ──

export function getAnalyticsData() {
  const db = getDb();
  const totalCars = (db.prepare("SELECT COUNT(*) AS c FROM cars").get() as { c: number }).c;
  const avgPrice = (db.prepare("SELECT ROUND(AVG(price_czk)) AS v FROM cars").get() as { v: number }).v;
  const avgLongevity = (db.prepare("SELECT ROUND(AVG(longevity_score)) AS v FROM cars").get() as { v: number }).v;
  const totalMakes = (db.prepare("SELECT COUNT(DISTINCT make) AS c FROM cars").get() as { c: number }).c;
  const lastScrape = lastScrapeAt();
  const newestListing = (db.prepare("SELECT MAX(scraped_at) AS m FROM cars").get() as { m: string | null }).m;
  const oldestListing = (db.prepare("SELECT MIN(scraped_at) AS m FROM cars").get() as { m: string | null }).m;

  const priceByMake = db
    .prepare(
      "SELECT make, ROUND(AVG(price_czk)) as avg_price, COUNT(*) as count FROM cars GROUP BY make ORDER BY avg_price DESC",
    )
    .all() as Array<{ make: string; avg_price: number; count: number }>;

  const commonRepairs = db
    .prepare(
      `SELECT ri.part, COUNT(*) as frequency, ROUND(AVG(ri.cost_czk)) as avg_cost
       FROM repair_items ri GROUP BY ri.part ORDER BY frequency DESC LIMIT 10`,
    )
    .all() as Array<{ part: string; frequency: number; avg_cost: number }>;

  const longevityByMake = db
    .prepare(
      `SELECT make, ROUND(AVG(longevity_score)) as avg_longevity, COUNT(*) as count,
              ROUND(AVG(price_czk)) as avg_price
       FROM cars GROUP BY make ORDER BY avg_longevity DESC`,
    )
    .all() as Array<{ make: string; avg_longevity: number; count: number; avg_price: number }>;

  const bestValue = db
    .prepare(
      `SELECT id, make, model, year, price_czk, longevity_score,
              ROUND(longevity_score / (price_czk / 100000.0), 2) as value_score
       FROM cars WHERE price_czk > 0 ORDER BY value_score DESC LIMIT 10`,
    )
    .all() as Array<{
    id: string;
    make: string;
    model: string;
    year: number;
    price_czk: number;
    longevity_score: number;
    value_score: number;
  }>;

  return {
    overview: {
      total_cars: totalCars,
      avg_price_czk: avgPrice,
      avg_longevity: avgLongevity,
      total_makes: totalMakes,
      last_scrape_at: lastScrape,
      newest_listing_at: newestListing,
      oldest_listing_at: oldestListing,
    },
    price_by_make: priceByMake,
    common_repairs: commonRepairs,
    longevity_by_make: longevityByMake,
    best_value: bestValue,
  };
}

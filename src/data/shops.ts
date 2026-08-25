// Google Places → shops table.
// Server-only: reads GOOGLE_MAPS_API_KEY, calls Places (Nearby Search + Place
// Details), UPSERTs into the shops table. Querying/distance is pure SQLite +
// JS over the local table — the key never touches the client.
//
// Mirrors database.ts: singleton better-sqlite3 connection, schema applied on
// boot, domain types defined up top.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import Database from "better-sqlite3";

const PROJECT_ROOT = resolve(process.cwd());
const DB_PATH = resolve(PROJECT_ROOT, "data", "timeless.db");
const SCHEMA_PATH = resolve(PROJECT_ROOT, "src", "data", "schema.sql");

const PLACES_KEY = process.env.GOOGLE_MAPS_API_KEY;
const NEARBY_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";
const DETAILS_URL = "https://maps.googleapis.com/maps/api/place/details/json";

// ── Types ────────────────────────────────────────────

export type ShopType = "dealer" | "repair" | "parts";

export interface Shop {
  id: string; // place_id
  name: string;
  type: ShopType;
  lat: number;
  lng: number;
  address: string | null;
  phone: string | null;
  website: string | null;
  maps_url: string | null;
  rating: number | null;
  rating_count: number | null;
  open_now: boolean | null;
  hours: string[] | null;
  photo_ref: string | null;
  _distance_km: number;
  refreshed_at: string;
}

interface NearbyResult {
  place_id: string;
  name: string;
  types: string[];
  geometry: { location: { lat: number; lng: number } };
  vicinity: string;
  rating?: number;
  user_ratings_total?: number;
  photos?: Array<{ photo_reference: string }>;
  opening_hours?: { open_now?: boolean };
}

interface PlaceDetails {
  place_id: string;
  name: string;
  types: string[];
  geometry: { location: { lat: number; lng: number } };
  formatted_address?: string;
  formatted_phone_number?: string;
  website?: string;
  url?: string;
  rating?: number;
  user_ratings_total?: number;
  opening_hours?: { open_now?: boolean; weekday_text?: string[] };
  photos?: Array<{ photo_reference: string }>;
}

// ── Singleton connection ──────────────────────────────

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (_db) return _db;
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");
  _db.exec(readFileSync(SCHEMA_PATH, "utf-8"));
  return _db;
}

// ── Helpers ───────────────────────────────────────────

const TYPE_BY_GOOGLE: Record<string, ShopType> = {
  car_dealer: "dealer",
  car_repair: "repair",
};

function classify(types: string[]): ShopType | null {
  for (const t of types) {
    if (TYPE_BY_GOOGLE[t]) return TYPE_BY_GOOGLE[t];
  }
  return null;
}

/** Haversine distance in km. */
export function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function photoUrl(ref: string): string {
  return `https://maps.googleapis.com/maps/api/place/photo?photoreference=${ref}&maxwidth=800&key=${PLACES_KEY}`;
}

// ── Places API calls ──────────────────────────────────

async function nearbySearch(lat: number, lng: number, radius: number, type: ShopType): Promise<NearbyResult[]> {
  if (!PLACES_KEY) throw new Error("GOOGLE_MAPS_API_KEY is not set");

  const keyword = type === "parts" ? "auto parts" : undefined;
  const googleType = type === "parts" ? undefined : type === "dealer" ? "car_dealer" : "car_repair";

  const results: NearbyResult[] = [];
  let pageToken: string | undefined;

  // Nearby Search paginates 20 at a time (max 60 via next_page_token). One loop
  // per page; token needs a moment to become valid, so we await between pages.
  for (let page = 0; page < 3; page++) {
    const params = new URLSearchParams({
      location: `${lat},${lng}`,
      radius: String(radius),
      key: PLACES_KEY,
    });
    if (googleType) params.set("type", googleType);
    if (keyword) params.set("keyword", keyword);
    if (pageToken) params.set("pagetoken", pageToken);

    const res = await fetch(`${NEARBY_URL}?${params}`);
    if (!res.ok) throw new Error(`Places Nearby Search failed: ${res.status}`);
    const data = (await res.json()) as { status: string; results: NearbyResult[]; next_page_token?: string };

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      throw new Error(`Places Nearby Search: ${data.status}`);
    }
    results.push(...(data.results ?? []));

    pageToken = data.next_page_token;
    if (!pageToken) break;
    await new Promise((r) => setTimeout(r, 1500));
  }

  return results;
}

async function placeDetails(placeId: string): Promise<PlaceDetails> {
  if (!PLACES_KEY) throw new Error("GOOGLE_MAPS_API_KEY is not set");

  const params = new URLSearchParams({
    place_id: placeId,
    key: PLACES_KEY,
    fields:
      "place_id,name,types,geometry,formatted_address,formatted_phone_number,website,url,rating,user_ratings_total,opening_hours,photos",
  });
  const res = await fetch(`${DETAILS_URL}?${params}`);
  if (!res.ok) throw new Error(`Places Details failed: ${res.status}`);
  const data = (await res.json()) as { status: string; result: PlaceDetails };
  if (data.status !== "OK") throw new Error(`Places Details: ${data.status}`);
  return data.result;
}

// ── Seed from Places ──────────────────────────────────

/**
 * Pull shops from Google Places near a point and UPSERT them into the table.
 * Returns how many were written. This is the "spend API calls" entry point —
 * call it deliberately (seed endpoint / script), not per page load.
 */
export async function seedShops(params: {
  lat: number;
  lng: number;
  radius: number; // meters
  type: ShopType;
}): Promise<{ seeded: number; errors: number }> {
  const nearby = await nearbySearch(params.lat, params.lng, params.radius, params.type);

  const db = getDb();
  const now = new Date().toISOString();

  // better-sqlite3 transactions must be synchronous, so resolve all async Place
  // Details fetches first, collect the rows, then insert them in one sync tx.
  const rows: Array<Record<string, unknown>> = [];
  let errors = 0;

  for (const n of nearby) {
    // Parts stores have no Google type — keyword search returns them, so we
    // trust the requested type. Otherwise classify from the result's types.
    const type = params.type === "parts" ? "parts" : classify(n.types);
    if (!type) continue; // skip results that don't match a known type

    // Throttle + retry the detail fetch. A bare burst of one Details call per
    // result trips Google's rate limit (INVALID_REQUEST), which silently drops
    // photos/hours/rating. A modest delay with backoff keeps us under it.
    let d: PlaceDetails | null = null;
    for (let attempt = 0; attempt < 3 && !d; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 600 * attempt));
      try {
        d = await placeDetails(n.place_id);
      } catch {
        // retries exhausted below
      }
    }
    // Base spacing between results so the opening burst isn't a wall of calls.
    await new Promise((r) => setTimeout(r, 120));

    const loc = d?.geometry?.location ?? n.geometry.location;
    const photoRef = d?.photos?.[0]?.photo_reference ?? n.photos?.[0]?.photo_reference ?? null;
    const hours = d?.opening_hours?.weekday_text ?? null;
    const openNow = d?.opening_hours?.open_now ?? n.opening_hours?.open_now ?? null;

    rows.push({
      id: n.place_id,
      name: d?.name ?? n.name,
      type,
      lat: loc.lat,
      lng: loc.lng,
      address: d?.formatted_address ?? n.vicinity ?? null,
      phone: d?.formatted_phone_number ?? null,
      website: d?.website ?? null,
      maps_url: d?.url ?? null,
      rating: d?.rating ?? n.rating ?? null,
      rating_count: d?.user_ratings_total ?? n.user_ratings_total ?? null,
      open_now: openNow === null ? null : openNow ? 1 : 0,
      hours_json: hours ? JSON.stringify(hours) : null,
      photo_ref: photoRef,
      refreshed_at: now,
    });
  }

  const insert = db.prepare(`
    INSERT INTO shops (id, name, type, lat, lng, address, phone, website, maps_url, rating, rating_count, open_now, hours_json, photo_ref, refreshed_at)
    VALUES (@id, @name, @type, @lat, @lng, @address, @phone, @website, @maps_url, @rating, @rating_count, @open_now, @hours_json, @photo_ref, @refreshed_at)
    ON CONFLICT(id) DO UPDATE SET
      name=excluded.name, type=excluded.type, lat=excluded.lat, lng=excluded.lng,
      address=excluded.address, phone=excluded.phone, website=excluded.website,
      maps_url=excluded.maps_url, rating=excluded.rating, rating_count=excluded.rating_count,
      open_now=excluded.open_now, hours_json=excluded.hours_json, photo_ref=excluded.photo_ref,
      refreshed_at=excluded.refreshed_at
  `);

  const tx = db.transaction(() => {
    for (const row of rows) {
      try {
        insert.run(row);
      } catch {
        errors++;
      }
    }
  });
  tx();

  return { seeded: rows.length, errors };
}

// ── Query local table ─────────────────────────────────

export interface ShopQuery {
  lat?: number;
  lng?: number;
  radius_km?: number;
  type?: ShopType;
  min_rating?: number;
  open_now?: boolean;
  limit?: number;
}

/** Query shops from the local table, optionally by distance from a point. */
export function loadShops(query: ShopQuery = {}): Shop[] {
  const db = getDb();
  const where: string[] = [];
  const args: Record<string, unknown> = {};

  if (query.type) {
    where.push("type = @type");
    args.type = query.type;
  }
  if (query.min_rating != null) {
    where.push("rating >= @min_rating");
    args.min_rating = query.min_rating;
  }
  if (query.open_now) {
    where.push("open_now = 1");
  }

  const rows = db
    .prepare(`SELECT * FROM shops ${where.length ? `WHERE ${where.join(" AND ")}` : ""}`)
    .all(args) as Array<Record<string, unknown>>;

  const shops: Shop[] = rows.map((r) => {
    const lat = r.lat as number;
    const lng = r.lng as number;
    return {
      id: r.id as string,
      name: r.name as string,
      type: r.type as ShopType,
      lat,
      lng,
      address: (r.address as string) ?? null,
      phone: (r.phone as string) ?? null,
      website: (r.website as string) ?? null,
      maps_url: (r.maps_url as string) ?? null,
      rating: r.rating !== null && r.rating !== undefined ? (r.rating as number) : null,
      rating_count: r.rating_count !== null && r.rating_count !== undefined ? (r.rating_count as number) : null,
      open_now: r.open_now === null || r.open_now === undefined ? null : r.open_now === 1,
      hours: r.hours_json ? JSON.parse(r.hours_json as string) : null,
      photo_ref: (r.photo_ref as string) ?? null,
      _distance_km: query.lat != null && query.lng != null ? haversine(query.lat, query.lng, lat, lng) : Infinity,
      refreshed_at: r.refreshed_at as string,
    };
  });

  if (query.lat != null && query.lng != null) {
    // Sort by proximity so the limit always picks the nearest shops.
    shops.sort((a, b) => a._distance_km - b._distance_km);
    const radius = query.radius_km;
    if (radius != null) {
      shops = shops.filter((s) => s._distance_km <= radius);
    }
  }

  return shops.slice(0, query.limit ?? 100);
}

export function shopCoverage(): { total: number; by_type: Record<string, number> } {
  const db = getDb();
  const rows = db.prepare("SELECT type, COUNT(*) AS c FROM shops GROUP BY type").all() as Array<{
    type: string;
    c: number;
  }>;
  const by_type: Record<string, number> = {};
  let total = 0;
  for (const r of rows) {
    by_type[r.type] = r.c;
    total += r.c;
  }
  return { total, by_type };
}

/** Public photo URL for a stored photo_ref (server-side only — keeps the key off the client). */
export function shopPhotoUrl(ref: string): string {
  return photoUrl(ref);
}

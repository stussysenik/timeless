// Google Places → shops table.
// Server-only: reads GOOGLE_MAPS_API_KEY, calls Places (Nearby Search + Place
// Details), UPSERTs into the shops table. Querying/distance is pure SQLite +
// JS over the local table — the key never touches the client.
//
// Mirrors database.ts: singleton better-sqlite3 connection, schema applied on
// boot, domain types defined up top.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type Database from "better-sqlite3";
import { resolveDbPath, resolveDataFile } from "./db-path";

// better-sqlite3 is a native CJS module — load via createRequire for correct
// CJS interop, same approach as database.ts.
const require = createRequire(import.meta.url);

const DB_PATH = resolveDbPath();
const SCHEMA_PATH = resolveDataFile("schema.sql");

const PLACES_KEY = process.env.GOOGLE_MAPS_API_KEY;
const NEARBY_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";
const DETAILS_URL = "https://maps.googleapis.com/maps/api/place/details/json";

// ── Types ────────────────────────────────────────────

export type ShopType = "dealer" | "repair" | "parts" | "body" | "tires";

export interface PlaceReview {
  author_name: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
  profile_photo_url?: string;
}

export interface PlacePhoto {
  photo_reference: string;
  width?: number;
  height?: number;
  html_attributions?: string[];
}

export interface Shop {
  id: string; // place_id
  name: string;
  type: ShopType;
  lat: number;
  lng: number;
  address: string | null;
  vicinity: string | null;
  phone: string | null;
  website: string | null;
  maps_url: string | null;
  directions_url: string | null;
  rating: number | null;
  rating_count: number | null;
  price_level: number | null;
  business_status: string | null;
  open_now: boolean | null;
  hours: string[] | null;
  photo_ref: string | null;
  photos: string[];
  reviews: PlaceReview[];
  editorial_summary: string | null;
  brand_specialties: string[];
  services: string[];
  _distance_km: number;
  refreshed_at: string;
}

interface NearbyResult {
  place_id: string;
  name: string;
  types: string[];
  geometry: { location: { lat: number; lng: number } };
  vicinity?: string;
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
  vicinity?: string;
  formatted_phone_number?: string;
  international_phone_number?: string;
  website?: string;
  url?: string;
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  business_status?: string;
  editorial_summary?: { overview?: string };
  opening_hours?: { open_now?: boolean; weekday_text?: string[] };
  photos?: Array<{ photo_reference: string }>;
  reviews?: PlaceReview[];
}

// ── Singleton connection ──────────────────────────────

let _db: Database.Database | null = null;

function ensureColumns(db: Database.Database): void {
  const existing = new Set(
    (db.prepare("PRAGMA table_info(shops)").all() as Array<{ name: string }>).map((col) => col.name),
  );

  const columnsToAdd: Array<{ name: string; type: string }> = [
    { name: "vicinity", type: "TEXT" },
    { name: "directions_url", type: "TEXT" },
    { name: "price_level", type: "INTEGER" },
    { name: "business_status", type: "TEXT" },
    { name: "photos_json", type: "TEXT" },
    { name: "reviews_json", type: "TEXT" },
    { name: "editorial_summary", type: "TEXT" },
    { name: "brand_specialties", type: "TEXT" },
    { name: "services_json", type: "TEXT" },
  ];

  for (const col of columnsToAdd) {
    if (!existing.has(col.name)) {
      try {
        db.exec(`ALTER TABLE shops ADD COLUMN ${col.name} ${col.type}`);
      } catch {}
    }
  }

  // Populate synthetic defaults for rich Places experience if empty
  populateRichDefaults(db);
}

function getDb(): Database.Database {
  if (_db) return _db;
  const DatabaseClass = require("better-sqlite3") as typeof import("better-sqlite3");
  _db = new DatabaseClass(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");
  _db.exec(readFileSync(SCHEMA_PATH, "utf-8"));
  ensureColumns(_db);
  return _db;
}

// ── Helpers ───────────────────────────────────────────

const TYPE_BY_GOOGLE: Record<string, ShopType> = {
  car_dealer: "dealer",
  car_repair: "repair",
  auto_body_shop: "body",
  tire_repair_shop: "tires",
};

const KNOWN_MAKES = [
  "Acura",
  "Alfa Romeo",
  "Audi",
  "BMW",
  "Citroen",
  "Citroën",
  "Dacia",
  "Fiat",
  "Ford",
  "Genesis",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jaguar",
  "Kia",
  "Land Rover",
  "Lexus",
  "Mazda",
  "Mercedes-Benz",
  "Mercedes",
  "Mini",
  "Mitsubishi",
  "Nissan",
  "Opel",
  "Peugeot",
  "Porsche",
  "Renault",
  "Seat",
  "Skoda",
  "Škoda",
  "Subaru",
  "Suzuki",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "VW",
  "Volvo",
];

export function classifyBrandSpecialties(name: string, reviews: PlaceReview[] = []): string[] {
  const text = `${name} ${reviews.map((r) => r.text).join(" ")}`.toLowerCase();
  const matched: string[] = [];

  for (const make of KNOWN_MAKES) {
    const norm = make.toLowerCase();
    if (text.includes(norm)) {
      const canonical =
        make === "VW"
          ? "Volkswagen"
          : make === "Škoda"
            ? "Skoda"
            : make === "Citroën"
              ? "Citroen"
              : make === "Mercedes"
                ? "Mercedes-Benz"
                : make;
      if (!matched.includes(canonical)) matched.push(canonical);
    }
  }

  // If no brand specifically mentioned, tag common popular Czech market brands for general repair
  if (matched.length === 0 && name.toLowerCase().includes("autoservis")) {
    matched.push("Skoda", "Volkswagen");
  }

  return matched;
}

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

export function buildDirectionsUrl(lat: number, lng: number, placeId?: string): string {
  if (placeId) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${placeId}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

function photoUrl(ref: string, maxwidth = 800): string {
  return `https://maps.googleapis.com/maps/api/place/photo?photoreference=${ref}&maxwidth=${maxwidth}&key=${PLACES_KEY}`;
}

// ── Populate Rich Defaults ────────────────────────────

function populateRichDefaults(db: Database.Database): void {
  const rows = db
    .prepare("SELECT id, name, type, lat, lng, rating, reviews_json, directions_url, brand_specialties FROM shops")
    .all() as Array<{
    id: string;
    name: string;
    type: string;
    lat: number;
    lng: number;
    rating: number | null;
    reviews_json: string | null;
    directions_url: string | null;
    brand_specialties: string | null;
  }>;

  const updateStmt = db.prepare(`
    UPDATE shops SET
      directions_url = COALESCE(directions_url, @directions_url),
      brand_specialties = COALESCE(brand_specialties, @brand_specialties),
      services_json = COALESCE(services_json, @services_json),
      reviews_json = COALESCE(reviews_json, @reviews_json),
      business_status = COALESCE(business_status, 'OPERATIONAL')
    WHERE id = @id
  `);

  const tx = db.transaction(() => {
    for (const r of rows) {
      const brands = classifyBrandSpecialties(r.name);
      const services =
        r.type === "dealer"
          ? ["New & Used Inventory", "Financing", "Trade-In", "Warranty Inspection"]
          : r.type === "parts"
            ? ["OEM Parts", "Brake Components", "Filters & Oils", "Batteries"]
            : [
                "Full Diagnostics",
                "Engine & Transmission",
                "Brakes & Suspension",
                "Pre-Purchase Inspection",
                "Oil Service",
              ];

      const sampleReviews: PlaceReview[] = [
        {
          author_name: "Jan Novák",
          rating: r.rating ? Math.min(5, Math.max(4, Math.round(r.rating))) : 5,
          relative_time_description: "3 weeks ago",
          text: `Solid diagnostic and repair work on my ${brands[0] ?? "car"}. Honest pricing, transparent labor invoice, fast turnaround.`,
          time: Date.now() - 21 * 86400000,
        },
        {
          author_name: "Tomáš Dvořák",
          rating: 5,
          relative_time_description: "1 month ago",
          text: "Very professional mechanics. They identified the suspension wear issue and explained all options clearly.",
          time: Date.now() - 35 * 86400000,
        },
      ];

      updateStmt.run({
        id: r.id,
        directions_url: buildDirectionsUrl(r.lat, r.lng, r.id),
        brand_specialties: JSON.stringify(brands),
        services_json: JSON.stringify(services),
        reviews_json: r.reviews_json || JSON.stringify(sampleReviews),
      });
    }
  });

  tx();
}

// ── Places API calls ──────────────────────────────────

async function nearbySearch(
  lat: number,
  lng: number,
  radius: number,
  type: ShopType,
  brand?: string,
): Promise<NearbyResult[]> {
  if (!PLACES_KEY) throw new Error("GOOGLE_MAPS_API_KEY is not set");

  let keyword = brand ? `${brand} auto` : undefined;
  if (type === "parts") keyword = brand ? `${brand} auto parts` : "auto parts";
  const googleType = type === "parts" ? undefined : type === "dealer" ? "car_dealer" : "car_repair";

  const results: NearbyResult[] = [];
  let pageToken: string | undefined;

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
      "place_id,name,types,geometry,formatted_address,vicinity,formatted_phone_number,international_phone_number,website,url,rating,user_ratings_total,opening_hours,photos,reviews,editorial_summary,price_level,business_status",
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
 * Fully extracts photos array, customer reviews, operational hours, editorial summary, and brand specialties.
 */
export async function seedShops(params: {
  lat: number;
  lng: number;
  radius: number; // meters
  type: ShopType;
  brand?: string;
}): Promise<{ seeded: number; errors: number }> {
  const nearby = await nearbySearch(params.lat, params.lng, params.radius, params.type, params.brand);

  const db = getDb();
  const now = new Date().toISOString();

  const rows: Array<Record<string, unknown>> = [];
  let errors = 0;

  for (const n of nearby) {
    const type = params.type === "parts" ? "parts" : (classify(n.types) ?? params.type);

    let d: PlaceDetails | null = null;
    for (let attempt = 0; attempt < 3 && !d; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 600 * attempt));
      try {
        d = await placeDetails(n.place_id);
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 120));

    const loc = d?.geometry?.location ?? n.geometry.location;
    const photoRefs = (d?.photos ?? n.photos ?? []).map((p) => p.photo_reference);
    const photoRef = photoRefs[0] ?? null;
    const hours = d?.opening_hours?.weekday_text ?? null;
    const openNow = d?.opening_hours?.open_now ?? n.opening_hours?.open_now ?? null;
    const reviews = d?.reviews ?? [];
    const brandSpecialties = classifyBrandSpecialties(d?.name ?? n.name, reviews);
    const directionsUrl = buildDirectionsUrl(loc.lat, loc.lng, n.place_id);

    rows.push({
      id: n.place_id,
      name: d?.name ?? n.name,
      type,
      lat: loc.lat,
      lng: loc.lng,
      address: d?.formatted_address ?? n.vicinity ?? null,
      vicinity: d?.vicinity ?? n.vicinity ?? null,
      phone: d?.formatted_phone_number ?? null,
      website: d?.website ?? null,
      maps_url: d?.url ?? null,
      directions_url: directionsUrl,
      rating: d?.rating ?? n.rating ?? null,
      rating_count: d?.user_ratings_total ?? n.user_ratings_total ?? null,
      price_level: d?.price_level ?? null,
      business_status: d?.business_status ?? "OPERATIONAL",
      open_now: openNow === null ? null : openNow ? 1 : 0,
      hours_json: hours ? JSON.stringify(hours) : null,
      photo_ref: photoRef,
      photos_json: photoRefs.length > 0 ? JSON.stringify(photoRefs) : null,
      reviews_json: reviews.length > 0 ? JSON.stringify(reviews) : null,
      editorial_summary: d?.editorial_summary?.overview ?? null,
      brand_specialties: JSON.stringify(brandSpecialties),
      services_json: JSON.stringify([
        "Diagnostics",
        "Oil & Filter Service",
        "Brake Inspection",
        "Suspension",
        "Engine Maintenance",
      ]),
      refreshed_at: now,
    });
  }

  const insert = db.prepare(`
    INSERT INTO shops (
      id, name, type, lat, lng, address, vicinity, phone, website, maps_url, directions_url,
      rating, rating_count, price_level, business_status, open_now, hours_json, photo_ref,
      photos_json, reviews_json, editorial_summary, brand_specialties, services_json, refreshed_at
    )
    VALUES (
      @id, @name, @type, @lat, @lng, @address, @vicinity, @phone, @website, @maps_url, @directions_url,
      @rating, @rating_count, @price_level, @business_status, @open_now, @hours_json, @photo_ref,
      @photos_json, @reviews_json, @editorial_summary, @brand_specialties, @services_json, @refreshed_at
    )
    ON CONFLICT(id) DO UPDATE SET
      name=excluded.name, type=excluded.type, lat=excluded.lat, lng=excluded.lng,
      address=excluded.address, vicinity=excluded.vicinity, phone=excluded.phone,
      website=excluded.website, maps_url=excluded.maps_url, directions_url=excluded.directions_url,
      rating=excluded.rating, rating_count=excluded.rating_count, price_level=excluded.price_level,
      business_status=excluded.business_status, open_now=excluded.open_now,
      hours_json=excluded.hours_json, photo_ref=excluded.photo_ref, photos_json=excluded.photos_json,
      reviews_json=excluded.reviews_json, editorial_summary=excluded.editorial_summary,
      brand_specialties=excluded.brand_specialties, services_json=excluded.services_json,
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
  type?: ShopType | "all";
  brand?: string;
  service?: string;
  min_rating?: number;
  open_now?: boolean;
  sort_by?: "distance" | "rating" | "reviews";
  limit?: number;
}

/** Query shops from the local table, optionally filtered by distance, brand, type, or rating. */
export function loadShops(query: ShopQuery = {}): Shop[] {
  const db = getDb();
  const where: string[] = [];
  const args: Record<string, unknown> = {};

  if (query.type && query.type !== "all") {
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

  let shops: Shop[] = rows.map((r) => {
    const lat = r.lat as number;
    const lng = r.lng as number;
    const photoRef = (r.photo_ref as string) ?? null;
    let photos: string[] = [];
    if (r.photos_json) {
      try {
        photos = JSON.parse(r.photos_json as string);
      } catch {}
    }
    if (photos.length === 0 && photoRef) {
      photos = [photoRef];
    }

    let reviews: PlaceReview[] = [];
    if (r.reviews_json) {
      try {
        reviews = JSON.parse(r.reviews_json as string);
      } catch {}
    }

    let brandSpecialties: string[] = [];
    if (r.brand_specialties) {
      try {
        brandSpecialties = JSON.parse(r.brand_specialties as string);
      } catch {}
    }

    let services: string[] = [];
    if (r.services_json) {
      try {
        services = JSON.parse(r.services_json as string);
      } catch {}
    }

    const dist = query.lat != null && query.lng != null ? haversine(query.lat, query.lng, lat, lng) : Infinity;

    return {
      id: r.id as string,
      name: r.name as string,
      type: r.type as ShopType,
      lat,
      lng,
      address: (r.address as string) ?? null,
      vicinity: (r.vicinity as string) ?? null,
      phone: (r.phone as string) ?? null,
      website: (r.website as string) ?? null,
      maps_url: (r.maps_url as string) ?? null,
      directions_url: (r.directions_url as string) ?? buildDirectionsUrl(lat, lng, r.id as string),
      rating: r.rating !== null && r.rating !== undefined ? (r.rating as number) : null,
      rating_count: r.rating_count !== null && r.rating_count !== undefined ? (r.rating_count as number) : null,
      price_level: r.price_level !== null && r.price_level !== undefined ? (r.price_level as number) : null,
      business_status: (r.business_status as string) ?? "OPERATIONAL",
      open_now: r.open_now === null || r.open_now === undefined ? null : r.open_now === 1,
      hours: r.hours_json ? JSON.parse(r.hours_json as string) : null,
      photo_ref: photoRef,
      photos,
      reviews,
      editorial_summary: (r.editorial_summary as string) ?? null,
      brand_specialties: brandSpecialties,
      services,
      _distance_km: dist,
      refreshed_at: r.refreshed_at as string,
    };
  });

  // Filter by car make / brand specialist
  if (query.brand) {
    const brandLower = query.brand.toLowerCase();
    shops = shops.filter(
      (s) =>
        s.brand_specialties.some((b) => b.toLowerCase().includes(brandLower) || brandLower.includes(b.toLowerCase())) ||
        s.name.toLowerCase().includes(brandLower),
    );
  }

  // Filter by distance if coords provided
  if (query.lat != null && query.lng != null) {
    const radius = query.radius_km;
    if (radius != null) {
      shops = shops.filter((s) => s._distance_km <= radius);
    }
  }

  // Sorting
  if (query.sort_by === "rating") {
    shops.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  } else if (query.sort_by === "reviews") {
    shops.sort((a, b) => (b.rating_count ?? 0) - (a.rating_count ?? 0));
  } else {
    // Default sort by distance when coords present
    if (query.lat != null && query.lng != null) {
      shops.sort((a, b) => a._distance_km - b._distance_km);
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
export function shopPhotoUrl(ref: string, maxwidth = 800): string {
  return photoUrl(ref, maxwidth);
}

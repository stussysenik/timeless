// ── Domain types ──────────────────────────────────────
// Mirror the PHP $car array shape produced by load_cars() (CarService.php)
// and the schema in data/schema.sql. The deterministic core is pure
// functions over these immutable structures.

export type Fuel = string;
export type Transmission = string;
export type BodyType = string;
export type RepairCategory =
  | "engine"
  | "brakes"
  | "suspension"
  | "electrical"
  | "drivetrain"
  | "exhaust"
  | "body"
  | "other";

export type Difficulty = "DIY" | "shop";
export type CostTrend = "rising" | "stable" | "falling";

export interface RepairItem {
  part: string;
  category: RepairCategory;
  trigger_km: number;
  cost_czk: number;
  labor_hours: number | null;
  difficulty: Difficulty | null;
  source_urls: string[];
  cost_trend: CostTrend | null;
  aftermarket_cost_czk: number | null;
  used_cost_czk: number | null;
}

export interface MarketStat {
  avg_price_czk: number;
  min_price_czk: number;
  max_price_czk: number;
  total_listings: number;
  price_vs_market_pct: number;
}

export interface ListingMedia {
  media_url: string;
  media_type: string;
  provenance: string;
  status: string;
  license_note: string | null;
  position: number;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  trim: string | null;
  year: number;
  mileage_km: number;
  price_czk: number;
  fuel: Fuel;
  transmission: Transmission;
  body_type: BodyType | null;
  exterior_color: string | null;
  image_url: string | null;
  longevity_score: number;
  avg_annual_repair_czk: number;
  timeless: boolean;
  timeless_note: string | null;
  scraped_at: string;
  source_url: string | null;
  source_name: string | null;
  lat: number | null;
  lng: number | null;
  location_name?: string;
  // Enriched at load time:
  source_key: string | null;
  source_enabled: boolean;
  freshness_status: "fresh" | "stale" | "expired" | "unknown";
  availability: "available" | "unavailable" | "unknown";
  available_now: boolean;
  last_seen_at: string | null;
  media: ListingMedia[];
  image_count: number;
  image_provenance: string | null;
  has_advert_image: boolean;
  common_failures: RepairItem[];
  market: MarketStat | null;
  // Transient computed fields (not serialized):
  _distance_km?: number;
  _value_score?: number;
}

// ── Atomic / powertrain derivation ────────────────────

export interface AtomicProperties {
  engine: string;
  timing: string;
  is_chain: boolean;
  induction: string;
  is_na: boolean;
  is_turbo: boolean;
  is_hybrid: boolean;
  is_fewest_parts: boolean;
  simplicity_score: number;
  drivetrain: string;
  transmission: string;
  diy_score: number;
}

// ── Deal rating ───────────────────────────────────────

export interface DealRating {
  type: string;
  label: string;
  badge_class: string;
  summary: string;
}

// ── Cost projection ───────────────────────────────────

export interface ProjectionItem {
  part: string;
  category: RepairCategory | "other";
  trigger_km: number;
  cost_czk: number;
  labor_hours: number | null;
  difficulty: string | null;
  source_urls: string[];
  cost_trend: CostTrend | null;
  aftermarket_cost_czk: number | null;
  used_cost_czk: number | null;
  in_years: number;
  year: number;
}

export interface ProjectionYear {
  year: number;
  items: ProjectionItem[];
  year_total_czk: number;
}

export interface CostProjection {
  annual_km: number;
  target_km: number;
  current_km: number;
  km_remaining: number;
  years_to_target: number;
  total_remaining_czk: number;
  schedule: ProjectionItem[];
  by_year: ProjectionYear[];
}

// ── Similarity ────────────────────────────────────────

export interface SimilarBreakdown {
  cost_diff: number;
  longevity: number;
  transmission: number;
  fuel: number;
  timing_chain: number;
  price_tier: number;
}

export interface SimilarCar {
  car: Car;
  score: number;
  match_pct: number;
  price_diff: number;
  longevity_diff: number;
  breakdown: SimilarBreakdown;
}

// ── Facets ────────────────────────────────────────────

export interface CarFacets {
  makes: string[];
  transmissions: string[];
  fuels: string[];
  body_types: string[];
  max_price: number;
  min_longevity: number;
  max_longevity: number;
}

// ── Filter params ─────────────────────────────────────

export interface FilterParams {
  min_longevity?: number;
  max_price?: number;
  max_mileage?: number;
  max_tco?: number;
  make?: string;
  transmission?: string;
  fuel?: string;
  body_type?: string;
  timeless?: boolean;
  preset?: string;
  q?: string;
  lat?: number;
  lng?: number;
  max_dist_km?: number;
  saved_ids?: string[];
}

// ── Analytics ─────────────────────────────────────────

export interface AnalyticsOverview {
  total_cars: number;
  avg_price_czk: number;
  avg_longevity: number;
  total_makes: number;
  last_scrape_at: string | null;
  newest_listing_at: string | null;
  oldest_listing_at: string | null;
}

export interface PriceByMake {
  make: string;
  avg_price: number;
  count: number;
}

export interface CommonRepair {
  part: string;
  frequency: number;
  avg_cost: number;
}

export interface LongevityByMake {
  make: string;
  avg_longevity: number;
  count: number;
  avg_price: number;
}

export interface BestValue {
  id: string;
  make: string;
  model: string;
  year: number;
  price_czk: number;
  longevity_score: number;
  value_score: number;
}

export interface AnalyticsData {
  overview: AnalyticsOverview;
  price_by_make: PriceByMake[];
  common_repairs: CommonRepair[];
  longevity_by_make: LongevityByMake[];
  best_value: BestValue[];
}

// ── Google Places / Shop types ────────────────────────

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
  hours: string[];
  photo_ref: string | null;
  photo_urls?: string[];
  photos?: PlacePhoto[];
  reviews?: PlaceReview[];
  editorial_summary?: string | null;
  brand_specialties?: string[];
  services?: string[];
  refreshed_at: string;
  _distance_km: number;
}

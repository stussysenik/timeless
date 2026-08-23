import type { Car, FilterParams, CarFacets } from "./types";
import { getAtomicProperties } from "./atomic";

/**
 * Haversine distance in km between two lat/lng points.
 */
export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Filter cars. Supports search, presets, saved shortlists, and atomic mechanical
 * criteria. Port of PHP filter_cars(). Pure: returns a new array.
 */
export function filterCars(cars: Car[], f: FilterParams): Car[] {
  const minLongevity = f.min_longevity ?? 0;
  const maxPrice = f.max_price ?? Number.MAX_SAFE_INTEGER;
  const maxMileage = f.max_mileage ?? Number.MAX_SAFE_INTEGER;
  const maxTco = f.max_tco ?? Number.MAX_SAFE_INTEGER;
  const makes = f.make ? f.make.split(",").map((s) => s.trim()) : [];
  const transmissions = f.transmission ? f.transmission.split(",").map((s) => s.trim()) : [];
  const fuels = f.fuel ? f.fuel.split(",").map((s) => s.trim()) : [];
  const bodyTypes = f.body_type ? f.body_type.split(",").map((s) => s.trim()) : [];
  const timelessOnly = f.timeless === true;
  const preset = f.preset ?? "";
  const query = (f.q ?? "").toLowerCase().trim();
  const userLat = f.lat ?? null;
  const userLng = f.lng ?? null;
  const maxDistKm = f.max_dist_km ?? null;
  const savedIds = f.saved_ids ?? [];

  // Pre-compute distance for each car
  const enriched = cars.map((c) => {
    if (userLat !== null && userLng !== null && c.lat !== null && c.lng !== null) {
      return { ...c, _distance_km: Math.round(haversineKm(userLat, userLng, c.lat, c.lng) * 10) / 10 };
    }
    return c;
  });

  return enriched.filter((c) => {
    if ((c.longevity_score ?? 0) < minLongevity) return false;
    if ((c.price_czk ?? 0) > maxPrice) return false;
    if ((c.mileage_km ?? 0) > maxMileage) return false;

    const atomic = getAtomicProperties(c);

    if (preset === "saved") {
      if (savedIds.length === 0 || !savedIds.includes(c.id)) return false;
    }

    if (preset === "fewest_parts") {
      if (!atomic.is_fewest_parts) return false;
    } else if (preset === "naturally_aspirated") {
      if (!atomic.is_na) return false;
    } else if (preset === "timing_chain") {
      if (!atomic.is_chain) return false;
    } else if (preset === "snipe") {
      const m = c.market?.price_vs_market_pct ?? 0;
      const s = c.longevity_score ?? 0;
      if (!(m <= -4 && s >= 75)) return false;
    } else if (preset === "bulletproof") {
      if ((c.longevity_score ?? 0) < 88) return false;
    } else if (preset === "frugal") {
      if ((c.avg_annual_repair_czk ?? 0) > 10000) return false;
    } else if (preset === "suv") {
      if ((c.body_type ?? "").toLowerCase() !== "suv") return false;
    } else if (preset === "timeless") {
      if (!c.timeless) return false;
    } else if (preset === "low_mileage") {
      if ((c.mileage_km ?? 0) > 110000) return false;
    }

    if (query !== "") {
      const haystack = (
        c.make +
        " " +
        c.model +
        " " +
        (c.trim ?? "") +
        " " +
        (c.timeless_note ?? "") +
        " " +
        (c.body_type ?? "") +
        " " +
        atomic.engine +
        " " +
        (c.location_name ?? "")
      ).toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (makes.length && !makes.includes(c.make)) return false;
    if (transmissions.length && !transmissions.includes(c.transmission)) return false;
    if (fuels.length && !fuels.includes(c.fuel)) return false;
    if (bodyTypes.length && !bodyTypes.includes(c.body_type ?? "")) return false;
    if (timelessOnly && !c.timeless) return false;
    if (maxDistKm !== null && (c._distance_km ?? Number.MAX_SAFE_INTEGER) > maxDistKm) return false;
    return true;
  });
}

/** Unique dimension values for filter dropdowns — derived from the data. */
export function carFacets(cars: Car[]): CarFacets {
  const pluckUnique = (key: keyof Car) =>
    Array.from(new Set(cars.map((c) => c[key]).filter((v): v is string => typeof v === "string")));

  const makes = Array.from(new Set(cars.map((c) => c.make))).sort();
  const transmissions = Array.from(new Set(cars.map((c) => c.transmission)));
  const fuels = Array.from(new Set(cars.map((c) => c.fuel)));
  const bodyTypes = Array.from(
    new Set(cars.map((c) => c.body_type).filter((b): b is string => !!b)),
  );

  return {
    makes,
    transmissions,
    fuels,
    body_types: bodyTypes,
    max_price: Math.max(...cars.map((c) => c.price_czk)),
    min_longevity: Math.min(...cars.map((c) => c.longevity_score)),
    max_longevity: Math.max(...cars.map((c) => c.longevity_score)),
  };
}

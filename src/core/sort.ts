import { getAtomicProperties } from "./atomic";
import type { Car } from "./types";

/**
 * Deal score: lower = better deal. Combines price-vs-market,
 * longevity, and repair urgency into a single actionable number.
 * Powers the "close the deal fastest" carousel. Port of PHP deal_score().
 */
export function dealScore(c: Car): number {
  const market = c.market?.price_vs_market_pct ?? 0;
  const longevity = c.longevity_score ?? 50;
  const repair = c.avg_annual_repair_czk ?? 0;
  const dist = c._distance_km ?? null;

  let score = market - longevity / 10 + repair / 5000;
  if (dist !== null) {
    score += dist / 10;
  }
  return Math.round(score * 100) / 100;
}

/**
 * Sort cars by the given key and direction. Port of PHP sort_cars().
 * Pure: returns a new array (does not mutate input).
 */
export function sortCars(cars: Car[], by: string, dir: string = "asc"): Car[] {
  const cmp = dir === "desc" ? -1 : 1;
  const out = [...cars];

  if (by === "deal") {
    out.sort((a, b) => (dealScore(a) - dealScore(b)) * cmp);
    return out;
  }

  if (by === "simplicity") {
    out.sort((a, b) => {
      const sa = getAtomicProperties(a).simplicity_score;
      const sb = getAtomicProperties(b).simplicity_score;
      return (sa - sb) * cmp;
    });
    return out;
  }

  let key: keyof Car | "_value_score";
  switch (by) {
    case "price":
      key = "price_czk";
      break;
    case "longevity":
      key = "longevity_score";
      break;
    case "repair":
      key = "avg_annual_repair_czk";
      break;
    case "mileage":
      key = "mileage_km";
      break;
    case "year":
      key = "year";
      break;
    case "value":
      key = "_value_score";
      break;
    case "newest":
      key = "scraped_at";
      break;
    case "distance":
      key = "_distance_km";
      break;
    default:
      key = "longevity_score";
  }

  if (key === "_value_score") {
    for (const c of out) {
      c._value_score = c.price_czk > 0 ? c.longevity_score / (c.price_czk / 100000) : 0;
    }
  }

  out.sort((a, b) => {
    const av = (a[key] ?? Number.MAX_SAFE_INTEGER) as number;
    const bv = (b[key] ?? Number.MAX_SAFE_INTEGER) as number;
    return (av - bv) * cmp;
  });
  return out;
}

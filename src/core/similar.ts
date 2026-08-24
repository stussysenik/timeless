import { getAtomicProperties } from "./atomic";
import { haversineKm } from "./filter";
import type { Car, SimilarCar } from "./types";

/**
 * Enhanced similarity scoring: connects vehicles through atomic properties,
 * price deltas, and ownership curves. Port of PHP similar_cars().
 */
export function similarCars(cars: Car[], id: string, limit: number = 4): SimilarCar[] {
  const origin = cars.find((c) => c.id === id);
  if (!origin) return [];

  const originAtomic = getAtomicProperties(origin);
  const scored: SimilarCar[] = [];

  for (const c of cars) {
    if (c.id === id) continue;

    const cAtomic = getAtomicProperties(c);

    const costDiff = Math.abs((c.avg_annual_repair_czk ?? 0) - (origin.avg_annual_repair_czk ?? 0));
    const longDiff = Math.abs((c.longevity_score ?? 0) - (origin.longevity_score ?? 0));
    const transMatch = c.transmission === origin.transmission ? 0 : 15;
    const fuelMatch = c.fuel === origin.fuel ? 0 : 10;
    const chainMatch = cAtomic.is_chain === originAtomic.is_chain ? 0 : 10;

    const priceRatio = origin.price_czk > 0 ? Math.abs(c.price_czk - origin.price_czk) / origin.price_czk : 1;
    const pricePenalty = Math.round(Math.min(50, priceRatio * 40));

    let distancePenalty = 0;
    if (origin.lat != null && origin.lng != null && c.lat != null && c.lng != null) {
      const distKm = haversineKm(origin.lat, origin.lng, c.lat, c.lng);
      distancePenalty = Math.round(Math.min(20, distKm / 10));
    }

    const score = Math.round(
      costDiff / 500 + longDiff * 1.2 + transMatch + fuelMatch + chainMatch + pricePenalty + distancePenalty,
    );
    const matchPct = Math.max(50, Math.min(99, Math.round(100 - score / 2)));

    scored.push({
      car: c,
      score,
      match_pct: matchPct,
      price_diff: c.price_czk - origin.price_czk,
      longevity_diff: c.longevity_score - origin.longevity_score,
      breakdown: {
        cost_diff: Math.round(costDiff / 500),
        longevity: Math.round(longDiff * 1.2),
        transmission: transMatch,
        fuel: fuelMatch,
        timing_chain: chainMatch,
        price_tier: pricePenalty,
      },
    });
  }

  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, limit);
}

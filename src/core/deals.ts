import { getAtomicProperties } from "./atomic";
import type { Car, DealRating } from "./types";

/**
 * Deal rating / snipe assessment. Port of PHP get_deal_rating().
 */
export function getDealRating(car: Car): DealRating {
  const marketPct = car.market?.price_vs_market_pct ?? 0;
  const score = car.longevity_score ?? 50;
  const repairs = car.avg_annual_repair_czk ?? 15000;
  const atomic = getAtomicProperties(car);

  if (marketPct <= -5 && score >= 80) {
    return {
      type: "snipe",
      label: "🔥 SNIPE DEAL",
      badge_class: "tag--snipe",
      summary: `${Math.abs(marketPct)}% under market with ${score} longevity score`,
    };
  } else if (atomic.is_fewest_parts) {
    return {
      type: "primitive",
      label: "⚙️ FEWEST PARTS",
      badge_class: "tag--primitive",
      summary: "Naturally aspirated with lifetime timing chain — zero turbo failure modes",
    };
  } else if (score >= 88) {
    return {
      type: "bulletproof",
      label: "🛡️ BULLETPROOF",
      badge_class: "tag--timeless",
      summary: `Top-tier reliability engineering (${score}/100)`,
    };
  } else if (repairs <= 9500) {
    return {
      type: "frugal",
      label: "💰 LOW UPKEEP",
      badge_class: "tag--success",
      summary: "Sub-10k Kč/yr maintenance cost",
    };
  } else if (marketPct <= -5) {
    return {
      type: "value",
      label: "💎 UNDER MARKET",
      badge_class: "tag--accent",
      summary: `${Math.abs(marketPct)}% below market average`,
    };
  }

  return {
    type: "standard",
    label: "✓ VERIFIED",
    badge_class: "tag--neutral",
    summary: "Transparent deterministic valuation",
  };
}

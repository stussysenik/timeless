import type { Car, CostProjection, ProjectionItem } from "./types";

/**
 * Project ownership costs from the car's current mileage to 200,000 km.
 * Returns a year-by-year schedule of expected failures + their cost, plus the
 * total remaining cost to 200k. Deterministic: a pure function of
 * (car, annual_km, target_km). Port of PHP project_to_target().
 */
export function projectToTarget(car: Car, annualKm: number = 15000, targetKm: number = 200000): CostProjection {
  const current = car.mileage_km;
  const schedule: ProjectionItem[] = [];
  let total = 0;

  for (const f of car.common_failures) {
    const trigger = f.trigger_km;
    if (trigger <= current) continue;
    if (trigger > targetKm) continue;
    const yearsUntil = Math.round(((trigger - current) / annualKm) * 10) / 10;
    const yearNum = Math.ceil(yearsUntil);
    schedule.push({
      part: f.part,
      category: f.category ?? "other",
      trigger_km: trigger,
      cost_czk: f.cost_czk,
      labor_hours: f.labor_hours ?? null,
      difficulty: f.difficulty ?? "shop",
      source_urls: f.source_urls ?? [],
      cost_trend: f.cost_trend ?? null,
      aftermarket_cost_czk: f.aftermarket_cost_czk ?? null,
      used_cost_czk: f.used_cost_czk ?? null,
      in_years: yearsUntil,
      year: yearNum,
    });
    total += f.cost_czk;
  }

  const totalYears = Math.max(1, Math.ceil(Math.max(0, targetKm - current) / annualKm));
  const byYearMap: Record<number, { year: number; items: ProjectionItem[]; year_total_czk: number }> = {};
  for (let y = 1; y <= totalYears; y++) {
    byYearMap[y] = { year: y, items: [], year_total_czk: 0 };
  }
  for (const s of schedule) {
    if (!byYearMap[s.year]) {
      byYearMap[s.year] = { year: s.year, items: [], year_total_czk: 0 };
    }
    byYearMap[s.year].items.push(s);
    byYearMap[s.year].year_total_czk += s.cost_czk;
  }
  const byYear = Object.keys(byYearMap)
    .map(Number)
    .sort((a, b) => a - b)
    .map((k) => byYearMap[k]);

  return {
    annual_km: annualKm,
    target_km: targetKm,
    current_km: current,
    km_remaining: Math.max(0, targetKm - current),
    years_to_target: Math.round((Math.max(0, targetKm - current) / annualKm) * 10) / 10,
    total_remaining_czk: total,
    schedule,
    by_year: byYear,
  };
}

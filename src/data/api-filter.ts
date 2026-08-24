// Shared query-param parsing for the JSON API. Kept separate so both the
// list and any future endpoints parse filters identically.
import type { FilterParams } from "~/core/types";

export function parseFilter(params: URLSearchParams): FilterParams {
  const num = (k: string) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : undefined;
  };
  return {
    q: params.get("q") ?? undefined,
    preset: params.get("preset") ?? undefined,
    make: params.get("make") ?? undefined,
    transmission: params.get("transmission") ?? undefined,
    fuel: params.get("fuel") ?? undefined,
    body_type: params.get("body_type") ?? undefined,
    timeless: params.get("timeless") === "true" || undefined,
    min_longevity: num("min_longevity"),
    max_price: num("max_price"),
    max_mileage: num("max_mileage"),
    max_tco: num("max_tco"),
  };
}

export function parseSort(params: URLSearchParams) {
  const sortKey = params.get("sort") ?? "deal";
  const sortDir = params.get("dir") === "desc" ? "desc" : "asc";
  return { sortKey, sortDir };
}

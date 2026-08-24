import { getRequestURL } from "h3";
import { carFacets, filterCars, sortCars } from "~/core";
import { json } from "~/data/api";
import { parseFilter, parseSort } from "~/data/api-filter";
import { loadCars } from "~/data/database";

// GET /api/cars — filtered, sorted list + facets.
// Query: q, preset, make, transmission, fuel, body_type, timeless,
//        min_longevity, max_price, max_mileage, sort, dir, limit
export const GET = (event: Parameters<typeof getRequestURL>[0]) => {
  const url = new URL(getRequestURL(event));
  const filter = parseFilter(url.searchParams);
  const { sortKey, sortDir } = parseSort(url.searchParams);

  const all = loadCars();
  const filtered = filterCars(all, filter);
  const sorted = sortCars(filtered, sortKey, sortDir);
  const limit = url.searchParams.get("limit")
    ? Math.min(Math.max(Number(url.searchParams.get("limit")) || 50, 1), 200)
    : undefined;

  return json({
    count: sorted.length,
    facets: carFacets(all),
    cars: limit ? sorted.slice(0, limit) : sorted,
  });
};

export default GET;

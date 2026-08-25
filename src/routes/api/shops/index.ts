import { badRequest, json } from "~/data/api";
import type { ShopType } from "~/data/shops";
import { loadShops } from "~/data/shops";

// GET /api/shops — query the local shops table.
// Query: type (dealer|repair|parts), lat, lng, radius_km, min_rating,
//        open_now, limit
export const GET = (event: { request: Request }) => {
  const url = new URL(event.request.url);
  const num = (k: string) => {
    const v = url.searchParams.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : undefined;
  };

  const typeParam = url.searchParams.get("type");
  const type = typeParam ? (typeParam as ShopType) : undefined;
  if (type && !["dealer", "repair", "parts"].includes(type)) {
    return badRequest("invalid type");
  }

  const shops = loadShops({
    type,
    lat: num("lat"),
    lng: num("lng"),
    radius_km: num("radius_km"),
    min_rating: num("min_rating"),
    open_now: url.searchParams.get("open_now") === "true",
    limit: num("limit"),
  });

  return json({
    count: shops.length,
    shops: shops.map((s) => ({ ...s, photo_ref: null })), // photo_ref stays server-side
  });
};

export default GET;

import { badRequest, json } from "~/data/api";
import type { ShopType } from "~/data/shops";
import { loadShops } from "~/data/shops";

// GET /api/shops — query the local shops table with full Google Places intelligence.
// Query: type (dealer|repair|parts|body|tires|all), brand, lat, lng, radius_km, min_rating,
//        open_now, sort_by (distance|rating|reviews), limit
export const GET = (event: { request: Request }) => {
  const url = new URL(event.request.url);
  const num = (k: string) => {
    const v = url.searchParams.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : undefined;
  };

  const typeParam = url.searchParams.get("type");
  const type = typeParam ? (typeParam as ShopType | "all") : undefined;
  if (type && !["dealer", "repair", "parts", "body", "tires", "all"].includes(type)) {
    return badRequest("invalid type");
  }

  const sortByParam = url.searchParams.get("sort_by");
  const sortBy =
    sortByParam === "rating" || sortByParam === "reviews" || sortByParam === "distance" ? sortByParam : undefined;

  const brand = url.searchParams.get("brand") || undefined;

  try {
    const shops = loadShops({
      type,
      brand,
      lat: num("lat"),
      lng: num("lng"),
      radius_km: num("radius_km"),
      min_rating: num("min_rating"),
      open_now: url.searchParams.get("open_now") === "true",
      sort_by: sortBy,
      limit: num("limit"),
    });

    return json({
      count: shops.length,
      shops: shops.map((s) => ({
        ...s,
        photo_url: s.photo_ref
          ? `/api/shops/photo?ref=${encodeURIComponent(s.photo_ref)}&name=${encodeURIComponent(s.name)}&type=${s.type}`
          : null,
        photo_urls: s.photos.map(
          (p) => `/api/shops/photo?ref=${encodeURIComponent(p)}&name=${encodeURIComponent(s.name)}&type=${s.type}`,
        ),
        photo_ref: s.photo_ref,
      })),
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
        stack: err instanceof Error ? err.stack?.split("\n").slice(0, 5).join("\n") : undefined,
      }),
      { status: 500, headers: { "content-type": "application/json; charset=utf-8" } },
    );
  }
};

export default GET;

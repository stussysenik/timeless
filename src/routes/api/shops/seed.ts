import { badRequest, json, notFound } from "~/data/api";
import type { ShopType } from "~/data/shops";
import { seedShops } from "~/data/shops";

// POST /api/shops/seed — pull shops from Google Places near a point and UPSERT.
// This SPENDS Places API calls (Nearby Search + one Detail per result), so it
// takes explicit params and is meant to be run deliberately, not per page load.
// Body: { lat, lng, radius_m, type }   type = dealer | repair | parts
export const POST = async (event: { request: Request }) => {
  let body: Record<string, unknown>;
  try {
    body = (await event.request.json()) as Record<string, unknown>;
  } catch {
    return badRequest("invalid JSON body");
  }

  const lat = Number(body.lat);
  const lng = Number(body.lng);
  const radius = Number(body.radius_m ?? body.radius ?? 5000);
  const type = (body.type as ShopType) ?? "repair";

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return badRequest("lat and lng are required");
  }
  if (!["dealer", "repair", "parts"].includes(type)) {
    return badRequest("invalid type");
  }
  if (radius <= 0 || radius > 50000) {
    return badRequest("radius_m must be between 1 and 50000");
  }

  try {
    const result = await seedShops({ lat, lng, radius, type });
    return json({ ...result, type, lat, lng, radius_m: radius });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "seed failed" }), {
      status: 502,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }
};

export const GET = () => notFound("Use POST with { lat, lng, radius_m, type } to seed shops from Google Places.");

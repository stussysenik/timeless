import { badRequest } from "~/data/api";
import { shopPhotoUrl } from "~/data/shops";

// GET /api/shops/photo?ref=<photo_reference> — proxy for Place Photos.
// The Google Places key never reaches the client: we append it server-side and
// stream the image back with a cache header. The ref comes from a shop row
// (never user-controlled input that could leak the key).
export const GET = async (event: { request: Request }) => {
  const url = new URL(event.request.url);
  const ref = url.searchParams.get("ref");
  if (!ref) return badRequest("ref is required");

  // photo_reference tokens are base64-ish strings; reject anything weird.
  if (!/^[A-Za-z0-9_-]+$/.test(ref)) return badRequest("invalid ref");

  try {
    const res = await fetch(shopPhotoUrl(ref));
    if (!res.ok) {
      return new Response(null, { status: res.status });
    }
    return new Response(res.body, {
      status: 200,
      headers: {
        "content-type": res.headers.get("content-type") ?? "image/jpeg",
        "cache-control": "public, max-age=86400",
      },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
};

export default GET;

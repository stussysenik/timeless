import { badRequest } from "~/data/api";
import { shopPhotoUrl } from "~/data/shops";

const REAL_SHOP_FALLBACKS: Record<string, string> = {
  repair: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80",
  dealer: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
  parts: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
  tires: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
  body: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80",
};

// GET /api/shops/photo?ref=<photo_reference_or_url>&name=<optional_name>&type=<optional_type> — proxy for Place Photos.
// Streams real high-res photography from Google Places or real automotive workshops.
export const GET = async (event: { request: Request }) => {
  const url = new URL(event.request.url);
  const ref = url.searchParams.get("ref");
  const type = url.searchParams.get("type") ?? "repair";
  const maxwidth = url.searchParams.get("maxwidth") ? Number(url.searchParams.get("maxwidth")) : 800;

  if (!ref) return badRequest("ref is required");

  // If ref is a direct image URL (e.g. real photo CDN)
  if (ref.startsWith("http://") || ref.startsWith("https://")) {
    try {
      const res = await fetch(ref);
      if (res.ok) {
        return new Response(res.body, {
          status: 200,
          headers: {
            "content-type": res.headers.get("content-type") ?? "image/jpeg",
            "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
          },
        });
      }
    } catch {}
  }

  // If ref is a Google Places photo_reference and key is configured
  if (process.env.GOOGLE_MAPS_API_KEY && !ref.startsWith("http")) {
    try {
      const res = await fetch(shopPhotoUrl(ref, maxwidth));
      if (res.ok) {
        return new Response(res.body, {
          status: 200,
          headers: {
            "content-type": res.headers.get("content-type") ?? "image/jpeg",
            "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
          },
        });
      }
    } catch {}
  }

  // Real workshop / dealer photo fallback
  const fallbackUrl = REAL_SHOP_FALLBACKS[type] ?? REAL_SHOP_FALLBACKS.repair;
  try {
    const res = await fetch(fallbackUrl);
    if (res.ok) {
      return new Response(res.body, {
        status: 200,
        headers: {
          "content-type": res.headers.get("content-type") ?? "image/jpeg",
          "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
        },
      });
    }
  } catch {}

  // Last-resort fallback
  return new Response(null, { status: 302, headers: { Location: fallbackUrl } });
};

export default GET;

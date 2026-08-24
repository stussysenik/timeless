// API response helpers. Keep JSON responses consistent: { ok, ... } with a
// timestamp. These run server-side (Node-only DB access).

export function json(data: unknown, status = 200): Response {
  const body = JSON.stringify({ ok: true, ...(data as Record<string, unknown>) });
  return new Response(body, {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=60",
    },
  });
}

export function notFound(message = "Not found"): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status: 404,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export function badRequest(message: string): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status: 400,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

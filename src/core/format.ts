// ── UI helpers (pure, framework-agnostic) ────────────

/** Format an integer with space thousands separators, matching PHP number_format(). */
export function fmt(n: number): string {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}

/** Approximate "Xm ago / Xh ago / Xd ago" from an ISO timestamp. */
export function timeAgo(dt: string | null): string {
  if (!dt || dt === "now") return "just now";
  const diffMs = Date.now() - new Date(dt).getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${Math.max(1, diffMin)}m ago`;
  if (diffMin < 1440) return `${Math.floor(diffMin / 60)}h ago`;
  return `${Math.floor(diffMin / 1440)}d ago`;
}

/** CSS color variable for a longevity score. */
export function scoreColor(s: number): string {
  if (s >= 85) return "var(--success)";
  if (s >= 70) return "var(--warning)";
  return "var(--danger)";
}

/** Inline SVG ring for a longevity score (0-100). */
export function scoreRingInner(score: number): string {
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreColor(score);
  return `<svg viewBox="0 0 32 32"><circle class="score-ring__track" cx="16" cy="16" r="${radius}"/><circle class="score-ring__fill" cx="16" cy="16" r="${radius}" stroke="${color}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/></svg><span class="score-ring__label">${score}</span>`;
}

/** Market badge label + class for a car's price-vs-market percentage. */
export function marketBadge(pct: number): { cls: string; label: string } {
  const cls = pct > 5 ? "badge--above" : pct < -5 ? "badge--below" : "badge--market";
  const label = pct > 5 ? `+${pct}%` : pct < -5 ? `${pct}%` : "market";
  return { cls, label };
}

/** Next-urgency tag for the most-imminent upcoming failure. */
export function nextUrgency(
  mileageKm: number,
  failures: { part: string; trigger_km: number }[],
): { part: string; trigger_km: number; cls: string } | null {
  for (const f of failures) {
    if (f.trigger_km > mileageKm) {
      const kmLeft = f.trigger_km - mileageKm;
      const cls = kmLeft < 5000 ? "tag--danger" : kmLeft < 15000 ? "tag--warning" : "";
      return { part: f.part, trigger_km: f.trigger_km, cls };
    }
  }
  return null;
}

/** Two-letter initials from make + model for placeholder thumbs. */
export function initials(make: string, model: string): string {
  const modelWord = model.split(" ")[0] ?? "";
  return (make[0] ?? "") + (modelWord[0] ?? "");
}

/** Resolve best display image URL for a car, normalizing legacy extensions to vector assets. */
export function resolveCarImageUrl(car: {
  media?: Array<{ provenance?: string; status?: string; media_url?: string }>;
  image_url?: string | null;
}): string | null {
  const raw =
    car.media?.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car.media?.find((m) => m.status !== "blocked")?.media_url ??
    car.image_url ??
    null;
  if (!raw) return null;
  if (raw.startsWith("/assets/cars/") && raw.endsWith(".jpg")) {
    return raw.replace(/\.jpg$/, ".svg");
  }
  return raw;
}

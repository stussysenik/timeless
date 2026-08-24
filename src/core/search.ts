// Dependency-free fuzzy search. Scores how well a query matches a string by
// subsequence contiguity — all query chars must appear in order, and tighter
// clusters / earlier positions / word-boundary starts score higher.
// Returns 0 (no match) to 1 (exact / ideal). Pure function of (query, text).

export function fuzzyMatch(query: string, text: string): number {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (q === "") return 1;
  if (q.length > t.length) return 0;

  // Fast path: exact substring is a perfect match.
  const idx = t.indexOf(q);
  if (idx !== -1) {
    // Earlier matches and word-boundary matches score a touch higher.
    const atBoundary = idx === 0 || isBoundary(t[idx - 1] ?? "");
    const posBonus = 1 - idx / (t.length + 1);
    return 0.9 + (atBoundary ? 0.1 : 0) * 0.5 + posBonus * 0.05;
  }

  // Subsequence match: walk the text, consuming query chars in order.
  let qi = 0;
  let score = 0;
  let prevMatchIdx = -2;
  let contiguousRun = 0;
  const matches: number[] = [];

  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      matches.push(ti);
      if (ti === prevMatchIdx + 1) {
        contiguousRun++;
        score += 0.15; // contiguous bonus
      } else {
        contiguousRun = 0;
      }
      if (ti === 0 || isBoundary(t[ti - 1] ?? "")) score += 0.1; // word boundary
      prevMatchIdx = ti;
      qi++;
    }
  }

  if (qi < q.length) return 0; // not all chars matched

  // Coverage: fraction of the query matched (here always 1.0) and compactness.
  const span = matches[matches.length - 1] - matches[0] + 1;
  const compactness = q.length / span; // 1.0 = perfectly tight
  const positionPenalty = matches[0] / (t.length + 1);

  const raw = 0.45 + score * 0.5 + compactness * 0.2 - positionPenalty * 0.1;
  return Math.min(0.89, Math.max(0.05, raw)); // cap below the substring path
}

function isBoundary(ch: string): boolean {
  return ch === " " || ch === "-" || ch === "/" || ch === "(" || ch === ",";
}

import { getAtomicProperties } from "./atomic";
/**
 * Fuzzy-filter cars over the same haystack the deterministic core uses
 * (make, model, trim, timeless note, body type, engine, location).
 * Returns matches sorted by descending score. An empty query returns all cars
 * unchanged (caller preserves order).
 */
import type { Car } from "./types";

export function fuzzyFilterCars(cars: Car[], query: string): Car[] {
  const q = query.trim();
  if (q === "") return cars;

  const scored: { car: Car; score: number }[] = [];
  for (const c of cars) {
    const atomic = getAtomicProperties(c);
    const haystack = [
      c.make,
      c.model,
      c.trim ?? "",
      c.timeless_note ?? "",
      c.body_type ?? "",
      atomic.engine,
      c.location_name ?? "",
    ].join(" ");
    const score = fuzzyMatch(q, haystack);
    if (score > 0) scored.push({ car: c, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.car);
}

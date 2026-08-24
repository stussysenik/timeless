// Feed logic: pure transformations over the loaded car array.
// Filtering, sorting, and preset application all delegate to the deterministic core.
import { createMemo, type Accessor } from "solid-js";
import type { Car, FilterParams } from "~/core/types";
import { filterCars, sortCars, dealScore } from "~/core";
import { usePicks } from "~/store/picks";

export type SortKey =
  | "deal"
  | "longevity"
  | "price"
  | "value"
  | "mileage"
  | "year"
  | "repair"
  | "newest";

export type ViewMode = "list" | "gallery" | "reader";

export interface FeedState {
  cars: Car[];
  filtered: Accessor<Car[]>;
  sorted: Accessor<Car[]>;
  topDeals: Accessor<Car[]>;
}

const PRESETS: { id: string; label: string; icon: string }[] = [
  { id: "", label: "All", icon: "◫" },
  { id: "snipe", label: "Snipe deals", icon: "🔥" },
  { id: "bulletproof", label: "Bulletproof", icon: "🛡" },
  { id: "fewest_parts", label: "Fewest parts", icon: "⚙" },
  { id: "naturally_aspirated", label: "Naturally aspirated", icon: "◯" },
  { id: "timing_chain", label: "Timing chain", icon: "⛓" },
  { id: "frugal", label: "Low upkeep", icon: "💰" },
  { id: "low_mileage", label: "Low mileage", icon: "◎" },
  { id: "timeless", label: "Timeless", icon: "★" },
  { id: "suv", label: "SUV", icon: "▣" },
];

export { PRESETS };

/**
 * Derive the feed from raw cars + UI state. All pure — recompute on any signal change.
 */
export function createFeed(
  cars: () => Car[],
  filter: () => FilterParams,
  sortKey: () => SortKey,
  sortDir: () => "asc" | "desc",
): FeedState {
  const { picks } = usePicks();

  const filtered = createMemo(() => {
    const f = { ...filter() };
    // The "saved" preset reads the picked ids directly.
    if (f.preset === "saved") f.saved_ids = picks();
    return filterCars(cars(), f);
  });

  const sorted = createMemo(() => sortCars(filtered(), sortKey(), sortDir()));

  const topDeals = createMemo(() => {
    const f = { ...filter() };
    if (f.preset === "saved") f.saved_ids = picks();
    const base = filterCars(cars(), f);
    return [...base].sort((a, b) => dealScore(a) - dealScore(b)).slice(0, 12);
  });

  return { cars: cars(), filtered, sorted, topDeals };
}

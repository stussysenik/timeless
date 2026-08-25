"use server";

import type { AnalyticsData, Car } from "~/core/types";
// Server-only data access. This module is marked "use server", so SolidStart
// compiles every export into a server function (createServerReference) that
// runs on the server (where better-sqlite3 / Node-only code is available) and
// is callable from client components via createResource.
import { feedFreshness, getAnalyticsData, lastScrapeAt, loadCars } from "./database";
import { loadShops, type Shop, type ShopQuery } from "./shops";

export function fetchCars(): Promise<Car[]> {
  return Promise.resolve(loadCars());
}

export function fetchAnalytics(): Promise<AnalyticsData> {
  return Promise.resolve(getAnalyticsData());
}

export function fetchShops(query: ShopQuery = {}): Promise<Shop[]> {
  return Promise.resolve(loadShops(query));
}

export function fetchFeedFreshness(): Promise<{
  total_cars: number;
  today: number;
  newest_at: string | null;
  available_now: number;
  lastScrapeAt: string | null;
}> {
  return Promise.resolve({ ...feedFreshness(), lastScrapeAt: lastScrapeAt() });
}

// Deterministic car-intelligence core.
// Pure functions over immutable Car arrays — no hidden state, no DB, no mutation.
// Port of CarService.php. Every answer is a function of (cars, params).

export * from "./atomic";
export * from "./deals";
export * from "./filter";
export * from "./format";
export * from "./projection";
export * from "./search";
export * from "./similar";
export * from "./sort";
export * from "./types";

import type { Car } from "./types";

/** Find a car by id. */
export function findCar(cars: Car[], id: string): Car | undefined {
  return cars.find((c) => c.id === id);
}

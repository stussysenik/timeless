// Deterministic car-intelligence core.
// Pure functions over immutable Car arrays — no hidden state, no DB, no mutation.
// Port of CarService.php. Every answer is a function of (cars, params).

export * from "./types";
export * from "./atomic";
export * from "./projection";
export * from "./filter";
export * from "./sort";
export * from "./similar";
export * from "./deals";
export * from "./format";

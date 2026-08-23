import type { Car, AtomicProperties } from "./types";

/**
 * Extract / derive atomic powertrain and engineering properties for a vehicle.
 * Deterministic: pure function of the car record. Port of PHP get_atomic_properties().
 */
export function getAtomicProperties(car: Car): AtomicProperties {
  const note = (car.timeless_note ?? "").toLowerCase();
  const trim = (car.trim ?? "").toLowerCase();
  const make = car.make ?? "";
  const fuel = (car.fuel ?? "").toLowerCase();
  const model = (car.model ?? "").toLowerCase();

  // Engine family derivation
  let engine: string;
  if (note.includes("2gr-fe") || (trim.includes("350") && make === "Lexus")) {
    engine = "Toyota 2GR-FE 3.5L V6";
  } else if (note.includes("vk45de") || (model.includes("fx") && make === "Infiniti")) {
    engine = "Nissan VK45DE 4.5L V8";
  } else if (note.includes("k24") || (trim.includes("2.4") && make === "Honda")) {
    engine = "Honda K24 2.4L i-VTEC";
  } else if (note.includes("n54") || trim.includes("n54")) {
    engine = "BMW N54 3.0L Twin-Turbo Inline-6";
  } else if (note.includes("skyactiv") || (trim.includes("skyactiv") && make === "Mazda")) {
    engine = "Mazda Skyactiv-G 2.0L";
  } else if (note.includes("2ar") || (trim.includes("300h") && make === "Lexus")) {
    engine = "Toyota 2AR-FXE 2.5L Hybrid";
  } else if (trim.includes("1.4 tsi") || trim.includes("1.4 tfsi")) {
    engine = "VW EA211 1.4 TSI Turbo";
  } else if (trim.includes("2.0 tdi")) {
    engine = "VW EA288 2.0 TDI Turbo Diesel";
  } else if (trim.includes("b47") || trim.includes("520d")) {
    engine = "BMW B47 2.0L Turbo Diesel";
  } else if (trim.includes("d4") && make === "Volvo") {
    engine = "Volvo D4 Drive-E 2.0L Diesel";
  } else if (trim.includes("puretech")) {
    engine = "PSA PureTech 1.2/1.6 Turbo";
  } else if (trim.includes("ecoboost")) {
    engine = "Ford EcoBoost 1.0/1.5 Turbo";
  } else if (trim.includes("1.6 gdi")) {
    engine = "Hyundai/Kia Gamma 1.6 GDI";
  } else if (trim.includes("1.4 mpi")) {
    engine = "Hyundai/Kia Kappa 1.4 MPI";
  } else if (trim.includes("1.2 dig-t") || trim.includes("1.6 dci")) {
    engine = "Renault-Nissan Energy Engine";
  } else if (trim.includes("1.6 i-dtec")) {
    engine = "Honda EarthDreams 1.6 i-DTEC";
  } else if (trim.includes("3.0 td6")) {
    engine = "Jaguar-Land Rover AJD-V6 3.0D";
  } else if (trim.includes("flat-6") || (model.includes("911") && make === "Porsche")) {
    engine = "Porsche MA1 Flat-6 3.8L";
  } else {
    engine = car.trim ? car.trim : `${car.make} ${car.fuel}`;
  }

  // Valvetrain / Timing Mechanism
  const isChain =
    note.includes("timing chain") ||
    note.includes("chain") ||
    ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) ||
    (["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006);

  const timing = isChain ? "Lifetime Timing Chain" : "Belt-Driven (Service Interval)";

  // Induction System
  const isHybrid =
    trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
  const isTurbo =
    trim.includes("turbo") ||
    trim.includes("tsi") ||
    trim.includes("tfsi") ||
    trim.includes("tdi") ||
    trim.includes("dci") ||
    trim.includes("puretech") ||
    trim.includes("ecoboost") ||
    trim.includes("tce") ||
    trim.includes("n54") ||
    fuel === "diesel";

  const induction = isHybrid
    ? "Atkinson Hybrid + eCVT"
    : isTurbo
      ? "Exhaust Turbocharged"
      : "Naturally Aspirated (NA)";

  // Drivetrain Spec
  const isAwd =
    trim.includes("awd") ||
    trim.includes("xdrive") ||
    trim.includes("4motion") ||
    trim.includes("quattro") ||
    trim.includes("4wd") ||
    trim.includes("e-four") ||
    ["SUV"].includes(car.body_type ?? "");
  const drivetrain = isAwd
    ? "All-Wheel Drive (AWD)"
    : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make)
      ? "Rear-Wheel Drive (RWD)"
      : "Front-Wheel Drive (FWD)";

  // Transmission spec
  let trans: string;
  const carTransLower = car.transmission.toLowerCase();
  if (isHybrid) {
    trans = "eCVT Planetary Split";
  } else if (
    carTransLower.includes("dsg") ||
    trim.includes("s tronic") ||
    trim.includes("dsg")
  ) {
    trans = "Dual-Clutch (DSG/DCT)";
  } else if (carTransLower.includes("manual")) {
    trans = "Manual Transmission";
  } else if (trim.includes("cvt")) {
    trans = "Continuously Variable (CVT)";
  } else {
    trans = "Torque-Converter Automatic";
  }

  // DIY Repair index (1 to 10 scale)
  let diyScore = 8;
  if (isTurbo) diyScore -= 2;
  if (isHybrid) diyScore -= 1;
  if (["Porsche", "Land Rover", "Jaguar"].includes(make)) diyScore -= 3;
  if (isChain && !isTurbo) diyScore += 2;
  if (trans.includes("Dual-Clutch")) diyScore -= 1;
  diyScore = Math.max(3, Math.min(10, diyScore));

  const isNa = !isTurbo && !isHybrid;
  let simplicityScore = 5;
  if (isNa) simplicityScore += 3;
  if (isChain) simplicityScore += 2;
  if (trans.includes("Manual")) simplicityScore += 1;
  if (isTurbo) simplicityScore -= 2;
  simplicityScore = Math.max(1, Math.min(10, simplicityScore));

  const isFewestParts = isNa && isChain;

  return {
    engine,
    timing,
    is_chain: isChain,
    induction,
    is_na: isNa,
    is_turbo: isTurbo,
    is_hybrid: isHybrid,
    is_fewest_parts: isFewestParts,
    simplicity_score: simplicityScore,
    drivetrain,
    transmission: trans,
    diy_score: diyScore,
  };
}

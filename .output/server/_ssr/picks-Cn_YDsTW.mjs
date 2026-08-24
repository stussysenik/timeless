import { M as createSignal, a as escape, d as ssr, f as ssrAttribute, m as ssrHydrationKey } from "../_libs/solid-js.mjs";
import { a as scoreRingInner } from "./format-B71iVV0F.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/picks-Cn_YDsTW.js
/**
* Extract / derive atomic powertrain and engineering properties for a vehicle.
* Deterministic: pure function of the car record. Port of PHP get_atomic_properties().
*/
function getAtomicProperties(car) {
	const note = (car.timeless_note ?? "").toLowerCase();
	const trim = (car.trim ?? "").toLowerCase();
	const make = car.make ?? "";
	const fuel = (car.fuel ?? "").toLowerCase();
	const model = (car.model ?? "").toLowerCase();
	let engine;
	if (note.includes("2gr-fe") || trim.includes("350") && make === "Lexus") engine = "Toyota 2GR-FE 3.5L V6";
	else if (note.includes("vk45de") || model.includes("fx") && make === "Infiniti") engine = "Nissan VK45DE 4.5L V8";
	else if (note.includes("k24") || trim.includes("2.4") && make === "Honda") engine = "Honda K24 2.4L i-VTEC";
	else if (note.includes("n54") || trim.includes("n54")) engine = "BMW N54 3.0L Twin-Turbo Inline-6";
	else if (note.includes("skyactiv") || trim.includes("skyactiv") && make === "Mazda") engine = "Mazda Skyactiv-G 2.0L";
	else if (note.includes("2ar") || trim.includes("300h") && make === "Lexus") engine = "Toyota 2AR-FXE 2.5L Hybrid";
	else if (trim.includes("1.4 tsi") || trim.includes("1.4 tfsi")) engine = "VW EA211 1.4 TSI Turbo";
	else if (trim.includes("2.0 tdi")) engine = "VW EA288 2.0 TDI Turbo Diesel";
	else if (trim.includes("b47") || trim.includes("520d")) engine = "BMW B47 2.0L Turbo Diesel";
	else if (trim.includes("d4") && make === "Volvo") engine = "Volvo D4 Drive-E 2.0L Diesel";
	else if (trim.includes("puretech")) engine = "PSA PureTech 1.2/1.6 Turbo";
	else if (trim.includes("ecoboost")) engine = "Ford EcoBoost 1.0/1.5 Turbo";
	else if (trim.includes("1.6 gdi")) engine = "Hyundai/Kia Gamma 1.6 GDI";
	else if (trim.includes("1.4 mpi")) engine = "Hyundai/Kia Kappa 1.4 MPI";
	else if (trim.includes("1.2 dig-t") || trim.includes("1.6 dci")) engine = "Renault-Nissan Energy Engine";
	else if (trim.includes("1.6 i-dtec")) engine = "Honda EarthDreams 1.6 i-DTEC";
	else if (trim.includes("3.0 td6")) engine = "Jaguar-Land Rover AJD-V6 3.0D";
	else if (trim.includes("flat-6") || model.includes("911") && make === "Porsche") engine = "Porsche MA1 Flat-6 3.8L";
	else engine = car.trim ? car.trim : `${car.make} ${car.fuel}`;
	const isChain = note.includes("timing chain") || note.includes("chain") || [
		"Lexus",
		"BMW",
		"Mercedes-Benz",
		"Genesis",
		"Infiniti",
		"Porsche",
		"Mazda"
	].includes(make) || [
		"Toyota",
		"Honda",
		"Nissan",
		"Hyundai",
		"Kia"
	].includes(make) && car.year >= 2006;
	const timing = isChain ? "Lifetime Timing Chain" : "Belt-Driven (Service Interval)";
	const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
	const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tfsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
	const induction = isHybrid ? "Atkinson Hybrid + eCVT" : isTurbo ? "Exhaust Turbocharged" : "Naturally Aspirated (NA)";
	const drivetrain = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes(car.body_type ?? "") ? "All-Wheel Drive (AWD)" : [
		"BMW",
		"Mercedes-Benz",
		"Genesis",
		"Alfa Romeo",
		"Porsche"
	].includes(make) ? "Rear-Wheel Drive (RWD)" : "Front-Wheel Drive (FWD)";
	let trans;
	const carTransLower = car.transmission.toLowerCase();
	if (isHybrid) trans = "eCVT Planetary Split";
	else if (carTransLower.includes("dsg") || trim.includes("s tronic") || trim.includes("dsg")) trans = "Dual-Clutch (DSG/DCT)";
	else if (carTransLower.includes("manual")) trans = "Manual Transmission";
	else if (trim.includes("cvt")) trans = "Continuously Variable (CVT)";
	else trans = "Torque-Converter Automatic";
	let diyScore = 8;
	if (isTurbo) diyScore -= 2;
	if (isHybrid) diyScore -= 1;
	if ([
		"Porsche",
		"Land Rover",
		"Jaguar"
	].includes(make)) diyScore -= 3;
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
	return {
		engine,
		timing,
		is_chain: isChain,
		induction,
		is_na: isNa,
		is_turbo: isTurbo,
		is_hybrid: isHybrid,
		is_fewest_parts: isNa && isChain,
		simplicity_score: simplicityScore,
		drivetrain,
		transmission: trans,
		diy_score: diyScore
	};
}
/**
* Haversine distance in km between two lat/lng points.
*/
function haversineKm(lat1, lon1, lat2, lon2) {
	const R = 6371;
	const dLat = (lat2 - lat1) * Math.PI / 180;
	const dLon = (lon2 - lon1) * Math.PI / 180;
	const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
/**
* Filter cars. Supports search, presets, saved shortlists, and atomic mechanical
* criteria. Port of PHP filter_cars(). Pure: returns a new array.
*/
function filterCars(cars, f) {
	const minLongevity = f.min_longevity ?? 0;
	const maxPrice = f.max_price ?? Number.MAX_SAFE_INTEGER;
	const maxMileage = f.max_mileage ?? Number.MAX_SAFE_INTEGER;
	f.max_tco ?? Number.MAX_SAFE_INTEGER;
	const makes = f.make ? f.make.split(",").map((s) => s.trim()) : [];
	const transmissions = f.transmission ? f.transmission.split(",").map((s) => s.trim()) : [];
	const fuels = f.fuel ? f.fuel.split(",").map((s) => s.trim()) : [];
	const bodyTypes = f.body_type ? f.body_type.split(",").map((s) => s.trim()) : [];
	const timelessOnly = f.timeless === true;
	const preset = f.preset ?? "";
	const query = (f.q ?? "").toLowerCase().trim();
	const userLat = f.lat ?? null;
	const userLng = f.lng ?? null;
	const maxDistKm = f.max_dist_km ?? null;
	const savedIds = f.saved_ids ?? [];
	return cars.map((c) => {
		if (userLat !== null && userLng !== null && c.lat !== null && c.lng !== null) return {
			...c,
			_distance_km: Math.round(haversineKm(userLat, userLng, c.lat, c.lng) * 10) / 10
		};
		return c;
	}).filter((c) => {
		if ((c.longevity_score ?? 0) < minLongevity) return false;
		if ((c.price_czk ?? 0) > maxPrice) return false;
		if ((c.mileage_km ?? 0) > maxMileage) return false;
		const atomic = getAtomicProperties(c);
		if (preset === "saved") {
			if (savedIds.length === 0 || !savedIds.includes(c.id)) return false;
		}
		if (preset === "fewest_parts") {
			if (!atomic.is_fewest_parts) return false;
		} else if (preset === "naturally_aspirated") {
			if (!atomic.is_na) return false;
		} else if (preset === "timing_chain") {
			if (!atomic.is_chain) return false;
		} else if (preset === "snipe") {
			const m = c.market?.price_vs_market_pct ?? 0;
			const s = c.longevity_score ?? 0;
			if (!(m <= -4 && s >= 75)) return false;
		} else if (preset === "bulletproof") {
			if ((c.longevity_score ?? 0) < 88) return false;
		} else if (preset === "frugal") {
			if ((c.avg_annual_repair_czk ?? 0) > 1e4) return false;
		} else if (preset === "suv") {
			if ((c.body_type ?? "").toLowerCase() !== "suv") return false;
		} else if (preset === "timeless") {
			if (!c.timeless) return false;
		} else if (preset === "low_mileage") {
			if ((c.mileage_km ?? 0) > 11e4) return false;
		}
		if (query !== "") {
			if (!(c.make + " " + c.model + " " + (c.trim ?? "") + " " + (c.timeless_note ?? "") + " " + (c.body_type ?? "") + " " + atomic.engine + " " + (c.location_name ?? "")).toLowerCase().includes(query)) return false;
		}
		if (makes.length && !makes.includes(c.make)) return false;
		if (transmissions.length && !transmissions.includes(c.transmission)) return false;
		if (fuels.length && !fuels.includes(c.fuel)) return false;
		if (bodyTypes.length && !bodyTypes.includes(c.body_type ?? "")) return false;
		if (timelessOnly && !c.timeless) return false;
		if (maxDistKm !== null && (c._distance_km ?? Number.MAX_SAFE_INTEGER) > maxDistKm) return false;
		return true;
	});
}
/**
* Deal rating / snipe assessment. Port of PHP get_deal_rating().
*/
function getDealRating(car) {
	const marketPct = car.market?.price_vs_market_pct ?? 0;
	const score = car.longevity_score ?? 50;
	const repairs = car.avg_annual_repair_czk ?? 15e3;
	const atomic = getAtomicProperties(car);
	if (marketPct <= -5 && score >= 80) return {
		type: "snipe",
		label: "🔥 SNIPE DEAL",
		badge_class: "tag--snipe",
		summary: `${Math.abs(marketPct)}% under market with ${score} longevity score`
	};
	else if (atomic.is_fewest_parts) return {
		type: "primitive",
		label: "⚙️ FEWEST PARTS",
		badge_class: "tag--primitive",
		summary: "Naturally aspirated with lifetime timing chain — zero turbo failure modes"
	};
	else if (score >= 88) return {
		type: "bulletproof",
		label: "🛡️ BULLETPROOF",
		badge_class: "tag--timeless",
		summary: `Top-tier reliability engineering (${score}/100)`
	};
	else if (repairs <= 9500) return {
		type: "frugal",
		label: "💰 LOW UPKEEP",
		badge_class: "tag--success",
		summary: "Sub-10k Kč/yr maintenance cost"
	};
	else if (marketPct <= -5) return {
		type: "value",
		label: "💎 UNDER MARKET",
		badge_class: "tag--accent",
		summary: `${Math.abs(marketPct)}% below market average`
	};
	return {
		type: "standard",
		label: "✓ VERIFIED",
		badge_class: "tag--neutral",
		summary: "Transparent deterministic valuation"
	};
}
var _tmpl$ = [
	"<span",
	">",
	"</span>"
];
/** Longevity score rendered as an SVG ring. The SVG markup is generated
*  deterministically by the core (scoreRingInner) and injected via innerHTML. */
function ScoreRing(props) {
	const cls = props.size === "sm" ? "score-ring score-ring--sm" : props.size === "lg" ? "score-ring score-ring--lg" : "score-ring";
	return ssr(_tmpl$, ssrHydrationKey() + ssrAttribute("class", escape(cls, true), false), scoreRingInner(props.score));
}
var STORAGE_KEY = "timeless-picks";
function load() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
	} catch {
		return [];
	}
}
function persist(ids) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
	} catch {}
}
var [picks, setPicks] = createSignal(load());
function usePicks() {
	const toggle = (id) => {
		setPicks((prev) => {
			const next = prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id];
			persist(next);
			return next;
		});
	};
	const has = (id) => picks().includes(id);
	return {
		picks,
		toggle,
		has
	};
}
//#endregion
export { haversineKm as a, getDealRating as i, filterCars as n, usePicks as o, getAtomicProperties as r, ScoreRing as t };

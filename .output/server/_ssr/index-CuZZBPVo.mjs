import { A as createResource, M as createSignal, O as createMemo, T as createComponent, a as escape, b as Show, d as ssr, f as ssrAttribute, g as ssrStyleProperty, m as ssrHydrationKey, x as Suspense, y as For, z as onMount } from "../_libs/solid-js.mjs";
import { n as fetchCars, s as useSearchParams } from "./ssr.mjs";
import { t as A } from "./components-CvipLPeZ.mjs";
import { i as scoreColor, n as marketBadge, r as nextUrgency, t as fmt } from "./format-B71iVV0F.mjs";
import { i as getDealRating, n as filterCars, o as usePicks, r as getAtomicProperties, t as ScoreRing } from "./picks-Cn_YDsTW.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/index-CuZZBPVo.js
/**
* Deal score: lower = better deal. Combines price-vs-market,
* longevity, and repair urgency into a single actionable number.
* Powers the "close the deal fastest" carousel. Port of PHP deal_score().
*/
function dealScore(c) {
	const market = c.market?.price_vs_market_pct ?? 0;
	const longevity = c.longevity_score ?? 50;
	const repair = c.avg_annual_repair_czk ?? 0;
	const dist = c._distance_km ?? null;
	let score = market - longevity / 10 + repair / 5e3;
	if (dist !== null) score += dist / 10;
	return Math.round(score * 100) / 100;
}
/**
* Sort cars by the given key and direction. Port of PHP sort_cars().
* Pure: returns a new array (does not mutate input).
*/
function sortCars(cars, by, dir = "asc") {
	const cmp = dir === "desc" ? -1 : 1;
	const out = [...cars];
	if (by === "deal") {
		out.sort((a, b) => (dealScore(a) - dealScore(b)) * cmp);
		return out;
	}
	if (by === "simplicity") {
		out.sort((a, b) => {
			return (getAtomicProperties(a).simplicity_score - getAtomicProperties(b).simplicity_score) * cmp;
		});
		return out;
	}
	let key;
	switch (by) {
		case "price":
			key = "price_czk";
			break;
		case "longevity":
			key = "longevity_score";
			break;
		case "repair":
			key = "avg_annual_repair_czk";
			break;
		case "mileage":
			key = "mileage_km";
			break;
		case "year":
			key = "year";
			break;
		case "value":
			key = "_value_score";
			break;
		case "newest":
			key = "scraped_at";
			break;
		case "distance":
			key = "_distance_km";
			break;
		default: key = "longevity_score";
	}
	if (key === "_value_score") for (const c of out) c._value_score = c.price_czk > 0 ? c.longevity_score / (c.price_czk / 1e5) : 0;
	out.sort((a, b) => {
		return ((a[key] ?? Number.MAX_SAFE_INTEGER) - (b[key] ?? Number.MAX_SAFE_INTEGER)) * cmp;
	});
	return out;
}
var PRESETS = [
	{
		id: "",
		label: "All",
		icon: "◫"
	},
	{
		id: "snipe",
		label: "Snipe deals",
		icon: "🔥"
	},
	{
		id: "bulletproof",
		label: "Bulletproof",
		icon: "🛡"
	},
	{
		id: "fewest_parts",
		label: "Fewest parts",
		icon: "⚙"
	},
	{
		id: "naturally_aspirated",
		label: "Naturally aspirated",
		icon: "◯"
	},
	{
		id: "timing_chain",
		label: "Timing chain",
		icon: "⛓"
	},
	{
		id: "frugal",
		label: "Low upkeep",
		icon: "💰"
	},
	{
		id: "low_mileage",
		label: "Low mileage",
		icon: "◎"
	},
	{
		id: "timeless",
		label: "Timeless",
		icon: "★"
	},
	{
		id: "suv",
		label: "SUV",
		icon: "▣"
	}
];
/**
* Derive the feed from raw cars + UI state. All pure — recompute on any signal change.
*/
function createFeed(cars, filter, sortKey, sortDir) {
	const { picks } = usePicks();
	const filtered = createMemo(() => {
		const f = { ...filter() };
		if (f.preset === "saved") f.saved_ids = picks();
		return filterCars(cars(), f);
	});
	const sorted = createMemo(() => sortCars(filtered(), sortKey(), sortDir()));
	const topDeals = createMemo(() => {
		const f = { ...filter() };
		if (f.preset === "saved") f.saved_ids = picks();
		return [...filterCars(cars(), f)].sort((a, b) => dealScore(a) - dealScore(b)).slice(0, 12);
	});
	return {
		cars: cars(),
		filtered,
		sorted,
		topDeals
	};
}
var _tmpl$ = ["<div", " class=\"empty-state\">Loading inventory…</div>"];
var _tmpl$2 = [
	"<section",
	" class=\"hero\"><h1>Know the car you buy.</h1><p class=\"lead\">Prague used cars ranked by what they'll cost to keep alive to 200,000 km — common failures, repair costs, longevity, and price context.</p><div class=\"hero-proof mt-5\"><div><strong>",
	"</strong><span>cars tracked</span></div><div><strong><!--$-->",
	"<!--/--> Kč</strong><span>avg price</span></div><div><strong><!--$-->",
	"<!--/-->/100</strong><span>avg longevity</span></div></div></section>"
];
var _tmpl$3 = [
	"<div",
	" class=\"feed-list surface\">",
	"</div>"
];
var _tmpl$4 = [
	"<div",
	" class=\"feed-grid\">",
	"</div>"
];
var _tmpl$5 = [
	"<div",
	" class=\"db-table-container\"><table class=\"db-table\"><thead><tr><th>#</th><th>Car</th><th>Year</th><th>Mileage</th><th>Price</th><th>Longevity</th><th>Repair/yr</th><th>vs market</th><th>Deal</th><th>Pick</th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$6 = [
	"<section",
	" class=\"chapter\"><div class=\"flex items-center justify-between mb-4 flex-wrap gap-3\"><h2 class=\"chapter__title\">Inventory <span class=\"chapter__subtitle\"><!--$-->",
	"<!--/--> results</span></h2><div class=\"mode-bar\"><div class=\"mode-switch\" role=\"tablist\" aria-label=\"View mode\">",
	"</div></div></div><!--$-->",
	"<!--/--><div class=\"feed-filters__row flex gap-2 mt-3 mb-4 flex-wrap items-center\"><input class=\"annual-km-input\" style=\"",
	"\" placeholder=\"Search make, model, engine…  (/)\"",
	"><select class=\"btn-toggle\"",
	"><option value>All makes</option><!--$-->",
	"<!--/--></select><label class=\"flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]\">Min longevity<input type=\"range\" min=\"0\" max=\"100\"",
	"><span class=\"w-6 text-right\">",
	"</span></label><label class=\"flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]\">Max price<input class=\"annual-km-input\" type=\"number\" min=\"0\" step=\"50000\" placeholder=\"∞\"",
	"></label><select class=\"btn-toggle\"",
	"><option value=\"deal\">Sort: deal score</option><option value=\"longevity\">Sort: longevity</option><option value=\"price\">Sort: price</option><option value=\"value\">Sort: value</option><option value=\"mileage\">Sort: mileage</option><option value=\"year\">Sort: year</option><option value=\"repair\">Sort: repair cost</option></select><button class=\"btn-toggle\">",
	"</button></div><!--$-->",
	"<!--/--></section>"
];
var _tmpl$7 = ["<p", " class=\"text-xs font-mono text-[var(--text-tertiary)] mt-6 mb-4\">Shortcuts: <kbd>/</kbd> search · <kbd>g</kbd> gallery · <kbd>l</kbd> list · <kbd>t</kbd> reader · <kbd>s</kbd> sort dir · <kbd>c</kbd> clear</p>"];
var _tmpl$8 = [
	"<button",
	" class=\"",
	"\"><span class=\"mode-btn__icon\">",
	"</span><span><span class=\"mode-btn__title\">",
	"</span><span class=\"mode-btn__desc\">",
	"</span></span></button>"
];
var _tmpl$9 = [
	"<option",
	">",
	"</option>"
];
var _tmpl$0 = ["<div", " class=\"empty-state\"><div class=\"empty-state__icon\">∅</div><p>No cars match these criteria.</p></div>"];
var _tmpl$1 = [
	"<div",
	" class=\"deal-carousel__viewport\"><button class=\"deal-carousel__nav deal-carousel__nav--prev\" aria-label=\"Previous\">‹</button><div class=\"deal-carousel__track\">",
	"</div><button class=\"deal-carousel__nav deal-carousel__nav--next\" aria-label=\"Next\">›</button></div>"
];
var _tmpl$10 = [
	"<div",
	" class=\"deal-carousel\"><div class=\"flex items-baseline justify-between mb-4 px-1\"><h2 class=\"deal-carousel__title\">Top deals <span class=\"deal-carousel__subtitle\">lowest true cost to 200k</span></h2><span class=\"deal-carousel__count\"><!--$-->",
	"<!--/--> deals</span></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$11 = ["<div", " class=\"deal-carousel__empty\">No deals match the current filter.</div>"];
var _tmpl$12 = [
	"<div",
	" class=\"deal-card__image\"><!--$-->",
	"<!--/--><span class=\"deal-card__rank\">#<!--$-->",
	"<!--/--></span><span class=\"deal-card__score-ring\">",
	"</span></div>"
];
var _tmpl$13 = [
	"<div",
	" class=\"deal-card__body\"><div class=\"deal-card__title\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><div class=\"deal-card__meta\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> km · <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--></div><div class=\"deal-card__metrics\"><div class=\"deal-card__metric\"><span class=\"deal-card__metric-label\">Price</span><span class=\"deal-card__metric-value\">",
	"</span></div><div class=\"deal-card__metric\"><span class=\"deal-card__metric-label\">TCO 5y</span><span class=\"deal-card__metric-value\">",
	"</span></div><div class=\"deal-card__metric\"><span class=\"deal-card__metric-label\">Longevity</span><span class=\"deal-card__metric-value\" style=\"",
	"\">",
	"</span></div><div class=\"deal-card__metric\"><span class=\"deal-card__metric-label\">Repair/yr</span><span class=\"deal-card__metric-value\">",
	"</span></div></div><div class=\"deal-card__price-row\"><span class=\"deal-card__price\"><!--$-->",
	"<!--/--> Kč</span><span class=\"deal-card__tco\">~<!--$-->",
	"<!--/--> TCO</span></div><div class=\"deal-card__tags\"><span class=\"",
	"\">",
	"</span></div></div>"
];
var _tmpl$14 = [
	"<img",
	" alt=\"",
	"\" loading=\"lazy\">"
];
var _tmpl$15 = [
	"<div",
	" class=\"deal-card__img-placeholder\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$16 = [
	"<div",
	" class=\"presets-bar\"><span class=\"presets-label\">PRESETS</span><div class=\"presets-scroll\">",
	"</div></div>"
];
var _tmpl$17 = [
	"<button",
	" class=\"",
	"\"><span>",
	"</span> <!--$-->",
	"<!--/--></button>"
];
var _tmpl$18 = [
	"<span",
	" class=\"item-rank-num\">",
	"</span>"
];
var _tmpl$19 = [
	"<div",
	" class=\"feed-row__thumb\">",
	"</div>"
];
var _tmpl$20 = [
	"<div",
	" class=\"flex flex-col gap-1\"><span class=\"feed-row__title\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></span><span class=\"feed-row__meta\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> km · <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span><div class=\"flex gap-1 items-center flex-wrap\"><span class=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$21 = [
	"<div",
	" class=\"feed-row__stats\"><span class=\"feed-row__price\"><!--$-->",
	"<!--/--> Kč</span><span class=\"",
	"\">",
	"</span><span class=\"feed-row__sub\" style=\"",
	"\">♥ <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/-->/yr</span></div>"
];
var _tmpl$22 = [
	"<button",
	" class=\"",
	"\"",
	">",
	"</button>"
];
var _tmpl$23 = ["<img", " alt loading=\"lazy\">"];
var _tmpl$24 = [
	"<div",
	" class=\"feed-row__thumb feed-row__thumb--placeholder\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$25 = [
	"<span",
	" class=\"",
	"\"><!--$-->",
	"<!--/--> @ <!--$-->",
	"<!--/--></span>"
];
var _tmpl$26 = ["<span", " class=\"tag tag--timeless\">★ TIMELESS</span>"];
var _tmpl$27 = [
	"<div",
	" class=\"feed-card__image\"><!--$-->",
	"<!--/--><span class=\"feed-card__rank-badge\">#<!--$-->",
	"<!--/--></span><button class=\"",
	"\" aria-label=\"Save pick\">",
	"</button></div>"
];
var _tmpl$28 = [
	"<div",
	" class=\"feed-card__body\"><div class=\"feed-card__title\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><div class=\"feed-card__meta\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> km · <!--$-->",
	"<!--/--></div><div class=\"feed-card__metrics\"><div class=\"feed-card__metric\"><span class=\"feed-card__metric-label\">Price</span><span class=\"feed-card__metric-value\">",
	"</span></div><div class=\"feed-card__metric\"><span class=\"feed-card__metric-label\">TCO 5y</span><span class=\"feed-card__metric-value\">",
	"</span></div><div class=\"feed-card__metric\"><span class=\"feed-card__metric-label\">Longevity</span><span class=\"feed-card__metric-value\" style=\"",
	"\">",
	"</span></div><div class=\"feed-card__metric\"><span class=\"feed-card__metric-label\">Simplicity</span><span class=\"feed-card__metric-value\"><!--$-->",
	"<!--/-->/10</span></div></div><div class=\"feed-card__price-row\"><span class=\"feed-card__price\"><!--$-->",
	"<!--/--> Kč</span><span class=\"",
	"\">",
	"</span></div><div class=\"feed-card__tags\"><span class=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$29 = [
	"<div",
	" class=\"feed-card__img-placeholder\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$30 = [
	"<span",
	" class=\"db-table__thumb-placeholder\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span>"
];
var _tmpl$31 = [
	"<span",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></span>"
];
var _tmpl$32 = [
	"<tr",
	" class=\"db-table__row\"><td><span class=\"item-rank-num\">",
	"</span></td><td>",
	"</td><td class=\"font-mono text-sm\">",
	"</td><td class=\"font-mono text-sm\">",
	"</td><td class=\"font-mono text-sm\">",
	"</td><td class=\"font-mono text-sm\" style=\"",
	"\">",
	"</td><td class=\"font-mono text-sm\">",
	"</td><td><span class=\"",
	"\">",
	"</span></td><td><span class=\"",
	"\">",
	"</span></td><td><button class=\"",
	"\">",
	"</button></td></tr>"
];
var id$$ = "src/routes/index.tsx?pick=default&pick=$css&lang.tsx";
function Home() {
	const [cars] = createResource(fetchCars);
	const [searchParams, setSearchParams] = useSearchParams();
	const [query, setQuery] = createSignal("");
	const [preset, setPreset] = createSignal(searchParams.preset || "");
	const [sortKey, setSortKey] = createSignal(searchParams.sort || "deal");
	const [sortDir, setSortDir] = createSignal("asc");
	const [view, setView] = createSignal("list");
	const [maxPrice, setMaxPrice] = createSignal(void 0);
	const [minLongevity, setMinLongevity] = createSignal(0);
	const [make, setMake] = createSignal("");
	const { toggle, has } = usePicks();
	const filter = createMemo(() => ({
		q: query(),
		preset: preset(),
		max_price: maxPrice(),
		min_longevity: minLongevity(),
		make: make() || void 0
	}));
	const feed = createFeed(createMemo(() => cars() ?? []), filter, sortKey, sortDir);
	const makes = createMemo(() => Array.from(new Set((cars() ?? []).map((c) => c.make))).sort());
	const overview = createMemo(() => {
		const list = cars() ?? [];
		const avg = list.length ? Math.round(list.reduce((s, c) => s + c.price_czk, 0) / list.length) : 0;
		const avgLong = list.length ? Math.round(list.reduce((s, c) => s + c.longevity_score, 0) / list.length) : 0;
		return {
			total: list.length,
			avg,
			avgLong
		};
	});
	onMount(() => {
		const handler = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
			if (e.key === "/") e.preventDefault();
			else if (e.key === "g") setView("gallery");
			else if (e.key === "l") setView("list");
			else if (e.key === "t") setView("reader");
			else if (e.key === "c") {
				setQuery("");
				setPreset("");
				setMake("");
				setMaxPrice(void 0);
				setMinLongevity(0);
			} else if (e.key === "s") setSortDir((d) => d === "asc" ? "desc" : "asc");
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	});
	return createComponent(Suspense, {
		get fallback() {
			return ssr(_tmpl$, ssrHydrationKey());
		},
		get children() {
			return createComponent(Show, {
				get when() {
					return cars();
				},
				children: (loaded) => {
					loaded();
					return [
						ssr(_tmpl$2, ssrHydrationKey(), escape(overview().total), escape(fmt(overview().avg)), escape(overview().avgLong)),
						createComponent(DealCarousel, { get cars() {
							return feed.topDeals();
						} }),
						ssr(_tmpl$6, ssrHydrationKey(), escape(feed.sorted().length), escape([
							"list",
							"gallery",
							"reader"
						].map((v) => ssr(_tmpl$8, ssrHydrationKey(), `mode-btn ${view() === v ? "mode-btn--active" : ""}`, v === "list" ? "☰" : v === "gallery" ? "▦" : "▤", v === "list" ? "List" : v === "gallery" ? "Gallery" : "Reader", v === "list" ? "scan rows" : v === "gallery" ? "visual cards" : "data table"))), escape(createComponent(PresetsBar, {
							get active() {
								return preset();
							},
							onSelect: (p) => setPreset(p),
							savedCount: 0
						})), ssrStyleProperty("width:", "100%") + ssrStyleProperty(";max-width:", "240px"), ssrAttribute("value", escape(query(), true), false), ssrAttribute("value", escape(make(), true), false), escape(createComponent(For, {
							get each() {
								return makes();
							},
							children: (m) => ssr(_tmpl$9, ssrHydrationKey() + ssrAttribute("value", escape(m, true), false), escape(m))
						})), ssrAttribute("value", escape(minLongevity(), true), false), escape(minLongevity()), ssrAttribute("value", escape(maxPrice() ?? "", true), false), ssrAttribute("value", escape(sortKey(), true), false), sortDir() === "asc" ? "↑ asc" : "↓ desc", escape(createComponent(Show, {
							get when() {
								return feed.sorted().length > 0;
							},
							get fallback() {
								return ssr(_tmpl$0, ssrHydrationKey());
							},
							get children() {
								return [
									createComponent(Show, {
										get when() {
											return view() === "list";
										},
										get children() {
											return ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(For, {
												get each() {
													return feed.sorted();
												},
												children: (car, i) => createComponent(FeedRow, {
													car,
													get rank() {
														return i() + 1;
													},
													get saved() {
														return has(car.id);
													},
													onToggle: () => toggle(car.id)
												})
											})));
										}
									}),
									createComponent(Show, {
										get when() {
											return view() === "gallery";
										},
										get children() {
											return ssr(_tmpl$4, ssrHydrationKey(), escape(createComponent(For, {
												get each() {
													return feed.sorted();
												},
												children: (car, i) => createComponent(FeedCard, {
													car,
													get rank() {
														return i() + 1;
													},
													get saved() {
														return has(car.id);
													},
													onToggle: () => toggle(car.id)
												})
											})));
										}
									}),
									createComponent(Show, {
										get when() {
											return view() === "reader";
										},
										get children() {
											return ssr(_tmpl$5, ssrHydrationKey(), escape(createComponent(For, {
												get each() {
													return feed.sorted();
												},
												children: (car, i) => createComponent(ReaderRow, {
													car,
													get rank() {
														return i() + 1;
													},
													get saved() {
														return has(car.id);
													},
													onToggle: () => toggle(car.id)
												})
											})));
										}
									})
								];
							}
						}))),
						ssr(_tmpl$7, ssrHydrationKey())
					];
				}
			});
		}
	});
}
function DealCarousel(props) {
	return ssr(_tmpl$10, ssrHydrationKey(), escape(props.cars.length), escape(createComponent(Show, {
		get when() {
			return props.cars.length > 0;
		},
		get fallback() {
			return ssr(_tmpl$11, ssrHydrationKey());
		},
		get children() {
			return ssr(_tmpl$1, ssrHydrationKey(), escape(createComponent(For, {
				get each() {
					return props.cars;
				},
				children: (car, i) => createComponent(DealCard, {
					car,
					get rank() {
						return i() + 1;
					}
				})
			})));
		}
	})));
}
function DealCard(props) {
	const car = props.car;
	const deal = getDealRating(car);
	const img = car.image_url;
	const tco = car.price_czk + car.avg_annual_repair_czk * 5;
	return createComponent(A, {
		get href() {
			return `/cars/${car.id}`;
		},
		"class": "deal-card",
		get classList() {
			return { "deal-card--hot": deal.type === "snipe" };
		},
		get children() {
			return [ssr(_tmpl$12, ssrHydrationKey(), img ? ssr(_tmpl$14, ssrHydrationKey() + ssrAttribute("src", escape(img, true), false), `${escape(car.make, true)} ${escape(car.model, true)}`) : ssr(_tmpl$15, ssrHydrationKey(), escape(car.make[0]), escape(car.model[0])), escape(props.rank), escape(createComponent(ScoreRing, {
				get score() {
					return car.longevity_score;
				},
				size: "sm"
			}))), ssr(_tmpl$13, ssrHydrationKey(), escape(car.make), escape(car.model), escape(car.year), escape(fmt(car.mileage_km)), escape(car.fuel), escape(car.transmission), escape(fmt(car.price_czk)), escape(fmt(tco)), ssrStyleProperty("color:", escape(scoreColor(car.longevity_score), true)), escape(car.longevity_score), escape(fmt(car.avg_annual_repair_czk)), escape(fmt(car.price_czk)), escape(fmt(tco)), `tag ${escape(deal.badge_class, true)}`, escape(deal.label))];
		}
	});
}
function PresetsBar(props) {
	return ssr(_tmpl$16, ssrHydrationKey(), escape(createComponent(For, {
		each: PRESETS,
		children: (p) => ssr(_tmpl$17, ssrHydrationKey(), `preset-chip ${props.active === p.id ? "preset-chip--active" : ""}`, escape(p.icon), escape(p.label))
	})));
}
function FeedRow(props) {
	const car = props.car;
	const deal = getDealRating(car);
	const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
	const urgency = nextUrgency(car.mileage_km, car.common_failures);
	return createComponent(A, {
		get href() {
			return `/cars/${car.id}`;
		},
		"class": "feed-row",
		get children() {
			return [
				ssr(_tmpl$18, ssrHydrationKey(), escape(props.rank)),
				ssr(_tmpl$19, ssrHydrationKey(), car.image_url ? ssr(_tmpl$23, ssrHydrationKey() + ssrAttribute("src", escape(car.image_url, true), false)) : ssr(_tmpl$24, ssrHydrationKey(), escape(car.make[0]), escape(car.model[0]))),
				ssr(_tmpl$20, ssrHydrationKey(), escape(car.make), escape(car.model), escape(car.trim ?? ""), escape(car.year), escape(fmt(car.mileage_km)), escape(car.fuel), escape(car.transmission), car.location_name ? ` · ${escape(car.location_name)}` : "", `tag ${escape(deal.badge_class, true)}`, escape(deal.label), urgency ? ssr(_tmpl$25, ssrHydrationKey(), `tag ${escape(urgency.cls, true)}`, escape(urgency.part), escape(fmt(urgency.trigger_km))) : escape(null), car.timeless ? _tmpl$26[0] + ssrHydrationKey() + _tmpl$26[1] : escape(null)),
				ssr(_tmpl$21, ssrHydrationKey(), escape(fmt(car.price_czk)), `badge ${escape(badge.cls, true)}`, escape(badge.label), ssrStyleProperty("color:", escape(scoreColor(car.longevity_score), true)), escape(car.longevity_score), escape(fmt(car.avg_annual_repair_czk))),
				ssr(_tmpl$22, ssrHydrationKey(), `btn-star-pick ${props.saved ? "btn-star-pick--active" : ""}`, ssrAttribute("aria-label", props.saved ? "Remove from picks" : "Save pick", false), props.saved ? "★" : "☆")
			];
		}
	});
}
function FeedCard(props) {
	const car = props.car;
	const deal = getDealRating(car);
	const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
	const atomic = getAtomicProperties(car);
	const tco = car.price_czk + car.avg_annual_repair_czk * 5;
	return createComponent(A, {
		get href() {
			return `/cars/${car.id}`;
		},
		"class": "feed-card",
		get children() {
			return [ssr(_tmpl$27, ssrHydrationKey(), car.image_url ? ssr(_tmpl$23, ssrHydrationKey() + ssrAttribute("src", escape(car.image_url, true), false)) : ssr(_tmpl$29, ssrHydrationKey(), escape(car.make[0]), escape(car.model[0])), escape(props.rank), `btn-star-pick btn-star-pick--card ${props.saved ? "btn-star-pick--active" : ""}`, props.saved ? "★" : "☆"), ssr(_tmpl$28, ssrHydrationKey(), escape(car.make), escape(car.model), escape(car.year), escape(fmt(car.mileage_km)), escape(car.fuel), escape(fmt(car.price_czk)), escape(fmt(tco)), ssrStyleProperty("color:", escape(scoreColor(car.longevity_score), true)), escape(car.longevity_score), escape(atomic.simplicity_score), escape(fmt(car.price_czk)), `badge ${escape(badge.cls, true)}`, escape(badge.label), `tag ${escape(deal.badge_class, true)}`, escape(deal.label), car.timeless ? _tmpl$26[0] + ssrHydrationKey() + _tmpl$26[1] : escape(null))];
		}
	});
}
function ReaderRow(props) {
	const car = props.car;
	const deal = getDealRating(car);
	const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
	return ssr(_tmpl$32, ssrHydrationKey(), escape(props.rank), escape(createComponent(A, {
		get href() {
			return `/cars/${car.id}`;
		},
		"class": "flex items-center gap-2",
		get children() {
			return [ssr(_tmpl$30, ssrHydrationKey(), escape(car.make[0]), escape(car.model[0])), ssr(_tmpl$31, ssrHydrationKey(), escape(car.make), escape(car.model))];
		}
	})), escape(car.year), escape(fmt(car.mileage_km)), escape(fmt(car.price_czk)), ssrStyleProperty("color:", escape(scoreColor(car.longevity_score), true)), escape(car.longevity_score), escape(fmt(car.avg_annual_repair_czk)), `badge ${escape(badge.cls, true)}`, escape(badge.label), `tag ${escape(deal.badge_class, true)}`, escape(deal.label), `btn-star-pick ${props.saved ? "btn-star-pick--active" : ""}`, props.saved ? "★" : "☆");
}
//#endregion
export { Home as default, id$$ };

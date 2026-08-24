import { A as createResource, M as createSignal, O as createMemo, T as createComponent, a as escape, b as Show, d as ssr, f as ssrAttribute, g as ssrStyleProperty, h as ssrStyle, m as ssrHydrationKey, s as memo, x as Suspense, y as For } from "./_libs/solid-js.mjs";
import { a as useParams, n as fetchCars, s as useSearchParams } from "./_ssr/ssr.mjs";
import { t as A } from "./_ssr/components-CvipLPeZ.mjs";
import { i as scoreColor, n as marketBadge, o as timeAgo, r as nextUrgency, t as fmt } from "./_ssr/format-B71iVV0F.mjs";
import { a as haversineKm, i as getDealRating, o as usePicks, r as getAtomicProperties, t as ScoreRing } from "./_ssr/picks-Cn_YDsTW.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/_id_-Cr98RmNk.js
/**
* Project ownership costs from the car's current mileage to 200,000 km.
* Returns a year-by-year schedule of expected failures + their cost, plus the
* total remaining cost to 200k. Deterministic: a pure function of
* (car, annual_km, target_km). Port of PHP project_to_target().
*/
function projectToTarget(car, annualKm = 15e3, targetKm = 2e5) {
	const current = car.mileage_km;
	const schedule = [];
	let total = 0;
	for (const f of car.common_failures) {
		const trigger = f.trigger_km;
		if (trigger <= current) continue;
		if (trigger > targetKm) continue;
		const yearsUntil = Math.round((trigger - current) / annualKm * 10) / 10;
		const yearNum = Math.ceil(yearsUntil);
		schedule.push({
			part: f.part,
			category: f.category ?? "other",
			trigger_km: trigger,
			cost_czk: f.cost_czk,
			labor_hours: f.labor_hours ?? null,
			difficulty: f.difficulty ?? "shop",
			source_urls: f.source_urls ?? [],
			cost_trend: f.cost_trend ?? null,
			aftermarket_cost_czk: f.aftermarket_cost_czk ?? null,
			used_cost_czk: f.used_cost_czk ?? null,
			in_years: yearsUntil,
			year: yearNum
		});
		total += f.cost_czk;
	}
	const byYearMap = {};
	for (const s of schedule) {
		if (!byYearMap[s.year]) byYearMap[s.year] = {
			year: s.year,
			items: [],
			year_total_czk: 0
		};
		byYearMap[s.year].items.push(s);
		byYearMap[s.year].year_total_czk += s.cost_czk;
	}
	const byYear = Object.keys(byYearMap).map(Number).sort((a, b) => a - b).map((k) => byYearMap[k]);
	return {
		annual_km: annualKm,
		target_km: targetKm,
		current_km: current,
		km_remaining: Math.max(0, targetKm - current),
		years_to_target: Math.round(Math.max(0, targetKm - current) / annualKm * 10) / 10,
		total_remaining_czk: total,
		schedule,
		by_year: byYear
	};
}
/**
* Enhanced similarity scoring: connects vehicles through atomic properties,
* price deltas, and ownership curves. Port of PHP similar_cars().
*/
function similarCars(cars, id, limit = 4) {
	const origin = cars.find((c) => c.id === id);
	if (!origin) return [];
	const originAtomic = getAtomicProperties(origin);
	const scored = [];
	for (const c of cars) {
		if (c.id === id) continue;
		const cAtomic = getAtomicProperties(c);
		const costDiff = Math.abs((c.avg_annual_repair_czk ?? 0) - (origin.avg_annual_repair_czk ?? 0));
		const longDiff = Math.abs((c.longevity_score ?? 0) - (origin.longevity_score ?? 0));
		const transMatch = c.transmission === origin.transmission ? 0 : 15;
		const fuelMatch = c.fuel === origin.fuel ? 0 : 10;
		const chainMatch = cAtomic.is_chain === originAtomic.is_chain ? 0 : 10;
		const priceRatio = origin.price_czk > 0 ? Math.abs(c.price_czk - origin.price_czk) / origin.price_czk : 1;
		const pricePenalty = Math.round(Math.min(50, priceRatio * 40));
		let distancePenalty = 0;
		if (origin.lat != null && origin.lng != null && c.lat != null && c.lng != null) {
			const distKm = haversineKm(origin.lat, origin.lng, c.lat, c.lng);
			distancePenalty = Math.round(Math.min(20, distKm / 10));
		}
		const score = Math.round(costDiff / 500 + longDiff * 1.2 + transMatch + fuelMatch + chainMatch + pricePenalty + distancePenalty);
		const matchPct = Math.max(50, Math.min(99, Math.round(100 - score / 2)));
		scored.push({
			car: c,
			score,
			match_pct: matchPct,
			price_diff: c.price_czk - origin.price_czk,
			longevity_diff: c.longevity_score - origin.longevity_score,
			breakdown: {
				cost_diff: Math.round(costDiff / 500),
				longevity: Math.round(longDiff * 1.2),
				transmission: transMatch,
				fuel: fuelMatch,
				timing_chain: chainMatch,
				price_tier: pricePenalty
			}
		});
	}
	scored.sort((a, b) => a.score - b.score);
	return scored.slice(0, limit);
}
/** Find a car by id. */
function findCar(cars, id) {
	return cars.find((c) => c.id === id);
}
var _tmpl$ = ["<div", " class=\"empty-state\">Loading car…</div>"];
var _tmpl$2 = [
	"<div",
	" class=\"flex items-center gap-2 mt-4 mb-4 text-xs font-mono text-[var(--text-tertiary)]\"><!--$-->",
	"<!--/--><span>/</span><span>",
	"</span><span>/</span><span class=\"text-[var(--text)]\">",
	"</span></div>"
];
var _tmpl$3 = [
	"<div",
	" class=\"detail-hero surface mb-5 relative\"><div class=\"relative\" style=\"",
	"\"><!--$-->",
	"<!--/--><span class=\"detail-hero__rank-badge\">♥ <!--$-->",
	"<!--/--></span></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$4 = [
	"<div",
	" class=\"grid gap-5\" style=\"",
	"\"><div class=\"flex flex-col gap-4\"><div><h1 class=\"text-[var(--text)]\" style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></h1><p class=\"font-mono text-sm text-[var(--text-secondary)] mt-1\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> km · <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></p><div class=\"flex gap-1 mt-3 flex-wrap items-center\"><span class=\"",
	"\">",
	"</span><span class=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><p class=\"text-sm text-[var(--text-secondary)] mt-3\">",
	"</p></div><div class=\"detail-stats\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div class=\"deal-action-panel\"><div class=\"deal-action-panel__grid\"><div class=\"deal-action-card\"><div class=\"deal-action-card__title mb-2\">Source</div><p class=\"text-sm text-[var(--text-secondary)]\">",
	"</p><p class=\"font-mono text-xs text-[var(--text-tertiary)] mt-1\">Seen <!--$-->",
	"<!--/--></p><!--$-->",
	"<!--/--></div><div class=\"deal-action-card deal-action-card--leverage\"><div class=\"deal-action-card__title mb-2\">Buyer leverage</div><ul class=\"leverage-list text-xs\"><li>· <!--$-->",
	"<!--/--></li><li>· <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--></li><li>· DIY accessibility <!--$-->",
	"<!--/-->/10 · simplicity <!--$-->",
	"<!--/-->/10</li><li>· <!--$-->",
	"<!--/--> common failure<!--$-->",
	"<!--/--> documented</li></ul><button class=\"btn-apply mt-3\">",
	"</button></div></div></div></div><div class=\"flex flex-col gap-4\"><div class=\"surface p-4\"><h3 class=\"chapter__title\">Atomic specs</h3><div class=\"atomic-grid mt-3\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div><div class=\"surface p-4\"><h3 class=\"chapter__title\">Cost projection to 200,000 km</h3><div class=\"flex gap-2 items-center mt-3 mb-3\"><label class=\"text-xs font-mono text-[var(--text-secondary)]\">Annual km</label><input class=\"annual-km-input\" type=\"number\"",
	" step=\"1000\"><span class=\"font-mono text-xs text-[var(--text-tertiary)]\">",
	"</span></div><!--$-->",
	"<!--/--></div></div></div>"
];
var _tmpl$5 = [
	"<section",
	" class=\"chapter\"><h3 class=\"chapter__title\">Common failures</h3><div class=\"db-table-container\"><table class=\"repair-table\"><thead><tr><th>Part</th><th>Category</th><th>Trigger</th><th>Cost</th><th>Labor</th><th>Difficulty</th><th>Trend</th></tr></thead><tbody>",
	"</tbody></table></div></section>"
];
var _tmpl$6 = [
	"<section",
	" class=\"chapter\"><h3 class=\"chapter__title\">Similar cars</h3><div class=\"feed-grid\">",
	"</div></section>"
];
var _tmpl$7 = [
	"<section",
	" class=\"mb-6\"><h3 class=\"chapter__title mb-3\">Keep browsing</h3><div class=\"browse-jump-grid\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></section>"
];
var _tmpl$8 = [
	"<img",
	" alt=\"",
	"\" style=\"",
	"\">"
];
var _tmpl$9 = [
	"<div",
	" class=\"w-full h-full flex items-center justify-center text-3xl font-semibold text-[var(--text-tertiary)]\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$0 = [
	"<div",
	" class=\"detail-media__rail\">",
	"</div>"
];
var _tmpl$1 = [
	"<button",
	" class=\"",
	"\"><img",
	" alt></button>"
];
var _tmpl$10 = [
	"<span",
	" class=\"",
	"\">Next: <!--$-->",
	"<!--/--> @ <!--$-->",
	"<!--/--></span>"
];
var _tmpl$11 = ["<span", " class=\"tag tag--timeless\">★ TIMELESS</span>"];
var _tmpl$12 = ["<span", " class=\"tag tag--success\">● fresh</span>"];
var _tmpl$13 = [
	"<a",
	" class=\"btn-source mt-3\"",
	" target=\"_blank\" rel=\"noreferrer\">Open source ↗</a>"
];
var _tmpl$14 = [
	"<div",
	" class=\"timeline\">",
	"</div>"
];
var _tmpl$15 = [
	"<div",
	" class=\"",
	"\"><div class=\"timeline__year\">Year <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> Kč</div><ul class=\"timeline__list\">",
	"</ul></div>"
];
var _tmpl$16 = [
	"<li",
	" class=\"timeline__list-item\"><span class=\"timeline__list-item-part\">",
	"</span><span class=\"font-mono text-sm\">",
	"</span></li>"
];
var _tmpl$17 = [
	"<tr",
	"><td class=\"font-medium\">",
	"</td><td class=\"font-mono text-xs text-[var(--text-tertiary)]\">",
	"</td><td class=\"font-mono text-sm\"><!--$-->",
	"<!--/--> km</td><td class=\"font-mono text-sm\"><!--$-->",
	"<!--/--> Kč</td><td class=\"font-mono text-sm\"><!--$-->",
	"<!--/--> h</td><td><span class=\"tag tag--sm tag--neutral\">",
	"</span></td><td class=\"font-mono text-xs\">",
	"</td></tr>"
];
var _tmpl$18 = [
	"<div",
	" class=\"feed-card__image\" style=\"",
	"\"><!--$-->",
	"<!--/--><span class=\"feed-card__score-ring\" style=\"",
	"\">",
	"</span></div>"
];
var _tmpl$19 = [
	"<div",
	" class=\"feed-card__body\"><div class=\"similar-card__title\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><div class=\"feed-card__meta\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> km · <!--$-->",
	"<!--/-->% match</div><div class=\"feed-card__tags mt-1\"><span class=\"",
	"\">",
	"</span><span class=\"tag tag--sm tag--neutral\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div></div>"
];
var _tmpl$20 = ["<img", " alt loading=\"lazy\">"];
var _tmpl$21 = [
	"<div",
	" class=\"feed-card__img-placeholder\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$22 = ["<span", " class=\"btn-browse-nav__arrow\">←</span>"];
var _tmpl$23 = [
	"<span",
	" class=\"btn-browse-nav__label\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></span>"
];
var _tmpl$24 = ["<span", " class=\"btn-browse-nav__arrow\">→</span>"];
var _tmpl$25 = [
	"<div",
	" class=\"detail-stat\"><div class=\"detail-stat__label\">",
	"</div><div class=\"detail-stat__value\" style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$26 = [
	"<div",
	" class=\"atomic-item\"><span class=\"atomic-item__label\">",
	"</span><span class=\"atomic-item__value\">",
	"</span></div>"
];
var id$$ = "src/routes/cars/[id].tsx?pick=default&pick=$css&lang.tsx";
function CarDetail() {
	const params = useParams();
	const [cars] = createResource(fetchCars);
	const [searchParams] = useSearchParams();
	const car = createMemo(() => findCar(cars() ?? [], params.id ?? ""));
	const { toggle, has } = usePicks();
	const [annualKm, setAnnualKm] = createSignal(15e3);
	const [activeImg, setActiveImg] = createSignal(0);
	const projection = createMemo(() => {
		const c = car();
		if (!c) return null;
		return projectToTarget(c, annualKm(), 2e5);
	});
	const similar = createMemo(() => {
		const c = car();
		if (!c) return [];
		return similarCars(cars() ?? [], c.id, 4);
	});
	const related = createMemo(() => {
		const all = cars() ?? [];
		const idx = all.findIndex((c) => c.id === params.id);
		return {
			prev: idx > 0 ? all[idx - 1] : null,
			next: idx < all.length - 1 ? all[idx + 1] : null
		};
	});
	return createComponent(Suspense, {
		get fallback() {
			return ssr(_tmpl$, ssrHydrationKey());
		},
		get children() {
			return createComponent(Show, {
				get when() {
					return car();
				},
				children: (c) => {
					const deal = getDealRating(c());
					const atomic = getAtomicProperties(c());
					const badge = marketBadge(c().market?.price_vs_market_pct ?? 0);
					const urgency = nextUrgency(c().mileage_km, c().common_failures);
					const imgs = c().media.length > 0 ? c().media.map((m) => m.media_url) : c().image_url ? [c().image_url] : [];
					const proj = projection();
					const tco = c().price_czk + (proj?.total_remaining_czk ?? 0);
					return [
						ssr(_tmpl$2, ssrHydrationKey(), escape(createComponent(A, {
							href: "/",
							children: "← Feed"
						})), escape(c().make), escape(c().model)),
						ssr(_tmpl$3, ssrHydrationKey(), ssrStyleProperty("aspect-ratio:", "16/9") + ssrStyleProperty(";background:", "var(--surface-2)"), imgs.length > 0 ? ssr(_tmpl$8, ssrHydrationKey() + ssrAttribute("src", escape(imgs[activeImg()], true), false), `${escape(c().make, true)} ${escape(c().model, true)}`, ssrStyleProperty("width:", "100%") + ssrStyleProperty(";height:", "100%") + ssrStyleProperty(";object-fit:", "cover")) : ssr(_tmpl$9, ssrHydrationKey(), escape(c().make[0]), escape(c().model[0])), escape(c().longevity_score), imgs.length > 1 && ssr(_tmpl$0, ssrHydrationKey(), escape(createComponent(For, {
							each: imgs,
							children: (src, i) => ssr(_tmpl$1, ssrHydrationKey(), `detail-media__thumb ${activeImg() === i() ? "detail-media__thumb--active" : ""}`, ssrAttribute("src", escape(src, true), false))
						})))),
						ssr(_tmpl$4, ssrHydrationKey(), ssrStyleProperty("grid-template-columns:", "minmax(0,1fr) minmax(0,1fr)"), ssrStyleProperty("font-size:", "var(--font-size-2xl)"), escape(c().make), escape(c().model), escape(c().trim ?? ""), escape(c().year), escape(fmt(c().mileage_km)), escape(c().fuel), escape(c().transmission), c().location_name ? ` · ${escape(c().location_name)}` : "", `tag ${escape(deal.badge_class, true)}`, escape(deal.label), `badge ${escape(badge.cls, true)}`, escape(badge.label), urgency && ssr(_tmpl$10, ssrHydrationKey(), `tag ${escape(urgency.cls, true)}`, escape(urgency.part), escape(fmt(urgency.trigger_km))), c().timeless && _tmpl$11[0] + ssrHydrationKey() + _tmpl$11[1], c().freshness_status === "fresh" && _tmpl$12[0] + ssrHydrationKey() + _tmpl$12[1], escape(deal.summary), escape(createComponent(Stat, {
							label: "Price",
							get value() {
								return `${fmt(c().price_czk)} Kč`;
							}
						})), escape(createComponent(Stat, {
							label: "Longevity",
							get value() {
								return `${c().longevity_score}/100`;
							},
							get color() {
								return scoreColor(c().longevity_score);
							}
						})), escape(createComponent(Stat, {
							label: "Repair/yr",
							get value() {
								return `${fmt(c().avg_annual_repair_czk)} Kč`;
							}
						})), escape(createComponent(Stat, {
							label: "TCO to 200k",
							get value() {
								return `${fmt(tco)} Kč`;
							}
						})), escape(createComponent(Stat, {
							label: "Market avg",
							get value() {
								return memo(() => !!c().market)() ? `${fmt(c().market.avg_price_czk)} Kč` : "—";
							}
						})), escape(createComponent(Stat, {
							label: "Listings",
							get value() {
								return memo(() => !!c().market)() ? `${c().market.total_listings}` : "—";
							}
						})), escape(c().source_name ?? "Curated listing"), escape(timeAgo(c().last_seen_at)), c().source_url != null && ssr(_tmpl$13, ssrHydrationKey(), ssrAttribute("href", escape(c().source_url, true), false)), c().market ? `${escape(Math.abs(c().market.price_vs_market_pct))}% ${c().market.price_vs_market_pct < 0 ? "below" : "above"} market` : "Market data unavailable", escape(atomic.timing), escape(atomic.induction), escape(atomic.diy_score), escape(atomic.simplicity_score), escape(c().common_failures.length), c().common_failures.length === 1 ? "" : "s", has(c().id) ? "★ Saved" : "☆ Save pick", escape(createComponent(AtomicItem, {
							label: "Engine",
							get value() {
								return atomic.engine;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Valvetrain",
							get value() {
								return atomic.timing;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Induction",
							get value() {
								return atomic.induction;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Drivetrain",
							get value() {
								return atomic.drivetrain;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Transmission",
							get value() {
								return atomic.transmission;
							}
						})), escape(createComponent(AtomicItem, {
							label: "DIY score",
							get value() {
								return `${atomic.diy_score}/10`;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Simplicity",
							get value() {
								return `${atomic.simplicity_score}/10`;
							}
						})), escape(createComponent(AtomicItem, {
							label: "Fewest parts",
							get value() {
								return atomic.is_fewest_parts ? "Yes" : "No";
							}
						})), ssrAttribute("value", escape(annualKm(), true), false), proj ? `${escape(fmt(proj.total_remaining_czk))} Kč remaining · ${escape(proj.years_to_target)} yrs` : "", proj && ssr(_tmpl$14, ssrHydrationKey(), escape(createComponent(For, {
							get each() {
								return proj.by_year;
							},
							children: (yr) => {
								const cls = yr.year_total_czk > 3e4 ? "timeline__item--danger" : yr.year_total_czk > 15e3 ? "timeline__item--warning" : "timeline__item--success";
								return ssr(_tmpl$15, ssrHydrationKey(), `timeline__item ${escape(cls, true)}`, escape(yr.year), escape(fmt(yr.year_total_czk)), escape(createComponent(For, {
									get each() {
										return yr.items;
									},
									children: (it) => ssr(_tmpl$16, ssrHydrationKey(), escape(it.part), escape(fmt(it.cost_czk)))
								})));
							}
						})))),
						ssr(_tmpl$5, ssrHydrationKey(), escape(createComponent(For, {
							get each() {
								return c().common_failures;
							},
							children: (f) => ssr(_tmpl$17, ssrHydrationKey(), escape(f.part), escape(f.category), escape(fmt(f.trigger_km)), escape(fmt(f.cost_czk)), escape(f.labor_hours ?? "—"), escape(f.difficulty ?? "shop"), escape(f.cost_trend ?? "—"))
						}))),
						ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(For, {
							get each() {
								return similar();
							},
							children: (s) => {
								const sDeal = getDealRating(s.car);
								return createComponent(A, {
									get href() {
										return `/cars/${s.car.id}`;
									},
									"class": "feed-card",
									get children() {
										return [ssr(_tmpl$18, ssrHydrationKey(), ssrStyleProperty("aspect-ratio:", "16/10"), s.car.image_url ? ssr(_tmpl$20, ssrHydrationKey() + ssrAttribute("src", escape(s.car.image_url, true), false)) : ssr(_tmpl$21, ssrHydrationKey(), escape(s.car.make[0]), escape(s.car.model[0])), ssrStyleProperty("position:", "absolute") + ssrStyleProperty(";top:", "var(--space-2)") + ssrStyleProperty(";right:", "var(--space-2)"), escape(createComponent(ScoreRing, {
											get score() {
												return s.car.longevity_score;
											},
											size: "sm"
										}))), ssr(_tmpl$19, ssrHydrationKey(), escape(s.car.make), escape(s.car.model), escape(s.car.year), escape(fmt(s.car.mileage_km)), escape(s.match_pct), `tag ${escape(sDeal.badge_class, true)}`, escape(sDeal.label), s.price_diff > 0 ? "+" : "", escape(fmt(s.price_diff)))];
									}
								});
							}
						}))),
						ssr(_tmpl$7, ssrHydrationKey(), related().prev && escape(createComponent(A, {
							get href() {
								return `/cars/${related().prev.id}`;
							},
							"class": "btn-browse-nav",
							get children() {
								return [ssr(_tmpl$22, ssrHydrationKey()), ssr(_tmpl$23, ssrHydrationKey(), escape(related().prev.make), escape(related().prev.model))];
							}
						})), related().next && escape(createComponent(A, {
							get href() {
								return `/cars/${related().next.id}`;
							},
							"class": "btn-browse-nav",
							get children() {
								return [ssr(_tmpl$23, ssrHydrationKey(), escape(related().next.make), escape(related().next.model)), ssr(_tmpl$24, ssrHydrationKey())];
							}
						})))
					];
				}
			});
		}
	});
}
function Stat(props) {
	return ssr(_tmpl$25, ssrHydrationKey(), escape(props.label), ssrStyle(props.color ? { color: props.color } : void 0), escape(props.value));
}
function AtomicItem(props) {
	return ssr(_tmpl$26, ssrHydrationKey(), escape(props.label), escape(props.value));
}
//#endregion
export { CarDetail as default, id$$ };

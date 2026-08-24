import { A as createResource, O as createMemo, T as createComponent, a as escape, b as Show, d as ssr, g as ssrStyleProperty, m as ssrHydrationKey, x as Suspense, y as For } from "../_libs/solid-js.mjs";
import { t as fetchAnalytics } from "./ssr.mjs";
import { i as scoreColor, t as fmt } from "./format-B71iVV0F.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/index-Dm_aY_JH.js
var _tmpl$ = ["<div", " class=\"empty-state\">Loading analytics…</div>"];
var _tmpl$2 = ["<section", " class=\"hero\"><h1>Market analytics</h1><p class=\"lead\">Aggregated intelligence across the tracked inventory — prices, longevity, and the failures that actually cost money.</p></section>"];
var _tmpl$3 = [
	"<section",
	" class=\"chapter\"><h2 class=\"chapter__title\">Overview</h2><div class=\"analytics-grid\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></section>"
];
var _tmpl$4 = [
	"<section",
	" class=\"chapter\"><h2 class=\"chapter__title\">Average price by make</h2><div class=\"bar-chart mt-3\">",
	"</div></section>"
];
var _tmpl$5 = [
	"<div",
	" class=\"grid gap-5 mb-6\" style=\"",
	"\"><section><h2 class=\"chapter__title\">Longevity by make</h2><div class=\"bar-chart mt-3\">",
	"</div></section><section><h2 class=\"chapter__title\">Most common failures</h2><div class=\"bar-chart mt-3\">",
	"</div></section></div>"
];
var _tmpl$6 = [
	"<section",
	" class=\"chapter\"><h2 class=\"chapter__title\">Best value</h2><p class=\"text-sm text-[var(--text-secondary)] mb-3\">Highest longevity per Kč spent — the cars that give you the most life for your money.</p><div class=\"db-table-container\"><table class=\"db-table\"><thead><tr><th>#</th><th>Car</th><th>Year</th><th>Price</th><th>Longevity</th><th>Value score</th></tr></thead><tbody>",
	"</tbody></table></div></section>"
];
var _tmpl$7 = [
	"<div",
	" class=\"bar-row\"><span class=\"bar-row__label\"><!--$-->",
	"<!--/--> <span class=\"text-[var(--text-tertiary)]\">(<!--$-->",
	"<!--/-->)</span></span><div class=\"bar-row__track\"><div class=\"bar-row__fill bar-row__fill--gradient\" style=\"",
	"\"></div></div><span class=\"bar-row__value\">",
	"</span></div>"
];
var _tmpl$8 = [
	"<div",
	" class=\"bar-row\"><span class=\"bar-row__label\">",
	"</span><div class=\"bar-row__track\"><div class=\"bar-row__fill\" style=\"",
	"\"></div></div><span class=\"bar-row__value\" style=\"",
	"\">",
	"</span></div>"
];
var _tmpl$9 = [
	"<div",
	" class=\"bar-row\"><span class=\"bar-row__label\" style=\"",
	"\">",
	"</span><div class=\"bar-row__track\"><div class=\"bar-row__fill\" style=\"",
	"\"></div></div><span class=\"bar-row__value\"><!--$-->",
	"<!--/-->×</span></div>"
];
var _tmpl$0 = [
	"<tr",
	" class=\"db-table__row\"><td><span class=\"item-rank-num\">",
	"</span></td><td><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></td><td class=\"font-mono text-sm\">",
	"</td><td class=\"font-mono text-sm\">",
	"</td><td class=\"font-mono text-sm\" style=\"",
	"\">",
	"</td><td class=\"font-mono text-sm font-medium\">",
	"</td></tr>"
];
var _tmpl$1 = [
	"<div",
	" class=\"analytics-card\"><div class=\"analytics-card__label\">",
	"</div><div class=\"analytics-card__value\">",
	"</div></div>"
];
var id$$ = "src/routes/analytics/index.tsx?pick=default&pick=$css&lang.tsx";
function Analytics() {
	const [data] = createResource(fetchAnalytics);
	return createComponent(Suspense, {
		get fallback() {
			return ssr(_tmpl$, ssrHydrationKey());
		},
		get children() {
			return createComponent(Show, {
				get when() {
					return data();
				},
				children: (d) => {
					const maxPrice = createMemo(() => Math.max(...d().price_by_make.map((p) => p.avg_price), 1));
					const maxLong = createMemo(() => Math.max(...d().longevity_by_make.map((l) => l.avg_longevity), 1));
					const maxRepair = createMemo(() => Math.max(...d().common_repairs.map((r) => r.frequency), 1));
					return [
						ssr(_tmpl$2, ssrHydrationKey()),
						ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(Card, {
							label: "Cars tracked",
							get value() {
								return `${d().overview.total_cars}`;
							}
						})), escape(createComponent(Card, {
							label: "Average price",
							get value() {
								return `${fmt(d().overview.avg_price_czk)} Kč`;
							}
						})), escape(createComponent(Card, {
							label: "Average longevity",
							get value() {
								return `${d().overview.avg_longevity}/100`;
							}
						})), escape(createComponent(Card, {
							label: "Makes",
							get value() {
								return `${d().overview.total_makes}`;
							}
						})), escape(createComponent(Card, {
							label: "Last scrape",
							get value() {
								return fmtDate(d().overview.last_scrape_at);
							}
						}))),
						ssr(_tmpl$4, ssrHydrationKey(), escape(createComponent(For, {
							get each() {
								return d().price_by_make;
							},
							children: (p) => ssr(_tmpl$7, ssrHydrationKey(), escape(p.make), escape(p.count), ssrStyleProperty("width:", `${escape(p.avg_price, true) / escape(maxPrice(), true) * 100}%`), escape(fmt(p.avg_price)))
						}))),
						ssr(_tmpl$5, ssrHydrationKey(), ssrStyleProperty("grid-template-columns:", "minmax(0,1fr) minmax(0,1fr)"), escape(createComponent(For, {
							get each() {
								return d().longevity_by_make;
							},
							children: (l) => ssr(_tmpl$8, ssrHydrationKey(), escape(l.make), ssrStyleProperty("width:", `${escape(l.avg_longevity, true) / escape(maxLong(), true) * 100}%`) + ssrStyleProperty(";background:", escape(scoreColor(l.avg_longevity), true)), ssrStyleProperty("color:", escape(scoreColor(l.avg_longevity), true)), escape(l.avg_longevity))
						})), escape(createComponent(For, {
							get each() {
								return d().common_repairs;
							},
							children: (r) => ssr(_tmpl$9, ssrHydrationKey(), ssrStyleProperty("font-size:", "11px"), escape(r.part), ssrStyleProperty("width:", `${escape(r.frequency, true) / escape(maxRepair(), true) * 100}%`) + ssrStyleProperty(";background:", "var(--warning)"), escape(r.frequency))
						}))),
						ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(For, {
							get each() {
								return d().best_value;
							},
							children: (b, i) => ssr(_tmpl$0, ssrHydrationKey(), escape(i()) + 1, escape(b.make), escape(b.model), escape(b.year), escape(fmt(b.price_czk)), ssrStyleProperty("color:", escape(scoreColor(b.longevity_score), true)), escape(b.longevity_score), escape(b.value_score))
						})))
					];
				}
			});
		}
	});
}
function Card(props) {
	return ssr(_tmpl$1, ssrHydrationKey(), escape(props.label), escape(props.value));
}
function fmtDate(dt) {
	return dt ? dt.slice(0, 10) : "—";
}
//#endregion
export { Analytics as default, id$$ };

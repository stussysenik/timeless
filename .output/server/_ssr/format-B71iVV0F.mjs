//#region node_modules/.nitro/vite/services/ssr/_build/assets/format-B71iVV0F.js
/** Format an integer with space thousands separators, matching PHP number_format(). */
function fmt(n) {
	return n.toLocaleString("en-US").replace(/,/g, " ");
}
/** Approximate "Xm ago / Xh ago / Xd ago" from an ISO timestamp. */
function timeAgo(dt) {
	if (!dt || dt === "now") return "just now";
	const diffMs = Date.now() - new Date(dt).getTime();
	const diffMin = Math.floor(diffMs / 6e4);
	if (diffMin < 60) return `${Math.max(1, diffMin)}m ago`;
	if (diffMin < 1440) return `${Math.floor(diffMin / 60)}h ago`;
	return `${Math.floor(diffMin / 1440)}d ago`;
}
/** CSS color variable for a longevity score. */
function scoreColor(s) {
	if (s >= 85) return "var(--success)";
	if (s >= 70) return "var(--warning)";
	return "var(--danger)";
}
/** Inline SVG ring for a longevity score (0-100). */
function scoreRingInner(score) {
	const radius = 14;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - score / 100 * circumference;
	return `<svg viewBox="0 0 32 32"><circle class="score-ring__track" cx="16" cy="16" r="${radius}"/><circle class="score-ring__fill" cx="16" cy="16" r="${radius}" stroke="${scoreColor(score)}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/></svg><span class="score-ring__label">${score}</span>`;
}
/** Market badge label + class for a car's price-vs-market percentage. */
function marketBadge(pct) {
	return {
		cls: pct > 5 ? "badge--above" : pct < -5 ? "badge--below" : "badge--market",
		label: pct > 5 ? `+${pct}%` : pct < -5 ? `${pct}%` : "market"
	};
}
/** Next-urgency tag for the most-imminent upcoming failure. */
function nextUrgency(mileageKm, failures) {
	for (const f of failures) if (f.trigger_km > mileageKm) {
		const kmLeft = f.trigger_km - mileageKm;
		const cls = kmLeft < 5e3 ? "tag--danger" : kmLeft < 15e3 ? "tag--warning" : "";
		return {
			part: f.part,
			trigger_km: f.trigger_km,
			cls
		};
	}
	return null;
}
//#endregion
export { scoreRingInner as a, scoreColor as i, marketBadge as n, timeAgo as o, nextUrgency as r, fmt as t };

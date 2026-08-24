import { d as ssr, g as ssrStyleProperty, m as ssrHydrationKey } from "../_libs/solid-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/privacy-PhKeYUMm.js
var _tmpl$ = [
	"<section",
	" class=\"chapter\" style=\"",
	"\"><h1 style=\"",
	"\">Privacy</h1><p class=\"lead mt-3\">Timeless collects almost nothing about you.</p><h2 class=\"chapter__title mt-6\">What we store</h2><p class=\"text-sm text-[var(--text-secondary)]\">Your saved car picks are stored <em>only</em> in your browser's local storage. We do not create accounts, and we do not server-side store your picks or browsing history.</p><h2 class=\"chapter__title mt-6\">Analytics & tracking</h2><p class=\"text-sm text-[var(--text-secondary)]\">There are no third-party trackers, no advertising cookies, and no fingerprinting scripts. Page rendering is handled by SolidStart; the stylesheet is atomic CSS with no external font or script CDNs required.</p><h2 class=\"chapter__title mt-6\">Data processed</h2><p class=\"text-sm text-[var(--text-secondary)]\">The only personal data processed is the optional search/filter state in your current session. The JSON API serves only public listing intelligence.</p></section>"
];
function Privacy() {
	return ssr(_tmpl$, ssrHydrationKey(), ssrStyleProperty("max-width:", "70ch"), ssrStyleProperty("font-size:", "var(--font-size-2xl)"));
}
//#endregion
export { Privacy as default };

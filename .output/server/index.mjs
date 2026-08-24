globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"1d6-4IDQvVT+zgHcgsJWaE0dvqXrUro\"",
		"mtime": "2026-08-24T00:30:25.384Z",
		"size": 470,
		"path": "../public/favicon.svg"
	},
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"1131-KPZk5gfWMfI4CpcavkEfFXqBgmY\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 4401,
		"path": "../public/.vite/manifest.json"
	},
	"/_build/assets/_id_-BPZO4z0l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44d2-zKZKjevmlbtiVLunx399kltgqgU\"",
		"mtime": "2026-08-24T00:30:23.352Z",
		"size": 17618,
		"path": "../public/_build/assets/_id_-BPZO4z0l.js"
	},
	"/_build/assets/_id_-CFd9UC8r.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"6d2-KjZmLx9cy099kbcHbR0+dn40b58\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 1746,
		"path": "../public/_build/assets/_id_-CFd9UC8r.css"
	},
	"/_build/assets/components-BRd7pxLw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35b-KVydjhCgwQkVfUF3DavPdGucOFA\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 859,
		"path": "../public/_build/assets/components-BRd7pxLw.js"
	},
	"/_build/assets/entry-client-Ce_y_OXm.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"b1e6-FaiDXaFLQXZ3HygGkQv586Ws1VE\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 45542,
		"path": "../public/_build/assets/entry-client-Ce_y_OXm.css"
	},
	"/_build/assets/entry-client-Dyisfpjs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e3e-tkNMi3LlrNapPHTAut3mU9QSVQA\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 20030,
		"path": "../public/_build/assets/entry-client-Dyisfpjs.js"
	},
	"/_build/assets/faq-DBV0C5ED.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96c-nvAIe/5aTUrlYLsqVr1PgGZkHjo\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 2412,
		"path": "../public/_build/assets/faq-DBV0C5ED.js"
	},
	"/_build/assets/faq-DdKp3Eep.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"389-QgmDDg5TvFqP5Jro1OYWBtmMrik\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 905,
		"path": "../public/_build/assets/faq-DdKp3Eep.css"
	},
	"/_build/assets/index-BV7d1BVh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52e6-3EUWPywulisb3S0RRywpg4ja+JU\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 21222,
		"path": "../public/_build/assets/index-BV7d1BVh.js"
	},
	"/_build/assets/index-CO4MdNUb.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"2e3-cFnOrLiCr0gY2Zyeq0Jc94FCvyU\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 739,
		"path": "../public/_build/assets/index-CO4MdNUb.css"
	},
	"/_build/assets/index-DaWB3ULf.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"54e-yOi05M4Ya0Eam6fhzcxKYpp/OBM\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 1358,
		"path": "../public/_build/assets/index-DaWB3ULf.css"
	},
	"/_build/assets/index-Sc-Jt3uN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e7-7aM4W2ozZX9JUKEZXRW1oDKrD4o\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 5351,
		"path": "../public/_build/assets/index-Sc-Jt3uN.js"
	},
	"/_build/assets/methodology-DTAWnyGM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a34-e7EZmhhLnGYmsOoAzIIT2Xz/2Bs\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 2612,
		"path": "../public/_build/assets/methodology-DTAWnyGM.js"
	},
	"/_build/assets/methodology-DU5ESLAA.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"283-erMKPJJRfHSjDcy+d7N/ycWPrwY\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 643,
		"path": "../public/_build/assets/methodology-DU5ESLAA.css"
	},
	"/_build/assets/picks-CALv8cGS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19ba-6QFVATV7Jmxe+Idj4TlxKaVPf4E\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 6586,
		"path": "../public/_build/assets/picks-CALv8cGS.js"
	},
	"/_build/assets/privacy-BGP71rMh.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"183-ZsJKpwhriUX4YxbU3BBnWVhEfbQ\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 387,
		"path": "../public/_build/assets/privacy-BGP71rMh.css"
	},
	"/_build/assets/privacy-D3YuZEiP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"471-R8xtNL6MkZT3Ds4wvwlIB/q4AAE\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 1137,
		"path": "../public/_build/assets/privacy-D3YuZEiP.js"
	},
	"/_build/assets/routing-zC5GQuW0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8c-oEaIsOIMaTu5fHqdF3oALzXly/E\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 8076,
		"path": "../public/_build/assets/routing-zC5GQuW0.js"
	},
	"/_build/assets/server-Vw1TvRbu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99b-crJNcFtu4jWx6gEbVcWhltlMPP4\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 2459,
		"path": "../public/_build/assets/server-Vw1TvRbu.js"
	},
	"/_build/assets/shared-5rcBj3DP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87ca-VCXmVEfuDBD8C9h6uehjyyC+c/s\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 34762,
		"path": "../public/_build/assets/shared-5rcBj3DP.js"
	},
	"/_build/assets/terms-B5sPFRTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b8-/azg798xVz0CT49gfCTnXJUJveA\"",
		"mtime": "2026-08-24T00:30:23.354Z",
		"size": 1208,
		"path": "../public/_build/assets/terms-B5sPFRTR.js"
	},
	"/_build/assets/web-D8AaPdFK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6972-vlcOC1/iCW/Um1XKD7Kcb0q2XlM\"",
		"mtime": "2026-08-24T00:30:23.355Z",
		"size": 26994,
		"path": "../public/_build/assets/web-D8AaPdFK.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/_build/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/"), l = s.length;
		if (l > 1) {
			if (s[1] === "_build") {
				if (l > 2) {
					if (s[2] === "assets") r.unshift({
						data: $0,
						params: { "_": s.slice(3).join("/") }
					});
				}
			}
		}
		return r;
	};
})();
var _lazy_zHlhER = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_zHlhER
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };

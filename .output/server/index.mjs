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
		"etag": "\"1d9-IalIMBXMaT50X+F2qPi6smGFGTc\"",
		"mtime": "2026-08-25T01:11:14.986Z",
		"size": 473,
		"path": "../public/favicon.svg"
	},
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"1db5-QPPnUNCfp+Z72cjJJXdk55+hfyM\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 7605,
		"path": "../public/.vite/manifest.json"
	},
	"/analytics/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9971-1egEeiN0Sd9od2YGGqXYmo7/9EQ\"",
		"mtime": "2026-08-25T01:11:58.460Z",
		"size": 39281,
		"path": "../public/analytics/index.html"
	},
	"/faq/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"1825-EsLSKCeJJHMdhJ3RcSE1hJ1kLOE\"",
		"mtime": "2026-08-25T01:11:58.328Z",
		"size": 6181,
		"path": "../public/faq/index.html"
	},
	"/methodology/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"151a-RZRhb2i0rI6y5epQbFfRyIHP5Ng\"",
		"mtime": "2026-08-25T01:11:58.300Z",
		"size": 5402,
		"path": "../public/methodology/index.html"
	},
	"/_build/assets/ScoreRing-DFxffp_E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a-ThQJVtd0eAvm3xzYzSnpOeb2qHk\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 330,
		"path": "../public/_build/assets/ScoreRing-DFxffp_E.js"
	},
	"/_build/assets/_id_-S1epNvB6.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"830-o3mwwGBGV7yIyeACpH9lIZcMxZ0\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 2096,
		"path": "../public/_build/assets/_id_-S1epNvB6.css"
	},
	"/_build/assets/_id_-WetDX34u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5386-oYm6TVOTJqkxXOp4sSUkYp44i38\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 21382,
		"path": "../public/_build/assets/_id_-WetDX34u.js"
	},
	"/_build/assets/activity-ClffY-Cz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c1e-HZ9WXv07y8KyeBDb4cJYtm+SBE8\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 3102,
		"path": "../public/_build/assets/activity-ClffY-Cz.js"
	},
	"/_build/assets/components-BsZpZUIV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"365-GAv3Dkyd3WpaD5lSXDRz8MGzY8A\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 869,
		"path": "../public/_build/assets/components-BsZpZUIV.js"
	},
	"/_build/assets/core-BK1d-RPn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a-dINfVcJRrqD4iT3XHCMWz9qE4L0\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 58,
		"path": "../public/_build/assets/core-BK1d-RPn.js"
	},
	"/_build/assets/deals-DhKwr1MX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6-2Oaw4tznZWiBoAcb3clPL+ThMVQ\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 982,
		"path": "../public/_build/assets/deals-DhKwr1MX.js"
	},
	"/_build/assets/entry-client-CbP5pDiB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5616-EwwC8ek8kQpAZfOF5yyXg7pAagY\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 22038,
		"path": "../public/_build/assets/entry-client-CbP5pDiB.js"
	},
	"/_build/assets/entry-client-DTCvGVQR.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"d562-vDOkTMnDLcK0lsoh4G7dQVadqvk\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 54626,
		"path": "../public/_build/assets/entry-client-DTCvGVQR.css"
	},
	"/_build/assets/faq-DCcGwoJH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a2-Go6TO5XntBL5kwb7VaeqDIPoR7E\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 2466,
		"path": "../public/_build/assets/faq-DCcGwoJH.js"
	},
	"/_build/assets/filter-CxjVQ1Iu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16ef-2TYAvrdiQqC5+9p3gZpDTWEIyMw\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 5871,
		"path": "../public/_build/assets/filter-CxjVQ1Iu.js"
	},
	"/_build/assets/faq-D_iVnJUW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"4d7-CRHx2wJYrbGUhIQSq9/Bpb0nw18\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 1239,
		"path": "../public/_build/assets/faq-D_iVnJUW.css"
	},
	"/_build/assets/garage-BwMhEIWG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47f-ZVdVlkhClCAOyNzBRyaU0Ov6AtI\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 1151,
		"path": "../public/_build/assets/garage-BwMhEIWG.js"
	},
	"/_build/assets/garage-C-05sMJA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cac-yNDqj1slMzHkyfaghLd7W9dKZj8\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 7340,
		"path": "../public/_build/assets/garage-C-05sMJA.js"
	},
	"/terms/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"f74-eRSON1w7p7A6IjzsFKRDRAPLv6Q\"",
		"mtime": "2026-08-25T01:11:58.340Z",
		"size": 3956,
		"path": "../public/terms/index.html"
	},
	"/_build/assets/index-0r3bc9g5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1570-uNRGAFXstmVdivVYmOiPrjiqUag\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 5488,
		"path": "../public/_build/assets/index-0r3bc9g5.js"
	},
	"/privacy/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"f2d-mcFZZmsL8M97CZhcrOgMzPRv8nU\"",
		"mtime": "2026-08-25T01:11:58.354Z",
		"size": 3885,
		"path": "../public/privacy/index.html"
	},
	"/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"fbc89-aNwWwfRiNEPiUl22vkocoxuh9EM\"",
		"mtime": "2026-08-25T01:11:58.279Z",
		"size": 1031305,
		"path": "../public/index.html"
	},
	"/garage/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"999b3-QXYomiCA8DjcaOJHZeFHkz/z3rg\"",
		"mtime": "2026-08-25T01:11:58.370Z",
		"size": 629171,
		"path": "../public/garage/index.html"
	},
	"/activity/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"99910-OLc/uFzYkslH9snOA3mIXql6wZA\"",
		"mtime": "2026-08-25T01:11:58.407Z",
		"size": 629008,
		"path": "../public/activity/index.html"
	},
	"/_build/assets/index-6TGjBvUw.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"3a1-apYEhgmHJ7OF/PXxNLAgg6sxwv8\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 929,
		"path": "../public/_build/assets/index-6TGjBvUw.css"
	},
	"/_build/assets/index-C7xjvI7R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"244-w2eADMDvn3gAICYetiAhBCCUg24\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 580,
		"path": "../public/_build/assets/index-C7xjvI7R.js"
	},
	"/_build/assets/index-CKUwXGZZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26633-ndpGG6v0tfUGk2T/7D/6UAdUdvQ\"",
		"mtime": "2026-08-25T01:11:36.118Z",
		"size": 157235,
		"path": "../public/_build/assets/index-CKUwXGZZ.js"
	},
	"/_build/assets/index-FpqPF6Nm.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1b9-gv5XB4esCdli3Rv5Q4tjWniA+ys\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 441,
		"path": "../public/_build/assets/index-FpqPF6Nm.css"
	},
	"/_build/assets/index-o06WV8Au.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"240a-g1F0ouCK9dYq4b7P/PL/3X5PXuI\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 9226,
		"path": "../public/_build/assets/index-o06WV8Au.js"
	},
	"/_build/assets/lib-gByy9YpT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e57-8FmIWZUkJ7bom+cCytaFEqTy0C4\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 15959,
		"path": "../public/_build/assets/lib-gByy9YpT.js"
	},
	"/_build/assets/methodology-8UXxrtkX.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"3d7-WGaztEHd929M+A1jgMaKSvMOPlE\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 983,
		"path": "../public/_build/assets/methodology-8UXxrtkX.css"
	},
	"/_build/assets/methodology-ZAQuFYWL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"abc-4EWdZZA/igeJoDEOsuD/uRo3f84\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 2748,
		"path": "../public/_build/assets/methodology-ZAQuFYWL.js"
	},
	"/_build/assets/photo-3DBzHClR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215-+QvCTNsoOlCI85XHaCd6h7fpZm0\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 533,
		"path": "../public/_build/assets/photo-3DBzHClR.js"
	},
	"/_build/assets/privacy-CJtO-pcv.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"275-PpNeQaZO2bmvA7iY7M/FzKsE5Qk\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 629,
		"path": "../public/_build/assets/privacy-CJtO-pcv.css"
	},
	"/_build/assets/privacy-DrJWOKjd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4bf-km4cFhlrOgPHgkddHS71yEBKN/c\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 1215,
		"path": "../public/_build/assets/privacy-DrJWOKjd.js"
	},
	"/_build/assets/routing-CfEF8x_5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d49-wo1YrK1ROd8wMPo19TUQCY+BJtc\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 7497,
		"path": "../public/_build/assets/routing-CfEF8x_5.js"
	},
	"/_build/assets/server-7p5gp8ni.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a9-bpyi7UxLJLur2QndfDImJcipT1k\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 2473,
		"path": "../public/_build/assets/server-7p5gp8ni.js"
	},
	"/_build/assets/shared-5rcBj3DP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87ca-VCXmVEfuDBD8C9h6uehjyyC+c/s\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 34762,
		"path": "../public/_build/assets/shared-5rcBj3DP.js"
	},
	"/_build/assets/shops-CMk3ku8L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6bc-XYj0uM2YHYj8jKbNNJamKqrCIQ4\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 1724,
		"path": "../public/_build/assets/shops-CMk3ku8L.js"
	},
	"/_build/assets/sort-CBENWIhW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ac-+S+bU9gbcJ09cBQgvHsVLbdQPgs\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 940,
		"path": "../public/_build/assets/sort-CBENWIhW.js"
	},
	"/_build/assets/terms-BZOZYMS7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"506-w/dZvj8jeoFW8tbcENc59xN+vBc\"",
		"mtime": "2026-08-25T01:11:36.119Z",
		"size": 1286,
		"path": "../public/_build/assets/terms-BZOZYMS7.js"
	},
	"/_build/assets/web-CrSTe0ot.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"707a-sdMHavTCg/mcGbtO3S4Wbj2cB/0\"",
		"mtime": "2026-08-25T01:11:36.120Z",
		"size": 28794,
		"path": "../public/_build/assets/web-CrSTe0ot.js"
	},
	"/assets/cars/acura-tl-2007-manual.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e58-MHZ42vT9fpbyLOOFFMBcaqLpPq4\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7768,
		"path": "../public/assets/cars/acura-tl-2007-manual.svg"
	},
	"/assets/cars/acura-tl-2007-manual.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e4f-vH0teYOekXXG3GAh2mHVIga02Jk\"",
		"mtime": "2026-08-25T01:11:14.986Z",
		"size": 7759,
		"path": "../public/assets/cars/acura-tl-2007-manual.jpg"
	},
	"/assets/cars/alfa-romeo-giulia-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e55-AtmOfnXzim6Xz/g9fdQgpA2yO6I\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7765,
		"path": "../public/assets/cars/alfa-romeo-giulia-2017.jpg"
	},
	"/assets/cars/alfa-romeo-giulia-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e5e-qlwCi0vgdMydsAkAPiVUAqmf4Mc\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7774,
		"path": "../public/assets/cars/alfa-romeo-giulia-2017.svg"
	},
	"/assets/cars/audi-a3-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e58-WBIW2tjAguc4BUImVj3W1vArJaM\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7768,
		"path": "../public/assets/cars/audi-a3-2015.jpg"
	},
	"/assets/cars/audi-a3-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e61-kT4mcuUid1VfVIb7zJc0fMGz4Rw\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7777,
		"path": "../public/assets/cars/audi-a3-2015.svg"
	},
	"/assets/cars/audi-a4-2012.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e7a-33p1V6FLFGqCmsDx1HHJO+GtEfA\"",
		"mtime": "2026-08-25T01:11:14.998Z",
		"size": 7802,
		"path": "../public/assets/cars/audi-a4-2012.jpg"
	},
	"/assets/cars/audi-a4-2012.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e83-ajOxeuXZPtnVY+FVKRILSylSV9g\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7811,
		"path": "../public/assets/cars/audi-a4-2012.svg"
	},
	"/assets/cars/audi-a6-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e79-8stvlFuQ2AcpYBg17R8m7BhaizI\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7801,
		"path": "../public/assets/cars/audi-a6-2016.jpg"
	},
	"/assets/cars/audi-a6-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e82-feFOiArb9mBIXMrzmR9+nZEgObM\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7810,
		"path": "../public/assets/cars/audi-a6-2016.svg"
	},
	"/assets/cars/bmw-320d-2014.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e4f-uorbW35Lv5CsSmDVRky9Aw3pmjI\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7759,
		"path": "../public/assets/cars/bmw-320d-2014.jpg"
	},
	"/assets/cars/bmw-320d-2014.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e58-U40I/U6NEA32vupiy3E1yM6xc4Y\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7768,
		"path": "../public/assets/cars/bmw-320d-2014.svg"
	},
	"/assets/cars/bmw-335i-2010-n54.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e6b-VPf2VMu82U2njhNjY2JgF6vUoAw\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7787,
		"path": "../public/assets/cars/bmw-335i-2010-n54.jpg"
	},
	"/assets/cars/bmw-335i-2010-n54.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e74-0FVH04tce9otHy8gBmhQfr9VOx4\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7796,
		"path": "../public/assets/cars/bmw-335i-2010-n54.svg"
	},
	"/assets/cars/bmw-520d-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e82-XZwRGws4Gf6AvQChYXmCApSBkig\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7810,
		"path": "../public/assets/cars/bmw-520d-2017.jpg"
	},
	"/assets/cars/bmw-520d-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8b-+0sPhwkkIXy9MtnjM8nP9ATFn1o\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7819,
		"path": "../public/assets/cars/bmw-520d-2017.svg"
	},
	"/assets/cars/citroen-c5-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e85-lhd3fa2h8Y1g95/kCUDF7WXb2Y4\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7813,
		"path": "../public/assets/cars/citroen-c5-2016.jpg"
	},
	"/assets/cars/citroen-c5-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8e-rDIZ7fg+SPELEk+4+C4t+PJ/rnc\"",
		"mtime": "2026-08-25T01:11:14.999Z",
		"size": 7822,
		"path": "../public/assets/cars/citroen-c5-2016.svg"
	},
	"/assets/cars/dacia-duster-2019.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0d-J+4DDHANyU7zs6f+vOoaPgF7PnI\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7949,
		"path": "../public/assets/cars/dacia-duster-2019.jpg"
	},
	"/assets/cars/dacia-duster-2019.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f16-iG5yV9VUccKnFrUaH3lhaHzGnzs\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7958,
		"path": "../public/assets/cars/dacia-duster-2019.svg"
	},
	"/assets/cars/fiat-500-2014.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5e-pUaoePhonn6D/DnbO6L9nucfZFU\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7774,
		"path": "../public/assets/cars/fiat-500-2014.jpg"
	},
	"/assets/cars/fiat-500-2014.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e67-r8o0eP15UV3dJBHJPhDW7VaJ2JA\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7783,
		"path": "../public/assets/cars/fiat-500-2014.svg"
	},
	"/assets/cars/ford-focus-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5c-PBn54WizZO4FgewmpJGIkGiNwgA\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7772,
		"path": "../public/assets/cars/ford-focus-2015.jpg"
	},
	"/assets/cars/ford-focus-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e65-T2SKLUR3SNIvLMpgnWwZ2NimnYk\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7781,
		"path": "../public/assets/cars/ford-focus-2015.svg"
	},
	"/assets/cars/ford-kuga-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0a-sqdx6YaRpSavJShacVd1gnMahys\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7946,
		"path": "../public/assets/cars/ford-kuga-2017.jpg"
	},
	"/assets/cars/ford-kuga-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f13-n94qNyiSZhRWMtegqwCvvOpKkfA\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7955,
		"path": "../public/assets/cars/ford-kuga-2017.svg"
	},
	"/assets/cars/genesis-g70-2019.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e52-htqT3j8RxnmPIIIlMQzfLusPqHE\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7762,
		"path": "../public/assets/cars/genesis-g70-2019.jpg"
	},
	"/assets/cars/genesis-g70-2019.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e5b-r28NTLSsJzrUD1P7FliOAtkmkOg\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7771,
		"path": "../public/assets/cars/genesis-g70-2019.svg"
	},
	"/assets/cars/honda-accord-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e50-W/Z6UhBiErFOzJsebpDlj7kESBg\"",
		"mtime": "2026-08-25T01:11:15.000Z",
		"size": 7760,
		"path": "../public/assets/cars/honda-accord-2015.jpg"
	},
	"/assets/cars/honda-accord-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e59-Yy+Ywqb1aqngNz9SNu5wxWwMJSU\"",
		"mtime": "2026-08-25T01:11:15.001Z",
		"size": 7769,
		"path": "../public/assets/cars/honda-accord-2015.svg"
	},
	"/assets/cars/honda-civic-2014-manual.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5f-bFsESpj4abIR36hVhxDomL0dfAo\"",
		"mtime": "2026-08-25T01:11:15.010Z",
		"size": 7775,
		"path": "../public/assets/cars/honda-civic-2014-manual.jpg"
	},
	"/assets/cars/honda-civic-2014-manual.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e68-9VEZHYxReJCIQ88MkFyVeD8PznU\"",
		"mtime": "2026-08-25T01:11:15.006Z",
		"size": 7784,
		"path": "../public/assets/cars/honda-civic-2014-manual.svg"
	},
	"/assets/cars/honda-crv-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f07-irQ6Lx5/tjX+WRMOM5agNQlONcw\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7943,
		"path": "../public/assets/cars/honda-crv-2016.jpg"
	},
	"/assets/cars/honda-crv-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f10-z8twGHA4EePRJgp1cinPskKrpd0\"",
		"mtime": "2026-08-25T01:11:15.020Z",
		"size": 7952,
		"path": "../public/assets/cars/honda-crv-2016.svg"
	},
	"/assets/cars/hyundai-i30-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e85-3qzFt6p0vY1KUbAARVQAdTzVcYA\"",
		"mtime": "2026-08-25T01:11:15.006Z",
		"size": 7813,
		"path": "../public/assets/cars/hyundai-i30-2015.jpg"
	},
	"/assets/cars/hyundai-i30-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8e-eNLACzXo4QTPA6Im/hQQJ43lU1o\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7822,
		"path": "../public/assets/cars/hyundai-i30-2015.svg"
	},
	"/assets/cars/infiniti-fx35-2005.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f07-7fEejrKG0OusiNhqnGj1ZQr63N8\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7943,
		"path": "../public/assets/cars/infiniti-fx35-2005.jpg"
	},
	"/assets/cars/infiniti-fx35-2005.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f10-sq1pL7Ms8dYzo8bLHo5sBlvAToY\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7952,
		"path": "../public/assets/cars/infiniti-fx35-2005.svg"
	},
	"/assets/cars/jaguar-xf-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e48-TO5w60cZ2juvPwE0JiPszZM6v7k\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7752,
		"path": "../public/assets/cars/jaguar-xf-2016.jpg"
	},
	"/assets/cars/jaguar-xf-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e51-5Hi2IDW5In5uJ+l915/YqzMOF0w\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7761,
		"path": "../public/assets/cars/jaguar-xf-2016.svg"
	},
	"/assets/cars/kia-ceed-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e80-I7I8sQ6A/0huJo/XpQDZyNdHmjI\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7808,
		"path": "../public/assets/cars/kia-ceed-2016.jpg"
	},
	"/assets/cars/kia-sportage-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f07-7xE3XK+FRalqrGKu4+0kkWHhg0k\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7943,
		"path": "../public/assets/cars/kia-sportage-2017.jpg"
	},
	"/assets/cars/kia-ceed-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e89-Yy1wF+Fn245dNde4+ZWi4VO3q88\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7817,
		"path": "../public/assets/cars/kia-ceed-2016.svg"
	},
	"/assets/cars/kia-sportage-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f10-cFsnsgm5Zj/MuDTgyY0cd845hVU\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7952,
		"path": "../public/assets/cars/kia-sportage-2017.svg"
	},
	"/assets/cars/landrover-discovery-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f15-aJaWg4uqI0EGiLzmsNZVem6ACZQ\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7957,
		"path": "../public/assets/cars/landrover-discovery-2017.jpg"
	},
	"/assets/cars/landrover-discovery-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f1e-zuS0gxubbG/Wum/VRbWXbl8LGbM\"",
		"mtime": "2026-08-25T01:11:15.007Z",
		"size": 7966,
		"path": "../public/assets/cars/landrover-discovery-2017.svg"
	},
	"/assets/cars/lexus-nx-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0a-V5lpmERZzQhd6EJIDYfNVarvKuo\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7946,
		"path": "../public/assets/cars/lexus-nx-2017.jpg"
	},
	"/assets/cars/lexus-nx-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f13-LVj/iR7i8YBNtHsJwW40JKD+n54\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7955,
		"path": "../public/assets/cars/lexus-nx-2017.svg"
	},
	"/assets/cars/lexus-rx350-2012-manual.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0c-w72MJldhR3dPWlC0OPJa8ibOUjU\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7948,
		"path": "../public/assets/cars/lexus-rx350-2012-manual.jpg"
	},
	"/assets/cars/lexus-rx350-2012-manual.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f15-+jIUUWBQZmxw8yVbhX1JeTU2fyw\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7957,
		"path": "../public/assets/cars/lexus-rx350-2012-manual.svg"
	},
	"/assets/cars/mazda-3-2015-manual.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5e-4Y4LixL7hAW9c9mJjX0kI/pTpto\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7774,
		"path": "../public/assets/cars/mazda-3-2015-manual.jpg"
	},
	"/assets/cars/mazda-3-2015-manual.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e67-j4+Gj2BJe2FL+f3MdMxt2LflvJI\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7783,
		"path": "../public/assets/cars/mazda-3-2015-manual.svg"
	},
	"/assets/cars/mazda-6-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e7d-i5kn8hcR979Pq7w4RvNIZa8KP8U\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7805,
		"path": "../public/assets/cars/mazda-6-2016.jpg"
	},
	"/assets/cars/mazda-6-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e86-ML909lr8mAa11kXkE9TJPySyAbs\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7814,
		"path": "../public/assets/cars/mazda-6-2016.svg"
	},
	"/assets/cars/mercedes-c205-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5a-B7vu6zPxUJANJO9BXK2PkO6CwzU\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7770,
		"path": "../public/assets/cars/mercedes-c205-2016.jpg"
	},
	"/assets/cars/mercedes-c205-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e63-tikgyji9WHDhKSHMqnveLIeyGpw\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7779,
		"path": "../public/assets/cars/mercedes-c205-2016.svg"
	},
	"/assets/cars/mercedes-e220-2012.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e55-FQ1sRcfOZQEa6u7sz6TfXgf2x9s\"",
		"mtime": "2026-08-25T01:11:15.008Z",
		"size": 7765,
		"path": "../public/assets/cars/mercedes-e220-2012.jpg"
	},
	"/assets/cars/mercedes-e220-2012.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e5e-YiY1xBTSSz0ZsZmExAxWbWHHmaw\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7774,
		"path": "../public/assets/cars/mercedes-e220-2012.svg"
	},
	"/assets/cars/mercedes-glc-2018.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f13-IjOVDOOtL5ujbJYBVrZ1FztSfH4\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7955,
		"path": "../public/assets/cars/mercedes-glc-2018.jpg"
	},
	"/assets/cars/mercedes-glc-2018.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f1c-M0UtR3xhpTpP6jz6MYaPIdUTlq8\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7964,
		"path": "../public/assets/cars/mercedes-glc-2018.svg"
	},
	"/assets/cars/mitsubishi-outlander-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0e-iOCCJAp5JawflnpbXGnT865k6rE\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7950,
		"path": "../public/assets/cars/mitsubishi-outlander-2016.jpg"
	},
	"/assets/cars/mitsubishi-outlander-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f17-AT1ZifTQF4bNMKDRbGb5f7ymQ14\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7959,
		"path": "../public/assets/cars/mitsubishi-outlander-2016.svg"
	},
	"/assets/cars/nissan-qashqai-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f10-CvT+M64DGHTGlqQWLjWCpgGZcQU\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7952,
		"path": "../public/assets/cars/nissan-qashqai-2017.jpg"
	},
	"/assets/cars/nissan-qashqai-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f19-OIYeVFw9VVE5qHsa+l02pAfQlRo\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7961,
		"path": "../public/assets/cars/nissan-qashqai-2017.svg"
	},
	"/assets/cars/nissan-x-trail-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0f-vXuBEQy82S7lhrgrAev0VO4v4es\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7951,
		"path": "../public/assets/cars/nissan-x-trail-2017.jpg"
	},
	"/assets/cars/nissan-x-trail-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f18-VcuRyPbpeqfa+WGTlkG31IQ16u0\"",
		"mtime": "2026-08-25T01:11:15.009Z",
		"size": 7960,
		"path": "../public/assets/cars/nissan-x-trail-2017.svg"
	},
	"/assets/cars/opel-corsa-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e61-5fPOlKFJ4p+6kPILH+68gNXNU00\"",
		"mtime": "2026-08-25T01:11:15.017Z",
		"size": 7777,
		"path": "../public/assets/cars/opel-corsa-2017.jpg"
	},
	"/assets/cars/peugeot-308-2018.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e85-7+pE5qp5WrSUt1xn1SBAms8BmFE\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7813,
		"path": "../public/assets/cars/peugeot-308-2018.jpg"
	},
	"/assets/cars/peugeot-508-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e4e-1zqrEs8KaVpa5G6Vzl1X7yJn+AE\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7758,
		"path": "../public/assets/cars/peugeot-508-2017.jpg"
	},
	"/assets/cars/peugeot-308-2018.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8e-xnp7VRQFr5R/oYDUYBYfAlNMEY8\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7822,
		"path": "../public/assets/cars/peugeot-308-2018.svg"
	},
	"/assets/cars/peugeot-508-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e57-KvTgXSjBCqCYITUzexOWajJV3Zs\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7767,
		"path": "../public/assets/cars/peugeot-508-2017.svg"
	},
	"/assets/cars/porsche-911-2012.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e6e-AcgE3KraGdNSCcptp0OzzyCtHgc\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7790,
		"path": "../public/assets/cars/porsche-911-2012.jpg"
	},
	"/assets/cars/porsche-911-2012.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e77-DdR5De6b06UWJx+OwnSBEkeuJbE\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7799,
		"path": "../public/assets/cars/porsche-911-2012.svg"
	},
	"/assets/cars/opel-corsa-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e6a-OIIGuW9xmXTR8S1lazrmw+0qZa4\"",
		"mtime": "2026-08-25T01:11:15.020Z",
		"size": 7786,
		"path": "../public/assets/cars/opel-corsa-2017.svg"
	},
	"/assets/cars/renault-clio-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e60-2ZDwwp1TXuoOx7UjrJrf01p7bMk\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7776,
		"path": "../public/assets/cars/renault-clio-2016.jpg"
	},
	"/assets/cars/renault-clio-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e69-IWI34qS5BeIJO+x0CU+recb26PM\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7785,
		"path": "../public/assets/cars/renault-clio-2016.svg"
	},
	"/assets/cars/seat-leon-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8c-uRqOfNQ1D/VW7mMT+JSFx1r3zkA\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7820,
		"path": "../public/assets/cars/seat-leon-2015.svg"
	},
	"/assets/cars/skoda-kodiaq-2018.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0a-VKzVUsQAEaI4h3wkMsmZBBqtagY\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7946,
		"path": "../public/assets/cars/skoda-kodiaq-2018.jpg"
	},
	"/assets/cars/skoda-kodiaq-2018.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f13-sSCNotGPB51blBXO1NQcF1RyTiQ\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7955,
		"path": "../public/assets/cars/skoda-kodiaq-2018.svg"
	},
	"/assets/cars/skoda-octavia-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e88-AY6xtj0O0kMWNZ37Tflhp7sI7D0\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7816,
		"path": "../public/assets/cars/skoda-octavia-2016.jpg"
	},
	"/assets/cars/seat-leon-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e83-OYcDrVzFrgWnAcU90gTwyrww4xQ\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7811,
		"path": "../public/assets/cars/seat-leon-2015.jpg"
	},
	"/assets/cars/skoda-octavia-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e91-b/+FNPWEk77g7eAAB8ocCOhHlG8\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7825,
		"path": "../public/assets/cars/skoda-octavia-2016.svg"
	},
	"/assets/cars/skoda-superb-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e87-QMZ2j6m+0CTNektr8TVFRogc25Q\"",
		"mtime": "2026-08-25T01:11:15.018Z",
		"size": 7815,
		"path": "../public/assets/cars/skoda-superb-2016.jpg"
	},
	"/assets/cars/subaru-outback-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e8e-pVNuOIwVKm+R9B2Yvr6uqx9YxDI\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7822,
		"path": "../public/assets/cars/subaru-outback-2016.svg"
	},
	"/assets/cars/subaru-outback-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e85-y+lmErFZS5UpmawQGrFm9onYBEI\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7813,
		"path": "../public/assets/cars/subaru-outback-2016.jpg"
	},
	"/assets/cars/skoda-superb-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e90-9kGYGVr0TLT5GH9+lh+EA2w8HmI\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7824,
		"path": "../public/assets/cars/skoda-superb-2016.svg"
	},
	"/assets/cars/toyota-camry-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e5c-8ROGpo7MG/0I+SjHFHGfF+wuTFc\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7772,
		"path": "../public/assets/cars/toyota-camry-2015.svg"
	},
	"/assets/cars/toyota-landcruiser-2005.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f11-DO94T4/HPqDmtdKdDq3NuQJsq3Y\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7953,
		"path": "../public/assets/cars/toyota-landcruiser-2005.jpg"
	},
	"/assets/cars/toyota-camry-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e53-1DzLJBrO90uKEVsYPfzP+H505hA\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7763,
		"path": "../public/assets/cars/toyota-camry-2015.jpg"
	},
	"/assets/cars/toyota-landcruiser-2005.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f1a-aOwQj9TpVeLHWYSJyDZZTECRlRI\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7962,
		"path": "../public/assets/cars/toyota-landcruiser-2005.svg"
	},
	"/assets/cars/toyota-rav4-2016.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f06-G3q1yDgoNh19XRqLiMLJeInl/5E\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7942,
		"path": "../public/assets/cars/toyota-rav4-2016.jpg"
	},
	"/assets/cars/toyota-rav4-2016.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f0f-Xvo9wqIMrxDOYhPTV4DMpaUqTNA\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7951,
		"path": "../public/assets/cars/toyota-rav4-2016.svg"
	},
	"/assets/cars/vauxhall-astra-2017.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e64-lTio7BWQgxG6h6tIIq/nRqNvLms\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7780,
		"path": "../public/assets/cars/vauxhall-astra-2017.jpg"
	},
	"/assets/cars/vauxhall-astra-2017.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e6d-c/9y6/yjal8bIvIjJhjhfrzU3OM\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7789,
		"path": "../public/assets/cars/vauxhall-astra-2017.svg"
	},
	"/assets/cars/volvo-s60-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e50-Rz7IAjEiNJ/cW60C5827CByat+c\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7760,
		"path": "../public/assets/cars/volvo-s60-2015.jpg"
	},
	"/assets/cars/volvo-s60-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e59-d9czV8gLDgrC0ORzbObL2l4q5Yw\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7769,
		"path": "../public/assets/cars/volvo-s60-2015.svg"
	},
	"/assets/cars/volvo-xc60-2018.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0b-rs7hDw40fjJ8kfyccjrAk2eRfls\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7947,
		"path": "../public/assets/cars/volvo-xc60-2018.jpg"
	},
	"/assets/cars/vw-golf-7-2015.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e63-W/02jUWXwBeG05K+U2VMhNMVLBc\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7779,
		"path": "../public/assets/cars/vw-golf-7-2015.jpg"
	},
	"/assets/cars/vw-golf-7-2015.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e6c-adAsEjRcIYeG4BTSyN+e9hH77zw\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7788,
		"path": "../public/assets/cars/vw-golf-7-2015.svg"
	},
	"/assets/cars/volvo-xc60-2018.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f14-6efLxjHsVpXfogTm2vbBWxV/1P8\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7956,
		"path": "../public/assets/cars/volvo-xc60-2018.svg"
	},
	"/assets/cars/vw-passat-2015-dsg.svg": {
		"type": "image/svg+xml",
		"etag": "\"1e92-K5/0JcGolHtQaDK4F0LYxOjJjzk\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7826,
		"path": "../public/assets/cars/vw-passat-2015-dsg.svg"
	},
	"/assets/cars/vw-tiguan-2018.svg": {
		"type": "image/svg+xml",
		"etag": "\"1f18-6p04B6Qwnsa8h/JkVxhBfWhgJLY\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7960,
		"path": "../public/assets/cars/vw-tiguan-2018.svg"
	},
	"/assets/cars/vw-passat-2015-dsg.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e89-DwRV0X8gUxQPxVOfTbYUpeMNr70\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7817,
		"path": "../public/assets/cars/vw-passat-2015-dsg.jpg"
	},
	"/assets/cars/vw-tiguan-2018.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f0f-IEwKdfpoXaBQewpWsVYL3Fs8Lao\"",
		"mtime": "2026-08-25T01:11:15.019Z",
		"size": 7951,
		"path": "../public/assets/cars/vw-tiguan-2018.jpg"
	},
	"/cars/acura-tl-2006-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b862a-RZJNUhFVV6mv36rP3ZgDBtyyYTs\"",
		"mtime": "2026-08-25T01:11:59.444Z",
		"size": 755242,
		"path": "../public/cars/acura-tl-2006-prime/index.html"
	},
	"/cars/acura-tl-2007-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b874f-ucf20BLENvtYpzxMhliwjH+YwVI\"",
		"mtime": "2026-08-25T01:11:59.549Z",
		"size": 755535,
		"path": "../public/cars/acura-tl-2007-comfort/index.html"
	},
	"/cars/acura-tl-2008-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8819-r9qGBbfYS56ZmoHKOCNB29AUVH0\"",
		"mtime": "2026-08-25T01:11:59.478Z",
		"size": 755737,
		"path": "../public/cars/acura-tl-2008-exec/index.html"
	},
	"/cars/acura-tl-2009-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8a32-2wqSiTrKWxpPWiBU6W3f/Xih28U\"",
		"mtime": "2026-08-25T01:11:59.507Z",
		"size": 756274,
		"path": "../public/cars/acura-tl-2009-sport/index.html"
	},
	"/cars/alfa-romeo-giulia-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc2f-sigw8ERqOVpKAgTexO4opHN5MBE\"",
		"mtime": "2026-08-25T01:12:40.675Z",
		"size": 646191,
		"path": "../public/cars/alfa-romeo-giulia-2017-exec/index.html"
	},
	"/cars/alfa-romeo-giulia-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9da0e-HtY8rj7L+VKUqiYo90sR1gIKm7E\"",
		"mtime": "2026-08-25T01:12:40.434Z",
		"size": 645646,
		"path": "../public/cars/alfa-romeo-giulia-2015-prime/index.html"
	},
	"/cars/audi-a3-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbec-fv3cOIqaIvg+2B37KXkDn/a6o78\"",
		"mtime": "2026-08-25T01:12:27.509Z",
		"size": 646124,
		"path": "../public/cars/audi-a3-2013-prime/index.html"
	},
	"/cars/alfa-romeo-giulia-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b812b-VZnS6YTJgxwANs8SAid5XWgtcss\"",
		"mtime": "2026-08-25T01:12:41.135Z",
		"size": 753963,
		"path": "../public/cars/alfa-romeo-giulia-2016-comfort/index.html"
	},
	"/cars/audi-a3-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dce0-P8UqfHW4CIlbBPbmkLkOQbDniaY\"",
		"mtime": "2026-08-25T01:12:27.925Z",
		"size": 646368,
		"path": "../public/cars/audi-a3-2014-comfort/index.html"
	},
	"/cars/alfa-romeo-giulia-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a69c3-qqXM+Z7sHJ05zQbKejfIArcLO8E\"",
		"mtime": "2026-08-25T01:12:40.948Z",
		"size": 682435,
		"path": "../public/cars/alfa-romeo-giulia-2018-sport/index.html"
	},
	"/cars/audi-a3-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e0c4-qXaA5Oh6AVzOeS2DljDxQhc8wHc\"",
		"mtime": "2026-08-25T01:12:27.794Z",
		"size": 647364,
		"path": "../public/cars/audi-a3-2016-sport/index.html"
	},
	"/cars/audi-a3-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9deb2-3XJ2MvJAfOyDKyB3LCwefPjIn8E\"",
		"mtime": "2026-08-25T01:12:27.651Z",
		"size": 646834,
		"path": "../public/cars/audi-a3-2015-exec/index.html"
	},
	"/cars/audi-a4-2014-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a68d0-DMRE/NsV247SksmdwM0lYhZ9cw8\"",
		"mtime": "2026-08-25T01:12:00.729Z",
		"size": 682192,
		"path": "../public/cars/audi-a4-2014-sport/index.html"
	},
	"/cars/audi-a4-2012-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82cc-sDqN5dJemEGLG8NpCbZOBdvnZmA\"",
		"mtime": "2026-08-25T01:12:00.749Z",
		"size": 754380,
		"path": "../public/cars/audi-a4-2012-comfort/index.html"
	},
	"/cars/audi-a4-2013-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dece-ksIlzh7i10dsWtnRhhF4oeNXzTI\"",
		"mtime": "2026-08-25T01:12:00.707Z",
		"size": 646862,
		"path": "../public/cars/audi-a4-2013-exec/index.html"
	},
	"/cars/audi-a4-2011-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddc8-UoQtw4kr7XUZ0Miqq5kNMQEpCHg\"",
		"mtime": "2026-08-25T01:12:00.685Z",
		"size": 646600,
		"path": "../public/cars/audi-a4-2011-prime/index.html"
	},
	"/cars/audi-a6-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9defa-ABYdc5rvs7kLZpQZn1tKpLGum4Q\"",
		"mtime": "2026-08-25T01:12:34.370Z",
		"size": 646906,
		"path": "../public/cars/audi-a6-2017-sport/index.html"
	},
	"/cars/audi-a6-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82de-YAyf1mgjt4Ut+GNS/0HiMZux9BU\"",
		"mtime": "2026-08-25T01:12:34.204Z",
		"size": 754398,
		"path": "../public/cars/audi-a6-2016-exec/index.html"
	},
	"/cars/audi-a6-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbcf-Gao+uq6m69HBmqYB1bt2tdLH5S4\"",
		"mtime": "2026-08-25T01:12:34.525Z",
		"size": 646095,
		"path": "../public/cars/audi-a6-2015-comfort/index.html"
	},
	"/cars/audi-a6-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8103-UK9nw7BwcZ4h45qSh+G9PzGFbxw\"",
		"mtime": "2026-08-25T01:12:34.032Z",
		"size": 753923,
		"path": "../public/cars/audi-a6-2014-prime/index.html"
	},
	"/cars/bmw-320d-2012-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9db02-RDkJ0n7F5kRKJVT036ckg1wVO3E\"",
		"mtime": "2026-08-25T01:12:39.294Z",
		"size": 645890,
		"path": "../public/cars/bmw-320d-2012-prime/index.html"
	},
	"/cars/bmw-320d-2014-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddcc-LGCf7vFBktAL5MZsl7r+gLhCpI4\"",
		"mtime": "2026-08-25T01:12:39.469Z",
		"size": 646604,
		"path": "../public/cars/bmw-320d-2014-exec/index.html"
	},
	"/cars/bmw-320d-2015-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e108-gmkngMRN/iqVyggoB/glbGVss+0\"",
		"mtime": "2026-08-25T01:12:39.718Z",
		"size": 647432,
		"path": "../public/cars/bmw-320d-2015-sport/index.html"
	},
	"/cars/bmw-320d-2013-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dcc3-DCx6oUQTCulmkZM/CGZI84pnpmc\"",
		"mtime": "2026-08-25T01:12:40.031Z",
		"size": 646339,
		"path": "../public/cars/bmw-320d-2013-comfort/index.html"
	},
	"/cars/bmw-335i-2009-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b850f-I+p1klZl02FUij06EDKeGnovqCI\"",
		"mtime": "2026-08-25T01:12:43.146Z",
		"size": 754959,
		"path": "../public/cars/bmw-335i-2009-prime/index.html"
	},
	"/cars/bmw-335i-2010-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e462-LCO9n/ovaO3bDO4G8xo+0Zi4VsI\"",
		"mtime": "2026-08-25T01:12:43.708Z",
		"size": 648290,
		"path": "../public/cars/bmw-335i-2010-comfort/index.html"
	},
	"/cars/bmw-335i-2011-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e454-yL5KV9LErjgeli3I1IK+AZhaMwU\"",
		"mtime": "2026-08-25T01:12:43.355Z",
		"size": 648276,
		"path": "../public/cars/bmw-335i-2011-exec/index.html"
	},
	"/cars/bmw-335i-2012-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e72b-LMZa4VWPtliLXeQvq28zV5WzTfg\"",
		"mtime": "2026-08-25T01:12:43.525Z",
		"size": 649003,
		"path": "../public/cars/bmw-335i-2012-sport/index.html"
	},
	"/cars/bmw-520d-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8107-u+4sQ6JasNj4At62qUUWOUBvvXQ\"",
		"mtime": "2026-08-25T01:12:30.754Z",
		"size": 753927,
		"path": "../public/cars/bmw-520d-2015-prime/index.html"
	},
	"/cars/bmw-520d-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddf7-Z3YsSINDVnOzx/Ph5NPPV4nziIU\"",
		"mtime": "2026-08-25T01:12:30.945Z",
		"size": 646647,
		"path": "../public/cars/bmw-520d-2017-exec/index.html"
	},
	"/cars/citroën-c5-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:37.571Z",
		"size": 628828,
		"path": "../public/cars/citroën-c5-2014-prime/index.html"
	},
	"/cars/bmw-520d-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd0e-ENs5m1EbopZdBIuiKfqZrLRokTI\"",
		"mtime": "2026-08-25T01:12:31.328Z",
		"size": 646414,
		"path": "../public/cars/bmw-520d-2016-comfort/index.html"
	},
	"/cars/bmw-520d-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e11d-kTCfIa8TAxIoDZAl3epXy3zjoJM\"",
		"mtime": "2026-08-25T01:12:31.118Z",
		"size": 647453,
		"path": "../public/cars/bmw-520d-2018-sport/index.html"
	},
	"/cars/citroën-c5-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:37.735Z",
		"size": 628828,
		"path": "../public/cars/citroën-c5-2016-exec/index.html"
	},
	"/cars/citroën-c5-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:37.887Z",
		"size": 628828,
		"path": "../public/cars/citroën-c5-2017-sport/index.html"
	},
	"/cars/dacia-duster-2018-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc4e-qaHPAZg4dn+2UNXZ6jVWBeGjatQ\"",
		"mtime": "2026-08-25T01:12:35.954Z",
		"size": 646222,
		"path": "../public/cars/dacia-duster-2018-comfort/index.html"
	},
	"/cars/dacia-duster-2017-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9d98e-9yr+oFkgNZfOw/sWd5Ot7v0/0l4\"",
		"mtime": "2026-08-25T01:12:35.475Z",
		"size": 645518,
		"path": "../public/cars/dacia-duster-2017-prime/index.html"
	},
	"/cars/citroën-c5-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:38.105Z",
		"size": 628828,
		"path": "../public/cars/citroën-c5-2015-comfort/index.html"
	},
	"/cars/dacia-duster-2019-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd2d-lVBLpjddWo/p8AF/3ltrWeos98Q\"",
		"mtime": "2026-08-25T01:12:35.626Z",
		"size": 646445,
		"path": "../public/cars/dacia-duster-2019-exec/index.html"
	},
	"/cars/dacia-duster-2020-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e011-FeeJ/+YxejqZcbg9HJ5zau3ERys\"",
		"mtime": "2026-08-25T01:12:35.780Z",
		"size": 647185,
		"path": "../public/cars/dacia-duster-2020-sport/index.html"
	},
	"/cars/fiat-500-2014-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8536-mLbibIs23WpUzJTa7ifHm2bCW40\"",
		"mtime": "2026-08-25T01:12:23.064Z",
		"size": 754998,
		"path": "../public/cars/fiat-500-2014-exec/index.html"
	},
	"/cars/fiat-500-2013-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8459-XnG8CLVef4yrL2KwiusguRYe/G4\"",
		"mtime": "2026-08-25T01:12:25.594Z",
		"size": 754777,
		"path": "../public/cars/fiat-500-2013-comfort/index.html"
	},
	"/cars/ford-focus-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd0d-/LkLt5DKEyel6R8/QkzGqmByd5Q\"",
		"mtime": "2026-08-25T01:12:31.971Z",
		"size": 646413,
		"path": "../public/cars/ford-focus-2014-comfort/index.html"
	},
	"/cars/fiat-500-2015-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b871c-Pa6pOLBR0CiDgXn/f3JfKvvR4Hs\"",
		"mtime": "2026-08-25T01:12:24.110Z",
		"size": 755484,
		"path": "../public/cars/fiat-500-2015-sport/index.html"
	},
	"/cars/ford-focus-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbf3-V761dkcPQyKpd5OLL4EN2vqvCLk\"",
		"mtime": "2026-08-25T01:12:31.480Z",
		"size": 646131,
		"path": "../public/cars/ford-focus-2013-prime/index.html"
	},
	"/cars/fiat-500-2012-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b7f62-kyLyAKU4JAnVp2ukS7/sRM9HDhM\"",
		"mtime": "2026-08-25T01:12:21.292Z",
		"size": 753506,
		"path": "../public/cars/fiat-500-2012-prime/index.html"
	},
	"/cars/ford-focus-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9de0f-OrO9CfFddfuGzOlHXV+Og/Qs2jU\"",
		"mtime": "2026-08-25T01:12:31.622Z",
		"size": 646671,
		"path": "../public/cars/ford-focus-2015-exec/index.html"
	},
	"/cars/ford-kuga-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbae-TO7EvcFwsKCt0U3JfNr3ZBB9tgk\"",
		"mtime": "2026-08-25T01:12:28.650Z",
		"size": 646062,
		"path": "../public/cars/ford-kuga-2015-prime/index.html"
	},
	"/cars/ford-focus-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e0f6-KE7YtHfLIyRxQPG6F/Jr2khHqxk\"",
		"mtime": "2026-08-25T01:12:31.763Z",
		"size": 647414,
		"path": "../public/cars/ford-focus-2016-sport/index.html"
	},
	"/cars/ford-kuga-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82ba-X32wirP52IMkOaGG9k0PYemYXmU\"",
		"mtime": "2026-08-25T01:12:29.236Z",
		"size": 754362,
		"path": "../public/cars/ford-kuga-2016-comfort/index.html"
	},
	"/cars/ford-kuga-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddb4-FpsGNcrc2nQYVC0bGO1ec/68dNw\"",
		"mtime": "2026-08-25T01:12:28.892Z",
		"size": 646580,
		"path": "../public/cars/ford-kuga-2017-exec/index.html"
	},
	"/cars/ford-kuga-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a69ab-AMkjuFJlSnJL5fIoli67pCl3qRk\"",
		"mtime": "2026-08-25T01:12:29.054Z",
		"size": 682411,
		"path": "../public/cars/ford-kuga-2018-sport/index.html"
	},
	"/cars/genesis-g70-2017-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8166-uJfxegytQJMx06KTSpT5KwA59tE\"",
		"mtime": "2026-08-25T01:12:00.350Z",
		"size": 754022,
		"path": "../public/cars/genesis-g70-2017-prime/index.html"
	},
	"/cars/genesis-g70-2018-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc5e-dV9RRHILv/sydCWk9opMDvjfrSs\"",
		"mtime": "2026-08-25T01:12:00.452Z",
		"size": 646238,
		"path": "../public/cars/genesis-g70-2018-comfort/index.html"
	},
	"/cars/genesis-g70-2019-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b839a-N/pTfm5yqEtxFhc26cgbMaA2sSM\"",
		"mtime": "2026-08-25T01:12:00.373Z",
		"size": 754586,
		"path": "../public/cars/genesis-g70-2019-exec/index.html"
	},
	"/cars/genesis-g70-2020-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8648-vHWxGap4SJblyI3aPORDTyK0Ip0\"",
		"mtime": "2026-08-25T01:12:00.427Z",
		"size": 755272,
		"path": "../public/cars/genesis-g70-2020-sport/index.html"
	},
	"/cars/honda-accord-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8319-FEvnKJvZqt3vEWh/a7+/12OVSpo\"",
		"mtime": "2026-08-25T01:11:59.588Z",
		"size": 754457,
		"path": "../public/cars/honda-accord-2013-prime/index.html"
	},
	"/cars/honda-accord-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8614-SygEQK7DDlyXDzmTy32Izhx2xUY\"",
		"mtime": "2026-08-25T01:11:59.638Z",
		"size": 755220,
		"path": "../public/cars/honda-accord-2015-exec/index.html"
	},
	"/cars/honda-accord-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e112-YLUzBlU90CIIuAOr+hap6g8eNv4\"",
		"mtime": "2026-08-25T01:11:59.675Z",
		"size": 647442,
		"path": "../public/cars/honda-accord-2016-sport/index.html"
	},
	"/cars/honda-accord-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9defc-qD0MbAbeuxZT6X9Yo2Ao0OqPOYI\"",
		"mtime": "2026-08-25T01:11:59.729Z",
		"size": 646908,
		"path": "../public/cars/honda-accord-2014-comfort/index.html"
	},
	"/cars/honda-civic-2012-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd07-2cQuDWqn6elmvfzSAJc2UxBuLHM\"",
		"mtime": "2026-08-25T01:11:59.010Z",
		"size": 646407,
		"path": "../public/cars/honda-civic-2012-prime/index.html"
	},
	"/cars/honda-civic-2013-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9df44-H9RFU54sm2PXJEYP6OVt7PSNAGA\"",
		"mtime": "2026-08-25T01:11:59.159Z",
		"size": 646980,
		"path": "../public/cars/honda-civic-2013-comfort/index.html"
	},
	"/cars/honda-civic-2014-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e112-iPhDVzAIcPJbSpePutx6v22XEIw\"",
		"mtime": "2026-08-25T01:11:59.062Z",
		"size": 647442,
		"path": "../public/cars/honda-civic-2014-exec/index.html"
	},
	"/cars/honda-civic-2015-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e318-+LSQogSTZOQyuCiS6vdRZ+smeKU\"",
		"mtime": "2026-08-25T01:11:59.115Z",
		"size": 647960,
		"path": "../public/cars/honda-civic-2015-sport/index.html"
	},
	"/cars/honda-cr-v-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd4c-IlgbrgC5T3kZUuvrhjciNOiBG/E\"",
		"mtime": "2026-08-25T01:12:00.565Z",
		"size": 646476,
		"path": "../public/cars/honda-cr-v-2015-comfort/index.html"
	},
	"/cars/honda-cr-v-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9de22-sdkg0K2WO1aGEPNb9YTWhj8XTGw\"",
		"mtime": "2026-08-25T01:12:00.495Z",
		"size": 646690,
		"path": "../public/cars/honda-cr-v-2016-exec/index.html"
	},
	"/cars/honda-cr-v-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc50-Lg2PQrwh6FWubVAQbDoqtoVhdXk\"",
		"mtime": "2026-08-25T01:12:00.478Z",
		"size": 646224,
		"path": "../public/cars/honda-cr-v-2014-prime/index.html"
	},
	"/cars/honda-cr-v-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e084-iACWtx8a/1K+zp0c0DXPWQTGI3c\"",
		"mtime": "2026-08-25T01:12:00.517Z",
		"size": 647300,
		"path": "../public/cars/honda-cr-v-2017-sport/index.html"
	},
	"/cars/hyundai-i30-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8242-xY69ck8aDaPgA6aWzFFNCHbLNYc\"",
		"mtime": "2026-08-25T01:12:00.798Z",
		"size": 754242,
		"path": "../public/cars/hyundai-i30-2013-prime/index.html"
	},
	"/cars/hyundai-i30-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8608-/RYh60DTW6og+m3sbhzehsWEGhA\"",
		"mtime": "2026-08-25T01:12:00.852Z",
		"size": 755208,
		"path": "../public/cars/hyundai-i30-2015-exec/index.html"
	},
	"/cars/hyundai-i30-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8505-dRM43ezbt6azjFInA7BTcN0yTlU\"",
		"mtime": "2026-08-25T01:12:00.952Z",
		"size": 754949,
		"path": "../public/cars/hyundai-i30-2014-comfort/index.html"
	},
	"/cars/hyundai-i30-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8730-F9KUnyLJAdSqMBQ2kKaf6lqWVP4\"",
		"mtime": "2026-08-25T01:12:00.889Z",
		"size": 755504,
		"path": "../public/cars/hyundai-i30-2016-sport/index.html"
	},
	"/cars/infiniti-fx35-2005-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9df87-4D5ATGGLDfouJrznUG5MWXIGRRQ\"",
		"mtime": "2026-08-25T01:12:00.011Z",
		"size": 647047,
		"path": "../public/cars/infiniti-fx35-2005-comfort/index.html"
	},
	"/cars/infiniti-fx35-2004-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd68-F1z9pu7bghqXLnqricAaPwpAvUs\"",
		"mtime": "2026-08-25T01:11:59.923Z",
		"size": 646504,
		"path": "../public/cars/infiniti-fx35-2004-prime/index.html"
	},
	"/cars/infiniti-fx35-2006-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e0d5-Mqa/46mJnToOList4OrpvirF/mw\"",
		"mtime": "2026-08-25T01:11:59.967Z",
		"size": 647381,
		"path": "../public/cars/infiniti-fx35-2006-exec/index.html"
	},
	"/cars/jaguar-xf-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b80f5-kiRl9iUkDPi1ScBcdRFyL5XhjEU\"",
		"mtime": "2026-08-25T01:12:42.411Z",
		"size": 753909,
		"path": "../public/cars/jaguar-xf-2014-prime/index.html"
	},
	"/cars/jaguar-xf-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82e4-WL6Xf2n+9X/I0YyZar8X9QHxsxw\"",
		"mtime": "2026-08-25T01:12:42.961Z",
		"size": 754404,
		"path": "../public/cars/jaguar-xf-2015-comfort/index.html"
	},
	"/cars/jaguar-xf-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83d2-kyqom8ZFMRk7yZp6/H3U9Aj5jU4\"",
		"mtime": "2026-08-25T01:12:42.599Z",
		"size": 754642,
		"path": "../public/cars/jaguar-xf-2016-exec/index.html"
	},
	"/cars/jaguar-xf-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8712-DBbRtOjLubFG0qoHj3MVwq3kj9g\"",
		"mtime": "2026-08-25T01:12:42.791Z",
		"size": 755474,
		"path": "../public/cars/jaguar-xf-2017-sport/index.html"
	},
	"/cars/infiniti-fx35-2007-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e1bb-mntsQtB7khK/XV4HRRNorUqjDKM\"",
		"mtime": "2026-08-25T01:11:59.997Z",
		"size": 647611,
		"path": "../public/cars/infiniti-fx35-2007-sport/index.html"
	},
	"/cars/kia-ceed-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd06-2eJIYXt/Y5BzcZGN79LoanJv/HM\"",
		"mtime": "2026-08-25T01:12:01.260Z",
		"size": 646406,
		"path": "../public/cars/kia-ceed-2015-comfort/index.html"
	},
	"/cars/kia-ceed-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9de05-rlBJ5APWFxAf1boh0vgOssBxbVs\"",
		"mtime": "2026-08-25T01:12:01.152Z",
		"size": 646661,
		"path": "../public/cars/kia-ceed-2016-exec/index.html"
	},
	"/cars/kia-sportage-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dadd-SAp3lb96kDPphCl7OSC/qwqZ/ls\"",
		"mtime": "2026-08-25T01:12:13.200Z",
		"size": 645853,
		"path": "../public/cars/kia-sportage-2015-prime/index.html"
	},
	"/cars/kia-sportage-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dcee-K9P35H0pC6k4Qvp9uJTqzsp7Uc4\"",
		"mtime": "2026-08-25T01:12:15.489Z",
		"size": 646382,
		"path": "../public/cars/kia-sportage-2016-comfort/index.html"
	},
	"/cars/kia-sportage-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddce-dF6uRtPzu9M2I7oCnmZA/zJI3mA\"",
		"mtime": "2026-08-25T01:12:13.529Z",
		"size": 646606,
		"path": "../public/cars/kia-sportage-2017-exec/index.html"
	},
	"/cars/kia-ceed-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b811f-XMbyJ/KOgRfPqPUgm1gwwQeOoR0\"",
		"mtime": "2026-08-25T01:12:01.127Z",
		"size": 753951,
		"path": "../public/cars/kia-ceed-2014-prime/index.html"
	},
	"/cars/kia-ceed-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dfd5-V+OU6bxSngingiB5A40jhKoH2pM\"",
		"mtime": "2026-08-25T01:12:01.188Z",
		"size": 647125,
		"path": "../public/cars/kia-ceed-2017-sport/index.html"
	},
	"/cars/kia-sportage-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e11d-5QYxIZaNt/40w0QqgURvEk/Ozn0\"",
		"mtime": "2026-08-25T01:12:14.128Z",
		"size": 647453,
		"path": "../public/cars/kia-sportage-2018-sport/index.html"
	},
	"/cars/land-rover-discovery-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddea-0MloO3S1M/IuKr5jLDAzrNXeWvo\"",
		"mtime": "2026-08-25T01:12:43.877Z",
		"size": 646634,
		"path": "../public/cars/land-rover-discovery-2015-prime/index.html"
	},
	"/cars/land-rover-discovery-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd9f-Pcj/HJ2F3rt12ALzadmPBhJDrZc\"",
		"mtime": "2026-08-25T01:12:44.480Z",
		"size": 646559,
		"path": "../public/cars/land-rover-discovery-2016-comfort/index.html"
	},
	"/cars/land-rover-discovery-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dff0-Zo86/9jpF/aFqPPi8oikcV8y4qM\"",
		"mtime": "2026-08-25T01:12:44.049Z",
		"size": 647152,
		"path": "../public/cars/land-rover-discovery-2017-exec/index.html"
	},
	"/cars/land-rover-discovery-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e1ff-9d9njkpZq/MOMPCTerljWFFkK5I\"",
		"mtime": "2026-08-25T01:12:44.246Z",
		"size": 647679,
		"path": "../public/cars/land-rover-discovery-2018-sport/index.html"
	},
	"/cars/lexus-nx-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a69aa-XYZqZG8DV5CymcA52MAqrNQvuv4\"",
		"mtime": "2026-08-25T01:11:59.305Z",
		"size": 682410,
		"path": "../public/cars/lexus-nx-2016-comfort/index.html"
	},
	"/cars/lexus-nx-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dfc5-gNhBQvnloJQH2hlpZ8sCssxcTFo\"",
		"mtime": "2026-08-25T01:11:59.191Z",
		"size": 647109,
		"path": "../public/cars/lexus-nx-2015-prime/index.html"
	},
	"/cars/lexus-rx350-2011-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b881a-aFeUfMyBLfZ0zE5eL6E78qkBz8I\"",
		"mtime": "2026-08-25T01:11:58.693Z",
		"size": 755738,
		"path": "../public/cars/lexus-rx350-2011-prime/index.html"
	},
	"/cars/lexus-nx-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e1b7-JeZaWMUnSKYt/s2I4irGCSMY/Bc\"",
		"mtime": "2026-08-25T01:11:59.229Z",
		"size": 647607,
		"path": "../public/cars/lexus-nx-2017-exec/index.html"
	},
	"/cars/lexus-rx350-2012-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8930-2JoOzagfLTYOcFvZuObIS5x5N0I\"",
		"mtime": "2026-08-25T01:11:58.803Z",
		"size": 756016,
		"path": "../public/cars/lexus-rx350-2012-comfort/index.html"
	},
	"/cars/lexus-nx-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e2be-p19duJCiYqI+a3Utq9ytiWHg5+M\"",
		"mtime": "2026-08-25T01:11:59.274Z",
		"size": 647870,
		"path": "../public/cars/lexus-nx-2018-sport/index.html"
	},
	"/cars/lexus-rx350-2014-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8d88-T5cCTq0+5ynlNTBvXoiiB+nuvyU\"",
		"mtime": "2026-08-25T01:11:58.767Z",
		"size": 757128,
		"path": "../public/cars/lexus-rx350-2014-sport/index.html"
	},
	"/cars/mazda-3-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9de78-5LWyZt17ur+gcbvyL9Wpqqc5+cQ\"",
		"mtime": "2026-08-25T01:11:59.886Z",
		"size": 646776,
		"path": "../public/cars/mazda-3-2014-comfort/index.html"
	},
	"/cars/mazda-3-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd72-J/U8RbOeSlJA96PGHOQunjO+F4A\"",
		"mtime": "2026-08-25T01:11:59.790Z",
		"size": 646514,
		"path": "../public/cars/mazda-3-2013-prime/index.html"
	},
	"/cars/mazda-3-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9df6a-tiPRX6DbN+afT25VRMAf7AE4Gcw\"",
		"mtime": "2026-08-25T01:11:59.830Z",
		"size": 647018,
		"path": "../public/cars/mazda-3-2015-exec/index.html"
	},
	"/cars/mazda-3-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e171-CeWOFQ27L9De82aIMKyIRyIdJYU\"",
		"mtime": "2026-08-25T01:11:59.857Z",
		"size": 647537,
		"path": "../public/cars/mazda-3-2016-sport/index.html"
	},
	"/cars/mazda-6-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc68-SIcSrhOo34Zd0SDIL/yvVXuonrk\"",
		"mtime": "2026-08-25T01:12:00.040Z",
		"size": 646248,
		"path": "../public/cars/mazda-6-2014-prime/index.html"
	},
	"/cars/mazda-6-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b854c-kIAhK/8CzV9QZH7aDfXqFlQRncs\"",
		"mtime": "2026-08-25T01:12:00.186Z",
		"size": 755020,
		"path": "../public/cars/mazda-6-2015-comfort/index.html"
	},
	"/cars/mazda-6-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a6923-tI3yalzuD5jJrYDr+2X+8ANqgqc\"",
		"mtime": "2026-08-25T01:12:00.095Z",
		"size": 682275,
		"path": "../public/cars/mazda-6-2016-exec/index.html"
	},
	"/cars/lexus-rx350-2013-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b89ff-6Xwj/Nqwm9NXDkZZxmkxMbbzurY\"",
		"mtime": "2026-08-25T01:11:58.739Z",
		"size": 756223,
		"path": "../public/cars/lexus-rx350-2013-exec/index.html"
	},
	"/cars/mazda-6-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8759-OfjrmleBW4hd3jcEoLYHicCxLzU\"",
		"mtime": "2026-08-25T01:12:00.146Z",
		"size": 755545,
		"path": "../public/cars/mazda-6-2017-sport/index.html"
	},
	"/cars/mercedes-benz-c-class-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc5e-ehmN3Ehk8lM8el8Jb0XCVdIg+78\"",
		"mtime": "2026-08-25T01:12:27.385Z",
		"size": 646238,
		"path": "../public/cars/mercedes-benz-c-class-2015-comfort/index.html"
	},
	"/cars/mercedes-benz-c-class-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8253-mGtw6uAcXMjYU72sUGzx1cT2R88\"",
		"mtime": "2026-08-25T01:12:26.567Z",
		"size": 754259,
		"path": "../public/cars/mercedes-benz-c-class-2014-prime/index.html"
	},
	"/cars/mercedes-benz-c-class-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b869d-1zyyMonwzVNE6XIcZo4j5ZT7eJg\"",
		"mtime": "2026-08-25T01:12:27.259Z",
		"size": 755357,
		"path": "../public/cars/mercedes-benz-c-class-2017-sport/index.html"
	},
	"/cars/mercedes-benz-e-class-2011-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dcaf-AFgnT/pNBmnErO2mCoS1xrfm1MU\"",
		"mtime": "2026-08-25T01:12:38.320Z",
		"size": 646319,
		"path": "../public/cars/mercedes-benz-e-class-2011-prime/index.html"
	},
	"/cars/mercedes-benz-c-class-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b837a-MXkX8q0Dei3HeGy3ImXe4Oso8D8\"",
		"mtime": "2026-08-25T01:12:27.074Z",
		"size": 754554,
		"path": "../public/cars/mercedes-benz-c-class-2016-exec/index.html"
	},
	"/cars/mercedes-benz-e-class-2012-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9df0f-LHQgkYU2NRhXraFup3oy3rsa3vI\"",
		"mtime": "2026-08-25T01:12:39.080Z",
		"size": 646927,
		"path": "../public/cars/mercedes-benz-e-class-2012-comfort/index.html"
	},
	"/cars/mercedes-benz-e-class-2013-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e03f-ojobtgjBJhrbvyk09lQiXSyKJfo\"",
		"mtime": "2026-08-25T01:12:38.594Z",
		"size": 647231,
		"path": "../public/cars/mercedes-benz-e-class-2013-exec/index.html"
	},
	"/cars/mercedes-benz-e-class-2014-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e206-vPpxdfsxanL9cfgYVTFXGuU9TGI\"",
		"mtime": "2026-08-25T01:12:38.838Z",
		"size": 647686,
		"path": "../public/cars/mercedes-benz-e-class-2014-sport/index.html"
	},
	"/cars/mercedes-benz-glc-2016-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9d992-c3IiHIo1v+fhqiH37XpHt916hPg\"",
		"mtime": "2026-08-25T01:12:36.130Z",
		"size": 645522,
		"path": "../public/cars/mercedes-benz-glc-2016-prime/index.html"
	},
	"/cars/mercedes-benz-glc-2018-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a6627-iXA85n4w/F1Tb3AV58BOMlHmtOo\"",
		"mtime": "2026-08-25T01:12:36.330Z",
		"size": 681511,
		"path": "../public/cars/mercedes-benz-glc-2018-exec/index.html"
	},
	"/cars/mercedes-benz-glc-2017-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b821d-kVH3PJO7wKE4o2C5QUjq/O39SxY\"",
		"mtime": "2026-08-25T01:12:36.686Z",
		"size": 754205,
		"path": "../public/cars/mercedes-benz-glc-2017-comfort/index.html"
	},
	"/cars/mercedes-benz-glc-2019-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8780-65EavFDhtxZ2K0axzMkCKxVnyE8\"",
		"mtime": "2026-08-25T01:12:36.504Z",
		"size": 755584,
		"path": "../public/cars/mercedes-benz-glc-2019-sport/index.html"
	},
	"/cars/mitsubishi-outlander-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbb6-N21Ku/RSpkm7/bEl3o/bdzg4oDg\"",
		"mtime": "2026-08-25T01:12:01.307Z",
		"size": 646070,
		"path": "../public/cars/mitsubishi-outlander-2014-prime/index.html"
	},
	"/cars/mitsubishi-outlander-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc93-5d0LxwQLNVoocWG/ntMHDiVfq7k\"",
		"mtime": "2026-08-25T01:12:01.518Z",
		"size": 646291,
		"path": "../public/cars/mitsubishi-outlander-2015-comfort/index.html"
	},
	"/cars/mitsubishi-outlander-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddb9-YPs+f4P6iW4DckJUVPQeUZHcF98\"",
		"mtime": "2026-08-25T01:12:01.376Z",
		"size": 646585,
		"path": "../public/cars/mitsubishi-outlander-2016-exec/index.html"
	},
	"/cars/mitsubishi-outlander-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e1c5-/CkXD+OCwSDsRaJ6/vYF3g2KLqI\"",
		"mtime": "2026-08-25T01:12:01.451Z",
		"size": 647621,
		"path": "../public/cars/mitsubishi-outlander-2017-sport/index.html"
	},
	"/cars/nissan-qashqai-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83e2-9LnafFxpaxZJ26BKZ2NIlt1HXFs\"",
		"mtime": "2026-08-25T01:12:29.921Z",
		"size": 754658,
		"path": "../public/cars/nissan-qashqai-2016-comfort/index.html"
	},
	"/cars/nissan-qashqai-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8206-4KUoBj3a12/rpQ4MJh4AtN3uA7w\"",
		"mtime": "2026-08-25T01:12:29.379Z",
		"size": 754182,
		"path": "../public/cars/nissan-qashqai-2015-prime/index.html"
	},
	"/cars/nissan-qashqai-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b84f0-o1GpwvNhhHqhTlpV0RCcn42EwME\"",
		"mtime": "2026-08-25T01:12:29.560Z",
		"size": 754928,
		"path": "../public/cars/nissan-qashqai-2017-exec/index.html"
	},
	"/cars/nissan-qashqai-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8703-77n8D26Mk7j1rcrbg7cQOhJrulo\"",
		"mtime": "2026-08-25T01:12:29.752Z",
		"size": 755459,
		"path": "../public/cars/nissan-qashqai-2018-sport/index.html"
	},
	"/cars/nissan-x-trail-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a63fd-Yczcl5oGZS+nSN3qn3MUpYW4ibY\"",
		"mtime": "2026-08-25T01:12:03.457Z",
		"size": 680957,
		"path": "../public/cars/nissan-x-trail-2015-prime/index.html"
	},
	"/cars/nissan-x-trail-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8455-AzuPJA6EYOp2VgfeZ1Vq8+EtXvs\"",
		"mtime": "2026-08-25T01:12:04.225Z",
		"size": 754773,
		"path": "../public/cars/nissan-x-trail-2017-exec/index.html"
	},
	"/cars/nissan-x-trail-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8600-R1Cax6sl6/Z0L/PfNSTCH1EAwuY\"",
		"mtime": "2026-08-25T01:12:04.626Z",
		"size": 755200,
		"path": "../public/cars/nissan-x-trail-2018-sport/index.html"
	},
	"/cars/opel-corsa-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b852d-T46Z5OW0vfmELDCwYNmmo16xxb0\"",
		"mtime": "2026-08-25T01:12:33.864Z",
		"size": 754989,
		"path": "../public/cars/opel-corsa-2016-comfort/index.html"
	},
	"/cars/opel-corsa-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b86f6-qwlUAJRwGhIz7/Fy5ymXjtCYpAk\"",
		"mtime": "2026-08-25T01:12:33.680Z",
		"size": 755446,
		"path": "../public/cars/opel-corsa-2018-sport/index.html"
	},
	"/cars/opel-corsa-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b7f51-PNX0LVEJVoofJGhA3xCEnOBydkk\"",
		"mtime": "2026-08-25T01:12:33.374Z",
		"size": 753489,
		"path": "../public/cars/opel-corsa-2015-prime/index.html"
	},
	"/cars/opel-corsa-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b84f7-OWE9KyflHkYwBp8EOuPM2GHCrkk\"",
		"mtime": "2026-08-25T01:12:33.532Z",
		"size": 754935,
		"path": "../public/cars/opel-corsa-2017-exec/index.html"
	},
	"/cars/peugeot-308-2016-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dcff-YMLQOQtbKlahvTJzec3dtMXnwJA\"",
		"mtime": "2026-08-25T01:12:10.897Z",
		"size": 646399,
		"path": "../public/cars/peugeot-308-2016-prime/index.html"
	},
	"/cars/peugeot-308-2017-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddd6-jrPoc7j5iG/ZiwWg9dlzo08fijQ\"",
		"mtime": "2026-08-25T01:12:12.830Z",
		"size": 646614,
		"path": "../public/cars/peugeot-308-2017-comfort/index.html"
	},
	"/cars/peugeot-308-2018-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dee0-zJGWQ5P+R0bQVWTanG50skBe+5o\"",
		"mtime": "2026-08-25T01:12:11.657Z",
		"size": 646880,
		"path": "../public/cars/peugeot-308-2018-exec/index.html"
	},
	"/cars/peugeot-308-2019-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e108-qF2HL+AOt9uYG5O8g8e66SlDSFE\"",
		"mtime": "2026-08-25T01:12:12.261Z",
		"size": 647432,
		"path": "../public/cars/peugeot-308-2019-sport/index.html"
	},
	"/cars/peugeot-508-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dbc7-iHtNnMVS4ZyZHSiqQZgSE1ydoXY\"",
		"mtime": "2026-08-25T01:12:34.740Z",
		"size": 646087,
		"path": "../public/cars/peugeot-508-2015-prime/index.html"
	},
	"/cars/peugeot-508-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dce2-Kjhs3dRgBNVYRCBu7PoMA++FIRA\"",
		"mtime": "2026-08-25T01:12:35.283Z",
		"size": 646370,
		"path": "../public/cars/peugeot-508-2016-comfort/index.html"
	},
	"/cars/peugeot-508-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9ddbe-AXDDHl/1jPuYwLYvNJWHBjAzrcg\"",
		"mtime": "2026-08-25T01:12:34.923Z",
		"size": 646590,
		"path": "../public/cars/peugeot-508-2017-exec/index.html"
	},
	"/cars/peugeot-508-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e101-PVuhWUOYm7o37c4C0XRnE70XvSM\"",
		"mtime": "2026-08-25T01:12:35.084Z",
		"size": 647425,
		"path": "../public/cars/peugeot-508-2018-sport/index.html"
	},
	"/cars/porsche-911-2012-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a63e3-TU532U0kbgPb9B7229gq7X5X6mE\"",
		"mtime": "2026-08-25T01:12:01.791Z",
		"size": 680931,
		"path": "../public/cars/porsche-911-2012-comfort/index.html"
	},
	"/cars/porsche-911-2011-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9da08-KuTuFk+/fbxLLgTQY0a/xDJGl+I\"",
		"mtime": "2026-08-25T01:12:01.571Z",
		"size": 645640,
		"path": "../public/cars/porsche-911-2011-prime/index.html"
	},
	"/cars/porsche-911-2013-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc1c-YryPXXitfwvcP2dOdHC06CV/uNo\"",
		"mtime": "2026-08-25T01:12:01.633Z",
		"size": 646172,
		"path": "../public/cars/porsche-911-2013-exec/index.html"
	},
	"/cars/porsche-911-2014-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e0c0-T7SMhoF5Z5H0sAldyhZBAxoluuA\"",
		"mtime": "2026-08-25T01:12:01.721Z",
		"size": 647360,
		"path": "../public/cars/porsche-911-2014-sport/index.html"
	},
	"/cars/renault-clio-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b7f33-pfZxmMgmdi6qF8MZIeRftYLReN8\"",
		"mtime": "2026-08-25T01:12:36.832Z",
		"size": 753459,
		"path": "../public/cars/renault-clio-2014-prime/index.html"
	},
	"/cars/renault-clio-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83eb-U/bLJ/H7oOOEz8DFh5cfR/4qMCo\"",
		"mtime": "2026-08-25T01:12:37.365Z",
		"size": 754667,
		"path": "../public/cars/renault-clio-2015-comfort/index.html"
	},
	"/cars/renault-clio-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83ee-/SjFV3H5m9Vh83+SU1qPQcjsakk\"",
		"mtime": "2026-08-25T01:12:36.992Z",
		"size": 754670,
		"path": "../public/cars/renault-clio-2016-exec/index.html"
	},
	"/cars/seat-leon-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc71-DSZIGo0RB/jWTJkKAImALgo9BDM\"",
		"mtime": "2026-08-25T01:12:17.770Z",
		"size": 646257,
		"path": "../public/cars/seat-leon-2013-prime/index.html"
	},
	"/cars/renault-clio-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b86f2-uuVrmLJalzCpP/V0zW2O4FD+yYM\"",
		"mtime": "2026-08-25T01:12:37.145Z",
		"size": 755442,
		"path": "../public/cars/renault-clio-2017-sport/index.html"
	},
	"/cars/seat-leon-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8270-4I5LpwelOLXfbepyv1dUyH4tRIc\"",
		"mtime": "2026-08-25T01:12:20.524Z",
		"size": 754288,
		"path": "../public/cars/seat-leon-2014-comfort/index.html"
	},
	"/cars/seat-leon-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a6789-pqn+vwK37ZNfg4S9T4OSQl2HTIQ\"",
		"mtime": "2026-08-25T01:12:18.257Z",
		"size": 681865,
		"path": "../public/cars/seat-leon-2015-exec/index.html"
	},
	"/cars/seat-leon-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b85b0-y0lQG1adhCuFqmAvejpjwU/mvgY\"",
		"mtime": "2026-08-25T01:12:19.845Z",
		"size": 755120,
		"path": "../public/cars/seat-leon-2016-sport/index.html"
	},
	"/cars/subaru-outback-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b817f-oT2IDmiEON2F4W20eD8J8/ACavo\"",
		"mtime": "2026-08-25T01:12:00.983Z",
		"size": 754047,
		"path": "../public/cars/subaru-outback-2014-prime/index.html"
	},
	"/cars/subaru-outback-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8387-IiVjtC5WTNHa++4TbmjeNVonHfQ\"",
		"mtime": "2026-08-25T01:12:01.028Z",
		"size": 754567,
		"path": "../public/cars/subaru-outback-2016-exec/index.html"
	},
	"/cars/subaru-outback-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82a3-FcpTNmRFsxTXKe2pnBoCqHJ3gKo\"",
		"mtime": "2026-08-25T01:12:01.098Z",
		"size": 754339,
		"path": "../public/cars/subaru-outback-2015-comfort/index.html"
	},
	"/cars/subaru-outback-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b87fb-AzJnX5Y9Ga1D/SY653SdxBaf3NM\"",
		"mtime": "2026-08-25T01:12:01.060Z",
		"size": 755707,
		"path": "../public/cars/subaru-outback-2017-sport/index.html"
	},
	"/cars/toyota-camry-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e26b-holDVrmm4Bkr1K2KgQFjNs3jps0\"",
		"mtime": "2026-08-25T01:11:58.965Z",
		"size": 647787,
		"path": "../public/cars/toyota-camry-2014-comfort/index.html"
	},
	"/cars/toyota-camry-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8537-szChFJgWU14ITfMqVZKld05Qzxw\"",
		"mtime": "2026-08-25T01:11:58.855Z",
		"size": 754999,
		"path": "../public/cars/toyota-camry-2013-prime/index.html"
	},
	"/cars/toyota-camry-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e320-M/IIOIrmj8Zms8aHRWupYcF8ohg\"",
		"mtime": "2026-08-25T01:11:58.878Z",
		"size": 647968,
		"path": "../public/cars/toyota-camry-2015-exec/index.html"
	},
	"/cars/toyota-land-cruiser-2004-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8512-05Yyp4CF+uZf4mFixlMgN0N1jUk\"",
		"mtime": "2026-08-25T01:11:58.512Z",
		"size": 754962,
		"path": "../public/cars/toyota-land-cruiser-2004-prime/index.html"
	},
	"/cars/toyota-camry-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e455-VJ9/vg4wE0G2OJstoNdpufyoGrw\"",
		"mtime": "2026-08-25T01:11:58.904Z",
		"size": 648277,
		"path": "../public/cars/toyota-camry-2016-sport/index.html"
	},
	"/cars/toyota-land-cruiser-2005-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b886a-DI4nO7WJcLBkIKRVQqeyuivOWSQ\"",
		"mtime": "2026-08-25T01:11:58.640Z",
		"size": 755818,
		"path": "../public/cars/toyota-land-cruiser-2005-comfort/index.html"
	},
	"/cars/toyota-land-cruiser-2006-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b895c-uFopIuzQsmGppBgpGloJMcHXFiM\"",
		"mtime": "2026-08-25T01:11:58.558Z",
		"size": 756060,
		"path": "../public/cars/toyota-land-cruiser-2006-exec/index.html"
	},
	"/cars/toyota-land-cruiser-2007-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8b53-zfziBjwtyAmvgcr198mxE9UxcOs\"",
		"mtime": "2026-08-25T01:11:58.587Z",
		"size": 756563,
		"path": "../public/cars/toyota-land-cruiser-2007-sport/index.html"
	},
	"/cars/toyota-rav4-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a64f4-FdsLfwSw8vo7wxArPLK56m0NEgQ\"",
		"mtime": "2026-08-25T01:11:59.325Z",
		"size": 681204,
		"path": "../public/cars/toyota-rav4-2014-prime/index.html"
	},
	"/cars/toyota-rav4-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83e4-zUoxrWXnA1oV6MaWHzVObFMOsxY\"",
		"mtime": "2026-08-25T01:11:59.412Z",
		"size": 754660,
		"path": "../public/cars/toyota-rav4-2015-comfort/index.html"
	},
	"/cars/toyota-rav4-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8515-oX6xc9tKiqj2+r9CtLIItLCPnY0\"",
		"mtime": "2026-08-25T01:11:59.353Z",
		"size": 754965,
		"path": "../public/cars/toyota-rav4-2016-exec/index.html"
	},
	"/cars/vauxhall-astra-2015-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"a6413-qzD2AwJRIdqjytBXWgfXR7Ff8fM\"",
		"mtime": "2026-08-25T01:12:32.742Z",
		"size": 680979,
		"path": "../public/cars/vauxhall-astra-2015-prime/index.html"
	},
	"/cars/toyota-rav4-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b86e9-Y1lp1KXJJNLnccYaUa3lrqR8EBM\"",
		"mtime": "2026-08-25T01:11:59.383Z",
		"size": 755433,
		"path": "../public/cars/toyota-rav4-2017-sport/index.html"
	},
	"/cars/vauxhall-astra-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8322-W98k7fTJPM2mgcm2nfVBPFM4Za0\"",
		"mtime": "2026-08-25T01:12:33.214Z",
		"size": 754466,
		"path": "../public/cars/vauxhall-astra-2016-comfort/index.html"
	},
	"/cars/nissan-x-trail-2016-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8342-SBRoPPgKmdurgavD0r3mDcf2CuU\"",
		"mtime": "2026-08-25T01:12:05.100Z",
		"size": 754498,
		"path": "../public/cars/nissan-x-trail-2016-comfort/index.html"
	},
	"/cars/vauxhall-astra-2017-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b844c-JUCCl2uZkDNA4sw8qNtEV4Ztg7k\"",
		"mtime": "2026-08-25T01:12:32.886Z",
		"size": 754764,
		"path": "../public/cars/vauxhall-astra-2017-exec/index.html"
	},
	"/cars/vauxhall-astra-2018-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b861d-ZHmwJ9gCgw8jTrdV1pYkMcTxo1c\"",
		"mtime": "2026-08-25T01:12:33.054Z",
		"size": 755229,
		"path": "../public/cars/vauxhall-astra-2018-sport/index.html"
	},
	"/cars/volkswagen-golf-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b824a-JnjWEyYnjKCfs/TE911QsMTWnyE\"",
		"mtime": "2026-08-25T01:12:08.055Z",
		"size": 754250,
		"path": "../public/cars/volkswagen-golf-2013-prime/index.html"
	},
	"/cars/volkswagen-golf-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd29-M9N83kVu3HJIA1EQe0lmul8opB4\"",
		"mtime": "2026-08-25T01:12:09.838Z",
		"size": 646441,
		"path": "../public/cars/volkswagen-golf-2014-comfort/index.html"
	},
	"/cars/volkswagen-golf-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dfeb-erqteyUQ5LnIMDl6oeMFKfdTn+A\"",
		"mtime": "2026-08-25T01:12:09.226Z",
		"size": 647147,
		"path": "../public/cars/volkswagen-golf-2016-sport/index.html"
	},
	"/cars/volkswagen-passat-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b82f7-6omm8snDY6VOnoFFMbeE8X3w8vI\"",
		"mtime": "2026-08-25T01:12:42.181Z",
		"size": 754423,
		"path": "../public/cars/volkswagen-passat-2014-comfort/index.html"
	},
	"/cars/volkswagen-golf-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8426-OvsDgRByfgRHI9qJqkt61QTTR7k\"",
		"mtime": "2026-08-25T01:12:08.703Z",
		"size": 754726,
		"path": "../public/cars/volkswagen-golf-2015-exec/index.html"
	},
	"/cars/volkswagen-passat-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8223-pHdNQkM0wZcf34otGvFokdeRKH8\"",
		"mtime": "2026-08-25T01:12:41.396Z",
		"size": 754211,
		"path": "../public/cars/volkswagen-passat-2013-prime/index.html"
	},
	"/cars/volkswagen-passat-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b861a-2h5AySKFSs8m/31PGKWJQ12qMuI\"",
		"mtime": "2026-08-25T01:12:41.908Z",
		"size": 755226,
		"path": "../public/cars/volkswagen-passat-2016-sport/index.html"
	},
	"/cars/volkswagen-passat-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b83ff-MPjW3M4o5zi+YRG6kAGLhisRW3o\"",
		"mtime": "2026-08-25T01:12:41.646Z",
		"size": 754687,
		"path": "../public/cars/volkswagen-passat-2015-exec/index.html"
	},
	"/cars/volkswagen-tiguan-2017-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dc1f-v0jsvED5HUkMkXu9/egXcttLYLU\"",
		"mtime": "2026-08-25T01:12:28.505Z",
		"size": 646175,
		"path": "../public/cars/volkswagen-tiguan-2017-comfort/index.html"
	},
	"/cars/volkswagen-tiguan-2019-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9df4d-Ii5Kja/b1uFNeAOY8x3NwBlgTNY\"",
		"mtime": "2026-08-25T01:12:28.373Z",
		"size": 646989,
		"path": "../public/cars/volkswagen-tiguan-2019-sport/index.html"
	},
	"/cars/volkswagen-tiguan-2016-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9db03-C9fiozJ7lmtdXq56IVIW+OXxU5M\"",
		"mtime": "2026-08-25T01:12:28.092Z",
		"size": 645891,
		"path": "../public/cars/volkswagen-tiguan-2016-prime/index.html"
	},
	"/cars/volkswagen-tiguan-2018-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd1a-k49/mysNPTuXmj6e9moYt3Z7Ljg\"",
		"mtime": "2026-08-25T01:12:28.226Z",
		"size": 646426,
		"path": "../public/cars/volkswagen-tiguan-2018-exec/index.html"
	},
	"/cars/volvo-s60-2013-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9dd23-hvK+zINQc0/xGmFKjTZZPe+0D0o\"",
		"mtime": "2026-08-25T01:12:00.612Z",
		"size": 646435,
		"path": "../public/cars/volvo-s60-2013-prime/index.html"
	},
	"/cars/volvo-s60-2015-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e011-gJdIPJhxdkFNo3A9G1oBp7nuqdw\"",
		"mtime": "2026-08-25T01:12:00.647Z",
		"size": 647185,
		"path": "../public/cars/volvo-s60-2015-exec/index.html"
	},
	"/cars/volvo-s60-2014-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9deec-D8XLPSATfbBBJT/iWAB9LpRGZP0\"",
		"mtime": "2026-08-25T01:12:00.676Z",
		"size": 646892,
		"path": "../public/cars/volvo-s60-2014-comfort/index.html"
	},
	"/cars/volvo-s60-2016-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9e120-J2JSgOXKwNsJlsvSIzmnyt7G07Y\"",
		"mtime": "2026-08-25T01:12:00.666Z",
		"size": 647456,
		"path": "../public/cars/volvo-s60-2016-sport/index.html"
	},
	"/cars/volvo-xc60-2017-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8443-YJPguT1M2dnTQgiJM695uzNVhq4\"",
		"mtime": "2026-08-25T01:12:00.320Z",
		"size": 754755,
		"path": "../public/cars/volvo-xc60-2017-comfort/index.html"
	},
	"/cars/volvo-xc60-2016-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b832f-D5SfLa7du4IMjuSlpfxgLUc0TIE\"",
		"mtime": "2026-08-25T01:12:00.227Z",
		"size": 754479,
		"path": "../public/cars/volvo-xc60-2016-prime/index.html"
	},
	"/cars/volvo-xc60-2018-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b8547-HuofR2Ql/hJn946lEvsaRcOOeXE\"",
		"mtime": "2026-08-25T01:12:00.245Z",
		"size": 755015,
		"path": "../public/cars/volvo-xc60-2018-exec/index.html"
	},
	"/cars/škoda-kodiaq-2018-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:30.209Z",
		"size": 628828,
		"path": "../public/cars/škoda-kodiaq-2018-exec/index.html"
	},
	"/cars/volvo-xc60-2019-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"b874c-lblJTXp+N0ch/tkk2HL0uA2WYDg\"",
		"mtime": "2026-08-25T01:12:00.277Z",
		"size": 755532,
		"path": "../public/cars/volvo-xc60-2019-sport/index.html"
	},
	"/cars/škoda-kodiaq-2016-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:30.065Z",
		"size": 628828,
		"path": "../public/cars/škoda-kodiaq-2016-prime/index.html"
	},
	"/cars/škoda-kodiaq-2019-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:30.379Z",
		"size": 628828,
		"path": "../public/cars/škoda-kodiaq-2019-sport/index.html"
	},
	"/cars/škoda-octavia-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:05.516Z",
		"size": 628828,
		"path": "../public/cars/škoda-octavia-2014-prime/index.html"
	},
	"/cars/škoda-kodiaq-2017-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:30.580Z",
		"size": 628828,
		"path": "../public/cars/škoda-kodiaq-2017-comfort/index.html"
	},
	"/cars/škoda-octavia-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:07.584Z",
		"size": 628828,
		"path": "../public/cars/škoda-octavia-2015-comfort/index.html"
	},
	"/cars/škoda-octavia-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:06.096Z",
		"size": 628828,
		"path": "../public/cars/škoda-octavia-2016-exec/index.html"
	},
	"/cars/škoda-octavia-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:06.669Z",
		"size": 628828,
		"path": "../public/cars/škoda-octavia-2017-sport/index.html"
	},
	"/cars/škoda-superb-2014-prime/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:32.144Z",
		"size": 628828,
		"path": "../public/cars/škoda-superb-2014-prime/index.html"
	},
	"/cars/škoda-superb-2015-comfort/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:32.601Z",
		"size": 628828,
		"path": "../public/cars/škoda-superb-2015-comfort/index.html"
	},
	"/cars/škoda-superb-2016-exec/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:32.305Z",
		"size": 628828,
		"path": "../public/cars/škoda-superb-2016-exec/index.html"
	},
	"/cars/škoda-superb-2017-sport/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"9985c-c8Ltnf4KyV0lGmtdykg+rmg5NPQ\"",
		"mtime": "2026-08-25T01:12:32.455Z",
		"size": 628828,
		"path": "../public/cars/škoda-superb-2017-sport/index.html"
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

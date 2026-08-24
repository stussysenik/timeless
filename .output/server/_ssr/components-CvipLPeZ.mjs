import { I as mergeProps, O as createMemo, U as splitProps, p as ssrElement } from "../_libs/solid-js.mjs";
import { c as normalizePath, i as useLocation, o as useResolvedPath, r as useHref } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/_build/assets/components-CvipLPeZ.js
function A(props) {
	props = mergeProps({
		inactiveClass: "inactive",
		activeClass: "active"
	}, props);
	const [, rest] = splitProps(props, [
		"href",
		"state",
		"class",
		"activeClass",
		"inactiveClass",
		"end"
	]);
	const to = useResolvedPath(() => props.href);
	const href = useHref(to);
	const location = useLocation();
	const isActive = createMemo(() => {
		const to_ = to();
		if (to_ === void 0) return [false, false];
		const path = normalizePath(to_.split(/[?#]/, 1)[0]).toLowerCase().replace(/\/$/, "");
		const loc = decodeURI(normalizePath(location.pathname).toLowerCase().replace(/\/$/, ""));
		return [props.end ? path === loc : loc.startsWith(path + "/") || loc === path, path === loc];
	});
	return ssrElement("a", mergeProps(rest, {
		get href() {
			return href() || props.href;
		},
		get state() {
			return JSON.stringify(props.state);
		},
		get classList() {
			return {
				...props.class && { [props.class]: true },
				[props.inactiveClass]: !isActive()[0],
				[props.activeClass]: isActive()[0],
				...rest.classList
			};
		},
		link: true,
		get ["aria-current"]() {
			return isActive()[1] ? "page" : void 0;
		}
	}), void 0, true);
}
//#endregion
export { A as t };

import { cn as e } from "../lib/cn.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/Typography.tsx
var n = {
	xxs: "10-11-12",
	xs: "11-12-14",
	sm: "12-14-16",
	md: "12-16-20",
	lg: "14-18-24",
	xl: "20-24-30",
	"2xl": "24-30-36",
	"3xl": "30-36-48"
}, r = {
	thin: "font-thin",
	light: "font-light",
	normal: "font-normal",
	medium: "font-medium",
	semibold: "font-semibold",
	bold: "font-bold",
	extrabold: "font-extrabold"
}, i = {
	xxs: "normal",
	xs: "normal",
	sm: "normal",
	md: "normal",
	lg: "medium",
	xl: "semibold",
	"2xl": "bold",
	"3xl": "extrabold"
};
function a(e) {
	let t = e.split("-"), n = [
		"--size-base",
		"--size-sm",
		"--size-md",
		"--size-lg",
		"--size-xl",
		"--size-2xl"
	], r = {};
	return t.forEach((e, t) => {
		t < n.length && e && (r[n[t]] = `${e}px`);
	}), r;
}
function o({ variant: o = "md", weight: s, as: c, surfaceStyle: l, className: u, style: d, children: f, ...p }) {
	let m = a(n[o] ?? o), h = s ?? (i[o] || "normal"), g = [
		"md",
		"lg",
		"xl",
		"2xl",
		"3xl"
	].includes(o);
	return /* @__PURE__ */ t(c ?? (g ? "p" : "span"), {
		"data-style": l,
		...p,
		className: e("responsive-text", r[h], u),
		style: {
			...m,
			...d
		},
		children: f
	});
}
export { o as Typography, o as default };

//# sourceMappingURL=Typography.js.map
import { cn as e } from "../lib/cn.js";
import { Skeleton as t } from "./Skeleton.js";
import { Typography as n } from "./Typography.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Result.tsx
var a = {
	default: "bg-(--aure-inset-background) text-muted-foreground",
	success: "bg-success/15 text-success",
	error: "bg-destructive/15 text-destructive",
	warning: "bg-warning/15 text-warning"
};
function o({ variant: o = "default", icon: s, title: c, description: l, loading: u = !1, children: d, surfaceStyle: f, className: p, ...m }) {
	return u ? /* @__PURE__ */ i("div", {
		role: "status",
		"aria-busy": "true",
		"aria-label": "Loading",
		"data-style": f,
		className: e("glass rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center gap-3", p),
		...m,
		children: [/* @__PURE__ */ r(t, { className: "size-12 rounded-full" }), /* @__PURE__ */ i("div", {
			className: "flex flex-col items-center gap-2 w-full mt-1",
			children: [
				/* @__PURE__ */ r(t, { className: "h-5 w-40 rounded-full" }),
				/* @__PURE__ */ r(t, { className: "h-3.5 w-64 max-w-full rounded-full" }),
				/* @__PURE__ */ r(t, { className: "h-3.5 w-48 max-w-full rounded-full" })
			]
		})]
	}) : /* @__PURE__ */ i("div", {
		"data-style": f,
		className: e("glass rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center gap-3", p),
		...m,
		children: [
			s != null && /* @__PURE__ */ r("div", {
				className: e("size-12 rounded-full flex items-center justify-center shrink-0 [&>svg]:size-6", a[o]),
				children: s
			}),
			(c != null || l != null) && /* @__PURE__ */ i("div", {
				className: "flex flex-col items-center gap-1 max-w-md",
				children: [c != null && /* @__PURE__ */ r(n, {
					as: "div",
					variant: "lg",
					weight: "semibold",
					children: c
				}), l != null && /* @__PURE__ */ r(n, {
					as: "div",
					variant: "sm",
					className: "text-muted-foreground",
					children: l
				})]
			}),
			d != null && /* @__PURE__ */ r("div", {
				className: "flex flex-wrap items-center justify-center gap-2 mt-1",
				children: d
			})
		]
	});
}
export { o as Result, o as default };

//# sourceMappingURL=Result.js.map
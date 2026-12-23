import { cn as e } from "../lib/cn.js";
import { Typography as t } from "./Typography.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/FormField.tsx
function i(e) {
	if (e) {
		if (typeof e == "string") return e;
		if (typeof e == "object" && typeof e.message == "string") return e.message;
	}
}
function a({ label: a, description: o, error: s, required: c = !1, hideLabel: l = !1, htmlFor: u, surfaceStyle: d, className: f, children: p, ...m }) {
	let h = i(s), g = !l && !!(a || o);
	return /* @__PURE__ */ r("div", {
		"data-style": d,
		className: e("flex flex-col gap-y-1.5", f),
		...m,
		children: [
			g && /* @__PURE__ */ r("div", {
				className: "flex items-center justify-between gap-2",
				children: [a ? /* @__PURE__ */ n("label", {
					htmlFor: u,
					className: "inline-flex items-center",
					children: /* @__PURE__ */ r(t, {
						variant: "xs",
						weight: "medium",
						className: "text-foreground",
						children: [a, c && /* @__PURE__ */ n("span", {
							"aria-hidden": "true",
							className: "text-destructive ms-0.5",
							children: "*"
						})]
					})
				}) : /* @__PURE__ */ n("span", {}), o && /* @__PURE__ */ n(t, {
					variant: "xs",
					className: "text-muted-foreground text-end",
					children: o
				})]
			}),
			p,
			h && /* @__PURE__ */ n(t, {
				variant: "xs",
				className: "text-destructive",
				children: h
			})
		]
	});
}
export { a as FormField, a as default };

//# sourceMappingURL=FormField.js.map
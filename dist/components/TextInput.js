"use client";
import { Field as e } from "@base-ui/react/field";
import { Input as t } from "@base-ui/react/input";
import { forwardRef as n } from "react";
import { cn as r } from "../lib/cn.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/TextInput.tsx
var s = {
	xs: "h-6 px-2.5 gap-1",
	sm: "h-8 px-3 gap-1.5",
	md: "h-10 px-3.5 gap-2",
	lg: "h-12 px-4 gap-2"
}, c = {
	xs: "text-xs",
	sm: "text-xs",
	md: "text-sm",
	lg: "text-base"
}, l = {
	xs: "[&>svg]:size-3",
	sm: "[&>svg]:size-3.5",
	md: "[&>svg]:size-4",
	lg: "[&>svg]:size-4.5"
}, u = n(({ size: n = "md", leftIcon: u, rightIcon: d, leftAction: f, rightAction: p, error: m, errorClassName: h, wrapperClassName: g, surfaceStyle: _, children: v, className: y, ...b }, x) => /* @__PURE__ */ o(e.Root, {
	invalid: !!m,
	"data-style": _,
	className: "flex flex-col gap-y-0.5",
	children: [
		/* @__PURE__ */ o("div", {
			className: r("glass-sm relative flex items-center w-full rounded-3xl overflow-clip", s[n], !!f && "ps-1", !!p && "pe-1", g),
			children: [
				f && /* @__PURE__ */ a("span", {
					className: "inline-flex shrink-0 items-center",
					children: f
				}),
				u && /* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					className: r("inline-flex shrink-0 items-center text-muted-foreground pointer-events-none", l[n]),
					children: u
				}),
				/* @__PURE__ */ a(t, {
					ref: x,
					...b,
					className: r("min-w-0 flex-1 h-full bg-transparent py-0 text-foreground", "placeholder:text-muted-foreground", "focus:outline-none focus:ring-0", "data-invalid:text-destructive", c[n], y)
				}),
				d && /* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					className: r("inline-flex shrink-0 items-center text-muted-foreground pointer-events-none", l[n]),
					children: d
				}),
				p && /* @__PURE__ */ a("span", {
					className: "inline-flex shrink-0 items-center",
					children: p
				}),
				v
			]
		}),
		/* @__PURE__ */ a(e.Error, {
			match: "customError",
			className: "sr-only"
		}),
		m && /* @__PURE__ */ a(i, {
			variant: "xs",
			className: r("text-destructive", h),
			children: m
		})
	]
}));
u.displayName = "TextInput";
export { u as TextInput, u as default };

//# sourceMappingURL=TextInput.js.map
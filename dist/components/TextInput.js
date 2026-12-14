"use client";
import { Field as e } from "@base-ui/react/field";
import { Input as t } from "@base-ui/react/input";
import { forwardRef as n } from "react";
import { cn as r } from "../lib/cn.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/TextInput.tsx
var s = n(({ error: n, wrapperClassName: s, surfaceStyle: c, children: l, className: u, ...d }, f) => /* @__PURE__ */ o(e.Root, {
	invalid: !!n,
	"data-style": c,
	className: "flex h-full flex-col gap-y-0.5",
	children: [
		/* @__PURE__ */ o("div", {
			className: r("glass-sm relative h-full flex-1 w-full rounded-3xl overflow-clip", s),
			children: [/* @__PURE__ */ a(t, {
				ref: f,
				...d,
				className: r("w-full h-full bg-transparent px-4 py-2 md:py-2.5", "text-xs md:text-sm lg:text-base text-foreground", "placeholder:text-muted-foreground", "focus:outline-none focus:ring-0", "data-invalid:text-destructive", u)
			}), l]
		}),
		/* @__PURE__ */ a(e.Error, {
			match: "customError",
			className: "sr-only"
		}),
		n && /* @__PURE__ */ a(i, {
			variant: "xs",
			className: "text-destructive",
			children: n
		})
	]
}));
s.displayName = "TextInput";
export { s as TextInput, s as default };

//# sourceMappingURL=TextInput.js.map
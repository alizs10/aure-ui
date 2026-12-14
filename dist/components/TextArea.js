"use client";
import { Field as e } from "@base-ui/react/field";
import { forwardRef as t } from "react";
import { cn as n } from "../lib/cn.js";
import { Typography as r } from "./Typography.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/TextArea.tsx
var o = t(({ error: t, errorClassName: o, wrapperClassName: s, surfaceStyle: c, children: l, className: u, ...d }, f) => /* @__PURE__ */ a(e.Root, {
	invalid: !!t,
	"data-style": c,
	className: "flex flex-col gap-y-0.5 w-full",
	children: [
		/* @__PURE__ */ a("div", {
			className: n("glass bg-(--aure-inset-background)! relative w-full rounded-3xl", s),
			children: [/* @__PURE__ */ i("textarea", {
				ref: f,
				...d,
				className: n("block w-full bg-transparent rounded-3xl px-4 py-2 md:py-2.5", "text-xs md:text-sm lg:text-base text-foreground", "placeholder:text-muted-foreground", "focus:outline-none focus:ring-0", "resize-none overflow-y-auto", "data-invalid:text-destructive", "scrollbar-none", u)
			}), l]
		}),
		/* @__PURE__ */ i(e.Error, {
			match: "customError",
			className: "sr-only"
		}),
		t && /* @__PURE__ */ i(r, {
			variant: "xs",
			className: n("text-destructive", o),
			children: t
		})
	]
}));
o.displayName = "TextArea";
export { o as TextArea, o as default };

//# sourceMappingURL=TextArea.js.map
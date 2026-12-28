"use client";
import { forwardRef as e, useMemo as t } from "react";
import { Combobox as n } from "@base-ui/react/combobox";
import { Field as r } from "@base-ui/react/field";
import { cn as i } from "../lib/cn.js";
import { Typography as a } from "./Typography.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/LabelInput.tsx
var c = {
	xs: "h-6 px-2.5 gap-1",
	sm: "h-8 px-3 gap-1.5",
	md: "h-10 px-3.5 gap-2",
	lg: "h-12 px-4 gap-2"
}, l = {
	xs: "text-xs",
	sm: "text-xs",
	md: "text-sm",
	lg: "text-base"
}, u = {
	xs: "[&>svg]:size-3",
	sm: "[&>svg]:size-3.5",
	md: "[&>svg]:size-4",
	lg: "[&>svg]:size-4.5"
}, d = e(({ value: e, onChange: d, options: f, size: p = "md", leftIcon: m, rightIcon: h, leftAction: g, rightAction: _, error: v, errorClassName: y, wrapperClassName: b, surfaceStyle: x, className: S, placeholder: C, ...w }, T) => {
	let E = t(() => e ? f.filter((t) => t.toLowerCase().includes(e.toLowerCase())) : f, [e, f]);
	return /* @__PURE__ */ s(r.Root, {
		invalid: !!v,
		"data-style": x,
		className: "flex h-full flex-col gap-y-0.5 relative",
		children: [
			/* @__PURE__ */ s(n.Root, {
				items: E,
				inputValue: e,
				onInputValueChange: (e) => d(e ?? ""),
				value: e,
				onValueChange: (e) => d(e ?? ""),
				children: [/* @__PURE__ */ s("div", {
					className: i("glass bg-(--aure-inset-background)! relative flex items-center w-full rounded-3xl overflow-clip", c[p], !!g && "ps-1", !!_ && "pe-1", b),
					children: [
						g && /* @__PURE__ */ o("span", {
							className: "inline-flex shrink-0 items-center",
							children: g
						}),
						m && /* @__PURE__ */ o("span", {
							"aria-hidden": "true",
							className: i("inline-flex shrink-0 items-center text-muted-foreground pointer-events-none", u[p]),
							children: m
						}),
						/* @__PURE__ */ o(n.Input, {
							ref: T,
							...w,
							placeholder: C,
							className: i("min-w-0 flex-1 h-full bg-transparent py-0 text-left", "text-foreground placeholder:text-muted-foreground", "focus:outline-none focus:ring-0", "data-invalid:text-destructive", l[p], S)
						}),
						h && /* @__PURE__ */ o("span", {
							"aria-hidden": "true",
							className: i("inline-flex shrink-0 items-center text-muted-foreground pointer-events-none", u[p]),
							children: h
						}),
						_ && /* @__PURE__ */ o("span", {
							className: "inline-flex shrink-0 items-center",
							children: _
						})
					]
				}), E.length > 0 && /* @__PURE__ */ o(n.Portal, { children: /* @__PURE__ */ o(n.Positioner, {
					sideOffset: 4,
					style: { zIndex: 9999 },
					className: "z-9999",
					children: /* @__PURE__ */ o(n.Popup, {
						"data-style": x,
						className: i("rounded-3xl glass glass-overlay p-1", "w-(--anchor-width) min-w-40", "data-starting-style:scale-0 data-ending-style:scale-0", "data-open:scale-100 border-none", "transition-transform duration-200 origin-(--transform-origin)"),
						children: /* @__PURE__ */ o(n.List, {
							className: "flex flex-col w-full max-h-48 overflow-y-auto scrollbar-hide space-y-0.5",
							children: E.map((e) => /* @__PURE__ */ o(n.Item, {
								value: e,
								className: i("flex items-center justify-start h-auto py-1.5 px-3 w-full rounded-2xl cursor-pointer", "hover:bg-(--aure-btn-ghost-hover) transition-colors", "data-highlighted:bg-(--aure-btn-ghost-hover)", "focus:outline-none select-none"),
								children: /* @__PURE__ */ o(a, {
									variant: "xs",
									weight: "medium",
									className: "truncate text-left w-full",
									children: e
								})
							}, e))
						})
					})
				}) })]
			}),
			/* @__PURE__ */ o(r.Error, {
				match: "customError",
				className: "sr-only"
			}),
			v && /* @__PURE__ */ o(a, {
				variant: "xs",
				className: i("text-destructive", y),
				children: v
			})
		]
	});
});
d.displayName = "LabelInput";
export { d as LabelInput, d as default };

//# sourceMappingURL=LabelInput.js.map
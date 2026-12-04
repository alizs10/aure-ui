"use client";
import { forwardRef as e, useMemo as t } from "react";
import { Combobox as n } from "@base-ui/react/combobox";
import { Field as r } from "@base-ui/react/field";
import { cn as i } from "../lib/cn.js";
import { Typography as a } from "./Typography.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/LabelInput.tsx
var c = e(({ value: e, onChange: c, options: l, error: u, wrapperClassName: d, className: f, placeholder: p, ...m }, h) => {
	let g = t(() => e ? l.filter((t) => t.toLowerCase().includes(e.toLowerCase())) : l, [e, l]);
	return /* @__PURE__ */ s(r.Root, {
		invalid: !!u,
		className: "flex h-full flex-col gap-y-0.5 relative",
		children: [
			/* @__PURE__ */ s(n.Root, {
				items: g,
				inputValue: e,
				onInputValueChange: (e) => c(e ?? ""),
				value: e,
				onValueChange: (e) => c(e ?? ""),
				children: [/* @__PURE__ */ o("div", {
					className: i("glass bg-(--aure-inset-background)! relative flex-1 w-full rounded-3xl", d),
					children: /* @__PURE__ */ o(n.Input, {
						ref: h,
						...m,
						placeholder: p,
						className: i("w-full bg-transparent rounded-3xl px-4 py-2 md:py-2.5 text-left", "text-xs md:text-sm lg:text-base text-foreground", "placeholder:text-muted-foreground", "focus:outline-none focus:ring-0", "data-invalid:text-destructive", f)
					})
				}), g.length > 0 && /* @__PURE__ */ o(n.Portal, { children: /* @__PURE__ */ o(n.Positioner, {
					sideOffset: 4,
					style: { zIndex: 9999 },
					className: "z-9999",
					children: /* @__PURE__ */ o(n.Popup, {
						className: i("rounded-3xl glass bg-(--aure-overlay-background)! p-1", "w-(--anchor-width) min-w-40", "data-starting-style:opacity-0 data-starting-style:scale-95", "data-open:opacity-100 data-open:scale-100 border-none", "transition-[opacity,transform] duration-200 origin-(--transform-origin)"),
						children: /* @__PURE__ */ o(n.List, {
							className: "flex flex-col w-full max-h-48 overflow-y-auto scrollbar-hide space-y-0.5",
							children: g.map((e) => /* @__PURE__ */ o(n.Item, {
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
			u && /* @__PURE__ */ o(a, {
				variant: "xs",
				className: "text-destructive",
				children: u
			})
		]
	});
});
c.displayName = "LabelInput";
export { c as LabelInput, c as default };

//# sourceMappingURL=LabelInput.js.map
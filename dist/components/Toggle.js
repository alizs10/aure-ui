"use client";
import { forwardRef as e } from "react";
import { Switch as t } from "@base-ui/react/switch";
import { cn as n } from "../lib/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Toggle.tsx
var a = {
	sm: {
		track: "w-10 min-w-10 h-6",
		thumb: "size-4"
	},
	md: {
		track: "w-12 min-w-12 h-7",
		thumb: "size-5"
	},
	lg: {
		track: "w-14 min-w-14 h-8",
		thumb: "size-6"
	}
}, o = e(({ checked: e, defaultChecked: o = !1, onCheckedChange: s, disabled: c, size: l = "md", leftLabel: u, rightLabel: d, className: f }, p) => {
	let m = a[l];
	return /* @__PURE__ */ i("div", {
		className: n("inline-flex justify-between items-center gap-3", c && "opacity-50"),
		children: [
			u,
			/* @__PURE__ */ r(t.Root, {
				ref: p,
				checked: e,
				defaultChecked: o,
				onCheckedChange: s,
				disabled: c,
				className: n("glass-sm relative rounded-full transition-colors duration-200 cursor-pointer", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", "data-checked:bg-(--aure-toggle-checked)!", m.track, f),
				children: /* @__PURE__ */ r(t.Thumb, { className: n("absolute top-1/2 left-1 -translate-y-1/2 rounded-full bg-(--aure-toggle-thumb) data-checked:bg-primary shadow-sm transition-transform duration-200", m.thumb, l === "sm" && "data-checked:translate-x-4", l === "md" && "data-checked:translate-x-5", l === "lg" && "data-checked:translate-x-6") })
			}),
			d
		]
	});
});
o.displayName = "Toggle";
export { o as Toggle, o as default };

//# sourceMappingURL=Toggle.js.map
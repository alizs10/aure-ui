"use client";
import { Popover as e } from "@base-ui/react/popover";
import { cn as t } from "../lib/cn.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/Popup.tsx
function i({ trigger: i, children: a, open: o, side: s = "bottom", align: c = "end", sideOffset: l = 4, surfaceStyle: u, className: d, onOpenChange: f }) {
	return /* @__PURE__ */ r(e.Root, {
		open: o,
		onOpenChange: f,
		children: [/* @__PURE__ */ n(e.Trigger, { render: i }), /* @__PURE__ */ n(e.Portal, { children: /* @__PURE__ */ n(e.Positioner, {
			side: s,
			align: c,
			sideOffset: l,
			className: "z-9999",
			style: { zIndex: 9999 },
			children: /* @__PURE__ */ r(e.Popup, {
				"data-style": u,
				className: t("relative rounded-3xl glass-overlay", "data-starting-style:opacity-0 data-starting-style:scale-95", "data-open:opacity-100 data-open:scale-100 border-none", "transition-[opacity,transform] duration-150 origin-(--transform-origin)", d),
				children: [/* @__PURE__ */ n("div", {
					"aria-hidden": "true",
					className: "glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
				}), a]
			})
		}) })]
	});
}
export { i as Popup, i as default };

//# sourceMappingURL=Popup.js.map
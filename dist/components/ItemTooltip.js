"use client";
import { Tooltip as e } from "@base-ui/react/tooltip";
import { cloneElement as t } from "react";
import { Typography as n } from "./Typography.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ItemTooltip.tsx
function a(e, t, n = !0) {
	return e.length === 0 ? "" : e.length <= t ? e : e.slice(0, t) + (n ? "..." : "");
}
function o({ title: o, subtitle: s, subtitleLength: c = 100, children: l, surfaceStyle: u, onClick: d }) {
	return /* @__PURE__ */ i(e.Root, { children: [/* @__PURE__ */ r(e.Trigger, {
		delay: 100,
		closeDelay: 100,
		render: (e) => {
			let n = l;
			return t(n, {
				...n.props,
				...e,
				onClick: (t) => {
					e.onClick?.(t), n.props.onClick?.(t), d?.(t);
				}
			});
		}
	}), /* @__PURE__ */ r(e.Portal, { children: /* @__PURE__ */ r(e.Positioner, {
		side: "bottom",
		sideOffset: 8,
		style: { zIndex: 9999 },
		children: /* @__PURE__ */ i(e.Popup, {
			"data-style": u,
			className: "rounded-2xl glass-sm glass-overlay px-4 py-2 flex flex-col z-9999\n                        data-closed:opacity-0 data-closed:scale-95\n                        data-open:opacity-100 data-open:scale-100\n                        transition-colors duration-200 origin-(--transform-origin)",
			children: [/* @__PURE__ */ r(n, {
				className: "text-nowrap",
				variant: "12-12-16",
				weight: "semibold",
				children: a(o, 25)
			}), s && /* @__PURE__ */ r(n, {
				className: "text-nowrap text-muted-foreground",
				variant: "10-10-14",
				as: "span",
				children: a(s, c)
			})]
		})
	}) })] });
}
export { o as ItemTooltip, o as default };

//# sourceMappingURL=ItemTooltip.js.map
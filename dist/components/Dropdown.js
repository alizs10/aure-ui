"use client";
import { Select as e } from "@base-ui/react/select";
import { ChevronDownIcon as t } from "lucide-react";
import { cn as n } from "../lib/cn.js";
import { Button as r } from "./Button.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Dropdown.tsx
function s(e, t) {
	return e === t ? !0 : e === void 0 || t === void 0 ? !1 : typeof e == "boolean" || typeof t == "boolean" ? e === t : String(e) === String(t);
}
function c({ value: c, options: l, onValueChange: u, placeholder: d = "Select...", triggerVariant: f = "primary", hideLabel: p = !1, icon: m, leftIcon: h, triggerClassName: g, labelVariant: _ = "xxs", side: v = "bottom", align: y = "end", sideOffset: b = 4, collisionPadding: x = 8, title: S, disabled: C = !1, surfaceStyle: w }) {
	let T = l.findIndex((e) => s(e.value, c)), E = T >= 0 ? l[T] : void 0, D = T >= 0 ? String(T) : null, O = E ? E.label : d;
	return /* @__PURE__ */ o(e.Root, {
		modal: !1,
		value: D,
		disabled: C,
		onValueChange: (e) => {
			if (e === null) return;
			let t = Number(e), n = Number.isInteger(t) ? l[t] : void 0;
			n && u?.(n.value);
		},
		children: [/* @__PURE__ */ a(e.Trigger, {
			render: /* @__PURE__ */ a(r, {
				title: S ?? (p ? O : void 0),
				variant: f,
				size: p ? "icon-sm" : "sm",
				disabled: C,
				surfaceStyle: w,
				className: n("active:scale-100!", g),
				leftIcon: h,
				rightIcon: m || /* @__PURE__ */ a(e.Icon, {
					className: "transition-transform duration-200 data-popup-open:rotate-180",
					children: /* @__PURE__ */ a(t, { className: "size-4" })
				})
			}),
			children: !p && /* @__PURE__ */ a(i, {
				variant: _,
				weight: "medium",
				className: "whitespace-nowrap truncate",
				children: O
			})
		}), /* @__PURE__ */ a(e.Portal, { children: /* @__PURE__ */ a(e.Positioner, {
			side: v,
			align: y,
			sideOffset: b,
			collisionPadding: x,
			alignItemWithTrigger: !1,
			className: "z-9999",
			style: { zIndex: 9999 },
			children: /* @__PURE__ */ o(e.Popup, {
				"data-style": w,
				className: "\n                            relative\n                            w-fit\n                            min-w-30\n                            rounded-3xl\n                            glass-overlay\n                            border-none\n                            data-starting-style:scale-0 data-ending-style:scale-0\n                            data-open:scale-100\n                            transition-transform duration-200 origin-(--transform-origin)\n                        ",
				children: [/* @__PURE__ */ a("div", {
					"aria-hidden": "true",
					className: "glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
				}), /* @__PURE__ */ a("div", {
					className: "max-h-60 overflow-y-auto scrollbar-hide p-1.5 gap-0.5 flex flex-col",
					children: l.map((t, n) => {
						let o = String(n), s = n === T;
						return /* @__PURE__ */ a(e.Item, {
							value: o,
							render: /* @__PURE__ */ a(r, {
								variant: s ? "primary-active" : "ghost",
								size: "sm",
								surfaceStyle: w,
								className: "h-auto py-1 px-4 gap-x-1 min-w-0 justify-start w-full",
								children: /* @__PURE__ */ a(e.ItemText, { children: /* @__PURE__ */ a(i, {
									variant: "xs",
									weight: "medium",
									className: "w-full text-start text-nowrap",
									children: t.label
								}) })
							})
						}, o);
					})
				})]
			})
		}) })]
	});
}
export { c as Dropdown, c as default };

//# sourceMappingURL=Dropdown.js.map
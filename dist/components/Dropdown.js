"use client";
import { Select as e } from "@base-ui/react/select";
import { ChevronDownIcon as t } from "lucide-react";
import { cn as n } from "../lib/cn.js";
import { Button as r } from "./Button.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Dropdown.tsx
var s = {
	xs: "icon-xs",
	sm: "icon-sm",
	md: "icon",
	lg: "icon-lg"
};
function c(e, t) {
	return e === t ? !0 : e === void 0 || t === void 0 ? !1 : typeof e == "boolean" || typeof t == "boolean" ? e === t : String(e) === String(t);
}
function l({ value: l, options: u, onValueChange: d, placeholder: f = "Select...", size: p = "sm", triggerVariant: m = "primary", hideLabel: h = !1, icon: g, leftIcon: _, triggerClassName: v, labelVariant: y, side: b = "bottom", align: x = "end", sideOffset: S = 4, collisionPadding: C = 8, title: w, disabled: T = !1, surfaceStyle: E }) {
	let D = u.findIndex((e) => c(e.value, l)), O = D >= 0 ? u[D] : void 0, k = D >= 0 ? String(D) : null, A = O ? O.label : f;
	return /* @__PURE__ */ o(e.Root, {
		modal: !1,
		value: k,
		disabled: T,
		onValueChange: (e) => {
			if (e === null) return;
			let t = Number(e), n = Number.isInteger(t) ? u[t] : void 0;
			n && d?.(n.value);
		},
		children: [/* @__PURE__ */ a(e.Trigger, {
			render: /* @__PURE__ */ a(r, {
				title: w ?? (h ? A : void 0),
				variant: m,
				size: h ? s[p] : p,
				disabled: T,
				surfaceStyle: E,
				className: n("active:scale-100!", v),
				leftIcon: _,
				rightIcon: g || /* @__PURE__ */ a(e.Icon, {
					className: "transition-transform duration-200 data-popup-open:rotate-180",
					children: /* @__PURE__ */ a(t, { className: "size-4" })
				})
			}),
			children: !h && (y ? /* @__PURE__ */ a(i, {
				variant: y,
				weight: "medium",
				className: "whitespace-nowrap truncate",
				children: A
			}) : /* @__PURE__ */ a("span", {
				className: "whitespace-nowrap truncate",
				children: A
			}))
		}), /* @__PURE__ */ a(e.Portal, { children: /* @__PURE__ */ a(e.Positioner, {
			side: b,
			align: x,
			sideOffset: S,
			collisionPadding: C,
			alignItemWithTrigger: !1,
			className: "z-9999",
			style: { zIndex: 9999 },
			children: /* @__PURE__ */ o(e.Popup, {
				"data-style": E,
				className: "\n                            relative\n                            w-fit\n                            min-w-30\n                            rounded-3xl\n                            glass-overlay\n                            border-none\n                            data-starting-style:scale-0 data-ending-style:scale-0\n                            data-open:scale-100\n                            transition-transform duration-200 origin-(--transform-origin)\n                        ",
				children: [/* @__PURE__ */ a("div", {
					"aria-hidden": "true",
					className: "glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
				}), /* @__PURE__ */ a("div", {
					className: "max-h-60 overflow-y-auto scrollbar-hide p-1.5 gap-0.5 flex flex-col",
					children: u.map((t, n) => {
						let o = String(n), s = n === D;
						return /* @__PURE__ */ a(e.Item, {
							value: o,
							render: /* @__PURE__ */ a(r, {
								variant: s ? "primary-active" : "ghost",
								size: "sm",
								surfaceStyle: E,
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
export { l as Dropdown, l as default };

//# sourceMappingURL=Dropdown.js.map
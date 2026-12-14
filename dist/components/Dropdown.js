"use client";
import { Select as e } from "@base-ui/react/select";
import { ChevronDownIcon as t } from "lucide-react";
import { cn as n } from "../lib/cn.js";
import { Button as r } from "./Button.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Dropdown.tsx
function s({ value: s, options: c, onValueChange: l, placeholder: u = "Select...", triggerVariant: d = "primary", hideLabel: f = !1, icon: p, triggerClassName: m, labelVariant: h = "xxs", side: g = "bottom", align: _ = "end", sideOffset: v = 4, title: y, disabled: b = !1, surfaceStyle: x }) {
	let S = c.find((e) => String(e.value) === String(s)), C = S ? S.label : u;
	return /* @__PURE__ */ o(e.Root, {
		modal: !1,
		value: s,
		disabled: b,
		onValueChange: (e) => {
			if (e === null) return;
			let t = c.find((t) => String(t.value) === String(e));
			t && l?.(t.value);
		},
		children: [/* @__PURE__ */ a(e.Trigger, {
			render: /* @__PURE__ */ a(r, {
				title: y ?? (f ? C : void 0),
				variant: d,
				size: f ? "icon-sm" : "sm",
				disabled: b,
				surfaceStyle: x,
				className: n("active:scale-100!", m),
				rightIcon: p || /* @__PURE__ */ a(e.Icon, {
					className: "transition-transform duration-200 data-popup-open:rotate-180",
					children: /* @__PURE__ */ a(t, { className: "size-4" })
				})
			}),
			children: !f && /* @__PURE__ */ a(i, {
				variant: h,
				weight: "medium",
				className: "text-nowrap",
				children: C
			})
		}), /* @__PURE__ */ a(e.Portal, { children: /* @__PURE__ */ a(e.Positioner, {
			side: g,
			align: _,
			sideOffset: v,
			alignItemWithTrigger: !1,
			className: "z-9999",
			style: { zIndex: 9999 },
			children: /* @__PURE__ */ a(e.Popup, {
				"data-style": x,
				className: "\n                            w-fit\n                            min-w-30\n                            max-h-60\n                            overflow-y-auto\n                            scrollbar-hide\n                            glass\n                            glass-overlay\n                            p-1.5\n                            gap-0.5\n                            rounded-3xl\n                            border-none\n                            flex\n                            flex-col\n                            data-starting-style:opacity-0 data-starting-style:scale-95\n                            data-open:opacity-100 data-open:scale-100\n                            transition-[opacity,transform] duration-150 origin-(--transform-origin)\n                        ",
				children: c.map((t) => /* @__PURE__ */ a(e.Item, {
					value: t.value,
					render: /* @__PURE__ */ a(r, {
						variant: String(s) === String(t.value) ? "primary-active" : "ghost",
						size: "sm",
						className: "h-auto py-1 px-4 gap-x-1 min-w-0 justify-start w-full",
						children: /* @__PURE__ */ a(e.ItemText, { children: /* @__PURE__ */ a(i, {
							variant: "xs",
							weight: "medium",
							className: "w-full text-start text-nowrap",
							children: t.label
						}) })
					})
				}, String(t.value)))
			})
		}) })]
	});
}
export { s as Dropdown, s as default };

//# sourceMappingURL=Dropdown.js.map
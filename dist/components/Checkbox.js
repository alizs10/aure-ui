"use client";
import { CircleCheckIcon as e, CircleIcon as t } from "lucide-react";
import { Button as n } from "./Button.js";
import { cn as r } from "../lib/cn.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/Checkbox.tsx
var a = {
	sm: {
		buttonSize: "icon-xs",
		iconClass: "size-3.5"
	},
	md: {
		buttonSize: "icon-sm",
		iconClass: "size-4"
	},
	lg: {
		buttonSize: "icon",
		iconClass: "size-5"
	}
};
function o({ checked: o, onChange: s, className: c, size: l = "lg", disabled: u, "aria-label": d }) {
	let f = a[l];
	return /* @__PURE__ */ i(n, {
		type: "button",
		role: "checkbox",
		"aria-checked": o,
		"aria-label": d,
		disabled: u,
		className: r("overflow-clip", c),
		variant: "success",
		onClick: (e) => {
			e.stopPropagation(), s();
		},
		size: f.buttonSize,
		children: o ? /* @__PURE__ */ i("span", {
			className: "aure-checkbox-icon inline-flex",
			children: /* @__PURE__ */ i(e, { className: r("text-success", f.iconClass) })
		}, "checked") : /* @__PURE__ */ i("span", {
			className: "aure-checkbox-icon inline-flex",
			children: /* @__PURE__ */ i(t, { className: f.iconClass })
		}, "unchecked")
	});
}
export { o as Checkbox, o as default };

//# sourceMappingURL=Checkbox.js.map
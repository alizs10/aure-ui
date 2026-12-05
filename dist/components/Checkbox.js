"use client";
import { CheckIcon as e } from "lucide-react";
import { Button as t } from "./Button.js";
import { cn as n } from "../lib/cn.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Checkbox.tsx
var i = {
	sm: {
		buttonSize: "icon-xs",
		iconClass: "size-4"
	},
	md: {
		buttonSize: "icon-sm",
		iconClass: "size-5"
	},
	lg: {
		buttonSize: "icon",
		iconClass: "size-6"
	}
};
function a({ checked: a, onChange: o, className: s, size: c = "lg", disabled: l, "aria-label": u }) {
	let d = i[c];
	return /* @__PURE__ */ r(t, {
		type: "button",
		role: "checkbox",
		"aria-checked": a,
		"aria-label": u,
		disabled: l,
		className: n("overflow-clip", s),
		variant: "success",
		onClick: (e) => {
			e.stopPropagation(), o();
		},
		size: d.buttonSize,
		children: a ? /* @__PURE__ */ r("span", {
			className: "aure-checkbox-icon inline-flex",
			children: /* @__PURE__ */ r(e, { className: n("text-success", d.iconClass) })
		}, "checked") : null
	});
}
export { a as Checkbox, a as default };

//# sourceMappingURL=Checkbox.js.map
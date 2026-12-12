"use client";
import { useEffect as e, useState as t } from "react";
import { CheckIcon as n } from "lucide-react";
import { Button as r } from "./Button.js";
import { cn as i } from "../lib/cn.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/Checkbox.tsx
var o = {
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
function s({ checked: s, onChange: c, className: l, size: u = "lg", disabled: d, "aria-label": f }) {
	let p = o[u], [m, h] = t("idle"), [g, _] = t(s);
	s !== g && (_(s), h(s ? "enter" : "exit")), e(() => {
		if (m !== "exit") return;
		if (typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			h("idle");
			return;
		}
		let e = window.setTimeout(() => {
			h("idle");
		}, 160);
		return () => window.clearTimeout(e);
	}, [m]);
	let v = s || m === "exit";
	return /* @__PURE__ */ a(r, {
		type: "button",
		role: "checkbox",
		"aria-checked": s,
		"aria-label": f,
		disabled: d,
		className: i("overflow-clip", l),
		variant: "success",
		onClick: (e) => {
			e.stopPropagation(), c();
		},
		size: p.buttonSize,
		children: v ? /* @__PURE__ */ a("span", {
			onAnimationEnd: () => {
				m === "exit" && h("idle");
			},
			className: i("inline-flex", m === "enter" && "aure-checkbox-icon", m === "exit" && "aure-checkbox-icon-exit"),
			children: /* @__PURE__ */ a(n, { className: i("text-success", p.iconClass) })
		}, "checked") : null
	});
}
export { s as Checkbox, s as default };

//# sourceMappingURL=Checkbox.js.map
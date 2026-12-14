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
function s({ checked: s, onChange: c, className: l, size: u = "lg", disabled: d, surfaceStyle: f, "aria-label": p }) {
	let m = o[u], [h, g] = t("idle"), [_, v] = t(s);
	s !== _ && (v(s), g(s ? "enter" : "exit")), e(() => {
		if (h !== "exit") return;
		if (typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			g("idle");
			return;
		}
		let e = window.setTimeout(() => {
			g("idle");
		}, 160);
		return () => window.clearTimeout(e);
	}, [h]);
	let y = s || h === "exit";
	return /* @__PURE__ */ a(r, {
		type: "button",
		role: "checkbox",
		"aria-checked": s,
		"aria-label": p,
		disabled: d,
		surfaceStyle: f,
		className: i("overflow-clip", l),
		variant: "success",
		onClick: (e) => {
			e.stopPropagation(), c();
		},
		size: m.buttonSize,
		children: y ? /* @__PURE__ */ a("span", {
			onAnimationEnd: () => {
				h === "exit" && g("idle");
			},
			className: i("inline-flex", h === "enter" && "aure-checkbox-icon", h === "exit" && "aure-checkbox-icon-exit"),
			children: /* @__PURE__ */ a(n, { className: i("text-success", m.iconClass) })
		}, "checked") : null
	});
}
export { s as Checkbox, s as default };

//# sourceMappingURL=Checkbox.js.map
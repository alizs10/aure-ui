"use client";
import { CheckIcon as e } from "lucide-react";
import { cn as t } from "../lib/cn.js";
import { Button as n } from "./Button.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ColorPicker.tsx
function i({ options: i, selectedId: a, onSelect: o, surfaceStyle: s, className: c }) {
	return /* @__PURE__ */ r("div", {
		"data-style": s,
		className: t("flex gap-1 flex-wrap", c),
		children: i.map((i) => {
			let s = a === i.id;
			return /* @__PURE__ */ r(n, {
				size: "icon",
				variant: s ? "primary-active" : "primary",
				type: "button",
				onClick: () => o(i.id),
				"aria-label": i.label || `Select ${i.id}`,
				"aria-pressed": s,
				children: /* @__PURE__ */ r("div", {
					className: t("size-6 flex-center rounded-full", i.className),
					style: i.style,
					children: s && /* @__PURE__ */ r(e, {
						className: "size-3.5",
						style: { color: i.foreground || "var(--background)" }
					})
				})
			}, i.id);
		})
	});
}
export { i as ColorPicker, i as default };

//# sourceMappingURL=ColorPicker.js.map
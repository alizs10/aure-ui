"use client";
import { useEffect as e, useState as t } from "react";
import { createPortal as n } from "react-dom";
import { useToasts as r } from "../toast/toastStore.js";
import { Button as i } from "./Button.js";
import { Typography as a } from "./Typography.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/Toaster.tsx
function c(e) {
	switch (e) {
		case "entering": return "toast-slide-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards";
		case "pushing-back": return "toast-push-back 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards";
		case "pulling-front": return "toast-pull-front 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards";
		case "exiting": return "toast-slide-out 0.4s cubic-bezier(0.4, 0, 1, 1) forwards";
		default: return;
	}
}
function l(e) {
	switch (e) {
		case "front": return "translateX(0) translateY(0) scale(1)";
		case "back": return "translateX(18px) translateY(0) scale(0.8)";
		default: return;
	}
}
function u(e) {
	switch (e) {
		case "front":
		case "entering":
		case "pulling-front": return "z-20";
		case "back":
		case "pushing-back": return "z-10";
		case "exiting": return "z-0";
		default: return "z-10";
	}
}
function d({ surfaceStyle: d } = {}) {
	let f = r(), [p, m] = t(!1);
	return e(() => {
		m(!0);
	}, []), !p || typeof document > "u" || f.length === 0 ? null : n(/* @__PURE__ */ o("div", {
		role: "region",
		"aria-live": "polite",
		"aria-label": "Notifications",
		"data-style": d,
		className: "fixed inset-0 isolate overflow-x-clip mx-auto z-9999 flex flex-col gap-2 pointer-events-none px-5 py-4 items-end",
		children: f.map((e) => /* @__PURE__ */ o("div", {
			className: `absolute bottom-4 right-4 ${u(e.status)}`,
			style: {
				transform: l(e.status),
				animation: c(e.status),
				willChange: "transform, opacity"
			},
			children: /* @__PURE__ */ s("div", {
				className: "glass-sm glass-overlay flex items-center gap-2 rounded-3xl px-4 min-h-12 text-foreground pointer-events-auto w-fit max-w-[calc(100vw-2.5rem)] transition-opacity duration-300",
				children: [
					e.icon && /* @__PURE__ */ o("span", {
						className: "size-5 shrink-0 flex items-center justify-center",
						children: e.icon
					}),
					/* @__PURE__ */ o(a, {
						variant: "xs",
						className: "font-medium flex-1",
						children: e.message
					}),
					e.action && /* @__PURE__ */ o(i, {
						size: "sm",
						variant: "primary",
						onClick: e.action.onClick,
						className: "shrink-0",
						children: /* @__PURE__ */ o(a, {
							variant: "xs",
							weight: "semibold",
							children: e.action.label
						})
					})
				]
			})
		}, e.id))
	}), document.body);
}
export { d as Toaster, d as default };

//# sourceMappingURL=Toaster.js.map
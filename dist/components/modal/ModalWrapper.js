"use client";
import { Dialog as e } from "@base-ui/react/dialog";
import { cn as t } from "../../lib/cn.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/modal/ModalWrapper.tsx
var r = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-2xl"
};
function i({ children: i, open: a, onClose: o, size: s = "md", surfaceStyle: c, className: l }) {
	return /* @__PURE__ */ n(e.Root, {
		open: a,
		onOpenChange: (e) => {
			e || o();
		},
		children: /* @__PURE__ */ n(e.Portal, { children: /* @__PURE__ */ n(e.Backdrop, {
			"data-style": c,
			className: "fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] flex-center pointer-events-auto",
			style: {
				zIndex: 999,
				WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)"
			},
			children: /* @__PURE__ */ n(e.Popup, {
				className: t("flex flex-col", "glass-overlay", "transition-colors duration-200", "w-[calc(100%-2rem)]", r[s], "max-h-[85vh]", l),
				children: i
			})
		}) })
	});
}
var a = i;
export { i as Modal, i as default, a as ModalWrapper };

//# sourceMappingURL=ModalWrapper.js.map
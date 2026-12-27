"use client";
import { useSyncExternalStore as e } from "react";
import { Dialog as t } from "@base-ui/react/dialog";
import { Drawer as n } from "@base-ui/react/drawer";
import { cn as r } from "../../lib/cn.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/modal/ModalWrapper.tsx
var o = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-2xl"
}, s = "(max-width: 639px)";
function c(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return () => {};
	let t = window.matchMedia(s);
	return typeof t.addEventListener == "function" ? (t.addEventListener("change", e), () => t.removeEventListener("change", e)) : (t.addListener(e), () => t.removeListener(e));
}
function l() {
	return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(s).matches;
}
function u() {
	return !1;
}
function d() {
	return e(c, l, u);
}
function f({ children: e, open: s, onClose: c, size: l = "md", surfaceStyle: u, className: f }) {
	return d() ? /* @__PURE__ */ i(n.Root, {
		open: s,
		swipeDirection: "down",
		onOpenChange: (e) => {
			e || c();
		},
		children: /* @__PURE__ */ i(n.VirtualKeyboardProvider, { children: /* @__PURE__ */ a(n.Portal, { children: [/* @__PURE__ */ i(n.Backdrop, {
			"data-style": u,
			className: "aure-modal-backdrop aure-modal-backdrop--drawer fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] pointer-events-auto",
			style: {
				zIndex: 999,
				WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)"
			}
		}), /* @__PURE__ */ i(n.Viewport, {
			"data-style": u,
			className: "fixed inset-0 flex items-end justify-center pointer-events-none",
			style: {
				zIndex: 999,
				paddingBottom: "var(--drawer-keyboard-inset, 0px)"
			},
			children: /* @__PURE__ */ a(n.Popup, {
				className: r("aure-modal-drawer", "relative flex flex-col pointer-events-auto", "glass-overlay", "w-full max-w-none max-h-[85dvh]", "rounded-3xl", f),
				children: [/* @__PURE__ */ i("div", {
					"aria-hidden": "true",
					className: "aure-modal-drawer__handle pointer-events-none absolute top-2.5 inset-x-0 z-20 flex justify-center",
					children: /* @__PURE__ */ i("span", { className: "h-1 w-10 rounded-full bg-foreground/25" })
				}), e]
			})
		})] }) })
	}) : /* @__PURE__ */ i(t.Root, {
		open: s,
		onOpenChange: (e) => {
			e || c();
		},
		children: /* @__PURE__ */ a(t.Portal, { children: [/* @__PURE__ */ i(t.Backdrop, {
			"data-style": u,
			className: "aure-modal-backdrop fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] pointer-events-auto",
			style: {
				zIndex: 999,
				WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)"
			}
		}), /* @__PURE__ */ i(t.Viewport, {
			"data-style": u,
			className: "fixed inset-0 flex-center pointer-events-none",
			style: { zIndex: 999 },
			children: /* @__PURE__ */ i(t.Popup, {
				className: r("aure-modal-dialog", "flex flex-col pointer-events-auto", "glass-overlay", "data-starting-style:scale-95 data-ending-style:scale-95", "transition-transform duration-200", "w-[calc(100%-2rem)]", o[l], "max-h-[85dvh]", f),
				children: e
			})
		})] })
	});
}
var p = f;
export { f as Modal, f as default, p as ModalWrapper };

//# sourceMappingURL=ModalWrapper.js.map
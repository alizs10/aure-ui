"use client";
import { Typography as e } from "./Typography.js";
import { Button as t } from "./Button.js";
import { ModalHeader as n } from "./modal/ModalHeader.js";
import { ModalWrapper as r } from "./modal/ModalWrapper.js";
import { TextInput as i } from "./TextInput.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Dialog.tsx
function s({ open: s, onClose: c, title: l, description: u, confirmText: d, cancelText: f, onConfirm: p, onCancel: m, confirmVariant: h = "primary", cancelVariant: g = "ghost-destructive", confirmIcon: _, cancelIcon: v, confirmInput: y, surfaceStyle: b }) {
	let x = y ? y.value.trim().length === 0 : !1;
	return /* @__PURE__ */ a(r, {
		open: s,
		onClose: c,
		surfaceStyle: b,
		children: /* @__PURE__ */ o("div", {
			className: "relative rounded-3xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-4 md:p-5 flex flex-col w-full overflow-hidden",
			children: [
				/* @__PURE__ */ a("div", {
					"aria-hidden": "true",
					className: "glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
				}),
				/* @__PURE__ */ a(n, {
					title: l,
					onClose: c,
					surfaceStyle: b
				}),
				(u || y) && /* @__PURE__ */ o("div", {
					className: "flex-1 min-h-0 overflow-y-auto scrollbar-hide",
					children: [u && /* @__PURE__ */ a(e, {
						as: "div",
						variant: "sm",
						className: "mt-4 text-center text-muted-foreground",
						children: u
					}), y && /* @__PURE__ */ a("div", {
						className: "mt-4",
						children: /* @__PURE__ */ a(i, {
							className: "text-xs placeholder:text-xs placeholder:text-muted-foreground",
							value: y.value,
							onChange: y.onChange,
							placeholder: y.placeholder,
							surfaceStyle: b
						})
					})]
				}),
				/* @__PURE__ */ o("div", {
					className: "mt-6 flex flex-wrap gap-2 shrink-0",
					children: [/* @__PURE__ */ a(t, {
						onClick: m,
						variant: g,
						className: "flex-1",
						rightIcon: v,
						children: /* @__PURE__ */ a(e, {
							variant: "sm",
							className: "text-secondary-foreground",
							children: f
						})
					}), /* @__PURE__ */ a(t, {
						onClick: p,
						variant: h,
						className: "flex-1",
						rightIcon: _,
						disabled: x,
						children: /* @__PURE__ */ a(e, {
							variant: "sm",
							weight: "semibold",
							children: d
						})
					})]
				})
			]
		})
	});
}
export { s as ConfirmDialog, s as default };

//# sourceMappingURL=Dialog.js.map
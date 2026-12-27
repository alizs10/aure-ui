"use client";
import { XIcon as e } from "lucide-react";
import { Typography as t } from "../Typography.js";
import { Button as n } from "../Button.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/modal/ModalHeader.tsx
function a({ onClose: a, title: o, hideClose: s, surfaceStyle: c }) {
	return /* @__PURE__ */ i("div", {
		"data-style": c,
		className: "aure-modal-header relative flex-center-between shrink-0",
		children: [/* @__PURE__ */ r(t, {
			as: "h4",
			variant: "lg",
			children: o
		}), !s && /* @__PURE__ */ r(n, {
			onClick: a,
			variant: "ghost",
			size: "icon",
			"aria-label": "Close modal",
			children: /* @__PURE__ */ r(e, { className: "size-6" })
		})]
	});
}
export { a as ModalHeader, a as default };

//# sourceMappingURL=ModalHeader.js.map
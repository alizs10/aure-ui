"use client";
import { forwardRef as e, useState as t } from "react";
import { EyeIcon as n, EyeOffIcon as r } from "lucide-react";
import { Button as i } from "./Button.js";
import { TextInput as a } from "./TextInput.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/PasswordInput.tsx
var c = {
	xs: "icon-xs",
	sm: "icon-xs",
	md: "icon-sm",
	lg: "icon"
}, l = e(({ size: e = "md", error: l, errorClassName: u, wrapperClassName: d, surfaceStyle: f, className: p, disabled: m, rightAction: h, children: g, ..._ }, v) => {
	let [y, b] = t(!1), x = /* @__PURE__ */ o(i, {
		type: "button",
		variant: "ghost",
		size: c[e],
		disabled: m,
		surfaceStyle: f,
		onClick: () => b((e) => !e),
		"aria-label": y ? "Hide password" : "Show password",
		"aria-pressed": y,
		className: "text-muted-foreground hover:text-foreground",
		children: o(y ? r : n, { className: "size-4" })
	});
	return /* @__PURE__ */ o(a, {
		ref: v,
		size: e,
		error: l,
		errorClassName: u,
		wrapperClassName: d,
		surfaceStyle: f,
		disabled: m,
		..._,
		type: y ? "text" : "password",
		className: p,
		rightAction: h ? /* @__PURE__ */ s("span", {
			className: "inline-flex items-center gap-1",
			children: [x, h]
		}) : x
	});
});
l.displayName = "PasswordInput";
export { l as PasswordInput, l as default };

//# sourceMappingURL=PasswordInput.js.map
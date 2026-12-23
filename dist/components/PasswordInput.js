"use client";
import { forwardRef as e, useState as t } from "react";
import { EyeIcon as n, EyeOffIcon as r } from "lucide-react";
import { cn as i } from "../lib/cn.js";
import { Button as a } from "./Button.js";
import { TextInput as o } from "./TextInput.js";
import { jsx as s } from "react/jsx-runtime";
// src/components/PasswordInput.tsx
var c = e(({ error: e, errorClassName: c, wrapperClassName: l, surfaceStyle: u, className: d, disabled: f, children: p, ...m }, h) => {
	let [g, _] = t(!1);
	return /* @__PURE__ */ s(o, {
		ref: h,
		error: e,
		errorClassName: c,
		wrapperClassName: l,
		surfaceStyle: u,
		disabled: f,
		...m,
		type: g ? "text" : "password",
		className: i("pe-11", d),
		children: /* @__PURE__ */ s(a, {
			type: "button",
			variant: "ghost",
			size: "icon-sm",
			disabled: f,
			surfaceStyle: u,
			onClick: () => _((e) => !e),
			"aria-label": g ? "Hide password" : "Show password",
			"aria-pressed": g,
			className: "absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
			children: s(g ? r : n, { className: "size-4" })
		})
	});
});
c.displayName = "PasswordInput";
export { c as PasswordInput, c as default };

//# sourceMappingURL=PasswordInput.js.map
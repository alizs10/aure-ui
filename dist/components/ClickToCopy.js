"use client";
import { useCallback as e, useEffect as t, useRef as n, useState as r } from "react";
import { CopyCheckIcon as i, CopyIcon as a } from "lucide-react";
import { cn as o } from "../lib/cn.js";
import { toast as s } from "../toast/toastStore.js";
import { Button as c } from "./Button.js";
import { Typography as l } from "./Typography.js";
import { jsx as u } from "react/jsx-runtime";
// src/components/ClickToCopy.tsx
async function d(e) {
	if (typeof navigator > "u" || !navigator.clipboard?.writeText) return !1;
	try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {
		return !1;
	}
}
function f({ text: f, label: p, className: m, successMessage: h = "Copied to clipboard!", errorMessage: g = "Failed to copy to clipboard", showToast: _ = !0, surfaceStyle: v, onCopy: y }) {
	let [b, x] = r(!1), S = n(null);
	t(() => () => {
		S.current !== null && clearTimeout(S.current);
	}, []);
	let C = e(async (e) => {
		e.preventDefault(), e.stopPropagation(), b || (await d(f) ? (x(!0), _ && s.success(h, { duration: 2e3 }), y?.(), S.current = setTimeout(() => {
			S.current = null, x(!1);
		}, 2e3)) : _ && s.error(g, { duration: 2e3 }));
	}, [
		b,
		f,
		h,
		g,
		_,
		y
	]);
	return /* @__PURE__ */ u(c, {
		type: "button",
		size: "xs",
		onClick: C,
		title: "Click to copy",
		surfaceStyle: v,
		className: o("group px-3", m),
		rightIcon: b ? /* @__PURE__ */ u(i, { className: "size-3.5 text-success shrink-0 transition-transform duration-150 scale-110" }) : /* @__PURE__ */ u(a, { className: "size-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-colors duration-150" }),
		children: /* @__PURE__ */ u(l, {
			variant: "xxs",
			children: p ?? f
		})
	});
}
export { f as ClickToCopy, f as default };

//# sourceMappingURL=ClickToCopy.js.map
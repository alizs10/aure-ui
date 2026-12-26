"use client";
import { Children as e, Fragment as t, forwardRef as n, isValidElement as r } from "react";
import { Loader2 as i } from "lucide-react";
import { Button as a } from "@base-ui/react/button";
import { cn as o } from "../lib/cn.js";
import { getCustomPaddingClasses as s } from "../lib/padding.js";
import { useUIContext as c } from "../provider/UIProvider.js";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/Button.tsx
var f = {
	primary: "glass-sm hover:bg-(--aure-btn-primary-hover)!",
	"primary-active": "glass-sm bg-(--aure-btn-primary-active)! hover:bg-(--aure-btn-primary-active-hover)!",
	muted: "bg-(--aure-btn-muted) hover:bg-(--aure-btn-muted-hover)",
	ghost: "bg-transparent hover:bg-(--aure-btn-ghost-hover)",
	success: "glass-sm hover:bg-(--aure-btn-success-hover)!",
	"success-active": "glass-sm bg-(--aure-btn-success-active)! hover:bg-(--aure-btn-success-active-hover)!",
	destructive: "glass-sm hover:bg-(--aure-btn-destructive-hover)!",
	"destructive-active": "glass-sm bg-(--aure-btn-destructive-active)! hover:bg-(--aure-btn-destructive-active-hover)!",
	"ghost-destructive": "bg-transparent hover:bg-(--aure-btn-ghost-destructive-hover)",
	"ghost-warning": "bg-transparent hover:bg-(--aure-btn-ghost-warning-hover)",
	"ghost-success": "bg-transparent hover:bg-(--aure-btn-ghost-success-hover)",
	warning: "glass-sm hover:bg-(--aure-btn-warning-hover)!",
	"warning-active": "glass-sm bg-(--aure-btn-warning-active)! hover:bg-(--aure-btn-warning-active-hover)!",
	none: ""
}, p = {
	"icon-xs": {
		className: "aure-button--xs aure-button--icon",
		isIcon: !0
	},
	"icon-sm": {
		className: "aure-button--sm aure-button--icon",
		isIcon: !0
	},
	icon: {
		className: "aure-button--md aure-button--icon",
		isIcon: !0
	},
	"icon-lg": {
		className: "aure-button--lg aure-button--icon",
		isIcon: !0
	},
	xs: {
		className: "aure-button--xs",
		isIcon: !1
	},
	sm: {
		className: "aure-button--sm",
		isIcon: !1
	},
	md: {
		className: "aure-button--md",
		isIcon: !1
	},
	lg: {
		className: "aure-button--lg",
		isIcon: !1
	}
}, m = /\baure-button__(?:icon|icon-container|content|label)\b/;
function h(e) {
	return e ? r(e) && /\baure-button__icon(?:-container)?\b/.test(e.props.className ?? "") ? e : /* @__PURE__ */ u("span", {
		className: "aure-button__icon",
		children: e
	}) : null;
}
function g(n, i) {
	if (i || r(n) && n.type !== t) return n;
	let a = e.toArray(n).filter((e) => e !== "");
	return a.length === 0 ? null : a.some((e) => r(e) && m.test(e.props.className ?? "")) ? a.map((e, t) => r(e) ? e : /* @__PURE__ */ u("span", {
		className: "aure-button__label",
		children: e
	}, t)) : /* @__PURE__ */ u("span", {
		className: "aure-button__label",
		children: n
	});
}
var _ = /^(https?:\/\/|mailto:|tel:|tg:|chrome:|about:|moz-extension:)/i, v = n(function(e, t) {
	let { leftIcon: n, rightIcon: r, topIcon: m, bottomIcon: v, loading: y, variant: b = "primary", size: x = "sm", surfaceStyle: S, className: C, children: w, ...T } = e, { linkComponent: E } = c(), D = !!y || "disabled" in e && !!e.disabled, { className: O, isIcon: k } = p[x], A = !!(m || v), j = !!(n || r), M = !k && A, N = s(C, "aure-button"), P = o("aure-button text-foreground", "transition-[background,box-shadow,transform,opacity] duration-200", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", "active:scale-97 active:opacity-80", "disabled:pointer-events-none disabled:grayscale disabled:text-foreground/30", D && "pointer-events-none grayscale text-foreground/30", f[b], O, M && "aure-button--vertical", N, C), F = g(w, k), I = A && j ? /* @__PURE__ */ d("span", {
		className: "aure-button__content",
		children: [
			h(n),
			F,
			h(r)
		]
	}) : /* @__PURE__ */ d(l, { children: [
		h(n),
		F,
		h(r)
	] }), L = y ? /* @__PURE__ */ u("span", {
		className: "aure-button__icon",
		children: /* @__PURE__ */ u(i, { className: "size-4 animate-spin" })
	}) : /* @__PURE__ */ d(l, { children: [
		h(m),
		I,
		h(v)
	] });
	if ("href" in e && e.href) {
		let { href: e, ...n } = T;
		return _.test(e) || !E ? /* @__PURE__ */ u("a", {
			ref: t,
			href: e,
			"data-style": S,
			...n,
			className: P,
			"aria-disabled": D || void 0,
			tabIndex: D ? -1 : n.tabIndex,
			children: L
		}) : /* @__PURE__ */ u(E, {
			href: e,
			"data-style": S,
			...n,
			className: P,
			"aria-disabled": D || void 0,
			tabIndex: D ? -1 : n.tabIndex,
			children: L
		});
	}
	return /* @__PURE__ */ u(a, {
		ref: t,
		"data-style": S,
		...T,
		disabled: y || e.disabled,
		className: P,
		focusableWhenDisabled: !!y,
		children: L
	});
});
v.displayName = "Button";
export { v as Button, v as default };

//# sourceMappingURL=Button.js.map
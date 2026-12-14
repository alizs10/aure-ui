"use client";
import { Children as e, Fragment as t, forwardRef as n, isValidElement as r } from "react";
import { Loader2 as i } from "lucide-react";
import { Button as a } from "@base-ui/react/button";
import { cn as o } from "../lib/cn.js";
import { useUIContext as s } from "../provider/UIProvider.js";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/Button.tsx
var d = {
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
}, f = {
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
}, p = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p(?:x)?-/, m = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[ls]-/, h = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[re]-/, g = /\baure-button__(?:icon|icon-container|content|label)\b/;
function _(e) {
	if (!e) return;
	let t = p.test(e), n = t || m.test(e), r = t || h.test(e);
	if (n || r) return o(n && "aure-button--custom-padding-start", r && "aure-button--custom-padding-end");
}
function v(e) {
	return e ? r(e) && /\baure-button__icon(?:-container)?\b/.test(e.props.className ?? "") ? e : /* @__PURE__ */ l("span", {
		className: "aure-button__icon",
		children: e
	}) : null;
}
function y(n, i) {
	if (i || r(n) && n.type !== t) return n;
	let a = e.toArray(n).filter((e) => e !== "");
	return a.length === 0 ? null : a.some((e) => r(e) && g.test(e.props.className ?? "")) ? a.map((e, t) => r(e) ? e : /* @__PURE__ */ l("span", {
		className: "aure-button__label",
		children: e
	}, t)) : /* @__PURE__ */ l("span", {
		className: "aure-button__label",
		children: n
	});
}
var b = /^(https?:\/\/|mailto:|tel:|tg:|chrome:|about:|moz-extension:)/i, x = n(function(e, t) {
	let { leftIcon: n, rightIcon: r, loading: p, variant: m = "primary", size: h = "sm", surfaceStyle: g, className: x, children: S, ...C } = e, { linkComponent: w } = s(), T = !!p || "disabled" in e && !!e.disabled, { className: E, isIcon: D } = f[h], O = _(x), k = o("aure-button text-foreground", "transition-[background,box-shadow,transform,opacity] duration-200", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", "active:scale-97 active:opacity-80", "disabled:pointer-events-none disabled:grayscale disabled:text-foreground/30", T && "pointer-events-none grayscale text-foreground/30", d[m], E, O, x), A = p ? /* @__PURE__ */ l("span", {
		className: "aure-button__icon",
		children: /* @__PURE__ */ l(i, { className: "size-4 animate-spin" })
	}) : /* @__PURE__ */ u(c, { children: [
		v(n),
		y(S, D),
		v(r)
	] });
	if ("href" in e && e.href) {
		let { href: e, ...n } = C;
		return b.test(e) || !w ? /* @__PURE__ */ l("a", {
			ref: t,
			href: e,
			"data-style": g,
			...n,
			className: k,
			"aria-disabled": T || void 0,
			tabIndex: T ? -1 : n.tabIndex,
			children: A
		}) : /* @__PURE__ */ l(w, {
			href: e,
			"data-style": g,
			...n,
			className: k,
			"aria-disabled": T || void 0,
			tabIndex: T ? -1 : n.tabIndex,
			children: A
		});
	}
	return /* @__PURE__ */ l(a, {
		ref: t,
		"data-style": g,
		...C,
		disabled: p || e.disabled,
		className: k,
		focusableWhenDisabled: !!p,
		children: A
	});
});
x.displayName = "Button";
export { x as Button, x as default };

//# sourceMappingURL=Button.js.map
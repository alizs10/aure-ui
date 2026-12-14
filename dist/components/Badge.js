import e, { isValidElement as t } from "react";
import { cn as n } from "../lib/cn.js";
import { getCustomPaddingClasses as r } from "../lib/padding.js";
import { Typography as i } from "./Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Badge.tsx
var s = {
	xs: {
		container: "aure-badge--xs",
		dot: "size-[4px]",
		typography: "10"
	},
	sm: {
		container: "aure-badge--sm",
		dot: "size-[6px]",
		typography: "11"
	},
	md: {
		container: "aure-badge--md",
		dot: "size-[6px]",
		typography: "12"
	},
	lg: {
		container: "aure-badge--lg",
		dot: "size-[8px]",
		typography: "13"
	}
}, c = "glass-sm bg-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]", l = {
	default: `${c} [--aure-badge-color:var(--primary)]`,
	secondary: "glass-sm bg-(--aure-badge-secondary)! text-(--aure-badge-secondary-fg)",
	destructive: "glass-sm bg-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--destructive)_56%,black)] dark:text-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	warning: "glass-sm bg-[color-mix(in_srgb,var(--warning)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--warning)_50%,black)] dark:text-[color-mix(in_srgb,var(--warning)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	success: "glass-sm bg-[color-mix(in_srgb,var(--success)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--success)_52%,black)] dark:text-[color-mix(in_srgb,var(--success)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	ghost: "bg-(--aure-badge-ghost) text-(--aure-badge-ghost-fg)",
	cherry: `${c} [--aure-badge-color:var(--accent-cherry)]`,
	tangerine: `${c} [--aure-badge-color:var(--accent-tangerine)]`,
	lime: `${c} [--aure-badge-color:var(--accent-lime)]`,
	ocean: `${c} [--aure-badge-color:var(--accent-ocean)]`,
	orchid: `${c} [--aure-badge-color:var(--accent-orchid)]`,
	golden: `${c} [--aure-badge-color:var(--accent-golden)]`
}, u = {
	default: "bg-primary",
	secondary: "bg-(--aure-badge-dot-muted)",
	ghost: "bg-(--aure-badge-dot-muted)",
	destructive: "bg-destructive",
	warning: "bg-warning",
	success: "bg-success",
	cherry: "bg-cherry",
	tangerine: "bg-tangerine",
	lime: "bg-lime-accent",
	ocean: "bg-ocean",
	orchid: "bg-orchid",
	golden: "bg-golden"
};
function d(e) {
	return e ? t(e) && /\baure-badge__icon\b/.test(e.props.className ?? "") ? e : /* @__PURE__ */ a("span", {
		className: "aure-badge__icon",
		children: e
	}) : null;
}
var f = e.forwardRef(({ className: e, variant: t = "default", size: c = "md", withDot: f = !1, leftIcon: p, rightIcon: m, surfaceStyle: h, children: g, ..._ }, v) => {
	let y = s[c], b = r(e, "aure-badge");
	return /* @__PURE__ */ o("div", {
		ref: v,
		"data-style": h,
		className: n("aure-badge transition-colors", y.container, l[t], b, e),
		..._,
		children: [
			f && /* @__PURE__ */ a("span", {
				"aria-hidden": "true",
				className: n("aure-badge__icon rounded-full shrink-0", y.dot, u[t])
			}),
			d(p),
			/* @__PURE__ */ a(i, {
				variant: y.typography,
				weight: "medium",
				className: "aure-badge__label leading-none tracking-wide whitespace-nowrap",
				children: g
			}),
			d(m)
		]
	});
});
f.displayName = "Badge";
export { f as Badge, f as default };

//# sourceMappingURL=Badge.js.map
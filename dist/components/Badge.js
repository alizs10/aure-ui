import e from "react";
import { cn as t } from "../lib/cn.js";
import { Typography as n } from "./Typography.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Badge.tsx
var a = {
	xs: {
		container: "h-[18px] px-[6px] gap-[4px]",
		dot: "size-[4px]",
		typography: "10"
	},
	sm: {
		container: "h-[20px] px-[8px] gap-[4px]",
		dot: "size-[6px]",
		typography: "11"
	},
	md: {
		container: "h-[24px] px-[10px] gap-[6px]",
		dot: "size-[6px]",
		typography: "12"
	},
	lg: {
		container: "h-[28px] px-[12px] gap-[6px]",
		dot: "size-[8px]",
		typography: "13"
	}
}, o = "glass-sm bg-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]", s = {
	default: `${o} [--aure-badge-color:var(--primary)]`,
	secondary: "glass-sm bg-(--aure-badge-secondary)! text-(--aure-badge-secondary-fg)",
	destructive: "glass-sm bg-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--destructive)_56%,black)] dark:text-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	warning: "glass-sm bg-[color-mix(in_srgb,var(--warning)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--warning)_50%,black)] dark:text-[color-mix(in_srgb,var(--warning)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	success: "glass-sm bg-[color-mix(in_srgb,var(--success)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--success)_52%,black)] dark:text-[color-mix(in_srgb,var(--success)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
	ghost: "bg-(--aure-badge-ghost) text-(--aure-badge-ghost-fg)",
	cherry: `${o} [--aure-badge-color:var(--accent-cherry)]`,
	tangerine: `${o} [--aure-badge-color:var(--accent-tangerine)]`,
	lime: `${o} [--aure-badge-color:var(--accent-lime)]`,
	ocean: `${o} [--aure-badge-color:var(--accent-ocean)]`,
	orchid: `${o} [--aure-badge-color:var(--accent-orchid)]`,
	golden: `${o} [--aure-badge-color:var(--accent-golden)]`
}, c = {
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
}, l = e.forwardRef(({ className: e, variant: o = "default", size: l = "md", withDot: u = !1, surfaceStyle: d, children: f, ...p }, m) => {
	let h = a[l];
	return /* @__PURE__ */ i("div", {
		ref: m,
		"data-style": d,
		className: t("inline-flex items-center justify-center rounded-full select-none transition-colors", h.container, s[o], e),
		...p,
		children: [u && /* @__PURE__ */ r("span", { className: t("rounded-full shrink-0", h.dot, c[o]) }), /* @__PURE__ */ r(n, {
			variant: h.typography,
			weight: "medium",
			className: "leading-none tracking-wide whitespace-nowrap",
			children: f
		})]
	});
});
l.displayName = "Badge";
export { l as Badge, l as default };

//# sourceMappingURL=Badge.js.map
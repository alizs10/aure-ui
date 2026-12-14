import { cn as e } from "../lib/cn.js";
import { Typography as t } from "./Typography.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/ProgressBar.tsx
var i = {
	sm: {
		containerWithThumb: "h-5",
		containerNoThumb: "h-1.5",
		track: "h-1.5 rounded-full",
		thumb: "h-5 w-8",
		halfThumb: "calc(var(--spacing) * 4)",
		labelVariant: "10"
	},
	md: {
		containerWithThumb: "h-6",
		containerNoThumb: "h-4",
		track: "h-4 rounded-3xl",
		thumb: "h-6 w-[38px]",
		halfThumb: "19px",
		labelVariant: "11"
	},
	lg: {
		containerWithThumb: "h-7",
		containerNoThumb: "h-5",
		track: "h-5 rounded-3xl",
		thumb: "h-7 w-11",
		halfThumb: "calc(var(--spacing) * 5.5)",
		labelVariant: "12"
	}
};
function a({ value: a, size: o = "md", fillClassName: s = "bg-(--aure-progress-fill)", fillStyle: c, showThumb: l = !0, surfaceStyle: u, className: d }) {
	let f = Math.max(0, Math.min(100, a)), p = i[o];
	return /* @__PURE__ */ r("div", {
		dir: "ltr",
		"data-style": u,
		className: e("relative w-full flex items-center", l ? p.containerWithThumb : p.containerNoThumb, d),
		children: [/* @__PURE__ */ n("div", {
			className: e("absolute inset-x-0 glass bg-(--aure-inset-background)! overflow-hidden", p.track),
			children: /* @__PURE__ */ n("div", {
				className: e("absolute inset-y-0 left-0 rounded-full transition-[width] duration-1000 ease-linear", s),
				style: {
					width: `${f}%`,
					...c
				}
			})
		}), l && /* @__PURE__ */ n("div", {
			className: "absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 transition-[left] duration-1000 ease-linear",
			style: { left: `clamp(${p.halfThumb}, ${f}%, calc(100% - ${p.halfThumb}))` },
			children: /* @__PURE__ */ n("div", {
				className: e("rounded-full glass flex-center -translate-x-1/2", p.thumb),
				children: /* @__PURE__ */ r(t, {
					variant: p.labelVariant,
					weight: "medium",
					className: "text-foreground tabular-nums",
					children: [Math.round(f), "%"]
				})
			})
		})]
	});
}
export { a as ProgressBar, a as default };

//# sourceMappingURL=ProgressBar.js.map
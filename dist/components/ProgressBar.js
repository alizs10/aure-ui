import { cn as e } from "../lib/cn.js";
import { Typography as t } from "./Typography.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/ProgressBar.tsx
var i = {
	sm: {
		containerWithThumb: "h-5",
		containerNoThumb: "h-1.5",
		track: "h-1.5 rounded-full",
		thumb: "h-5 w-9",
		halfThumb: "calc(var(--spacing) * 4.5)",
		labelVariant: "10"
	},
	md: {
		containerWithThumb: "h-8",
		containerNoThumb: "h-4",
		track: "h-4 rounded-3xl",
		thumb: "h-8 w-12",
		halfThumb: "calc(var(--spacing) * 6)",
		labelVariant: "12"
	},
	lg: {
		containerWithThumb: "h-9",
		containerNoThumb: "h-5",
		track: "h-5 rounded-3xl",
		thumb: "h-9 w-14",
		halfThumb: "calc(var(--spacing) * 7)",
		labelVariant: "12"
	}
};
function a({ value: a, size: o = "md", fillClassName: s = "bg-(--aure-progress-fill)", fillStyle: c, showThumb: l = !0, className: u }) {
	let d = Math.max(0, Math.min(100, a)), f = i[o];
	return /* @__PURE__ */ r("div", {
		dir: "ltr",
		className: e("relative w-full flex items-center", l ? f.containerWithThumb : f.containerNoThumb, u),
		children: [/* @__PURE__ */ n("div", {
			className: e("absolute inset-x-0 glass bg-(--aure-inset-background)! overflow-hidden", f.track),
			children: /* @__PURE__ */ n("div", {
				className: e("absolute inset-y-0 left-0 rounded-full transition-[width] duration-1000 ease-linear", s),
				style: {
					width: `${d}%`,
					...c
				}
			})
		}), l && /* @__PURE__ */ n("div", {
			className: "absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 transition-[left] duration-1000 ease-linear",
			style: { left: `clamp(${f.halfThumb}, ${d}%, calc(100% - ${f.halfThumb}))` },
			children: /* @__PURE__ */ n("div", {
				className: e("rounded-full glass bg-(--aure-thumb-background)! flex-center -translate-x-1/2", f.thumb),
				children: /* @__PURE__ */ r(t, {
					variant: f.labelVariant,
					weight: "medium",
					className: "text-foreground tabular-nums",
					children: [Math.round(d), "%"]
				})
			})
		})]
	});
}
export { a as ProgressBar, a as default };

//# sourceMappingURL=ProgressBar.js.map
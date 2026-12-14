"use client";
import { useEffect as e, useState as t } from "react";
import { cn as n } from "../lib/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Slider.tsx
function a({ value: a, onChange: o, min: s, max: c, step: l, disabled: u, surfaceStyle: d, className: f, "aria-label": p }) {
	let [m, h] = t(!1);
	e(() => {
		if (!m) return;
		let e = () => h(!1);
		return window.addEventListener("pointerup", e), window.addEventListener("pointercancel", e), () => {
			window.removeEventListener("pointerup", e), window.removeEventListener("pointercancel", e);
		};
	}, [m]);
	let g = c - s, _ = g > 0 ? (a - s) / g * 100 : 0, v = Math.max(0, Math.min(100, _)), y = l > 0 && g > 0 ? Math.max(1, Math.round(g / l)) : 1, b = "16px";
	return /* @__PURE__ */ i("div", {
		dir: "ltr",
		"data-style": d,
		className: n("relative w-full h-5 flex items-center", u && "opacity-50 pointer-events-none", f),
		children: [
			/* @__PURE__ */ r("div", {
				className: "absolute inset-0 rounded-full glass [backdrop-filter:none]! [-webkit-backdrop-filter:none]! bg-(--aure-inset-background)!",
				children: /* @__PURE__ */ i("div", {
					className: "absolute inset-px rounded-full overflow-hidden pointer-events-none",
					children: [/* @__PURE__ */ r("div", {
						className: "absolute inset-y-0 left-0 bg-(--aure-slider-fill) rounded-l-full",
						style: { width: `${v}%` }
					}), /* @__PURE__ */ r("div", {
						className: "absolute inset-0 grid pointer-events-none",
						style: { gridTemplateColumns: `repeat(${y}, 1fr)` },
						children: Array.from({ length: y }).map((e, t) => /* @__PURE__ */ r("div", { className: `h-full ${t < y - 1 ? "border-r border-(--aure-slider-tick) border-dashed" : ""}` }, t))
					})]
				})
			}),
			/* @__PURE__ */ r("input", {
				type: "range",
				min: s,
				max: c,
				step: l,
				value: a,
				disabled: u,
				"aria-label": p,
				onPointerDown: () => h(!0),
				onBlur: () => h(!1),
				onChange: (e) => o(Number(e.target.value)),
				className: "peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
			}),
			/* @__PURE__ */ r("div", {
				className: "absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 peer-focus-visible:[&>div]:ring-2 peer-focus-visible:[&>div]:ring-ring/60",
				style: { left: `clamp(${b}, ${v}%, calc(100% - ${b}))` },
				children: /* @__PURE__ */ r("div", {
					className: n("h-5 w-8 rounded-full -translate-x-1/2 flex-center transition-[transform,scale,background-color] duration-150 ease-out", m ? "glass shadow-md scale-[1.55]" : "bg-(--aure-toggle-thumb) shadow-sm scale-100"),
					children: /* @__PURE__ */ r("div", { className: "h-2 w-px bg-primary" })
				})
			})
		]
	});
}
export { a as Slider, a as default };

//# sourceMappingURL=Slider.js.map
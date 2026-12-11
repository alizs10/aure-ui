"use client";
import { useEffect as e, useState as t } from "react";
import { cn as n } from "../lib/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Slider.tsx
function a({ value: a, onChange: o, min: s, max: c, step: l, disabled: u, className: d, "aria-label": f }) {
	let [p, m] = t(!1);
	e(() => {
		if (!p) return;
		let e = () => m(!1);
		return window.addEventListener("pointerup", e), window.addEventListener("pointercancel", e), () => {
			window.removeEventListener("pointerup", e), window.removeEventListener("pointercancel", e);
		};
	}, [p]);
	let h = c - s, g = h > 0 ? (a - s) / h * 100 : 0, _ = Math.max(0, Math.min(100, g)), v = l > 0 && h > 0 ? Math.max(1, Math.round(h / l)) : 1, y = "16px";
	return /* @__PURE__ */ i("div", {
		dir: "ltr",
		className: n("relative w-full h-5 flex items-center", u && "opacity-50 pointer-events-none", d),
		children: [
			/* @__PURE__ */ r("div", {
				className: "absolute inset-0 rounded-full glass [backdrop-filter:none]! [-webkit-backdrop-filter:none]! bg-(--aure-inset-background)!",
				children: /* @__PURE__ */ i("div", {
					className: "absolute inset-px rounded-full overflow-hidden pointer-events-none",
					children: [/* @__PURE__ */ r("div", {
						className: "absolute inset-y-0 left-0 bg-(--aure-slider-fill) rounded-l-full",
						style: { width: `${_}%` }
					}), /* @__PURE__ */ r("div", {
						className: "absolute inset-0 grid pointer-events-none",
						style: { gridTemplateColumns: `repeat(${v}, 1fr)` },
						children: Array.from({ length: v }).map((e, t) => /* @__PURE__ */ r("div", { className: `h-full ${t < v - 1 ? "border-r border-(--aure-slider-tick) border-dashed" : ""}` }, t))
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
				"aria-label": f,
				onPointerDown: () => m(!0),
				onBlur: () => m(!1),
				onChange: (e) => o(Number(e.target.value)),
				className: "peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
			}),
			/* @__PURE__ */ r("div", {
				className: "absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 peer-focus-visible:[&>div]:ring-2 peer-focus-visible:[&>div]:ring-ring/60",
				style: { left: `clamp(${y}, ${_}%, calc(100% - ${y}))` },
				children: /* @__PURE__ */ r("div", {
					className: n("h-5 w-8 rounded-full -translate-x-1/2 flex-center transition-[transform,scale,background-color] duration-150 ease-out", p ? "glass bg-(--aure-thumb-background)! shadow-md scale-[1.55]" : "bg-(--aure-toggle-thumb) shadow-sm scale-100"),
					children: /* @__PURE__ */ r("div", { className: "h-2 w-px bg-primary" })
				})
			})
		]
	});
}
export { a as Slider, a as default };

//# sourceMappingURL=Slider.js.map
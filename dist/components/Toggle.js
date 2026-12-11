"use client";
import { forwardRef as e, useEffect as t, useRef as n, useState as r } from "react";
import { Switch as i } from "@base-ui/react/switch";
import { cn as a } from "../lib/cn.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/Toggle.tsx
var c = {
	sm: {
		track: "w-[52px] min-w-[52px] h-6",
		thumb: "h-5 w-8",
		travelPx: 16
	},
	md: {
		track: "w-16 min-w-16 h-7",
		thumb: "h-6 w-[38px]",
		travelPx: 22
	},
	lg: {
		track: "w-[74px] min-w-[74px] h-8",
		thumb: "h-7 w-11",
		travelPx: 26
	}
}, l = e(({ checked: e, defaultChecked: l = !1, onCheckedChange: u, disabled: d, size: f = "md", leftLabel: p, rightLabel: m, className: h }, g) => {
	let _ = c[f], [v, y] = r(l), b = e === void 0 ? v : e, [x, S] = r(!1), [C, w] = r(null), T = n(null), E = n(!1), D = (t) => {
		e === void 0 && y(t), u?.(t);
	};
	t(() => {
		if (!x) return;
		let e = (e) => {
			let t = T.current;
			if (!t) return;
			let n = e.clientX - t.startX;
			Math.abs(n) > 3 && (t.hasMoved = !0);
			let r = t.startChecked ? _.travelPx : 0, i = Math.max(0, Math.min(_.travelPx, r + n));
			t.currentX = i, t.hasMoved && w(i);
		}, t = () => {
			let e = T.current;
			if (T.current = null, S(!1), w(null), e?.hasMoved) {
				E.current = !0, window.setTimeout(() => {
					E.current = !1;
				}, 0);
				let t = e.currentX >= _.travelPx / 2;
				t !== e.startChecked && D(t);
			}
		};
		return window.addEventListener("pointermove", e), window.addEventListener("pointerup", t), window.addEventListener("pointercancel", t), () => {
			window.removeEventListener("pointermove", e), window.removeEventListener("pointerup", t), window.removeEventListener("pointercancel", t);
		};
	}, [x, _.travelPx]);
	let O = C === null ? b : C >= _.travelPx / 2, k = C === null ? b ? _.travelPx : 0 : C;
	return /* @__PURE__ */ s("div", {
		className: a("inline-flex justify-between items-center gap-3", d && "opacity-50"),
		children: [
			p,
			/* @__PURE__ */ s(i.Root, {
				ref: g,
				dir: "ltr",
				checked: b,
				onCheckedChange: (e) => {
					E.current || D(e);
				},
				onClickCapture: (e) => {
					E.current &&= (e.preventDefault(), e.stopPropagation(), !1);
				},
				onPointerDown: (e) => {
					if (d || e.button !== 0) return;
					let t = b ? _.travelPx : 0;
					T.current = {
						startX: e.clientX,
						startChecked: b,
						hasMoved: !1,
						currentX: t
					}, S(!0);
				},
				disabled: d,
				className: a("relative rounded-full cursor-pointer select-none touch-none", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", _.track, h),
				children: [/* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					className: a("glass-sm [backdrop-filter:none]! [-webkit-backdrop-filter:none]! absolute inset-0 rounded-full transition-colors duration-200 pointer-events-none", O && "bg-(--aure-toggle-checked)!")
				}), /* @__PURE__ */ o(i.Thumb, {
					style: { transform: `translateX(${k}px) scale(${x ? 1.55 : 1})` },
					className: a("absolute top-1/2 left-0.5 -translate-y-1/2 rounded-full z-10", x ? "glass bg-(--aure-thumb-background)! shadow-md" : "bg-(--aure-toggle-thumb) shadow-sm", C === null ? "transition-[transform,background-color] duration-200 ease-out" : "transition-[background-color] duration-150", _.thumb)
				})]
			}),
			m
		]
	});
});
l.displayName = "Toggle";
export { l as Toggle, l as default };

//# sourceMappingURL=Toggle.js.map
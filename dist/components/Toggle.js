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
}, l = e(({ checked: e, defaultChecked: l = !1, onCheckedChange: u, disabled: d, size: f = "md", leftLabel: p, rightLabel: m, surfaceStyle: h, className: g }, _) => {
	let v = c[f], [y, b] = r(l), x = e === void 0 ? y : e, [S, C] = r(!1), [w, T] = r(null), E = n(null), D = n(!1), O = (t) => {
		e === void 0 && b(t), u?.(t);
	};
	t(() => {
		if (!S) return;
		let e = (e) => {
			let t = E.current;
			if (!t) return;
			let n = e.clientX - t.startX;
			Math.abs(n) > 3 && (t.hasMoved = !0);
			let r = t.startChecked ? v.travelPx : 0, i = Math.max(0, Math.min(v.travelPx, r + n));
			t.currentX = i, t.hasMoved && T(i);
		}, t = () => {
			let e = E.current;
			if (E.current = null, C(!1), T(null), e?.hasMoved) {
				D.current = !0, window.setTimeout(() => {
					D.current = !1;
				}, 0);
				let t = e.currentX >= v.travelPx / 2;
				t !== e.startChecked && O(t);
			}
		};
		return window.addEventListener("pointermove", e), window.addEventListener("pointerup", t), window.addEventListener("pointercancel", t), () => {
			window.removeEventListener("pointermove", e), window.removeEventListener("pointerup", t), window.removeEventListener("pointercancel", t);
		};
	}, [S, v.travelPx]);
	let k = w === null ? x : w >= v.travelPx / 2, A = w === null ? x ? v.travelPx : 0 : w;
	return /* @__PURE__ */ s("div", {
		"data-style": h,
		className: a("inline-flex justify-between items-center gap-3", d && "opacity-50"),
		children: [
			p,
			/* @__PURE__ */ s(i.Root, {
				ref: _,
				dir: "ltr",
				checked: x,
				onCheckedChange: (e) => {
					D.current || O(e);
				},
				onClickCapture: (e) => {
					D.current &&= (e.preventDefault(), e.stopPropagation(), !1);
				},
				onPointerDown: (e) => {
					if (d || e.button !== 0) return;
					let t = x ? v.travelPx : 0;
					E.current = {
						startX: e.clientX,
						startChecked: x,
						hasMoved: !1,
						currentX: t
					}, C(!0);
				},
				disabled: d,
				className: a("relative rounded-full cursor-pointer select-none touch-none", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", v.track, g),
				children: [/* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					className: a("glass-sm [backdrop-filter:none]! [-webkit-backdrop-filter:none]! absolute inset-0 rounded-full transition-colors duration-200 pointer-events-none", k && "bg-(--aure-toggle-checked)!")
				}), /* @__PURE__ */ o(i.Thumb, {
					style: { transform: `translateX(${A}px) scale(${S ? 1.55 : 1})` },
					className: a("absolute top-1/2 left-0.5 -translate-y-1/2 rounded-full z-10", S ? "glass shadow-md" : "bg-(--aure-toggle-thumb) shadow-sm", w === null ? "transition-[transform,background-color] duration-200 ease-out" : "transition-[background-color] duration-150", v.thumb)
				})]
			}),
			m
		]
	});
});
l.displayName = "Toggle";
export { l as Toggle, l as default };

//# sourceMappingURL=Toggle.js.map
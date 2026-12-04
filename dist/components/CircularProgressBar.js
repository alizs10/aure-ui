import { useMemo as e } from "react";
import { cn as t } from "../lib/cn.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/CircularProgressBar.tsx
function i({ value: i, fillColor: a, fillClassName: o = "text-primary", segments: s, total: c, size: l = 160, strokeWidth: u = 8, gap: d = 6, rounded: f = !0, showTrack: p = !1, trackDashed: m = !1, trackDashArray: h, trackColor: g, trackClassName: _ = "text-(--aure-circular-track)", trackStrokeWidth: v, children: y, className: b }) {
	let x = e(() => s && s.length > 0 ? s : typeof i == "number" ? [{
		value: i,
		color: a,
		className: o
	}] : [], [
		s,
		i,
		a,
		o
	]), S = v ?? u, C = Math.max(u, S), w = l / 2, T = l / 2, E = Math.max(1, (l - C) / 2), D = 2 * Math.PI * E, { items: O, dashes: k, showSolidFullTrack: A, emptySolidArc: j } = e(() => {
		let e = x.filter((e) => e.value > 0), t = e.reduce((e, t) => e + t.value, 0), n = !!(s && s.length > 0), r = typeof c == "number" && c > 0 ? c : Math.max(t, 100), i = t < r, a = (h ? h.trim().split(/[\s,]+/).map(Number).filter((e) => Number.isFinite(e) && e > 0) : [])[0], o = f ? S : 2, l = a && a >= o ? a : f ? Math.max(S * 1.15, S + 1) : Math.max(4, S * .75);
		if (t === 0 || e.length === 0) {
			if (!p) return {
				items: [],
				dashes: [],
				showSolidFullTrack: !1,
				emptySolidArc: null
			};
			if (!m) return {
				items: [],
				dashes: [],
				showSolidFullTrack: !0,
				emptySolidArc: null
			};
			let e = d > 0 ? Math.min(d, 180) / 360 * D : f ? S : 4, t = Math.floor(D / (o + e));
			if (t < 1) return {
				items: [],
				dashes: [],
				showSolidFullTrack: !1,
				emptySolidArc: null
			};
			let n = Math.max(1, Math.min(t, Math.round(D / (l + e)))), r = D / n - e, i = f ? Math.max(.001, r - S) : r;
			return {
				items: [],
				dashes: Array.from({ length: n }, (t, n) => {
					let a = n * (r + e) + (f ? S / 2 : 0);
					return {
						key: n,
						dashLength: i,
						startAngle: a / D * 360
					};
				}),
				showSolidFullTrack: !1,
				emptySolidArc: null
			};
		}
		let g = e.length, _ = !i, v = i && p && (m || n), y = _ ? g <= 1 ? 0 : g : v ? g + 1 : g <= 1 ? 0 : g - 1, b = y > 0 ? 360 / (y * 2) : 0, C = Math.min(d, b), w = y * C, T = Math.max(0, 360 - w), E = _ ? T : Math.min(T, t / r * T), O = _ && g > 1 || v ? C / 2 : 0, k = e.map((e, n) => {
			let r = (t > 0 ? e.value / t : 0) * E, i = r / 360 * D, a = e.strokeWidth ?? u, o = a / D * 360, s = i, c = O, l = g === 1 && _;
			return f && (l ? (s = D, c = 0) : (s = Math.max(.001, i - a), c = O + o / 2)), O += r + C, {
				...e,
				key: e.key ?? n,
				dashLength: s,
				startAngle: c,
				isCompleteSingleCircle: l,
				effectiveStrokeWidth: a
			};
		}), A = [], j = null, M = !1;
		if (p) {
			if (!v) M = !m;
			else if (i) {
				let e = Math.max(0, T - E) / 360 * D, t = O;
				if (m) {
					let n = C > 0 ? C / 360 * D : f ? S : 4, r = Math.floor((e + n) / (o + n));
					if (r >= 1) {
						let i = Math.max(1, Math.min(r, Math.round((e + n) / (l + n)))), a = (e - (i - 1) * n) / i, o = f ? Math.max(.001, a - S) : a;
						A = Array.from({ length: i }, (e, r) => {
							let i = r * (a + n) + (f ? S / 2 : 0);
							return {
								key: r,
								dashLength: o,
								startAngle: t + i / D * 360
							};
						});
					}
				} else {
					let n = S / D * 360, r = f ? Math.max(.001, e - S) : e;
					e >= (f ? S : 1) && (j = {
						dashLength: r,
						startAngle: f ? t + n / 2 : t
					});
				}
			}
		}
		return {
			items: k,
			dashes: A,
			showSolidFullTrack: M,
			emptySolidArc: j
		};
	}, [
		x,
		s,
		c,
		u,
		S,
		D,
		d,
		f,
		p,
		m,
		h
	]);
	return /* @__PURE__ */ r("div", {
		className: t("relative flex-center shrink-0", b),
		style: {
			width: l,
			height: l
		},
		children: [/* @__PURE__ */ r("svg", {
			width: l,
			height: l,
			viewBox: `0 0 ${l} ${l}`,
			className: "transform -rotate-90 overflow-visible",
			children: [
				A && /* @__PURE__ */ n("circle", {
					cx: w,
					cy: T,
					r: E,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: S,
					className: t("text-(--aure-circular-track)", _),
					style: g ? { stroke: g } : void 0
				}),
				j && /* @__PURE__ */ n("circle", {
					cx: w,
					cy: T,
					r: E,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: S,
					strokeDasharray: `${j.dashLength} ${D}`,
					strokeDashoffset: 0,
					strokeLinecap: f ? "round" : "butt",
					transform: `rotate(${j.startAngle} ${w} ${T})`,
					className: t("text-(--aure-circular-track) transition-all duration-500 ease-out", _),
					style: g ? { stroke: g } : void 0
				}),
				k.map((e) => /* @__PURE__ */ n("circle", {
					cx: w,
					cy: T,
					r: E,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: S,
					strokeDasharray: `${e.dashLength} ${D}`,
					strokeDashoffset: 0,
					strokeLinecap: f ? "round" : "butt",
					transform: `rotate(${e.startAngle} ${w} ${T})`,
					className: t("text-(--aure-circular-track) transition-all duration-500 ease-out", _),
					style: g ? { stroke: g } : void 0
				}, `dash-${e.key}`)),
				O.map((e) => /* @__PURE__ */ n("circle", {
					cx: w,
					cy: T,
					r: E,
					fill: "transparent",
					stroke: e.color || "currentColor",
					strokeWidth: e.effectiveStrokeWidth,
					strokeDasharray: e.isCompleteSingleCircle ? `${D} 0` : `${e.dashLength} ${D}`,
					strokeDashoffset: 0,
					strokeLinecap: e.isCompleteSingleCircle ? "butt" : f ? "round" : "butt",
					transform: `rotate(${e.startAngle} ${w} ${T})`,
					className: t("transition-all duration-500 ease-out", e.className),
					style: e.color ? { stroke: e.color } : void 0,
					children: e.label && /* @__PURE__ */ n("title", { children: e.label })
				}, e.key))
			]
		}), y && /* @__PURE__ */ n("div", {
			className: "absolute inset-0 flex-center flex-col pointer-events-auto",
			children: y
		})]
	});
}
export { i as CircularProgressBar, i as default };

//# sourceMappingURL=CircularProgressBar.js.map
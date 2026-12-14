import { useMemo as e } from "react";
import { cn as t } from "../lib/cn.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/CircularProgressBar.tsx
function i({ value: i, fillColor: a, fillClassName: o = "text-primary", segments: s, total: c, size: l = 160, strokeWidth: u = 8, gap: d = 6, rounded: f = !0, showTrack: p = !1, trackDashed: m = !1, trackDashArray: h, trackColor: g, trackClassName: _ = "text-(--aure-circular-track)", trackStrokeWidth: v, children: y, surfaceStyle: b, className: x }) {
	let S = e(() => s && s.length > 0 ? s : typeof i == "number" ? [{
		value: i,
		color: a,
		className: o
	}] : [], [
		s,
		i,
		a,
		o
	]), C = v ?? u, w = Math.max(u, C), T = l / 2, E = l / 2, D = Math.max(1, (l - w) / 2), O = 2 * Math.PI * D, { items: k, dashes: A, showSolidFullTrack: j, emptySolidArc: M } = e(() => {
		let e = S.filter((e) => e.value > 0), t = e.reduce((e, t) => e + t.value, 0), n = !!(s && s.length > 0), r = typeof c == "number" && c > 0 ? c : Math.max(t, 100), i = t < r, a = (h ? h.trim().split(/[\s,]+/).map(Number).filter((e) => Number.isFinite(e) && e > 0) : [])[0], o = f ? C : 2, l = a && a >= o ? a : f ? Math.max(C * 1.15, C + 1) : Math.max(4, C * .75);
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
			let e = d > 0 ? Math.min(d, 180) / 360 * O : f ? C : 4, t = Math.floor(O / (o + e));
			if (t < 1) return {
				items: [],
				dashes: [],
				showSolidFullTrack: !1,
				emptySolidArc: null
			};
			let n = Math.max(1, Math.min(t, Math.round(O / (l + e)))), r = O / n - e, i = f ? Math.max(.001, r - C) : r;
			return {
				items: [],
				dashes: Array.from({ length: n }, (t, n) => {
					let a = n * (r + e) + (f ? C / 2 : 0);
					return {
						key: n,
						dashLength: i,
						startAngle: a / O * 360
					};
				}),
				showSolidFullTrack: !1,
				emptySolidArc: null
			};
		}
		let g = e.length, _ = !i, v = i && p && (m || n), y = _ ? g <= 1 ? 0 : g : v ? g + 1 : g <= 1 ? 0 : g - 1, b = y > 0 ? 360 / (y * 2) : 0, x = Math.min(d, b), w = y * x, T = Math.max(0, 360 - w), E = _ ? T : Math.min(T, t / r * T), D = _ && g > 1 || v ? x / 2 : 0, k = e.map((e, n) => {
			let r = (t > 0 ? e.value / t : 0) * E, i = r / 360 * O, a = e.strokeWidth ?? u, o = a / O * 360, s = i, c = D, l = g === 1 && _;
			return f && (l ? (s = O, c = 0) : (s = Math.max(.001, i - a), c = D + o / 2)), D += r + x, {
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
				let e = Math.max(0, T - E) / 360 * O, t = D;
				if (m) {
					let n = x > 0 ? x / 360 * O : f ? C : 4, r = Math.floor((e + n) / (o + n));
					if (r >= 1) {
						let i = Math.max(1, Math.min(r, Math.round((e + n) / (l + n)))), a = (e - (i - 1) * n) / i, o = f ? Math.max(.001, a - C) : a;
						A = Array.from({ length: i }, (e, r) => {
							let i = r * (a + n) + (f ? C / 2 : 0);
							return {
								key: r,
								dashLength: o,
								startAngle: t + i / O * 360
							};
						});
					}
				} else {
					let n = C / O * 360, r = f ? Math.max(.001, e - C) : e;
					e >= (f ? C : 1) && (j = {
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
		S,
		s,
		c,
		u,
		C,
		O,
		d,
		f,
		p,
		m,
		h
	]);
	return /* @__PURE__ */ r("div", {
		"data-style": b,
		className: t("relative flex-center shrink-0", x),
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
				j && /* @__PURE__ */ n("circle", {
					cx: T,
					cy: E,
					r: D,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: C,
					className: t("text-(--aure-circular-track)", _),
					style: g ? { stroke: g } : void 0
				}),
				M && /* @__PURE__ */ n("circle", {
					cx: T,
					cy: E,
					r: D,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: C,
					strokeDasharray: `${M.dashLength} ${O}`,
					strokeDashoffset: 0,
					strokeLinecap: f ? "round" : "butt",
					transform: `rotate(${M.startAngle} ${T} ${E})`,
					className: t("text-(--aure-circular-track) transition-all duration-500 ease-out", _),
					style: g ? { stroke: g } : void 0
				}),
				A.map((e) => /* @__PURE__ */ n("circle", {
					cx: T,
					cy: E,
					r: D,
					fill: "transparent",
					stroke: g || "currentColor",
					strokeWidth: C,
					strokeDasharray: `${e.dashLength} ${O}`,
					strokeDashoffset: 0,
					strokeLinecap: f ? "round" : "butt",
					transform: `rotate(${e.startAngle} ${T} ${E})`,
					className: t("text-(--aure-circular-track) transition-all duration-500 ease-out", _),
					style: g ? { stroke: g } : void 0
				}, `dash-${e.key}`)),
				k.map((e) => /* @__PURE__ */ n("circle", {
					cx: T,
					cy: E,
					r: D,
					fill: "transparent",
					stroke: e.color || "currentColor",
					strokeWidth: e.effectiveStrokeWidth,
					strokeDasharray: e.isCompleteSingleCircle ? `${O} 0` : `${e.dashLength} ${O}`,
					strokeDashoffset: 0,
					strokeLinecap: e.isCompleteSingleCircle ? "butt" : f ? "round" : "butt",
					transform: `rotate(${e.startAngle} ${T} ${E})`,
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
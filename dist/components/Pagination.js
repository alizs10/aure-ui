"use client";
import { forwardRef as e, useMemo as t, useState as n } from "react";
import { ChevronLeft as r, ChevronRight as i, ChevronsLeft as a, ChevronsRight as o, MoreHorizontal as s } from "lucide-react";
import { cn as c } from "../lib/cn.js";
import { Button as l } from "./Button.js";
import { Typography as u } from "./Typography.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/Pagination.tsx
function p(e, t) {
	if (t < e) return [];
	let n = t - e + 1;
	return Array.from({ length: n }, (t, n) => e + n);
}
function m(e, t, n = 1, r = 1) {
	let i = Math.max(1, Math.floor(t)), a = Math.min(Math.max(1, Math.floor(e)), i), o = Math.max(0, Math.floor(n)), s = Math.max(0, Math.floor(r)), c = p(1, Math.min(s, i)), l = p(Math.max(i - s + 1, s + 1), i), u = Math.max(Math.min(a - o, i - s - o * 2 - 1), s + 2), d = Math.min(Math.max(a + o, s + o * 2 + 2), l.length > 0 ? l[0] - 2 : i - 1), f = [];
	for (let e of c) f.push({
		type: "page",
		page: e
	});
	u > s + 2 ? f.push({
		type: "ellipsis",
		key: "start-ellipsis"
	}) : s + 1 < i - s && f.push({
		type: "page",
		page: s + 1
	});
	for (let e of p(u, d)) f.push({
		type: "page",
		page: e
	});
	d < i - s - 1 ? f.push({
		type: "ellipsis",
		key: "end-ellipsis"
	}) : i - s > s && f.push({
		type: "page",
		page: i - s
	});
	for (let e of l) f.push({
		type: "page",
		page: e
	});
	return f;
}
var h = {
	xs: {
		icon: "icon-xs",
		iconSize: "size-3",
		text: "xxs"
	},
	sm: {
		icon: "icon-sm",
		iconSize: "size-3.5",
		text: "xs"
	},
	md: {
		icon: "icon",
		iconSize: "size-4",
		text: "xs"
	},
	lg: {
		icon: "icon-lg",
		iconSize: "size-4.5",
		text: "sm"
	}
}, g = e(function({ page: e, defaultPage: p = 1, totalPages: g, onPageChange: _, siblingCount: v = 1, boundaryCount: y = 1, size: b = "sm", variant: x = "glass", showFirstLast: S = !1, showPrevNext: C = !0, compact: w = !1, disabled: T = !1, prevLabel: E = "Previous page", nextLabel: D = "Next page", firstLabel: O = "First page", lastLabel: k = "Last page", surfaceStyle: A, className: j, "aria-label": M = "Pagination", ...N }, P) {
	let F = Math.max(1, Math.floor(g)), [I, L] = n(p), R = e !== void 0, z = Math.min(Math.max(1, Math.floor(R ? e : I)), F), B = h[b], V = (e) => {
		if (T) return;
		let t = Math.min(Math.max(1, e), F);
		t !== z && (R || L(t), _?.(t));
	}, H = t(() => w ? [] : m(z, F, v, y), [
		w,
		z,
		F,
		v,
		y
	]), U = z <= 1, W = z >= F;
	return /* @__PURE__ */ f("nav", {
		ref: P,
		"aria-label": M,
		"data-style": A,
		className: c("relative inline-flex items-center max-w-full", x === "glass" ? "rounded-full p-1" : "gap-1", j),
		...N,
		children: [x === "glass" && /* @__PURE__ */ d("div", {
			"aria-hidden": "true",
			className: "glass-sm bg-(--aure-inset-background)! absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ f("ul", {
			className: "relative flex items-center gap-1 list-none m-0 p-0",
			children: [
				S && /* @__PURE__ */ d("li", {
					className: c(!w && "hidden sm:block"),
					children: /* @__PURE__ */ d(l, {
						type: "button",
						variant: "ghost",
						size: B.icon,
						surfaceStyle: A,
						disabled: T || U,
						"aria-label": O,
						onClick: () => V(1),
						children: /* @__PURE__ */ d(a, { className: c(B.iconSize, "rtl:rotate-180") })
					})
				}),
				C && /* @__PURE__ */ d("li", { children: /* @__PURE__ */ d(l, {
					type: "button",
					variant: "ghost",
					size: B.icon,
					surfaceStyle: A,
					disabled: T || U,
					"aria-label": E,
					onClick: () => V(z - 1),
					children: /* @__PURE__ */ d(r, { className: c(B.iconSize, "rtl:rotate-180") })
				}) }),
				/* @__PURE__ */ d("li", {
					className: c("px-2.5 select-none", !w && "sm:hidden"),
					children: /* @__PURE__ */ f(u, {
						variant: B.text,
						weight: "medium",
						className: "tabular-nums text-foreground whitespace-nowrap",
						children: [
							z,
							" / ",
							F
						]
					})
				}),
				!w && H.map((e) => {
					if (e.type === "ellipsis") return /* @__PURE__ */ d("li", {
						"aria-hidden": "true",
						className: "hidden sm:inline-flex items-center justify-center px-1.5 text-muted-foreground select-none",
						children: /* @__PURE__ */ d(s, { className: B.iconSize })
					}, e.key);
					let t = e.page === z;
					return /* @__PURE__ */ d("li", {
						className: "hidden sm:block",
						children: /* @__PURE__ */ d(l, {
							type: "button",
							variant: t ? "primary-active" : "ghost",
							size: B.icon,
							surfaceStyle: A,
							disabled: T,
							"aria-label": `Page ${e.page}`,
							"aria-current": t ? "page" : void 0,
							onClick: () => V(e.page),
							className: c("tabular-nums", !t && "text-muted-foreground hover:text-foreground", t && "font-semibold"),
							children: e.page
						})
					}, e.page);
				}),
				C && /* @__PURE__ */ d("li", { children: /* @__PURE__ */ d(l, {
					type: "button",
					variant: "ghost",
					size: B.icon,
					surfaceStyle: A,
					disabled: T || W,
					"aria-label": D,
					onClick: () => V(z + 1),
					children: /* @__PURE__ */ d(i, { className: c(B.iconSize, "rtl:rotate-180") })
				}) }),
				S && /* @__PURE__ */ d("li", {
					className: c(!w && "hidden sm:block"),
					children: /* @__PURE__ */ d(l, {
						type: "button",
						variant: "ghost",
						size: B.icon,
						surfaceStyle: A,
						disabled: T || W,
						"aria-label": k,
						onClick: () => V(F),
						children: /* @__PURE__ */ d(o, { className: c(B.iconSize, "rtl:rotate-180") })
					})
				})
			]
		})]
	});
});
g.displayName = "Pagination";
export { g as Pagination, g as default, m as getPaginationItems };

//# sourceMappingURL=Pagination.js.map
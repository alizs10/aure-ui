"use client";
import { forwardRef as e } from "react";
import { cn as t } from "../../lib/cn.js";
import { Dropdown as n } from "../Dropdown.js";
import { Pagination as r } from "../Pagination.js";
import { Typography as i } from "../Typography.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/table/TablePagination.tsx
var s = e(function({ page: e, totalPages: s, totalItems: c, pageSize: l = 10, pageSizeOptions: u = [
	5,
	10,
	20,
	50
], onPageChange: d, onPageSizeChange: f, formatSummary: p, pageSizeLabel: m = "Rows", showPageSizeSelector: h, size: g = "sm", paginationVariant: _ = "glass", variant: v = "ghost", showFirstLast: y = !1, siblingCount: b = 1, boundaryCount: x = 1, compact: S = !1, disabled: C = !1, surfaceStyle: w, className: T, ...E }, D) {
	let O = Math.max(1, l), k = Math.max(1, s ?? (typeof c == "number" ? Math.ceil(c / O) : 1)), A = Math.min(Math.max(1, e), k), j = c ?? 0, M = j === 0 ? 0 : (A - 1) * O + 1, N = j === 0 ? 0 : Math.min(A * O, j), P = {
		from: M,
		to: N,
		total: j,
		page: A,
		totalPages: k
	}, F = typeof c == "number" ? c === 0 ? "0 results" : `Showing ${M}–${N} of ${c}` : `Page ${A} of ${k}`, I = h ?? typeof f == "function", L = u.map((e) => ({
		label: String(e),
		value: e
	}));
	return /* @__PURE__ */ o("div", {
		ref: D,
		"data-style": w,
		className: t("relative w-full", v === "glass" && "rounded-3xl px-4 py-3", T),
		...E,
		children: [v === "glass" && /* @__PURE__ */ a("div", {
			"aria-hidden": "true",
			className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ o("div", {
			className: "relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
			children: [/* @__PURE__ */ o("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ a(i, {
					variant: "xs",
					className: "text-muted-foreground tabular-nums",
					children: p ? p(P) : F
				}), I && f && /* @__PURE__ */ o("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ a(i, {
						variant: "xs",
						className: "text-muted-foreground",
						children: m
					}), /* @__PURE__ */ a(n, {
						value: O,
						options: L,
						onValueChange: (e) => {
							f(Number(e));
						},
						side: "top",
						align: "start",
						disabled: C,
						surfaceStyle: w
					})]
				})]
			}), /* @__PURE__ */ a("div", {
				className: "flex items-center justify-end overflow-x-auto scrollbar-hide",
				children: /* @__PURE__ */ a(r, {
					page: A,
					totalPages: k,
					onPageChange: d,
					size: g,
					variant: _,
					showFirstLast: y,
					siblingCount: b,
					boundaryCount: x,
					compact: S,
					disabled: C,
					surfaceStyle: w
				})
			})]
		})]
	});
});
s.displayName = "TablePagination";
export { s as TablePagination, s as default };

//# sourceMappingURL=TablePagination.js.map
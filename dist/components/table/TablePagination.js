"use client";
import { forwardRef as e } from "react";
import { cn as t } from "../../lib/cn.js";
import { Dropdown as n } from "../Dropdown.js";
import { Pagination as r } from "../Pagination.js";
import { Skeleton as i } from "../Skeleton.js";
import { Typography as a } from "../Typography.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/table/TablePagination.tsx
var l = e(function({ page: e, totalPages: l, totalItems: u, pageSize: d = 10, pageSizeOptions: f = [
	5,
	10,
	20,
	50
], onPageChange: p, onPageSizeChange: m, formatSummary: h, pageSizeLabel: g = "Rows", showPageSizeSelector: _, size: v = "sm", paginationVariant: y = "glass", variant: b = "ghost", showFirstLast: x = !1, siblingCount: S = 1, boundaryCount: C = 1, compact: w = !1, loading: T = !1, disabled: E = !1, surfaceStyle: D, className: O, ...k }, A) {
	let j = Math.max(1, d), M = Math.max(1, l ?? (typeof u == "number" ? Math.ceil(u / j) : 1)), N = Math.min(Math.max(1, e), M), P = u ?? 0, F = P === 0 ? 0 : (N - 1) * j + 1, I = P === 0 ? 0 : Math.min(N * j, P), L = {
		from: F,
		to: I,
		total: P,
		page: N,
		totalPages: M
	}, R = typeof u == "number" ? u === 0 ? "0 results" : `Showing ${F}–${I} of ${u}` : `Page ${N} of ${M}`, z = _ ?? typeof m == "function", B = f.map((e) => ({
		label: String(e),
		value: e
	}));
	return /* @__PURE__ */ c("div", {
		ref: A,
		"data-style": D,
		className: t("relative w-full min-w-0", b === "glass" && "rounded-3xl px-4 py-3", O),
		...k,
		children: [b === "glass" && /* @__PURE__ */ s("div", {
			"aria-hidden": "true",
			className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ s("div", {
			className: "relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
			children: T ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				role: "status",
				"aria-busy": "true",
				"aria-label": "Loading pagination",
				className: "flex flex-wrap items-center justify-between sm:justify-start gap-3 w-full sm:w-auto",
				children: [/* @__PURE__ */ s(i, {
					surfaceStyle: D,
					className: "h-4 w-36 rounded-full"
				}), z && /* @__PURE__ */ s(i, {
					surfaceStyle: D,
					className: "h-8 w-20 rounded-full"
				})]
			}), /* @__PURE__ */ c("div", {
				className: "flex items-center justify-center sm:justify-end gap-1.5 w-full sm:w-auto",
				children: [
					/* @__PURE__ */ s(i, {
						surfaceStyle: D,
						className: "size-8 rounded-full"
					}),
					/* @__PURE__ */ s(i, {
						surfaceStyle: D,
						className: "h-8 w-28 rounded-full"
					}),
					/* @__PURE__ */ s(i, {
						surfaceStyle: D,
						className: "size-8 rounded-full"
					})
				]
			})] }) : /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("div", {
				className: "flex flex-wrap items-center justify-between sm:justify-start gap-3 w-full sm:w-auto",
				children: [/* @__PURE__ */ s(a, {
					variant: "xs",
					className: "text-muted-foreground tabular-nums",
					children: h ? h(L) : R
				}), z && m && /* @__PURE__ */ c("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ s(a, {
						variant: "xs",
						className: "text-muted-foreground",
						children: g
					}), /* @__PURE__ */ s(n, {
						value: j,
						options: B,
						onValueChange: (e) => {
							m(Number(e));
						},
						side: "top",
						align: "end",
						disabled: E,
						surfaceStyle: D
					})]
				})]
			}), /* @__PURE__ */ s("div", {
				className: "flex items-center justify-center sm:justify-end w-full sm:w-auto overflow-x-auto scrollbar-hide",
				children: /* @__PURE__ */ s(r, {
					page: N,
					totalPages: M,
					onPageChange: p,
					size: v,
					variant: y,
					showFirstLast: x,
					siblingCount: S,
					boundaryCount: C,
					compact: w,
					disabled: E,
					surfaceStyle: D
				})
			})] })
		})]
	});
});
l.displayName = "TablePagination";
export { l as TablePagination, l as default };

//# sourceMappingURL=TablePagination.js.map
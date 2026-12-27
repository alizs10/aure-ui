"use client";
import { forwardRef as e, useEffect as t, useRef as n, useState as r } from "react";
import { ArrowDownWideNarrow as ee, ArrowUpDown as te, ArrowUpNarrowWide as ne, Filter as re, RotateCcw as i, Search as a, X as o } from "lucide-react";
import { cn as s } from "../../lib/cn.js";
import { Badge as c } from "../Badge.js";
import { Button as l } from "../Button.js";
import { Dropdown as u } from "../Dropdown.js";
import { TextInput as d } from "../TextInput.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/table/TableToolbar.tsx
var m = e(function({ searchValue: e = "", onSearchChange: m, searchPlaceholder: h = "Search...", searchDebounceMs: g = 0, showSearch: _, filters: v, filterValues: y, onFiltersChange: b, sortFields: x, sortBy: S, sortDirection: C, onSortByChange: w, onSortDirectionChange: T, sortPlaceholder: ie = "Sort by", sortDirectionLabels: E, defaultSortBy: D, defaultSortDirection: O, showReset: k, onReset: A, resetLabel: j = "Reset", selectedCount: M = 0, selectedLabel: N = (e) => `${e} selected`, onClearSelection: P, clearSelectionLabel: F = "Clear", bulkActions: I, leftContent: L, rightContent: R, variant: z = "ghost", surfaceStyle: B, className: V, children: H, ...U }, W) {
	let [G, K] = r(e), q = n(e), J = n(null);
	t(() => {
		e !== q.current && (J.current &&= (clearTimeout(J.current), null), q.current = e, K(e));
	}, [e]), t(() => () => {
		J.current && clearTimeout(J.current);
	}, []);
	let Y = (e) => {
		J.current &&= (clearTimeout(J.current), null), q.current = e, m?.(e);
	}, ae = (e) => {
		K(e), m && (J.current && clearTimeout(J.current), g > 0 ? J.current = setTimeout(() => {
			J.current = null, q.current = e, m(e);
		}, g) : (q.current = e, m(e)));
	}, oe = _ ?? typeof m == "function", se = !!(v && v.length > 0), X = !!(x && x.length > 0), ce = M > 0, Z = Object.values(y ?? {}).some((e) => e !== void 0), le = X && (D !== void 0 && S !== D || O !== void 0 && C !== O || D === void 0 && S !== void 0), ue = G.trim().length > 0 || Z || le, Q = k ?? (ue && !!(A || m || b)), de = () => {
		J.current &&= (clearTimeout(J.current), null), K(""), q.current = "", A ? A() : (G.length > 0 && m?.(""), Z && b?.({}));
	}, fe = [{
		label: E?.asc ?? "Ascending",
		value: "asc"
	}, {
		label: E?.desc ?? "Descending",
		value: "desc"
	}], $ = C ?? "desc";
	return /* @__PURE__ */ p("div", {
		ref: W,
		"data-style": B,
		className: s("relative w-full min-w-0", z === "glass" && "rounded-3xl px-4 py-3", V),
		...U,
		children: [z === "glass" && /* @__PURE__ */ f("div", {
			"aria-hidden": "true",
			className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ p("div", {
			className: "relative flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5",
			children: [/* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center gap-2 flex-1 min-w-0",
				children: [
					oe && /* @__PURE__ */ f("div", {
						className: "w-full sm:w-64 max-w-full",
						children: /* @__PURE__ */ p(d, {
							value: G,
							onChange: (e) => ae(e.target.value),
							placeholder: h,
							surfaceStyle: B,
							"aria-label": h,
							className: "ps-9 pe-9 py-1.5 md:py-2 text-xs md:text-sm",
							children: [/* @__PURE__ */ f(a, {
								"aria-hidden": "true",
								className: "pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
							}), G.length > 0 && m && /* @__PURE__ */ f(l, {
								type: "button",
								variant: "ghost",
								size: "icon-xs",
								surfaceStyle: B,
								"aria-label": "Clear search",
								onClick: () => {
									K(""), Y("");
								},
								className: "absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ f(o, { className: "size-3.5" })
							})]
						})
					}),
					se && v.map((e) => /* @__PURE__ */ f(u, {
						value: y?.[e.key],
						options: e.options,
						placeholder: e.placeholder ?? e.label,
						leftIcon: /* @__PURE__ */ f(re, { className: "size-3.5 text-muted-foreground" }),
						align: "start",
						surfaceStyle: B,
						onValueChange: (t) => {
							let n = { ...y };
							t === void 0 ? delete n[e.key] : n[e.key] = t, b?.(n);
						}
					}, e.key)),
					X && /* @__PURE__ */ p("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ f(u, {
							value: S,
							options: x,
							placeholder: ie,
							leftIcon: /* @__PURE__ */ f(te, { className: "size-3.5 text-muted-foreground" }),
							align: "start",
							surfaceStyle: B,
							onValueChange: (e) => {
								typeof e == "string" && w?.(e);
							}
						}), /* @__PURE__ */ f(u, {
							value: $,
							options: fe,
							leftIcon: f($ === "asc" ? ne : ee, { className: "size-3.5 text-muted-foreground" }),
							align: "start",
							surfaceStyle: B,
							onValueChange: (e) => {
								(e === "asc" || e === "desc") && T?.(e);
							}
						})]
					}),
					Q && /* @__PURE__ */ f(l, {
						type: "button",
						variant: "destructive",
						size: "sm",
						surfaceStyle: B,
						leftIcon: /* @__PURE__ */ f(i, { className: "size-3.5" }),
						onClick: de,
						children: j
					}),
					ce && /* @__PURE__ */ p("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ f(c, {
								variant: "default",
								size: "md",
								surfaceStyle: B,
								children: N(M)
							}),
							I,
							P && /* @__PURE__ */ f(l, {
								type: "button",
								variant: "ghost",
								size: "xs",
								surfaceStyle: B,
								onClick: P,
								children: F
							})
						]
					}),
					L
				]
			}), (R || H) && /* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center justify-end gap-2 shrink-0 w-full sm:w-auto",
				children: [R, H]
			})]
		})]
	});
});
m.displayName = "TableToolbar";
export { m as TableToolbar, m as default };

//# sourceMappingURL=TableToolbar.js.map
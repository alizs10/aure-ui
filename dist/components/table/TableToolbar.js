"use client";
import { forwardRef as e, useEffect as t, useRef as n, useState as r } from "react";
import { ArrowDownWideNarrow as i, ArrowUpDown as ee, ArrowUpNarrowWide as te, Filter as ne, RotateCcw as a, Search as o, X as s } from "lucide-react";
import { cn as c } from "../../lib/cn.js";
import { Badge as l } from "../Badge.js";
import { Button as u } from "../Button.js";
import { Dropdown as d } from "../Dropdown.js";
import { TextInput as re } from "../TextInput.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/table/TableToolbar.tsx
var m = e(function({ searchValue: e = "", onSearchChange: m, searchPlaceholder: h = "Search...", searchDebounceMs: g = 0, showSearch: _, filters: v, filterValues: y, onFiltersChange: b, sortFields: x, sortBy: S, sortDirection: C, onSortByChange: w, onSortDirectionChange: T, sortPlaceholder: E = "Sort by", sortDirectionLabels: D, defaultSortBy: O, defaultSortDirection: k, showReset: ie, onReset: A, resetLabel: j = "Reset", selectedCount: M = 0, selectedLabel: N = (e) => `${e} selected`, onClearSelection: P, clearSelectionLabel: F = "Clear", bulkActions: I, leftContent: L, rightContent: R, variant: z = "ghost", size: B = "sm", surfaceStyle: V, className: H, children: U, ...W }, G) {
	let [K, q] = r(e), J = n(e), Y = n(null);
	t(() => {
		e !== J.current && (Y.current &&= (clearTimeout(Y.current), null), J.current = e, q(e));
	}, [e]), t(() => () => {
		Y.current && clearTimeout(Y.current);
	}, []);
	let ae = (e) => {
		Y.current &&= (clearTimeout(Y.current), null), J.current = e, m?.(e);
	}, oe = (e) => {
		q(e), m && (Y.current && clearTimeout(Y.current), g > 0 ? Y.current = setTimeout(() => {
			Y.current = null, J.current = e, m(e);
		}, g) : (J.current = e, m(e)));
	}, se = _ ?? typeof m == "function", ce = !!(v && v.length > 0), X = !!(x && x.length > 0), Z = M > 0, Q = Object.values(y ?? {}).some((e) => e !== void 0), le = X && (O !== void 0 && S !== O || k !== void 0 && C !== k || O === void 0 && S !== void 0), ue = K.trim().length > 0 || Q || le, de = ie ?? (ue && !!(A || m || b)), fe = () => {
		Y.current &&= (clearTimeout(Y.current), null), q(""), J.current = "", A ? A() : (K.length > 0 && m?.(""), Q && b?.({}));
	}, pe = [{
		label: D?.asc ?? "Ascending",
		value: "asc"
	}, {
		label: D?.desc ?? "Descending",
		value: "desc"
	}], $ = C ?? "desc";
	return /* @__PURE__ */ p("div", {
		ref: G,
		"data-style": V,
		className: c("relative w-full min-w-0", z === "glass" && "rounded-3xl px-4 py-3", H),
		...W,
		children: [z === "glass" && /* @__PURE__ */ f("div", {
			"aria-hidden": "true",
			className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ p("div", {
			className: "relative flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5",
			children: [/* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center gap-2 flex-1 min-w-0",
				children: [
					se && /* @__PURE__ */ f("div", {
						className: "w-full sm:w-64 max-w-full",
						children: /* @__PURE__ */ f(re, {
							size: B,
							value: K,
							onChange: (e) => oe(e.target.value),
							placeholder: h,
							surfaceStyle: V,
							"aria-label": h,
							leftIcon: /* @__PURE__ */ f(o, {}),
							rightAction: K.length > 0 && m ? /* @__PURE__ */ f(u, {
								type: "button",
								variant: "ghost",
								size: "icon-xs",
								surfaceStyle: V,
								"aria-label": "Clear search",
								onClick: () => {
									q(""), ae("");
								},
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ f(s, { className: "size-3.5" })
							}) : void 0
						})
					}),
					ce && v.map((e) => /* @__PURE__ */ f(d, {
						size: B,
						value: y?.[e.key],
						options: e.options,
						placeholder: e.placeholder ?? e.label,
						leftIcon: /* @__PURE__ */ f(ne, { className: "size-3.5 text-muted-foreground" }),
						align: "start",
						surfaceStyle: V,
						onValueChange: (t) => {
							let n = { ...y };
							t === void 0 ? delete n[e.key] : n[e.key] = t, b?.(n);
						}
					}, e.key)),
					X && /* @__PURE__ */ p("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ f(d, {
							size: B,
							value: S,
							options: x,
							placeholder: E,
							leftIcon: /* @__PURE__ */ f(ee, { className: "size-3.5 text-muted-foreground" }),
							align: "start",
							surfaceStyle: V,
							onValueChange: (e) => {
								typeof e == "string" && w?.(e);
							}
						}), /* @__PURE__ */ f(d, {
							size: B,
							value: $,
							options: pe,
							leftIcon: f($ === "asc" ? te : i, { className: "size-3.5 text-muted-foreground" }),
							align: "start",
							surfaceStyle: V,
							onValueChange: (e) => {
								(e === "asc" || e === "desc") && T?.(e);
							}
						})]
					}),
					de && /* @__PURE__ */ f(u, {
						type: "button",
						variant: "destructive",
						size: B,
						surfaceStyle: V,
						leftIcon: /* @__PURE__ */ f(a, { className: "size-3.5" }),
						onClick: fe,
						children: j
					}),
					Z && /* @__PURE__ */ p("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ f(l, {
								variant: "default",
								size: "md",
								surfaceStyle: V,
								children: N(M)
							}),
							I,
							P && /* @__PURE__ */ f(u, {
								type: "button",
								variant: "ghost",
								size: "xs",
								surfaceStyle: V,
								onClick: P,
								children: F
							})
						]
					}),
					L
				]
			}), (R || U) && /* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center justify-end gap-2 shrink-0 w-full sm:w-auto",
				children: [R, U]
			})]
		})]
	});
});
m.displayName = "TableToolbar";
export { m as TableToolbar, m as default };

//# sourceMappingURL=TableToolbar.js.map
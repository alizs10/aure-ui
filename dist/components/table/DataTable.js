"use client";
import { useMemo as e, useState as t } from "react";
import { cn as n } from "../../lib/cn.js";
import { Checkbox as r } from "../Checkbox.js";
import { Table as i, TableBody as a, TableCaption as ee, TableCell as o, TableEmpty as te, TableHead as s, TableHeader as ne, TableLoading as re, TableRow as c } from "./Table.js";
import { TablePagination as ie } from "./TablePagination.js";
import { TableToolbar as ae } from "./TableToolbar.js";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/table/DataTable.tsx
function d(e, t) {
	if (t.accessorFn) return t.accessorFn(e);
	if (t.accessorKey !== void 0) return e[t.accessorKey];
}
function f(e, t, n) {
	let r = t.find((e) => e.id === n || String(e.accessorKey) === n);
	if (r) return d(e, r);
	if (typeof e == "object" && e && n in e) return e[n];
}
function oe(e, t) {
	return e === t ? !0 : e == null || t == null ? !1 : typeof t == "boolean" ? typeof e == "boolean" ? e === t : String(e).toLowerCase() === String(t) : String(e) === String(t);
}
function se(e, t) {
	return e == null && t == null ? 0 : e == null ? -1 : t == null ? 1 : typeof e == "number" && typeof t == "number" ? e - t : e instanceof Date && t instanceof Date ? e.getTime() - t.getTime() : typeof e == "boolean" && typeof t == "boolean" ? Number(e) - Number(t) : String(e).localeCompare(String(t), void 0, {
		numeric: !0,
		sensitivity: "base"
	});
}
function ce(e, t) {
	return typeof e == "object" && e && "id" in e && (typeof e.id == "string" || typeof e.id == "number") ? e.id : t;
}
function p({ data: p, columns: m, getRowId: h = ce, size: le = "md", variant: ue = "glass", layout: de = "contained", striped: fe = !1, hoverable: pe = !0, stickyHeader: me = !1, caption: he, loading: g = !1, loadingRows: ge = 5, emptyIcon: _e, emptyTitle: ve = "No results found", emptyDescription: ye, emptyAction: be, sort: _, defaultSort: v = null, onSortChange: xe, manualSorting: Se = !1, sortFields: y, showToolbarSort: Ce, sortPlaceholder: we, sortDirectionLabels: Te, searchable: b = !1, searchValue: x, onSearchChange: Ee, searchPlaceholder: De = "Search...", searchDebounceMs: Oe = 0, manualFiltering: ke = !1, filters: S, filterValues: C, defaultFilterValues: w = {}, onFiltersChange: Ae, showReset: je, onReset: Me, resetLabel: Ne, toolbarLeft: Pe, toolbarRight: Fe, selectable: T = !1, selectedRowIds: E, defaultSelectedRowIds: Ie = [], onSelectedRowIdsChange: Le, bulkActions: D, selectedLabel: Re, paginated: ze = !1, page: O, defaultPage: Be = 1, pageSize: k, defaultPageSize: Ve = 10, pageSizeOptions: He = [
	5,
	10,
	20,
	50
], totalItems: A, onPageChange: j, onPageSizeChange: Ue, manualPagination: M = !1, formatPaginationSummary: We, pageSizeLabel: Ge, showFirstLast: Ke = !1, onRowClick: N, className: qe, wrapperClassName: Je, tableClassName: Ye, surfaceStyle: P }) {
	let [Xe, Ze] = t(v), F = _ === void 0 ? Xe : _, [Qe, $e] = t(""), I = x === void 0 ? Qe : x, [et, L] = t(w), R = C === void 0 ? et : C, [tt, z] = t(Be), nt = O === void 0 ? tt : O, [rt, it] = t(Ve), B = k === void 0 ? rt : k, [at, ot] = t(Ie), V = E === void 0 ? at : E, H = e(() => new Set(V), [V]), U = ze || O !== void 0 || j !== void 0 || M, W = () => {
		U && (O === void 0 && z(1), j?.(1));
	}, st = (e) => {
		x === void 0 && $e(e), Ee?.(e), W();
	}, ct = (e) => {
		C === void 0 && L(e), Ae?.(e), W();
	}, G = (e) => {
		_ === void 0 && Ze(e), xe?.(e), W();
	}, lt = (e) => {
		let t;
		t = !F || F.columnId !== e ? {
			columnId: e,
			direction: "asc"
		} : F.direction === "asc" ? {
			columnId: e,
			direction: "desc"
		} : null, G(t);
	}, ut = () => {
		x === void 0 && $e(""), C === void 0 && L(w), _ === void 0 && Ze(v), W(), Ee?.(""), Ae?.(w), xe?.(v), Me?.();
	}, K = e(() => p.map((e, t) => ({
		row: e,
		id: h(e, t)
	})), [p, h]), q = e(() => {
		if (ke) return K;
		let e = b && I.trim() ? I.trim().toLowerCase() : "", t = Object.entries(R).filter(([, e]) => e !== void 0);
		return !e && t.length === 0 ? K : K.filter(({ row: n }) => t.length > 0 && !t.every(([e, t]) => oe(f(n, m, e), t)) ? !1 : !e || m.some((t) => {
			let r = d(n, t);
			return r != null && String(r).toLowerCase().includes(e);
		}));
	}, [
		K,
		m,
		ke,
		b,
		I,
		R
	]), J = e(() => {
		if (Se || !F) return q;
		let e = m.find((e) => e.id === F.columnId || String(e.accessorKey) === F.columnId), t = F.direction === "asc" ? 1 : -1;
		return [...q].sort((n, r) => (e?.sortFn ? e.sortFn(n.row, r.row) : se(f(n.row, m, F.columnId), f(r.row, m, F.columnId))) * t);
	}, [
		q,
		m,
		Se,
		F
	]), dt = A === void 0 ? J.length : A, ft = Math.max(1, Math.ceil(dt / Math.max(1, B))), Y = Math.min(Math.max(1, nt), ft), X = e(() => {
		if (!U || M) return J;
		let e = (Y - 1) * B;
		return J.slice(e, e + B);
	}, [
		U,
		M,
		J,
		Y,
		B
	]), Z = e(() => X.map((e) => e.id), [X]), pt = Z.length > 0 && Z.every((e) => H.has(e)), Q = (e) => {
		E === void 0 && ot(e), Le?.(e);
	}, mt = (e) => {
		H.has(e) ? Q(V.filter((t) => t !== e)) : Q([...V, e]);
	}, ht = () => {
		if (pt) {
			let e = new Set(Z);
			Q(V.filter((t) => !e.has(t)));
		} else {
			let e = new Set(V);
			for (let t of Z) e.add(t);
			Q(Array.from(e));
		}
	}, gt = e(() => K.filter((e) => H.has(e.id)).map((e) => e.row), [K, H]), _t = () => Q([]), vt = typeof D == "function" ? D(gt, _t) : D, yt = Ce ?? !!(y && y.length > 0), bt = !!(S && S.length > 0), xt = b || bt || yt || !!je || !!Pe || !!Fe || T && V.length > 0 && !!vt, St = m.length + +!!T, $ = de === "detached", Ct = xt ? /* @__PURE__ */ l(ae, {
		variant: "ghost",
		surfaceStyle: P,
		showSearch: b,
		searchValue: I,
		onSearchChange: st,
		searchPlaceholder: De,
		searchDebounceMs: Oe,
		filters: S,
		filterValues: R,
		onFiltersChange: ct,
		sortFields: yt ? y : void 0,
		sortBy: F?.columnId,
		sortDirection: F?.direction ?? v?.direction,
		onSortByChange: (e) => G({
			columnId: e,
			direction: F?.direction ?? v?.direction ?? "desc"
		}),
		onSortDirectionChange: (e) => {
			let t = F?.columnId ?? v?.columnId ?? y?.[0]?.value;
			t && G({
				columnId: t,
				direction: e
			});
		},
		sortPlaceholder: we,
		sortDirectionLabels: Te,
		defaultSortBy: v?.columnId,
		defaultSortDirection: v?.direction,
		showReset: je,
		onReset: ut,
		resetLabel: Ne,
		selectedCount: T ? V.length : 0,
		selectedLabel: Re,
		onClearSelection: _t,
		bulkActions: vt,
		leftContent: Pe,
		rightContent: Fe,
		className: $ ? void 0 : "relative px-4 py-3 border-b border-border/30"
	}) : null, wt = /* @__PURE__ */ u(i, {
		variant: $ ? ue : "ghost",
		size: le,
		striped: fe,
		hoverable: pe,
		stickyHeader: me,
		surfaceStyle: P,
		wrapperClassName: n(!$ && "rounded-[inherit]", !$ && xt && "rounded-t-none", !$ && U && "rounded-b-none", Je),
		className: Ye,
		children: [
			he && /* @__PURE__ */ l(ee, { children: he }),
			/* @__PURE__ */ l(ne, { children: /* @__PURE__ */ u(c, {
				hoverable: !1,
				children: [T && /* @__PURE__ */ l(s, {
					className: "w-11 text-center",
					children: /* @__PURE__ */ l("div", {
						className: "flex items-center justify-center",
						children: /* @__PURE__ */ l(r, {
							size: "sm",
							surfaceStyle: P,
							checked: pt,
							onChange: ht,
							disabled: g || X.length === 0,
							"aria-label": "Select all visible rows"
						})
					})
				}), m.map((e) => {
					let t = F?.columnId === e.id && F.direction;
					return /* @__PURE__ */ l(s, {
						align: e.align,
						sortable: e.sortable,
						sortDirection: t,
						onSort: e.sortable ? () => lt(e.id) : void 0,
						style: e.width === void 0 ? void 0 : { width: e.width },
						className: e.headerClassName,
						children: e.header
					}, e.id);
				})]
			}) }),
			/* @__PURE__ */ l(a, { children: g ? /* @__PURE__ */ l(re, {
				columns: St,
				rows: ge
			}) : X.length === 0 ? /* @__PURE__ */ l(te, {
				colSpan: St,
				icon: _e,
				title: ve,
				description: ye,
				children: be
			}) : X.map(({ row: e, id: t }, i) => {
				let a = T && H.has(t);
				return /* @__PURE__ */ u(c, {
					selected: a,
					onClick: N ? () => N(e, i) : void 0,
					className: n(N && "cursor-pointer"),
					children: [T && /* @__PURE__ */ l(o, {
						className: "w-11 text-center",
						children: /* @__PURE__ */ l("div", {
							className: "flex items-center justify-center",
							children: /* @__PURE__ */ l(r, {
								size: "sm",
								surfaceStyle: P,
								checked: a,
								onChange: () => mt(t),
								"aria-label": `Select row ${i + 1}`
							})
						})
					}), m.map((t) => {
						let n = t.cell ? t.cell(e, i) : d(e, t);
						return /* @__PURE__ */ l(o, {
							align: t.align,
							numeric: t.numeric,
							className: t.cellClassName,
							children: n
						}, t.id);
					})]
				}, String(t));
			}) })
		]
	}), Tt = U ? /* @__PURE__ */ l(ie, {
		variant: "ghost",
		surfaceStyle: P,
		page: Y,
		totalPages: ft,
		totalItems: dt,
		pageSize: B,
		pageSizeOptions: He,
		onPageChange: (e) => {
			O === void 0 && z(e), j?.(e);
		},
		onPageSizeChange: (e) => {
			k === void 0 && it(e), O === void 0 && z(1), Ue?.(e), j?.(1);
		},
		formatSummary: We,
		pageSizeLabel: Ge,
		showFirstLast: Ke,
		loading: g,
		disabled: g,
		className: $ ? void 0 : "relative px-4 py-3 border-t border-border/30"
	}) : null;
	return $ ? /* @__PURE__ */ u("div", {
		"data-style": P,
		className: n("flex flex-col gap-4 w-full min-w-0", qe),
		children: [
			Ct,
			wt,
			Tt
		]
	}) : /* @__PURE__ */ u("div", {
		"data-style": P,
		className: n("relative flex flex-col w-full min-w-0 rounded-3xl", qe),
		children: [
			ue === "glass" && /* @__PURE__ */ l("div", {
				"aria-hidden": "true",
				className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
			}),
			Ct,
			wt,
			Tt
		]
	});
}
export { p as DataTable, p as default };

//# sourceMappingURL=DataTable.js.map
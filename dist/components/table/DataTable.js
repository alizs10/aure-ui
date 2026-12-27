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
function oe(e, t) {
	return e == null && t == null ? 0 : e == null ? -1 : t == null ? 1 : typeof e == "number" && typeof t == "number" ? e - t : e instanceof Date && t instanceof Date ? e.getTime() - t.getTime() : typeof e == "boolean" && typeof t == "boolean" ? Number(e) - Number(t) : String(e).localeCompare(String(t), void 0, {
		numeric: !0,
		sensitivity: "base"
	});
}
function se(e, t) {
	return typeof e == "object" && e && "id" in e && (typeof e.id == "string" || typeof e.id == "number") ? e.id : t;
}
function f({ data: f, columns: p, getRowId: m = se, size: ce = "md", variant: le = "glass", striped: ue = !1, hoverable: de = !0, stickyHeader: fe = !1, caption: h, loading: g = !1, loadingRows: pe = 5, emptyIcon: me, emptyTitle: he = "No results found", emptyDescription: ge, emptyAction: _e, sort: _, defaultSort: ve = null, onSortChange: ye, manualSorting: v = !1, searchable: y = !1, searchValue: b, onSearchChange: be, searchPlaceholder: xe = "Search...", manualFiltering: x = !1, toolbarLeft: S, toolbarRight: C, selectable: w = !1, selectedRowIds: T, defaultSelectedRowIds: Se = [], onSelectedRowIdsChange: Ce, bulkActions: E, selectedLabel: we, paginated: Te = !1, page: D, defaultPage: Ee = 1, pageSize: O, defaultPageSize: De = 10, pageSizeOptions: Oe = [
	5,
	10,
	20,
	50
], totalItems: k, onPageChange: A, onPageSizeChange: ke, manualPagination: j = !1, formatPaginationSummary: Ae, pageSizeLabel: je, showFirstLast: Me = !1, onRowClick: M, className: Ne, wrapperClassName: Pe, tableClassName: Fe, surfaceStyle: N }) {
	let [Ie, Le] = t(ve), P = _ === void 0 ? Ie : _, [Re, ze] = t(""), F = b === void 0 ? Re : b, [Be, I] = t(Ee), Ve = D === void 0 ? Be : D, [He, Ue] = t(De), L = O === void 0 ? He : O, [We, Ge] = t(Se), R = T === void 0 ? We : T, z = e(() => new Set(R), [R]), Ke = (e) => {
		b === void 0 && ze(e), be?.(e), j || (D === void 0 && I(1), A?.(1));
	}, qe = (e) => {
		let t;
		t = !P || P.columnId !== e ? {
			columnId: e,
			direction: "asc"
		} : P.direction === "asc" ? {
			columnId: e,
			direction: "desc"
		} : null, _ === void 0 && Le(t), ye?.(t);
	}, B = e(() => f.map((e, t) => ({
		row: e,
		id: m(e, t)
	})), [f, m]), V = e(() => {
		if (x || !y || !F.trim()) return B;
		let e = F.trim().toLowerCase();
		return B.filter(({ row: t }) => p.some((n) => {
			let r = d(t, n);
			return r != null && String(r).toLowerCase().includes(e);
		}));
	}, [
		B,
		p,
		x,
		y,
		F
	]), H = e(() => {
		if (v || !P) return V;
		let e = p.find((e) => e.id === P.columnId);
		if (!e) return V;
		let t = P.direction === "asc" ? 1 : -1;
		return [...V].sort((n, r) => (e.sortFn ? e.sortFn(n.row, r.row) : oe(d(n.row, e), d(r.row, e))) * t);
	}, [
		V,
		p,
		v,
		P
	]), U = Te || D !== void 0 || A !== void 0 || j, W = k === void 0 ? H.length : k, G = Math.max(1, Math.ceil(W / Math.max(1, L))), K = Math.min(Math.max(1, Ve), G), q = e(() => {
		if (!U || j) return H;
		let e = (K - 1) * L;
		return H.slice(e, e + L);
	}, [
		U,
		j,
		H,
		K,
		L
	]), J = e(() => q.map((e) => e.id), [q]), Y = J.length > 0 && J.every((e) => z.has(e)), X = (e) => {
		T === void 0 && Ge(e), Ce?.(e);
	}, Je = (e) => {
		z.has(e) ? X(R.filter((t) => t !== e)) : X([...R, e]);
	}, Ye = () => {
		if (Y) {
			let e = new Set(J);
			X(R.filter((t) => !e.has(t)));
		} else {
			let e = new Set(R);
			for (let t of J) e.add(t);
			X(Array.from(e));
		}
	}, Xe = e(() => B.filter((e) => z.has(e.id)).map((e) => e.row), [B, z]), Z = () => X([]), Q = typeof E == "function" ? E(Xe, Z) : E, Ze = y || !!S || !!C || w && R.length > 0 && !!Q, $ = p.length + +!!w;
	return /* @__PURE__ */ u("div", {
		"data-style": N,
		className: n("relative flex flex-col w-full rounded-3xl", Ne),
		children: [
			le === "glass" && /* @__PURE__ */ l("div", {
				"aria-hidden": "true",
				className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
			}),
			Ze && /* @__PURE__ */ l(ae, {
				variant: "ghost",
				surfaceStyle: N,
				showSearch: y,
				searchValue: F,
				onSearchChange: Ke,
				searchPlaceholder: xe,
				selectedCount: w ? R.length : 0,
				selectedLabel: we,
				onClearSelection: Z,
				bulkActions: Q,
				leftContent: S,
				rightContent: C,
				className: "relative px-4 py-3 border-b border-border/30"
			}),
			/* @__PURE__ */ u(i, {
				variant: "ghost",
				size: ce,
				striped: ue,
				hoverable: de,
				stickyHeader: fe,
				surfaceStyle: N,
				wrapperClassName: n("rounded-[inherit]", Ze && "rounded-t-none", U && "rounded-b-none", Pe),
				className: Fe,
				children: [
					h && /* @__PURE__ */ l(ee, { children: h }),
					/* @__PURE__ */ l(ne, { children: /* @__PURE__ */ u(c, {
						hoverable: !1,
						children: [w && /* @__PURE__ */ l(s, {
							className: "w-11 text-center",
							children: /* @__PURE__ */ l("div", {
								className: "flex items-center justify-center",
								children: /* @__PURE__ */ l(r, {
									size: "sm",
									surfaceStyle: N,
									checked: Y,
									onChange: Ye,
									disabled: g || q.length === 0,
									"aria-label": "Select all visible rows"
								})
							})
						}), p.map((e) => {
							let t = P?.columnId === e.id && P.direction;
							return /* @__PURE__ */ l(s, {
								align: e.align,
								sortable: e.sortable,
								sortDirection: t,
								onSort: e.sortable ? () => qe(e.id) : void 0,
								style: e.width === void 0 ? void 0 : { width: e.width },
								className: e.headerClassName,
								children: e.header
							}, e.id);
						})]
					}) }),
					/* @__PURE__ */ l(a, { children: g ? /* @__PURE__ */ l(re, {
						columns: $,
						rows: pe
					}) : q.length === 0 ? /* @__PURE__ */ l(te, {
						colSpan: $,
						icon: me,
						title: he,
						description: ge,
						children: _e
					}) : q.map(({ row: e, id: t }, i) => {
						let a = w && z.has(t);
						return /* @__PURE__ */ u(c, {
							selected: a,
							onClick: M ? () => M(e, i) : void 0,
							className: n(M && "cursor-pointer"),
							children: [w && /* @__PURE__ */ l(o, {
								className: "w-11 text-center",
								children: /* @__PURE__ */ l("div", {
									className: "flex items-center justify-center",
									children: /* @__PURE__ */ l(r, {
										size: "sm",
										surfaceStyle: N,
										checked: a,
										onChange: () => Je(t),
										"aria-label": `Select row ${i + 1}`
									})
								})
							}), p.map((t) => {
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
			}),
			U && /* @__PURE__ */ l(ie, {
				variant: "ghost",
				surfaceStyle: N,
				page: K,
				totalPages: G,
				totalItems: W,
				pageSize: L,
				pageSizeOptions: Oe,
				onPageChange: (e) => {
					D === void 0 && I(e), A?.(e);
				},
				onPageSizeChange: (e) => {
					O === void 0 && Ue(e), D === void 0 && I(1), ke?.(e), A?.(1);
				},
				formatSummary: Ae,
				pageSizeLabel: je,
				showFirstLast: Me,
				disabled: g,
				className: "relative px-4 py-3 border-t border-border/30"
			})
		]
	});
}
export { f as DataTable, f as default };

//# sourceMappingURL=DataTable.js.map
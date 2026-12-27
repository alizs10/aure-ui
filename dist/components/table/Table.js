"use client";
import { createContext as e, forwardRef as t, useContext as n } from "react";
import { ArrowDown as r, ArrowUp as i, ArrowUpDown as a, Inbox as o } from "lucide-react";
import { cn as s } from "../../lib/cn.js";
import { Skeleton as c } from "../Skeleton.js";
import { Typography as l } from "../Typography.js";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/table/Table.tsx
var p = e({
	size: "md",
	striped: !1,
	hoverable: !0,
	stickyHeader: !1
}), m = {
	sm: "h-9 px-3 text-xs",
	md: "h-11 px-4 text-xs md:text-sm",
	lg: "h-13 px-5 text-sm"
}, h = {
	sm: "px-3 py-2 text-xs",
	md: "px-4 py-3 text-xs md:text-sm",
	lg: "px-5 py-4 text-sm md:text-base"
}, g = {
	start: "text-start",
	center: "text-center",
	end: "text-end"
}, _ = {
	start: "justify-start",
	center: "justify-center",
	end: "justify-end"
}, v = t(function({ size: e = "md", variant: t = "glass", striped: n = !1, hoverable: r = !0, stickyHeader: i = !1, wrapperClassName: a, scrollClassName: o, surfaceStyle: c, className: l, children: u, ...m }, h) {
	return /* @__PURE__ */ d(p.Provider, {
		value: {
			size: e,
			striped: n,
			hoverable: r,
			stickyHeader: i,
			surfaceStyle: c
		},
		children: /* @__PURE__ */ f("div", {
			"data-style": c,
			className: s("relative flex flex-col w-full min-w-0 rounded-3xl", a),
			children: [t === "glass" && /* @__PURE__ */ d("div", {
				"aria-hidden": "true",
				className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
			}), /* @__PURE__ */ d("div", {
				className: s("relative w-full flex-1 min-h-0 overflow-auto rounded-[inherit]", o),
				children: /* @__PURE__ */ d("table", {
					ref: h,
					className: s("w-full caption-bottom border-collapse text-start", l),
					...m,
					children: u
				})
			})]
		})
	});
});
v.displayName = "Table";
var y = t(function({ className: e, children: t, ...r }, i) {
	let { stickyHeader: a } = n(p);
	return /* @__PURE__ */ d("thead", {
		ref: i,
		className: s("border-b border-border/35 bg-foreground/[0.03] dark:bg-white/[0.03]", a && "sticky top-0 z-10 bg-(--aure-thumb-background) backdrop-blur-md", e),
		...r,
		children: t
	});
});
y.displayName = "TableHeader";
var b = t(function({ className: e, children: t, ...r }, i) {
	let { striped: a } = n(p);
	return /* @__PURE__ */ d("tbody", {
		ref: i,
		className: s("[&_tr:last-child]:border-0", a && "[&_tr:nth-child(even)]:bg-foreground/[0.025] dark:[&_tr:nth-child(even)]:bg-white/[0.025]", e),
		...r,
		children: t
	});
});
b.displayName = "TableBody";
var x = t(function({ className: e, children: t, ...n }, r) {
	return /* @__PURE__ */ d("tfoot", {
		ref: r,
		className: s("border-t border-border/35 bg-foreground/[0.03] dark:bg-white/[0.03] font-medium [&>tr]:last:border-b-0", e),
		...n,
		children: t
	});
});
x.displayName = "TableFooter";
var S = t(function({ selected: e = !1, hoverable: t, className: r, children: i, ...a }, o) {
	let c = n(p), l = t ?? c.hoverable;
	return /* @__PURE__ */ d("tr", {
		ref: o,
		"data-selected": e ? "true" : void 0,
		"aria-selected": e || void 0,
		className: s("border-b border-border/25 transition-colors duration-150", l && "hover:bg-foreground/[0.04] dark:hover:bg-white/[0.04]", e && "bg-primary/10 hover:bg-primary/15", r),
		...a,
		children: i
	});
});
S.displayName = "TableRow";
var C = t(function({ align: e = "start", sortable: t = !1, sortDirection: o = !1, onSort: c, className: l, children: u, ...h }, v) {
	let { size: y } = n(p), b = t || typeof c == "function", x = o === "asc" ? "ascending" : o === "desc" ? "descending" : b ? "none" : void 0, S = o === "asc" ? i : o === "desc" ? r : a;
	return /* @__PURE__ */ d("th", {
		ref: v,
		scope: h.scope ?? "col",
		"aria-sort": h["aria-sort"] ?? x,
		className: s("font-semibold text-muted-foreground whitespace-nowrap select-none align-middle", m[y], g[e], l),
		...h,
		children: b ? /* @__PURE__ */ f("button", {
			type: "button",
			onClick: c,
			className: s("inline-flex items-center gap-1.5 w-full rounded-lg py-0.5 cursor-pointer", "transition-colors duration-150 hover:text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", _[e], o && "text-foreground"),
			children: [/* @__PURE__ */ d("span", { children: u }), /* @__PURE__ */ d(S, {
				className: s("size-3.5 shrink-0 transition-opacity", o ? "text-primary opacity-100" : "opacity-50"),
				"aria-hidden": "true"
			})]
		}) : u
	});
});
C.displayName = "TableHead";
var w = t(function({ align: e = "start", numeric: t = !1, className: r, children: i, ...a }, o) {
	let { size: c } = n(p);
	return /* @__PURE__ */ d("td", {
		ref: o,
		className: s("align-middle text-foreground", h[c], g[e], t && "tabular-nums", r),
		...a,
		children: i
	});
});
w.displayName = "TableCell";
var T = t(function({ className: e, children: t, ...n }, r) {
	return /* @__PURE__ */ d("caption", {
		ref: r,
		className: s("py-3 px-4 text-xs text-muted-foreground text-center", e),
		...n,
		children: t
	});
});
T.displayName = "TableCaption";
function E({ colSpan: e, icon: t, title: n = "No results found", description: r, children: i, className: a }) {
	return /* @__PURE__ */ d(S, {
		hoverable: !1,
		children: /* @__PURE__ */ d(w, {
			colSpan: e,
			className: s("py-12 px-4 text-center", a),
			children: /* @__PURE__ */ f("div", {
				className: "flex flex-col items-center justify-center gap-2.5",
				children: [
					/* @__PURE__ */ d("div", {
						className: "size-11 rounded-full bg-(--aure-inset-background) flex items-center justify-center text-muted-foreground [&>svg]:size-5",
						children: t ?? /* @__PURE__ */ d(o, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ f("div", {
						className: "flex flex-col items-center gap-1 max-w-sm",
						children: [n != null && /* @__PURE__ */ d(l, {
							as: "div",
							variant: "sm",
							weight: "semibold",
							children: n
						}), r != null && /* @__PURE__ */ d(l, {
							as: "div",
							variant: "xs",
							className: "text-muted-foreground",
							children: r
						})]
					}),
					i != null && /* @__PURE__ */ d("div", {
						className: "flex flex-wrap items-center justify-center gap-2 mt-1",
						children: i
					})
				]
			})
		})
	});
}
var D = [
	"w-3/4",
	"w-5/6",
	"w-2/3",
	"w-4/5",
	"w-1/2"
];
function O({ columns: e, rows: t = 5, className: n }) {
	let r = Math.max(1, t), i = Math.max(1, e);
	return /* @__PURE__ */ d(u, { children: Array.from({ length: r }, (e, t) => /* @__PURE__ */ d(S, {
		hoverable: !1,
		className: n,
		children: Array.from({ length: i }, (e, n) => /* @__PURE__ */ d(w, { children: /* @__PURE__ */ d(c, { className: s("h-4 rounded-full", D[(t + n) % D.length]) }) }, `loading-cell-${t}-${n}`))
	}, `loading-row-${t}`)) });
}
export { v as Table, v as default, b as TableBody, T as TableCaption, w as TableCell, E as TableEmpty, x as TableFooter, C as TableHead, y as TableHeader, O as TableLoading, S as TableRow };

//# sourceMappingURL=Table.js.map
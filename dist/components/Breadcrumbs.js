"use client";
import { Children as e, Fragment as t, createContext as n, forwardRef as r, useContext as i, useState as a } from "react";
import { ChevronRight as o, MoreHorizontal as s } from "lucide-react";
import { cn as c } from "../lib/cn.js";
import { useUIContext as l } from "../provider/UIProvider.js";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/Breadcrumbs.tsx
var p = n({
	size: "md",
	variant: "glass"
}), m = {
	sm: "px-2 py-0.5 text-xs gap-1",
	md: "px-2.5 py-1 text-xs md:text-sm gap-1.5",
	lg: "px-3 py-1.5 text-sm md:text-base gap-1.5"
}, h = {
	sm: "[&>svg]:size-3",
	md: "[&>svg]:size-3.5",
	lg: "[&>svg]:size-4"
}, g = {
	sm: "p-0.5 gap-0.5",
	md: "p-1 gap-0.5",
	lg: "p-1 gap-1"
}, _ = /^(https?:\/\/|mailto:|tel:|tg:|chrome:|about:|moz-extension:)/i, v = r(function({ size: n = "md", variant: r = "glass", separator: i, items: o, maxItems: s, itemsBeforeCollapse: l = 1, itemsAfterCollapse: u = 2, listClassName: m, surfaceStyle: h, className: g, children: _, "aria-label": v = "Breadcrumb", ...T }, E) {
	let [D, O] = a(!1), k = () => {
		if (!o || o.length === 0) return null;
		let e = !D && typeof s == "number" && s >= 2 && o.length > s && l + u < o.length, n;
		if (e) {
			let e = Math.max(1, l), t = Math.max(1, u), r = o.slice(0, e).map((e, t) => ({
				kind: "item",
				item: e,
				index: t,
				isLast: !1
			})), i = o.length - t, a = o.slice(i).map((e, t) => ({
				kind: "item",
				item: e,
				index: i + t,
				isLast: i + t === o.length - 1
			}));
			n = [
				...r,
				{ kind: "ellipsis" },
				...a
			];
		} else n = o.map((e, t) => ({
			kind: "item",
			item: e,
			index: t,
			isLast: t === o.length - 1
		}));
		return /* @__PURE__ */ d(y, {
			className: m,
			children: n.map((e, n) => /* @__PURE__ */ f(t, { children: [n > 0 && /* @__PURE__ */ d(C, {}), e.kind === "ellipsis" ? /* @__PURE__ */ d(b, { children: /* @__PURE__ */ d(w, {
				onClick: () => O(!0),
				"aria-label": "Show all breadcrumb items"
			}) }) : /* @__PURE__ */ d(b, { children: e.isLast ? /* @__PURE__ */ d(S, {
				leftIcon: e.item.icon,
				className: e.item.className,
				children: e.item.label
			}) : /* @__PURE__ */ d(x, {
				href: e.item.href,
				leftIcon: e.item.icon,
				onClick: e.item.onClick,
				disabled: e.item.disabled,
				className: e.item.className,
				children: e.item.label
			}) })] }, e.kind === "ellipsis" ? "ellipsis" : `item-${e.index}`))
		});
	};
	return /* @__PURE__ */ d(p.Provider, {
		value: {
			size: n,
			variant: r,
			separator: i,
			surfaceStyle: h
		},
		children: /* @__PURE__ */ d("nav", {
			ref: E,
			"aria-label": v,
			"data-style": h,
			className: c("max-w-full min-w-0", g),
			...T,
			children: e.count(_) > 0 ? _ : k()
		})
	});
});
v.displayName = "Breadcrumbs";
var y = r(function({ surfaceStyle: e, className: t, children: n, ...r }, a) {
	let o = i(p), s = e ?? o.surfaceStyle;
	return /* @__PURE__ */ d("ol", {
		ref: a,
		"data-style": s,
		className: c("inline-flex flex-wrap items-center max-w-full", o.variant === "glass" ? c("rounded-3xl glass-sm bg-(--aure-inset-background)!", g[o.size]) : "gap-1", t),
		...r,
		children: n
	});
});
y.displayName = "BreadcrumbsList";
var b = r(function({ className: e, children: t, ...n }, r) {
	return /* @__PURE__ */ d("li", {
		ref: r,
		className: c("inline-flex items-center gap-1 min-w-0", e),
		...n,
		children: t
	});
});
b.displayName = "BreadcrumbsItem";
var x = r(function(e, t) {
	let { leftIcon: n, rightIcon: r, disabled: a = !1, active: o = !1, surfaceStyle: s, className: h, children: g, ...v } = e, y = i(p), { linkComponent: b } = l(), x = s ?? y.surfaceStyle, S = c("inline-flex items-center rounded-full font-medium min-w-0", "transition-colors duration-150", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", m[y.size], o ? "text-foreground font-semibold bg-(--aure-btn-ghost-hover)" : "text-muted-foreground hover:text-foreground hover:bg-(--aure-btn-ghost-hover)", a && "pointer-events-none opacity-40", h), C = /* @__PURE__ */ f(u, { children: [
		n && /* @__PURE__ */ d("span", {
			className: "inline-flex shrink-0 items-center",
			"aria-hidden": "true",
			children: n
		}),
		/* @__PURE__ */ d("span", {
			className: "truncate",
			children: g
		}),
		r && /* @__PURE__ */ d("span", {
			className: "inline-flex shrink-0 items-center",
			"aria-hidden": "true",
			children: r
		})
	] });
	if ("href" in e && e.href) {
		let { href: e, ...n } = v;
		return _.test(e) || !b ? /* @__PURE__ */ d("a", {
			ref: t,
			href: a ? void 0 : e,
			"data-style": x,
			"aria-disabled": a || void 0,
			"aria-current": o ? "page" : void 0,
			tabIndex: a ? -1 : n.tabIndex,
			...n,
			className: S,
			children: C
		}) : /* @__PURE__ */ d(b, {
			href: e,
			"data-style": x,
			"aria-disabled": a || void 0,
			"aria-current": o ? "page" : void 0,
			tabIndex: a ? -1 : n.tabIndex,
			...n,
			className: S,
			children: C
		});
	}
	let w = v;
	return /* @__PURE__ */ d("button", {
		ref: t,
		type: w.type ?? "button",
		disabled: a,
		"data-style": x,
		"aria-current": o ? "page" : void 0,
		...w,
		className: c(S, "cursor-pointer"),
		children: C
	});
});
x.displayName = "BreadcrumbsLink";
var S = r(function({ leftIcon: e, rightIcon: t, surfaceStyle: n, className: r, children: a, ...o }, s) {
	let l = i(p), u = n ?? l.surfaceStyle;
	return /* @__PURE__ */ f("span", {
		ref: s,
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		"data-style": u,
		className: c("inline-flex items-center rounded-full font-semibold text-foreground min-w-0", m[l.size], r),
		...o,
		children: [
			e && /* @__PURE__ */ d("span", {
				className: "inline-flex shrink-0 items-center",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ d("span", {
				className: "truncate",
				children: a
			}),
			t && /* @__PURE__ */ d("span", {
				className: "inline-flex shrink-0 items-center",
				"aria-hidden": "true",
				children: t
			})
		]
	});
});
S.displayName = "BreadcrumbsPage";
var C = r(function({ className: e, children: t, ...n }, r) {
	let a = i(p);
	return /* @__PURE__ */ d("li", {
		ref: r,
		role: "presentation",
		"aria-hidden": "true",
		className: c("inline-flex items-center justify-center shrink-0 select-none text-muted-foreground/60", h[a.size], e),
		...n,
		children: t ?? a.separator ?? /* @__PURE__ */ d(o, { className: "rtl:rotate-180" })
	});
});
C.displayName = "BreadcrumbsSeparator";
var w = r(function({ label: e = "More pages", className: t, onClick: n, children: r, ...a }, o) {
	let l = i(p);
	return typeof n == "function" ? /* @__PURE__ */ d("button", {
		ref: o,
		type: "button",
		onClick: n,
		"aria-label": a["aria-label"] ?? e,
		className: c("inline-flex items-center justify-center rounded-full text-muted-foreground cursor-pointer", "transition-colors duration-150 hover:text-foreground hover:bg-(--aure-btn-ghost-hover)", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", m[l.size], t),
		...a,
		children: r ?? /* @__PURE__ */ d(s, {
			className: "size-3.5",
			"aria-hidden": "true"
		})
	}) : /* @__PURE__ */ f("span", {
		role: "presentation",
		className: c("inline-flex items-center justify-center rounded-full text-muted-foreground select-none", m[l.size], t),
		children: [r ?? /* @__PURE__ */ d(s, {
			className: "size-3.5",
			"aria-hidden": "true"
		}), /* @__PURE__ */ d("span", {
			className: "sr-only",
			children: e
		})]
	});
});
w.displayName = "BreadcrumbsEllipsis";
export { v as Breadcrumbs, v as default, w as BreadcrumbsEllipsis, b as BreadcrumbsItem, x as BreadcrumbsLink, y as BreadcrumbsList, S as BreadcrumbsPage, C as BreadcrumbsSeparator };

//# sourceMappingURL=Breadcrumbs.js.map
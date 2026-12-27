"use client";
import { forwardRef as e } from "react";
import { Search as t, X as n } from "lucide-react";
import { cn as r } from "../../lib/cn.js";
import { Badge as i } from "../Badge.js";
import { Button as a } from "../Button.js";
import { TextInput as o } from "../TextInput.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/table/TableToolbar.tsx
var l = e(function({ searchValue: e = "", onSearchChange: l, searchPlaceholder: u = "Search...", showSearch: d, selectedCount: f = 0, selectedLabel: p = (e) => `${e} selected`, onClearSelection: m, clearSelectionLabel: h = "Clear", bulkActions: g, leftContent: _, rightContent: v, variant: y = "ghost", surfaceStyle: b, className: x, children: S, ...C }, w) {
	let T = d ?? typeof l == "function", E = f > 0;
	return /* @__PURE__ */ c("div", {
		ref: w,
		"data-style": b,
		className: r("relative w-full", y === "glass" && "rounded-3xl px-4 py-3", x),
		...C,
		children: [y === "glass" && /* @__PURE__ */ s("div", {
			"aria-hidden": "true",
			className: "glass absolute inset-0 rounded-[inherit] pointer-events-none"
		}), /* @__PURE__ */ c("div", {
			className: "relative flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ c("div", {
				className: "flex flex-wrap items-center gap-2.5 flex-1 min-w-0",
				children: [
					T && /* @__PURE__ */ s("div", {
						className: "w-full sm:w-64 max-w-full",
						children: /* @__PURE__ */ c(o, {
							value: e,
							onChange: (e) => l?.(e.target.value),
							placeholder: u,
							surfaceStyle: b,
							"aria-label": u,
							className: "ps-9 pe-9 py-1.5 md:py-2 text-xs md:text-sm",
							children: [/* @__PURE__ */ s(t, {
								"aria-hidden": "true",
								className: "pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
							}), e.length > 0 && l && /* @__PURE__ */ s(a, {
								type: "button",
								variant: "ghost",
								size: "icon-xs",
								surfaceStyle: b,
								"aria-label": "Clear search",
								onClick: () => l(""),
								className: "absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ s(n, { className: "size-3.5" })
							})]
						})
					}),
					E && /* @__PURE__ */ c("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ s(i, {
								variant: "default",
								size: "md",
								surfaceStyle: b,
								children: p(f)
							}),
							g,
							m && /* @__PURE__ */ s(a, {
								type: "button",
								variant: "ghost",
								size: "xs",
								surfaceStyle: b,
								onClick: m,
								children: h
							})
						]
					}),
					_
				]
			}), (v || S) && /* @__PURE__ */ c("div", {
				className: "flex flex-wrap items-center gap-2 shrink-0",
				children: [v, S]
			})]
		})]
	});
});
l.displayName = "TableToolbar";
export { l as TableToolbar, l as default };

//# sourceMappingURL=TableToolbar.js.map
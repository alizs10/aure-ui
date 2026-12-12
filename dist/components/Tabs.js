"use client";
import { createContext as e, useContext as t } from "react";
import { Tabs as n } from "@base-ui/react/tabs";
import { cn as r } from "../lib/cn.js";
import { Button as i } from "./Button.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/Tabs.tsx
var c = e({
	size: "md",
	orientation: "horizontal"
}), l = e({ fullWidth: !1 });
function u({ value: e, defaultValue: t, onValueChange: i, orientation: a = "horizontal", size: s = "md", className: l, children: u }) {
	return /* @__PURE__ */ o(c.Provider, {
		value: {
			size: s,
			orientation: a
		},
		children: /* @__PURE__ */ o(n.Root, {
			value: e,
			defaultValue: t,
			onValueChange: (e) => i?.(e),
			orientation: a,
			className: r("flex w-full", a === "vertical" ? "flex-row gap-4" : "flex-col gap-3", l),
			children: u
		})
	});
}
function d({ activateOnFocus: e = !1, loopFocus: i = !0, fullWidth: u = !1, leftAction: d, rightAction: f, indicatorClassName: p, className: m, children: h, ...g }) {
	let { orientation: _ } = t(c), v = _ === "vertical", y = r("shrink-0 bg-border/60", v ? "h-px w-full my-0.5" : "w-px h-4 mx-0.5");
	return /* @__PURE__ */ o(l.Provider, {
		value: { fullWidth: u },
		children: /* @__PURE__ */ s("div", {
			className: r("p-1 glass-sm bg-(--aure-inset-background)! flex gap-1", v ? "flex-col items-stretch rounded-3xl" : "items-center rounded-full", u ? "w-full" : "w-fit max-w-full", m),
			children: [
				d && /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("div", {
					className: "shrink-0 flex items-center",
					children: d
				}), /* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					className: y
				})] }),
				/* @__PURE__ */ s(n.List, {
					...g,
					activateOnFocus: e,
					loopFocus: i,
					className: r("relative z-0 gap-1 min-w-0", v ? "flex flex-col items-stretch rounded-2xl" : "flex items-center overflow-x-auto scrollbar-hide rounded-full", u && "flex-1"),
					children: [h, /* @__PURE__ */ o(n.Indicator, { className: r("absolute z-0 pointer-events-none transition-[left,top,width,height] duration-200 ease-out", "left-(--active-tab-left) top-(--active-tab-top) w-(--active-tab-width) h-(--active-tab-height)", "glass-sm bg-(--aure-btn-primary-active)!", v ? "rounded-2xl" : "rounded-full", p) })]
				}),
				f && /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					className: y
				}), /* @__PURE__ */ o("div", {
					className: "shrink-0 flex items-center",
					children: f
				})] })
			]
		})
	});
}
var f = {
	sm: "xs",
	md: "sm",
	lg: "md"
}, p = {
	sm: "icon-xs",
	md: "icon-sm",
	lg: "icon"
};
function m({ value: e, disabled: a, iconOnly: s = !1, leftIcon: u, rightIcon: d, className: m, children: h, ...g }) {
	let { size: _, orientation: v } = t(c), { fullWidth: y } = t(l), b = v === "vertical";
	return /* @__PURE__ */ o(n.Tab, {
		value: e,
		disabled: a,
		render: /* @__PURE__ */ o(i, {
			...g,
			variant: "ghost",
			size: s ? p[_] : f[_],
			disabled: a,
			leftIcon: u,
			rightIcon: d,
			className: r("relative z-1 shrink-0 active:scale-100!", "text-muted-foreground hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent", "disabled:opacity-40 data-disabled:opacity-40 disabled:text-foreground/30 data-disabled:text-foreground/30 disabled:hover:bg-transparent data-disabled:hover:bg-transparent", b ? r("rounded-2xl!", !s && "justify-start w-full") : "rounded-full", y && !s && "flex-1", m)
		}),
		children: h
	});
}
function h({ value: e, keepMounted: t, className: i, children: a }) {
	return /* @__PURE__ */ o(n.Panel, {
		value: e,
		keepMounted: t,
		className: r("flex-1 min-w-0 rounded-2xl", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", "data-starting-style:opacity-0 transition-opacity duration-150", i),
		children: a
	});
}
export { u as Tabs, u as default, d as TabsList, h as TabsPanel, m as TabsTab };

//# sourceMappingURL=Tabs.js.map
"use client";
import { Children as e, createContext as t, useContext as n } from "react";
import { Tabs as r } from "@base-ui/react/tabs";
import { cn as i } from "../lib/cn.js";
import { Button as a } from "./Button.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/Tabs.tsx
var l = t({
	size: "md",
	orientation: "horizontal"
}), u = t({ fullWidth: !1 });
function d({ value: e, defaultValue: t, onValueChange: n, orientation: a = "horizontal", size: o = "md", className: c, children: u }) {
	return /* @__PURE__ */ s(l.Provider, {
		value: {
			size: o,
			orientation: a
		},
		children: /* @__PURE__ */ s(r.Root, {
			value: e,
			defaultValue: t,
			onValueChange: (e) => n?.(e),
			orientation: a,
			className: i("flex w-full", a === "vertical" ? "flex-row gap-4" : "flex-col gap-3", c),
			children: u
		})
	});
}
function f({ activateOnFocus: t = !1, loopFocus: a = !0, fullWidth: d = !1, leftAction: f, rightAction: p, indicatorClassName: m, className: h, children: g, ..._ }) {
	let { orientation: v } = n(l), y = v === "vertical", b = e.toArray(g).length > 0, x = i("shrink-0 bg-border/60", y ? "h-px w-full my-0.5" : "w-px h-4 mx-0.5");
	return /* @__PURE__ */ s(u.Provider, {
		value: { fullWidth: d },
		children: /* @__PURE__ */ c("div", {
			className: i("p-1 glass-sm bg-(--aure-inset-background)! flex gap-1", y ? "flex-col items-stretch rounded-3xl" : "items-center rounded-full", d ? "w-full" : "w-fit max-w-full", h),
			children: [
				f && /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
					className: "shrink-0 flex items-center",
					children: f
				}), b && /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					className: x
				})] }),
				b && /* @__PURE__ */ c(r.List, {
					..._,
					activateOnFocus: t,
					loopFocus: a,
					className: i("relative z-0 gap-1 min-w-0", y ? "flex flex-col items-stretch rounded-2xl" : "flex items-center overflow-x-auto scrollbar-hide rounded-full", d && "flex-1"),
					children: [g, /* @__PURE__ */ s(r.Indicator, { className: i("absolute z-0 pointer-events-none transition-[left,top,width,height] duration-200 ease-out", "left-(--active-tab-left) top-(--active-tab-top) w-(--active-tab-width) h-(--active-tab-height)", "glass-sm bg-(--aure-btn-primary-active)!", y ? "rounded-2xl" : "rounded-full", m) })]
				}),
				p && /* @__PURE__ */ c(o, { children: [(b || !!f) && /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					className: x
				}), /* @__PURE__ */ s("div", {
					className: "shrink-0 flex items-center",
					children: p
				})] })
			]
		})
	});
}
var p = {
	sm: "xs",
	md: "sm",
	lg: "md"
}, m = {
	sm: "icon-xs",
	md: "icon-sm",
	lg: "icon"
};
function h({ value: e, disabled: t, iconOnly: o = !1, leftIcon: c, rightIcon: d, className: f, children: h, ...g }) {
	let { size: _, orientation: v } = n(l), { fullWidth: y } = n(u), b = v === "vertical";
	return /* @__PURE__ */ s(r.Tab, {
		value: e,
		disabled: t,
		render: /* @__PURE__ */ s(a, {
			...g,
			variant: "ghost",
			size: o ? m[_] : p[_],
			disabled: t,
			leftIcon: c,
			rightIcon: d,
			className: i("relative z-1 shrink-0 active:scale-100!", "text-muted-foreground hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent", "disabled:opacity-40 data-disabled:opacity-40 disabled:text-foreground/30 data-disabled:text-foreground/30 disabled:hover:bg-transparent data-disabled:hover:bg-transparent", b ? i("rounded-2xl!", !o && "justify-start w-full") : "rounded-full", y && !o && "flex-1", f)
		}),
		children: h
	});
}
function g({ value: e, keepMounted: t, className: n, children: a }) {
	return /* @__PURE__ */ s(r.Panel, {
		value: e,
		keepMounted: t,
		className: i("flex-1 min-w-0 rounded-2xl", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", "data-starting-style:opacity-0 transition-opacity duration-150", n),
		children: a
	});
}
export { d as Tabs, d as default, f as TabsList, g as TabsPanel, h as TabsTab };

//# sourceMappingURL=Tabs.js.map
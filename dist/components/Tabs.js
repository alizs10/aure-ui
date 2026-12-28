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
function d({ value: e, defaultValue: t, onValueChange: n, orientation: a = "horizontal", size: o = "md", surfaceStyle: c, className: u, children: d }) {
	return /* @__PURE__ */ s(l.Provider, {
		value: {
			size: o,
			orientation: a
		},
		children: /* @__PURE__ */ s(r.Root, {
			"data-style": c,
			value: e,
			defaultValue: t,
			onValueChange: (e) => n?.(e),
			orientation: a,
			className: i("flex w-full", a === "vertical" ? "flex-row gap-4" : "flex-col gap-3", u),
			children: d
		})
	});
}
function f({ activateOnFocus: t = !1, loopFocus: a = !0, fullWidth: d = !1, leftAction: f, rightAction: p, indicatorClassName: m, renderBeforeHydration: h = !0, surfaceStyle: g, className: _, children: v, ...y }) {
	let { orientation: b } = n(l), x = b === "vertical", S = e.toArray(v).length > 0, C = i("shrink-0 bg-border/60", x ? "h-px w-full my-0.5" : "w-px h-4 mx-0.5");
	return /* @__PURE__ */ s(u.Provider, {
		value: { fullWidth: d },
		children: /* @__PURE__ */ c("div", {
			"data-style": g,
			className: i("p-1 glass-sm bg-(--aure-inset-background)! flex gap-1", x ? "flex-col items-stretch rounded-3xl" : "items-center rounded-full", d ? "w-full" : "w-fit max-w-full", _),
			children: [
				f && /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", {
					className: "shrink-0 flex items-center",
					children: f
				}), S && /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					className: C
				})] }),
				S && /* @__PURE__ */ c(r.List, {
					...y,
					activateOnFocus: t,
					loopFocus: a,
					className: i("relative z-0 gap-1 min-w-0", x ? "flex flex-col items-stretch rounded-2xl" : "flex items-center overflow-x-auto scrollbar-hide rounded-full", d && "flex-1"),
					children: [v, /* @__PURE__ */ s(r.Indicator, {
						renderBeforeHydration: h,
						className: i("absolute z-0 pointer-events-none", "data-[activation-direction=left]:transition-[left,top,width,height]", "data-[activation-direction=right]:transition-[left,top,width,height]", "data-[activation-direction=up]:transition-[left,top,width,height]", "data-[activation-direction=down]:transition-[left,top,width,height]", "duration-200 ease-out", "left-(--active-tab-left) top-(--active-tab-top) w-(--active-tab-width) h-(--active-tab-height)", "glass-sm bg-(--aure-btn-primary-active)!", x ? "rounded-2xl" : "rounded-full", m)
					})]
				}),
				p && /* @__PURE__ */ c(o, { children: [(S || !!f) && /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					className: C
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
function h({ value: e, disabled: t, iconOnly: o = !1, leftIcon: c, rightIcon: d, surfaceStyle: f, className: h, children: g, ..._ }) {
	let { size: v, orientation: y } = n(l), { fullWidth: b } = n(u), x = y === "vertical";
	return /* @__PURE__ */ s(r.Tab, {
		value: e,
		disabled: t,
		render: /* @__PURE__ */ s(a, {
			..._,
			variant: "ghost",
			size: o ? m[v] : p[v],
			disabled: t,
			surfaceStyle: f,
			leftIcon: c,
			rightIcon: d,
			className: i("relative z-1 shrink-0 active:scale-100!", "text-muted-foreground hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent", "disabled:opacity-40 data-disabled:opacity-40 disabled:text-foreground/30 data-disabled:text-foreground/30 disabled:hover:bg-transparent data-disabled:hover:bg-transparent", x ? i("rounded-2xl!", !o && "justify-start w-full") : "rounded-full", b && !o && "flex-1", h)
		}),
		children: g
	});
}
function g({ value: e, keepMounted: t, surfaceStyle: n, className: a, children: o }) {
	return /* @__PURE__ */ s(r.Panel, {
		"data-style": n,
		value: e,
		keepMounted: t,
		className: i("flex-1 min-w-0 rounded-2xl", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", "data-starting-style:opacity-0 transition-opacity duration-150", a),
		children: o
	});
}
export { d as Tabs, d as default, f as TabsList, g as TabsPanel, h as TabsTab };

//# sourceMappingURL=Tabs.js.map
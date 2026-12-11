"use client";
import { createContext as e, useContext as t } from "react";
import { Tabs as n } from "@base-ui/react/tabs";
import { cn as r } from "../lib/cn.js";
import { Button as i } from "./Button.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/Tabs.tsx
var s = e({
	size: "md",
	orientation: "horizontal"
}), c = e({ fullWidth: !1 });
function l({ value: e, defaultValue: t, onValueChange: i, orientation: o = "horizontal", size: c = "md", className: l, children: u }) {
	return /* @__PURE__ */ a(s.Provider, {
		value: {
			size: c,
			orientation: o
		},
		children: /* @__PURE__ */ a(n.Root, {
			value: e,
			defaultValue: t,
			onValueChange: (e) => i?.(e),
			orientation: o,
			className: r("flex w-full", o === "vertical" ? "flex-row gap-4" : "flex-col gap-3", l),
			children: u
		})
	});
}
function u({ activateOnFocus: e = !1, loopFocus: i = !0, fullWidth: l = !1, leftAction: u, rightAction: d, indicatorClassName: f, className: p, children: m, ...h }) {
	let { orientation: g } = t(s), _ = g === "vertical";
	return /* @__PURE__ */ a(c.Provider, {
		value: { fullWidth: l },
		children: /* @__PURE__ */ o("div", {
			className: r("p-1 glass-sm bg-(--aure-inset-background)! flex gap-1", _ ? "flex-col items-stretch rounded-3xl" : "items-center rounded-full", l ? "w-full" : "w-fit max-w-full", p),
			children: [
				u && /* @__PURE__ */ a("div", {
					className: "shrink-0 flex items-center",
					children: u
				}),
				/* @__PURE__ */ o(n.List, {
					...h,
					activateOnFocus: e,
					loopFocus: i,
					className: r("relative z-0 gap-1 min-w-0", _ ? "flex flex-col items-stretch rounded-2xl" : "flex items-center overflow-x-auto scrollbar-hide rounded-full", l && "flex-1"),
					children: [m, /* @__PURE__ */ a(n.Indicator, { className: r("absolute z-0 pointer-events-none transition-[left,top,width,height] duration-200 ease-out", "left-(--active-tab-left) top-(--active-tab-top) w-(--active-tab-width) h-(--active-tab-height)", "glass-sm bg-(--aure-btn-primary-active)!", _ ? "rounded-2xl" : "rounded-full", f) })]
				}),
				d && /* @__PURE__ */ a("div", {
					className: "shrink-0 flex items-center",
					children: d
				})
			]
		})
	});
}
var d = {
	sm: "xs",
	md: "sm",
	lg: "md"
}, f = {
	sm: "icon-xs",
	md: "icon-sm",
	lg: "icon"
};
function p({ value: e, disabled: o, iconOnly: l = !1, leftIcon: u, rightIcon: p, className: m, children: h, ...g }) {
	let { size: _, orientation: v } = t(s), { fullWidth: y } = t(c), b = v === "vertical";
	return /* @__PURE__ */ a(n.Tab, {
		value: e,
		disabled: o,
		render: /* @__PURE__ */ a(i, {
			...g,
			variant: "ghost",
			size: l ? f[_] : d[_],
			disabled: o,
			leftIcon: u,
			rightIcon: p,
			className: r("relative z-1 shrink-0 active:scale-100!", "text-muted-foreground hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent", "disabled:opacity-40 data-disabled:opacity-40 disabled:text-foreground/30 data-disabled:text-foreground/30 disabled:hover:bg-transparent data-disabled:hover:bg-transparent", b ? r("rounded-2xl!", !l && "justify-start w-full") : "rounded-full", y && !l && "flex-1", m)
		}),
		children: h
	});
}
function m({ value: e, keepMounted: t, className: i, children: o }) {
	return /* @__PURE__ */ a(n.Panel, {
		value: e,
		keepMounted: t,
		className: r("flex-1 min-w-0 rounded-2xl", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", "data-starting-style:opacity-0 transition-opacity duration-150", i),
		children: o
	});
}
export { l as Tabs, l as default, u as TabsList, m as TabsPanel, p as TabsTab };

//# sourceMappingURL=Tabs.js.map
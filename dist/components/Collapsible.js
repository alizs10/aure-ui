"use client";
import { Collapsible as e } from "@base-ui/react/collapsible";
import { ChevronDownIcon as t } from "lucide-react";
import { cn as n } from "../lib/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Collapsible.tsx
function a({ open: t, defaultOpen: i, onOpenChange: a, disabled: o = !1, surfaceStyle: s, className: c, children: l }) {
	return /* @__PURE__ */ r(e.Root, {
		"data-style": s,
		open: t,
		defaultOpen: i,
		onOpenChange: (e) => a?.(e),
		disabled: o,
		className: n("w-full", c),
		children: l
	});
}
function o({ children: a, hideIcon: o = !1, icon: s, className: c }) {
	return /* @__PURE__ */ i(e.Trigger, {
		className: n("group w-full flex-center-between gap-2 text-start cursor-pointer", "disabled:opacity-50 disabled:cursor-not-allowed", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl", c),
		children: [/* @__PURE__ */ r("div", {
			className: "min-w-0 flex-1",
			children: a
		}), !o && (s ?? /* @__PURE__ */ r(t, { className: "size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180" }))]
	});
}
function s({ children: t, keepMounted: i, hiddenUntilFound: a, className: o }) {
	return /* @__PURE__ */ r(e.Panel, {
		keepMounted: i,
		hiddenUntilFound: a,
		className: n("h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out", "data-starting-style:h-0 data-starting-style:opacity-0", "data-ending-style:h-0 data-ending-style:opacity-0", o),
		children: t
	});
}
export { a as Collapsible, a as default, s as CollapsiblePanel, o as CollapsibleTrigger };

//# sourceMappingURL=Collapsible.js.map
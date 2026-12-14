"use client";
import { Accordion as e } from "@base-ui/react/accordion";
import { ChevronDownIcon as t } from "lucide-react";
import { cn as n } from "../lib/cn.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/Accordion.tsx
function a({ value: t, defaultValue: i, onValueChange: a, multiple: o = !1, disabled: s = !1, keepMounted: c, hiddenUntilFound: l, surfaceStyle: u, className: d, children: f }) {
	return /* @__PURE__ */ r(e.Root, {
		"data-style": u,
		value: t,
		defaultValue: i,
		onValueChange: (e) => a?.(e),
		multiple: o,
		disabled: s,
		keepMounted: c,
		hiddenUntilFound: l,
		className: n("flex flex-col gap-2 w-full", d),
		children: f
	});
}
function o({ value: t, disabled: i, surfaceStyle: a, className: o, children: s }) {
	return /* @__PURE__ */ r(e.Item, {
		"data-style": a,
		value: t,
		disabled: i,
		className: n("rounded-3xl glass overflow-hidden", o),
		children: s
	});
}
function s({ children: a, hideIcon: o = !1, icon: s, className: c }) {
	return /* @__PURE__ */ r(e.Header, {
		className: "m-0",
		children: /* @__PURE__ */ i(e.Trigger, {
			className: n("group w-full flex-center-between gap-2 px-4 py-3 text-start cursor-pointer", "transition-colors hover:bg-(--aure-btn-ghost-hover)", "disabled:opacity-50 disabled:cursor-not-allowed", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", c),
			children: [/* @__PURE__ */ r("div", {
				className: "min-w-0 flex-1",
				children: a
			}), !o && (s ?? /* @__PURE__ */ r(t, { className: "size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180" }))]
		})
	});
}
function c({ children: t, keepMounted: i, hiddenUntilFound: a, className: o }) {
	return /* @__PURE__ */ r(e.Panel, {
		keepMounted: i,
		hiddenUntilFound: a,
		className: n("h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out", "data-starting-style:h-0 data-starting-style:opacity-0", "data-ending-style:h-0 data-ending-style:opacity-0", o),
		children: /* @__PURE__ */ r("div", {
			className: "px-4 pb-3 pt-1",
			children: t
		})
	});
}
export { a as Accordion, a as default, o as AccordionItem, c as AccordionPanel, s as AccordionTrigger };

//# sourceMappingURL=Accordion.js.map
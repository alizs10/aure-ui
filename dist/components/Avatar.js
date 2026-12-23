"use client";
import { Children as e, createContext as t, forwardRef as n, isValidElement as r, useContext as i, useMemo as a } from "react";
import { Avatar as o } from "@base-ui/react/avatar";
import { User as s } from "lucide-react";
import { cn as c } from "../lib/cn.js";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/Avatar.tsx
var d = t({}), f = {
	xs: "size-6 text-[10px]",
	sm: "size-8 text-xs",
	md: "size-10 text-sm",
	lg: "size-12 text-base",
	xl: "size-16 text-lg"
}, p = {
	xs: {
		horizontal: "-ms-1.5",
		vertical: "-mt-1.5"
	},
	sm: {
		horizontal: "-ms-2",
		vertical: "-mt-2"
	},
	md: {
		horizontal: "-ms-2.5",
		vertical: "-mt-2.5"
	},
	lg: {
		horizontal: "-ms-3",
		vertical: "-mt-3"
	},
	xl: {
		horizontal: "-ms-4",
		vertical: "-mt-4"
	}
};
function m(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "" : t.slice(0, 2).map((e) => Array.from(e)[0] ?? "").join("").toUpperCase();
}
var h = n(({ src: e, alt: t = "", fallback: n, size: r, className: p, fallbackClassName: h, imageClassName: g, imageProps: _, surfaceStyle: v, ...y }, b) => {
	let x = i(d), S = r ?? x.size ?? "md", C = v ?? x.surfaceStyle, w = typeof e == "string" && e.trim().length > 0 ? e : void 0, T = a(() => n ?? (m(t) || /* @__PURE__ */ l(s, {
		className: "size-1/2 opacity-60",
		"aria-hidden": "true"
	})), [n, t]);
	return /* @__PURE__ */ u(o.Root, {
		ref: b,
		"data-style": C,
		className: c("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full align-middle", "glass-sm text-foreground font-medium select-none", f[S], p),
		...y,
		children: [w && /* @__PURE__ */ l(o.Image, {
			src: w,
			alt: t,
			..._,
			className: c("size-full object-cover p-0.5 rounded-full", _?.className, g)
		}), /* @__PURE__ */ l(o.Fallback, {
			className: c("flex size-full items-center justify-center leading-none", h),
			children: T
		})]
	});
});
h.displayName = "Avatar";
var g = n(({ children: t, max: n = 3, size: i = "md", direction: o = "horizontal", surfaceStyle: s, overflowClassName: f, className: m, ...g }, _) => {
	let v = e.toArray(t), y = Math.max(0, n), b = v.slice(0, y), x = Math.max(0, v.length - y), S = o === "horizontal", C = p[i], w = a(() => ({
		size: i,
		surfaceStyle: s
	}), [i, s]);
	return /* @__PURE__ */ l(d.Provider, {
		value: w,
		children: /* @__PURE__ */ u("div", {
			ref: _,
			"data-style": s,
			className: c("inline-flex items-center", S ? "flex-row" : "flex-col", m),
			...g,
			children: [b.length > 0 && /* @__PURE__ */ l("div", {
				className: c("flex items-center", S ? "flex-row" : "flex-col"),
				children: b.map((e, t) => /* @__PURE__ */ l("div", {
					className: c("relative shrink-0", t > 0 && (S ? C.horizontal : C.vertical)),
					children: e
				}, r(e) && e.key != null ? e.key : t))
			}), x > 0 && /* @__PURE__ */ l(h, {
				size: i,
				surfaceStyle: s,
				fallback: `+${x}`,
				fallbackClassName: "text-muted-foreground",
				className: c(b.length > 0 && (S ? "ms-2" : "mt-2"), f)
			})]
		})
	});
});
g.displayName = "AvatarGroup";
export { h as Avatar, h as default, g as AvatarGroup };

//# sourceMappingURL=Avatar.js.map
import { cn as e } from "../lib/cn.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/Skeleton.tsx
function n({ className: n, duration: r = 1.5, surfaceStyle: i, style: a, ...o }) {
	return /* @__PURE__ */ t("div", {
		"aria-hidden": "true",
		"data-style": i,
		className: e("relative overflow-hidden rounded-3xl glass bg-(--aure-inset-background)!", n),
		style: {
			...a,
			"--skeleton-duration": `${r}s`
		},
		...o,
		children: /* @__PURE__ */ t("div", { className: "absolute inset-px rounded-[inherit] -translate-x-full animate-[skeleton-shimmer_var(--skeleton-duration)_ease-in-out_infinite] bg-linear-to-r from-transparent via-(--aure-skeleton-shimmer) to-transparent" })
	});
}
export { n as Skeleton, n as default };

//# sourceMappingURL=Skeleton.js.map
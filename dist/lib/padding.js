import { cn as e } from "./cn.js";
// src/lib/padding.ts
var t = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p(?:x)?-/, n = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[ls]-/, r = /(?:^|\s)(?:[a-z0-9-]+:)*!?-?p[re]-/;
function i(i, a) {
	if (!i) return;
	let o = t.test(i), s = o || n.test(i), c = o || r.test(i);
	if (s || c) return e(s && `${a}--custom-padding-start`, c && `${a}--custom-padding-end`);
}
export { i as getCustomPaddingClasses };

//# sourceMappingURL=padding.js.map
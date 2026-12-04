"use client";
import { createElement as e, useSyncExternalStore as t } from "react";
import { AlertTriangle as n, CheckCircle2 as r, Info as i, Loader2 as a, XCircle as o } from "lucide-react";
// src/toast/toastStore.ts
var s = 2500, c = 0, l = () => `t-${Date.now()}-${++c}`, u = [], d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
function p() {
	for (let e of d) e();
}
function m(e) {
	u = typeof e == "function" ? e(u) : e, p();
}
function h(e) {
	let t = f.get(e);
	t !== void 0 && (clearTimeout(t), f.delete(e));
}
function g(e, t) {
	if (h(e), t === 1e400) return;
	let n = setTimeout(() => {
		f.delete(e);
		let t = u.find((t) => t.id === e);
		t && t.status !== "exiting" && v(e);
	}, t);
	f.set(e, n);
}
function _(e, t, n) {
	let r = n?.id ?? l(), i = n?.duration ?? s, a = u.findIndex((e) => e.id === r);
	if (a !== -1) {
		let o = [...u];
		return o[a] = {
			...o[a],
			message: e,
			icon: t,
			status: "front",
			action: n?.action,
			duration: i
		}, m(o), g(r, i), r;
	}
	let o = {
		id: r,
		icon: t,
		message: e,
		status: "entering",
		action: n?.action,
		duration: i
	}, c = u.filter((e) => e.status !== "exiting"), d = [...u], f = c.find((e) => e.status === "front" || e.status === "entering" || e.status === "pulling-front");
	f && (d = d.map((e) => e.id === f.id ? {
		...e,
		status: "pushing-back"
	} : e), setTimeout(() => {
		m((e) => e.map((e) => e.id === f.id && e.status === "pushing-back" ? {
			...e,
			status: "back"
		} : e));
	}, 500));
	let p = c.filter((e) => e.status === "back" || e.status === "pushing-back");
	if (p.length >= 1 && f) {
		let e = p[0];
		h(e.id), d = d.map((t) => t.id === e.id ? {
			...t,
			status: "exiting"
		} : t), setTimeout(() => {
			m((t) => t.filter((t) => t.id !== e.id));
		}, 400);
	}
	return m([...d, o]), setTimeout(() => {
		m((e) => e.map((e) => e.id === r && e.status === "entering" ? {
			...e,
			status: "front"
		} : e));
	}, 400), g(r, i), r;
}
function v(e) {
	let t = u.find((t) => t.id === e);
	if (t && t.status !== "exiting") {
		if (h(e), m((t) => t.map((t) => t.id === e ? {
			...t,
			status: "exiting"
		} : t)), t.status === "front" || t.status === "entering") {
			let e = u.find((e) => e.status === "back");
			e && (m((t) => t.map((t) => t.id === e.id ? {
				...t,
				status: "pulling-front"
			} : t)), setTimeout(() => {
				m((t) => t.map((t) => t.id === e.id && t.status === "pulling-front" ? {
					...t,
					status: "front"
				} : t));
			}, 400));
		}
		setTimeout(() => {
			m((t) => t.filter((t) => t.id !== e));
		}, 400);
	}
}
var y = [];
function b(e) {
	return d.add(e), () => {
		d.delete(e);
	};
}
function x() {
	return u;
}
function S() {
	return y;
}
function C() {
	return t(b, x, S);
}
var w = Object.assign((e, t, n) => _(e, t, n), {
	success: (t, n) => _(t, e(r, { className: "w-5 h-5 text-success" }), n),
	error: (t, n) => _(t, e(o, { className: "w-5 h-5 text-destructive" }), n),
	info: (t, n) => _(t, e(i, { className: "w-5 h-5 text-primary" }), n),
	warning: (t, r) => _(t, e(n, { className: "w-5 h-5 text-warning" }), r),
	loading: (t, n) => _(t, e(a, { className: "w-5 h-5 text-primary animate-spin" }), {
		duration: 1e400,
		...n
	}),
	dismiss: (e) => {
		if (e) v(e);
		else for (let e of u) v(e.id);
	},
	promise: async (t, n, i) => {
		let s = i?.id ?? `promise-${Date.now()}`;
		_(n.loading, e(a, { className: "w-5 h-5 text-primary animate-spin" }), {
			...i,
			duration: 1e400,
			id: s
		});
		try {
			let a = await t;
			return v(s), _(typeof n.success == "function" ? n.success(a) : n.success, e(r, { className: "w-5 h-5 text-success" }), i), a;
		} catch (t) {
			throw v(s), _(typeof n.error == "function" ? n.error(t) : n.error, e(o, { className: "w-5 h-5 text-destructive" }), i), t;
		}
	}
});
export { _ as addToast, v as exitToast, w as toast, C as useToasts };

//# sourceMappingURL=toastStore.js.map
"use client";
import { useEffect as e, useMemo as t, useRef as n, useState as r } from "react";
import { AlertCircleIcon as i, ExternalLinkIcon as a, FileIcon as o, FileTextIcon as ee, Loader2Icon as s, Maximize2Icon as te, PlayIcon as ne, PlusIcon as re, RefreshCwIcon as c, Trash2Icon as l, UploadCloudIcon as u, XIcon as ie } from "lucide-react";
import { cn as d } from "../lib/cn.js";
import { Badge as f } from "./Badge.js";
import { Button as p } from "./Button.js";
import { ModalHeader as ae } from "./modal/ModalHeader.js";
import { ModalWrapper as oe } from "./modal/ModalWrapper.js";
import { Typography as m } from "./Typography.js";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
// src/components/FileUpload.tsx
var _ = /* @__PURE__ */ new Set([
	"jpg",
	"jpeg",
	"png",
	"gif",
	"webp",
	"svg",
	"avif",
	"bmp",
	"ico",
	"heic",
	"heif"
]), v = /* @__PURE__ */ new Set([
	"mp4",
	"webm",
	"mov",
	"ogg",
	"ogv",
	"m4v",
	"avi",
	"mkv"
]);
function y(e) {
	if (!Number.isFinite(e) || e <= 0) return "0 B";
	let t = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1), r = e / 1024 ** n;
	return `${n === 0 ? String(Math.round(r)) : Number(r.toFixed(1)).toString()} ${t[n]}`;
}
function b(e) {
	return /^data:([^;,]+)/i.exec(e)?.[1]?.toLowerCase();
}
function x(e) {
	if (!e) return "Uploaded file";
	if (e.startsWith("data:")) {
		let t = b(e);
		return t === "application/pdf" ? "Document.pdf" : t?.startsWith("image/") ? `Image.${t.split("/")[1]?.split("+")[0] ?? "image"}` : t?.startsWith("video/") ? `Video.${t.split("/")[1] ?? "video"}` : "Uploaded file";
	}
	let t = (e.split(/[?#]/)[0] ?? "").split("/").filter(Boolean).pop();
	if (!t) return "Uploaded file";
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}
function S(e, t, n) {
	let r = e || (t && !t.startsWith("data:") ? t.split(/[?#]/)[0] : "");
	if (r) {
		let e = r.split("/").pop() ?? r, t = e.lastIndexOf(".");
		if (t > 0 && t < e.length - 1) return e.slice(t + 1).toUpperCase();
	}
	let i = (n || (t ? b(t) : void 0))?.toLowerCase();
	if (!i) return;
	if (i === "image/svg+xml") return "SVG";
	if (i === "application/pdf") return "PDF";
	let a = i.split("/")[1];
	if (a && a !== "*") return a.split("+")[0].toUpperCase();
}
function C(e) {
	return e ? e.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean) : [];
}
function w(e) {
	let t = C(e);
	if (t.length === 0) return;
	let n = !1, r = !1, i = !1, a = !1;
	for (let e of t) e.startsWith("image/") || e.startsWith(".") && _.has(e.slice(1)) ? n = !0 : e.startsWith("video/") || e.startsWith(".") && v.has(e.slice(1)) ? r = !0 : e === "application/pdf" || e === ".pdf" ? i = !0 : a = !0;
	if (n && !r && !i && !a) return "image";
	if (r && !n && !i && !a) return "video";
	if (i && !n && !r && !a) return "pdf";
}
function T({ explicitType: e, mimeType: t, name: n, src: r, accept: i }) {
	if (e) return e;
	let a = (t || (r ? b(r) : void 0))?.toLowerCase();
	if (a) {
		if (a.startsWith("image/")) return "image";
		if (a.startsWith("video/")) return "video";
		if (a === "application/pdf") return "pdf";
	}
	let o = S(n, r)?.toLowerCase();
	return o ? _.has(o) ? "image" : v.has(o) ? "video" : o === "pdf" ? "pdf" : "file" : w(i) ?? "file";
}
function E(e, t) {
	let n = C(t);
	if (n.length === 0) return !0;
	let r = e.type.toLowerCase(), i = e.name.toLowerCase(), a = S(e.name)?.toLowerCase();
	return n.some((e) => {
		if (e === "*/*") return !0;
		if (e.endsWith("/*")) {
			let t = e.slice(0, -1);
			return r ? r.startsWith(t) : t === "image/" && a ? _.has(a) : t === "video/" && a ? v.has(a) : !1;
		}
		return e.startsWith(".") ? i.endsWith(e) : !!(r && r === e || e === "image/svg+xml" && i.endsWith(".svg") || e === "application/pdf" && i.endsWith(".pdf"));
	});
}
function se(e) {
	let t = C(e);
	if (t.length === 0) return [];
	let n = [], r = /* @__PURE__ */ new Set(), i = (e) => {
		r.has(e) || (r.add(e), n.push(e));
	};
	for (let e of t) if (e === "*/*") i("Any file");
	else if (e === "image/*") i("Images");
	else if (e === "video/*") i("Videos");
	else if (e === "audio/*") i("Audio");
	else if (e === "image/svg+xml" || e === ".svg") i("SVG");
	else if (e === "application/pdf" || e === ".pdf") i("PDF");
	else if (e.startsWith(".")) i(e.slice(1).toUpperCase());
	else if (e.includes("/")) {
		let t = e.split("/")[1]?.split("+")[0];
		t && i(t.toUpperCase());
	} else i(e.toUpperCase());
	return n;
}
function ce(e, t, n) {
	let r = [], i = [];
	for (let a of e) E(a, t) ? typeof n == "number" && n >= 0 && a.size > n ? i.push(`"${a.name}" (${y(a.size)}) exceeds the ${y(n)} limit.`) : r.push(a) : i.push(`"${a.name}" is not an accepted file type.`);
	return {
		valid: r,
		error: i.length > 0 ? i[0] : null
	};
}
function D({ files: _, onChange: v, multiple: b = !1, accept: C, maxSize: w, currentFile: E, currentFileLabel: D, onRemoveCurrentFile: O, enablePreviewModal: k = !0, loading: A = !1, disabled: le = !1, placeholder: ue, dropzoneClassName: de, topRightAction: j, surfaceStyle: M, className: fe, ...pe }) {
	let N = n(null), [me, he] = r([]), [P, F] = r(() => /* @__PURE__ */ new Map()), [I, L] = r(!1), [R, z] = r(null), [ge, _e] = r({}), [B, V] = r(null), H = _ ?? me, U = !!(le || A);
	e(() => {
		if (H.length === 0) {
			F((e) => e.size === 0 ? e : /* @__PURE__ */ new Map());
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of H) e.set(t, URL.createObjectURL(t));
		return F(e), () => {
			for (let t of e.values()) URL.revokeObjectURL(t);
		};
	}, [H]);
	let W = t(() => {
		if (!E) return null;
		if (typeof E == "string") {
			let e = E.trim();
			if (!e) return null;
			let t = D || x(e);
			return {
				key: `current:${e}`,
				source: "current",
				src: e,
				name: t,
				kind: T({
					name: t,
					src: e,
					accept: C
				}),
				extension: S(t, e)
			};
		}
		if (!E.src) return null;
		let e = E.name || D || x(E.src);
		return {
			key: `current:${E.src}`,
			source: "current",
			src: E.src,
			name: e,
			kind: T({
				explicitType: E.type,
				name: e,
				src: E.src,
				accept: C
			}),
			extension: S(e, E.src),
			size: E.size
		};
	}, [
		E,
		D,
		C
	]), G = t(() => H.map((e, t) => {
		let n = P.get(e) ?? "";
		return {
			key: `new:${t}:${e.name}:${e.size}:${e.lastModified}`,
			source: "new",
			fileIndex: t,
			src: n,
			name: e.name,
			kind: T({
				mimeType: e.type,
				name: e.name,
				src: n,
				accept: C
			}),
			extension: S(e.name, void 0, e.type),
			size: e.size
		};
	}), [
		H,
		P,
		C
	]), K = t(() => b ? [...W ? [W] : [], ...G] : G.length > 0 ? [G[0]] : W ? [W] : [], [
		b,
		G,
		W
	]), q = K.length > 0, ve = t(() => se(C), [C]), J = t(() => K.find((e) => e.key === B) ?? null, [K, B]), ye = (e) => {
		_ === void 0 && he(e), v?.(e);
	}, be = (e) => {
		if (U || e.length === 0) return;
		let { valid: t, error: n } = ce(b ? e : [e[0]], C, w);
		z(n), t.length !== 0 && ye(b ? [...H, ...t] : [t[0]]);
	}, xe = (e) => {
		let t = Array.from(e.target.files ?? []);
		e.target.value = "", be(t);
	}, Y = () => {
		U || N.current?.click();
	}, Se = (e) => {
		U || (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Y());
	}, Ce = (e) => {
		U || (e.preventDefault(), e.stopPropagation(), L(!0));
	}, we = (e) => {
		U || (e.preventDefault(), e.stopPropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
	}, Te = (e) => {
		e.preventDefault(), e.stopPropagation(), e.currentTarget.contains(e.relatedTarget) || L(!1);
	}, Ee = (e) => {
		if (e.preventDefault(), e.stopPropagation(), L(!1), U) return;
		let t = Array.from(e.dataTransfer?.files ?? []);
		be(t);
	}, De = (e) => {
		if (!U) {
			if (e.source === "current") O?.();
			else if (typeof e.fileIndex == "number") {
				let t = H.filter((t, n) => n !== e.fileIndex);
				ye(t);
			}
		}
	}, Oe = (e) => {
		let t = `${e.key}:${e.src}`;
		return ge[t] ? "file" : e.kind;
	}, X = (e) => {
		if (!e.src) return;
		let t = `${e.key}:${e.src}`;
		_e((e) => e[t] ? e : {
			...e,
			[t]: !0
		});
	}, Z = (e) => {
		k && e.src && !U && V(e.key);
	}, ke = (e) => e.source === "new" || !!O, Ae = (e, t) => {
		let n = !k && !!e.src, r = ke(e);
		return /* @__PURE__ */ g("div", {
			onClick: (e) => e.stopPropagation(),
			onKeyDown: (e) => e.stopPropagation(),
			className: "relative flex items-center justify-between gap-2 rounded-full px-2.5 py-1 min-w-0 max-w-full",
			children: [
				/* @__PURE__ */ h("div", {
					"aria-hidden": "true",
					className: "glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
				}),
				/* @__PURE__ */ g("div", {
					className: "relative flex items-center gap-1.5 min-w-0 ps-1",
					children: [/* @__PURE__ */ h(m, {
						variant: "xxs",
						weight: "medium",
						className: "truncate text-foreground",
						title: e.name,
						children: e.name
					}), !t && typeof e.size == "number" && /* @__PURE__ */ g(m, {
						variant: "xxs",
						className: "shrink-0 text-muted-foreground",
						children: ["· ", y(e.size)]
					})]
				}),
				/* @__PURE__ */ g("div", {
					className: "relative flex items-center gap-0.5 shrink-0",
					children: [
						n && /* @__PURE__ */ h(p, {
							href: e.src,
							target: "_blank",
							rel: "noopener noreferrer",
							variant: "ghost",
							size: "icon-xs",
							surfaceStyle: M,
							"aria-label": `Open ${e.name} in new tab`,
							title: "Open in new tab",
							children: /* @__PURE__ */ h(a, { className: "size-3.5" })
						}),
						!t && /* @__PURE__ */ h(p, {
							type: "button",
							variant: "ghost",
							size: "xs",
							disabled: U,
							surfaceStyle: M,
							leftIcon: /* @__PURE__ */ h(c, { className: "size-3" }),
							onClick: Y,
							children: "Replace"
						}),
						r && /* @__PURE__ */ h(p, {
							type: "button",
							variant: "ghost-destructive",
							size: "icon-xs",
							disabled: U,
							surfaceStyle: M,
							"aria-label": `Remove ${e.name}`,
							title: "Remove",
							onClick: () => De(e),
							children: /* @__PURE__ */ h(l, { className: "size-3.5" })
						})
					]
				})
			]
		});
	}, Q = (e, t) => {
		let n = Oe(e), r = k && !!e.src, i = (n === "image" || n === "video") && !!e.src, s = e.source === "current" ? "Current" : "New";
		if (!i) {
			let i = n === "pdf" ? ee : o, te = !k && !!e.src;
			return /* @__PURE__ */ g("div", {
				className: d("relative flex items-center justify-between gap-3", t ? "rounded-2xl bg-(--aure-inset-background) px-3 py-2.5" : "px-4 py-3.5", j && !t && "pe-12"),
				children: [/* @__PURE__ */ g("div", {
					role: r ? "button" : void 0,
					tabIndex: r && !U ? 0 : void 0,
					"aria-label": r ? `Preview ${e.name}` : void 0,
					onClick: r ? () => Z(e) : void 0,
					onKeyDown: r ? (t) => {
						(t.key === "Enter" || t.key === " ") && (t.preventDefault(), Z(e));
					} : void 0,
					className: d("flex items-center gap-3 min-w-0 flex-1", r && !U && "cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"),
					children: [/* @__PURE__ */ h(i, { className: "size-6 shrink-0 text-primary" }), /* @__PURE__ */ g("div", {
						className: "flex flex-col min-w-0 gap-0.5",
						children: [/* @__PURE__ */ h(m, {
							variant: "xs",
							weight: "medium",
							className: "truncate text-foreground",
							title: e.name,
							children: e.name
						}), /* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ h(f, {
									variant: e.source === "current" ? "secondary" : "default",
									size: "xs",
									surfaceStyle: M,
									children: s
								}),
								e.extension && /* @__PURE__ */ h(m, {
									variant: "xxs",
									className: "text-muted-foreground",
									children: e.extension
								}),
								typeof e.size == "number" && /* @__PURE__ */ g(m, {
									variant: "xxs",
									className: "text-muted-foreground",
									children: ["· ", y(e.size)]
								})
							]
						})]
					})]
				}), /* @__PURE__ */ g("div", {
					className: "flex items-center gap-1 shrink-0",
					onClick: (e) => e.stopPropagation(),
					onKeyDown: (e) => e.stopPropagation(),
					children: [
						te && /* @__PURE__ */ h(p, {
							href: e.src,
							target: "_blank",
							rel: "noopener noreferrer",
							variant: "ghost",
							size: "icon-xs",
							surfaceStyle: M,
							"aria-label": `Open ${e.name} in new tab`,
							title: "Open in new tab",
							children: /* @__PURE__ */ h(a, { className: "size-3.5" })
						}),
						!t && /* @__PURE__ */ h(p, {
							type: "button",
							variant: "primary",
							size: "xs",
							disabled: U,
							surfaceStyle: M,
							leftIcon: /* @__PURE__ */ h(c, { className: "size-3" }),
							onClick: Y,
							children: "Replace"
						}),
						ke(e) && /* @__PURE__ */ h(p, {
							type: "button",
							variant: "ghost-destructive",
							size: "icon-xs",
							disabled: U,
							surfaceStyle: M,
							"aria-label": `Remove ${e.name}`,
							title: "Remove",
							onClick: () => De(e),
							children: /* @__PURE__ */ h(l, { className: "size-3.5" })
						})
					]
				})]
			}, e.key);
		}
		return /* @__PURE__ */ g("div", {
			className: d("group relative w-full overflow-hidden", t ? "h-36 rounded-2xl bg-(--aure-inset-background)" : "min-h-36 max-h-64 rounded-[inherit]"),
			children: [
				/* @__PURE__ */ h("div", {
					role: r ? "button" : void 0,
					tabIndex: r && !U ? 0 : void 0,
					"aria-label": r ? `Preview ${e.name}` : void 0,
					onClick: r ? () => Z(e) : void 0,
					onKeyDown: r ? (t) => {
						(t.key === "Enter" || t.key === " ") && (t.preventDefault(), Z(e));
					} : void 0,
					className: d("flex-center w-full h-full", t ? "h-36 p-2" : "min-h-36 max-h-64 p-3 pb-12", r && !U && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"),
					children: n === "image" ? /* @__PURE__ */ h("img", {
						src: e.src,
						alt: e.name,
						onError: () => X(e),
						className: d("w-full object-contain rounded-xl transition-transform duration-200", t ? "max-h-28" : "max-h-48", r && !U && "group-hover:scale-[1.01]")
					}) : /* @__PURE__ */ g("div", {
						className: "relative w-full h-full flex-center",
						children: [/* @__PURE__ */ h("video", {
							src: e.src,
							muted: !0,
							playsInline: !0,
							preload: "metadata",
							onError: () => X(e),
							className: d("w-full object-contain rounded-xl", t ? "max-h-28" : "max-h-48")
						}), /* @__PURE__ */ h("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute inset-0 flex-center",
							children: /* @__PURE__ */ g("span", {
								className: "relative rounded-full p-2.5 text-foreground",
								children: [/* @__PURE__ */ h("span", {
									"aria-hidden": "true",
									className: "glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
								}), /* @__PURE__ */ h(ne, { className: "relative size-4 fill-current" })]
							})
						})]
					})
				}),
				/* @__PURE__ */ h("div", {
					className: "pointer-events-none absolute top-2.5 start-2.5 z-10 flex items-center gap-1.5",
					children: /* @__PURE__ */ h(f, {
						variant: e.source === "current" ? "secondary" : "default",
						size: "xs",
						surfaceStyle: M,
						className: "glass-overlay",
						children: s
					})
				}),
				r && !U && /* @__PURE__ */ h("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute top-2.5 end-2.5 z-10 opacity-0 transition-opacity duration-150 group-hover:opacity-100",
					children: !j && /* @__PURE__ */ g("span", {
						className: "relative inline-flex items-center justify-center rounded-full p-1.5 text-foreground",
						children: [/* @__PURE__ */ h("span", {
							"aria-hidden": "true",
							className: "glass-sm glass-overlay absolute inset-0 rounded-full pointer-events-none"
						}), /* @__PURE__ */ h(te, { className: "relative size-3" })]
					})
				}),
				/* @__PURE__ */ h("div", {
					className: "absolute inset-x-2.5 bottom-2.5 z-10 flex justify-center",
					children: Ae(e, t)
				})
			]
		}, e.key);
	}, $ = J ? Oe(J) : "file";
	return /* @__PURE__ */ g("div", {
		"data-style": M,
		className: d("flex flex-col gap-2", fe),
		...pe,
		children: [
			/* @__PURE__ */ h("input", {
				ref: N,
				type: "file",
				accept: C,
				multiple: b,
				disabled: U,
				onChange: xe,
				className: "sr-only",
				tabIndex: -1
			}),
			/* @__PURE__ */ g("div", {
				onDragEnter: Ce,
				onDragOver: we,
				onDragLeave: Te,
				onDrop: Ee,
				className: d("relative rounded-3xl transition-[box-shadow] duration-200 overflow-hidden", R && "ring-2 ring-destructive/70", I && !R && "ring-2 ring-primary/70", le && "grayscale pointer-events-none", de),
				children: [
					/* @__PURE__ */ h("div", {
						"aria-hidden": "true",
						className: "glass bg-(--aure-inset-background)! absolute inset-0 rounded-[inherit] pointer-events-none"
					}),
					j && /* @__PURE__ */ h("div", {
						className: "absolute top-2.5 end-2.5 z-20",
						onClick: (e) => e.stopPropagation(),
						onKeyDown: (e) => e.stopPropagation(),
						children: j
					}),
					q ? b ? /* @__PURE__ */ g("div", {
						className: d("relative flex flex-col gap-2.5 p-2.5 sm:p-3", j && "pt-10"),
						children: [/* @__PURE__ */ h("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: K.map((e) => Q(e, !0))
						}), /* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center justify-between gap-2 px-1",
							children: [/* @__PURE__ */ g(m, {
								variant: "xxs",
								className: "text-muted-foreground",
								children: [
									K.length,
									" ",
									K.length === 1 ? "file" : "files",
									typeof w == "number" ? ` · Max ${y(w)}` : ""
								]
							}), /* @__PURE__ */ h(p, {
								type: "button",
								variant: "primary",
								size: "xs",
								disabled: U,
								surfaceStyle: M,
								leftIcon: /* @__PURE__ */ h(re, { className: "size-3.5" }),
								onClick: Y,
								children: "Add files"
							})]
						})]
					}) : /* @__PURE__ */ h("div", {
						className: "relative",
						children: Q(K[0], !1)
					}) : /* @__PURE__ */ g("div", {
						role: "button",
						tabIndex: U ? -1 : 0,
						"aria-disabled": U || void 0,
						onClick: Y,
						onKeyDown: Se,
						className: d("relative flex flex-col items-center justify-center gap-2 px-5 py-6 text-center transition-colors rounded-[inherit]", !U && "cursor-pointer hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", I && "bg-primary/10", j && "pt-10"),
						children: [
							A ? /* @__PURE__ */ h(s, { className: "size-6 animate-spin text-primary" }) : /* @__PURE__ */ h(u, { className: d("size-6 transition-colors", I ? "text-primary" : "text-muted-foreground") }),
							/* @__PURE__ */ g("div", {
								className: "flex flex-col gap-0.5",
								children: [/* @__PURE__ */ h(m, {
									variant: "xs",
									weight: "medium",
									children: A ? "Uploading..." : ue || (b ? "Drop files here or click to browse" : "Drop file here or click to browse")
								}), /* @__PURE__ */ h(m, {
									variant: "xxs",
									className: "text-muted-foreground",
									children: "Drag and drop or select from your device"
								})]
							}),
							(ve.length > 0 || typeof w == "number") && /* @__PURE__ */ g("div", {
								className: "flex flex-wrap items-center justify-center gap-1 pt-0.5",
								children: [ve.map((e) => /* @__PURE__ */ h(f, {
									variant: "secondary",
									size: "xs",
									surfaceStyle: M,
									children: e
								}, e)), typeof w == "number" && /* @__PURE__ */ g(f, {
									variant: "secondary",
									size: "xs",
									surfaceStyle: M,
									children: ["Max ", y(w)]
								})]
							})
						]
					}),
					R && /* @__PURE__ */ g("div", {
						role: "alert",
						className: "relative mx-2.5 mb-2.5 flex items-center justify-between gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 px-3 py-1.5 text-destructive",
						children: [/* @__PURE__ */ g("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ h(i, { className: "size-3.5 shrink-0" }), /* @__PURE__ */ h(m, {
								variant: "xs",
								className: "text-destructive wrap-break-word",
								children: R
							})]
						}), /* @__PURE__ */ h(p, {
							type: "button",
							variant: "ghost-destructive",
							size: "icon-xs",
							surfaceStyle: M,
							"aria-label": "Dismiss error",
							onClick: (e) => {
								e.stopPropagation(), z(null);
							},
							children: /* @__PURE__ */ h(ie, { className: "size-3.5" })
						})]
					}),
					I && q && /* @__PURE__ */ g("div", {
						className: "pointer-events-none absolute inset-0 z-30 glass glass-overlay rounded-[inherit] flex-center flex-col gap-1.5 p-4 text-center",
						children: [/* @__PURE__ */ h(u, { className: "size-6 text-primary" }), /* @__PURE__ */ h(m, {
							variant: "xs",
							weight: "semibold",
							children: b ? "Drop to add files" : "Drop to replace file"
						})]
					}),
					A && q && /* @__PURE__ */ g("div", {
						className: "absolute inset-0 z-30 glass glass-overlay rounded-[inherit] flex-center flex-col gap-1.5 p-4 text-center",
						children: [/* @__PURE__ */ h(s, { className: "size-6 animate-spin text-primary" }), /* @__PURE__ */ h(m, {
							variant: "xs",
							weight: "medium",
							children: "Uploading..."
						})]
					})
				]
			}),
			k && /* @__PURE__ */ h(oe, {
				open: !!J,
				onClose: () => V(null),
				size: "xl",
				surfaceStyle: M,
				children: J && /* @__PURE__ */ g("div", {
					className: "relative rounded-3xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-4 md:p-5 flex flex-col gap-4 w-full overflow-hidden",
					children: [
						/* @__PURE__ */ h("div", {
							"aria-hidden": "true",
							className: "glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
						}),
						/* @__PURE__ */ h(ae, {
							title: J.name,
							onClose: () => V(null),
							surfaceStyle: M
						}),
						/* @__PURE__ */ h("div", {
							className: "flex-center min-h-0 flex-1 overflow-hidden rounded-2xl border border-border bg-(--aure-inset-background)",
							children: $ === "image" && J.src ? /* @__PURE__ */ h("img", {
								src: J.src,
								alt: J.name,
								onError: () => X(J),
								className: "max-h-[60vh] w-full object-contain"
							}) : $ === "video" && J.src ? /* @__PURE__ */ h("video", {
								src: J.src,
								controls: !0,
								autoPlay: !0,
								onError: () => X(J),
								className: "max-h-[60vh] w-full"
							}) : $ === "pdf" && J.src ? /* @__PURE__ */ h("iframe", {
								src: J.src,
								title: J.name,
								className: "h-[60vh] w-full bg-card"
							}) : /* @__PURE__ */ g("div", {
								className: "flex flex-col items-center justify-center gap-2 p-8 text-center",
								children: [
									/* @__PURE__ */ h(o, { className: "size-8 text-muted-foreground" }),
									/* @__PURE__ */ h(m, {
										variant: "sm",
										weight: "medium",
										children: J.name
									}),
									/* @__PURE__ */ h(m, {
										variant: "xs",
										className: "text-muted-foreground",
										children: "Preview is not available for this file type."
									})
								]
							})
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ g("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ h(f, {
										variant: J.source === "current" ? "secondary" : "default",
										size: "xs",
										surfaceStyle: M,
										children: J.source === "current" ? "Current" : "New"
									}),
									J.extension && /* @__PURE__ */ h(f, {
										variant: "secondary",
										size: "xs",
										surfaceStyle: M,
										children: J.extension
									}),
									typeof J.size == "number" && /* @__PURE__ */ h(m, {
										variant: "xs",
										className: "text-muted-foreground",
										children: y(J.size)
									})
								]
							}), J.src && /* @__PURE__ */ h(p, {
								href: J.src,
								target: "_blank",
								rel: "noopener noreferrer",
								variant: "primary",
								size: "sm",
								surfaceStyle: M,
								leftIcon: /* @__PURE__ */ h(a, { className: "size-3.5" }),
								children: "Open in new tab"
							})]
						})
					]
				})
			})
		]
	});
}
export { D as FileUpload, D as default };

//# sourceMappingURL=FileUpload.js.map
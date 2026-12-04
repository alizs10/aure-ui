"use client";

import { createElement, useSyncExternalStore, type ReactNode } from "react";
import { CheckCircle2, XCircle, Info, AlertTriangle, Loader2 } from "lucide-react";

export type ToastStatus =
    | "entering"
    | "front"
    | "pushing-back"
    | "back"
    | "pulling-front"
    | "exiting";

export interface ToastAction {
    label: string;
    onClick: () => void;
}

export interface ToastOptions {
    action?: ToastAction;
    duration?: number;
    id?: string;
}

export interface Toast {
    id: string;
    icon?: ReactNode;
    message: string;
    status: ToastStatus;
    action?: ToastAction;
    duration?: number;
}

const DEFAULT_DURATION = 2500;

let counter = 0;
const genId = () => `t-${Date.now()}-${++counter}`;

let toastsState: Toast[] = [];
const listeners = new Set<() => void>();
const dismissTimers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
    for (const listener of listeners) {
        listener();
    }
}

function setToasts(updater: Toast[] | ((prev: Toast[]) => Toast[])) {
    toastsState = typeof updater === "function" ? updater(toastsState) : updater;
    emit();
}

function clearDismissTimer(id: string) {
    const existing = dismissTimers.get(id);
    if (existing !== undefined) {
        clearTimeout(existing);
        dismissTimers.delete(id);
    }
}

function scheduleDismiss(id: string, duration: number) {
    clearDismissTimer(id);
    if (duration === Infinity) return;

    const timer = setTimeout(() => {
        dismissTimers.delete(id);
        const current = toastsState.find((t) => t.id === id);
        if (current && current.status !== "exiting") {
            exitToast(id);
        }
    }, duration);

    dismissTimers.set(id, timer);
}

export function addToast(
    message: string,
    icon?: ReactNode,
    options?: ToastOptions
): string {
    const id = options?.id ?? genId();
    const duration = options?.duration ?? DEFAULT_DURATION;

    const existingIndex = toastsState.findIndex((t) => t.id === id);
    if (existingIndex !== -1) {
        const updatedToasts = [...toastsState];
        updatedToasts[existingIndex] = {
            ...updatedToasts[existingIndex],
            message,
            icon,
            status: "front",
            action: options?.action,
            duration,
        };
        setToasts(updatedToasts);
        scheduleDismiss(id, duration);
        return id;
    }

    const newToast: Toast = {
        id,
        icon,
        message,
        status: "entering",
        action: options?.action,
        duration,
    };

    const activeToasts = toastsState.filter((t) => t.status !== "exiting");
    let next = [...toastsState];

    const frontToast = activeToasts.find(
        (t) =>
            t.status === "front" ||
            t.status === "entering" ||
            t.status === "pulling-front"
    );

    if (frontToast) {
        next = next.map((t) =>
            t.id === frontToast.id
                ? { ...t, status: "pushing-back" as ToastStatus }
                : t
        );
        setTimeout(() => {
            setToasts((prev) =>
                prev.map((t) =>
                    t.id === frontToast.id && t.status === "pushing-back"
                        ? { ...t, status: "back" as ToastStatus }
                        : t
                )
            );
        }, 500);
    }

    const backToasts = activeToasts.filter(
        (t) => t.status === "back" || t.status === "pushing-back"
    );
    if (backToasts.length >= 1 && frontToast) {
        const oldestBack = backToasts[0];
        clearDismissTimer(oldestBack.id);
        next = next.map((t) =>
            t.id === oldestBack.id
                ? { ...t, status: "exiting" as ToastStatus }
                : t
        );
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== oldestBack.id));
        }, 400);
    }

    setToasts([...next, newToast]);

    setTimeout(() => {
        setToasts((prev) =>
            prev.map((t) =>
                t.id === id && t.status === "entering"
                    ? { ...t, status: "front" as ToastStatus }
                    : t
            )
        );
    }, 400);

    scheduleDismiss(id, duration);
    return id;
}

export function exitToast(id: string) {
    const existing = toastsState.find((t) => t.id === id);
    if (!existing || existing.status === "exiting") return;

    clearDismissTimer(id);

    setToasts((prev) =>
        prev.map((t) =>
            t.id === id ? { ...t, status: "exiting" as ToastStatus } : t
        )
    );

    if (existing.status === "front" || existing.status === "entering") {
        const backToast = toastsState.find((t) => t.status === "back");
        if (backToast) {
            setToasts((prev) =>
                prev.map((t) =>
                    t.id === backToast.id
                        ? { ...t, status: "pulling-front" as ToastStatus }
                        : t
                )
            );
            setTimeout(() => {
                setToasts((prev) =>
                    prev.map((t) =>
                        t.id === backToast.id && t.status === "pulling-front"
                            ? { ...t, status: "front" as ToastStatus }
                            : t
                    )
                );
            }, 400);
        }
    }

    setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 400);
}

const emptyToasts: Toast[] = [];

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function getSnapshot() {
    return toastsState;
}

function getServerSnapshot() {
    return emptyToasts;
}

/**
 * Zero-dependency React hook subscribing to the active toast queue.
 */
export function useToasts(): Toast[] {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const toast = Object.assign(
    (message: string, icon?: ReactNode, options?: ToastOptions) =>
        addToast(message, icon, options),
    {
        success: (message: string, options?: ToastOptions) =>
            addToast(
                message,
                createElement(CheckCircle2, { className: "w-5 h-5 text-success" }),
                options
            ),
        error: (message: string, options?: ToastOptions) =>
            addToast(
                message,
                createElement(XCircle, { className: "w-5 h-5 text-destructive" }),
                options
            ),
        info: (message: string, options?: ToastOptions) =>
            addToast(
                message,
                createElement(Info, { className: "w-5 h-5 text-primary" }),
                options
            ),
        warning: (message: string, options?: ToastOptions) =>
            addToast(
                message,
                createElement(AlertTriangle, { className: "w-5 h-5 text-warning" }),
                options
            ),
        loading: (message: string, options?: ToastOptions) =>
            addToast(
                message,
                createElement(Loader2, {
                    className: "w-5 h-5 text-primary animate-spin",
                }),
                {
                    duration: Infinity,
                    ...options,
                }
            ),
        dismiss: (id?: string) => {
            if (id) {
                exitToast(id);
            } else {
                for (const t of toastsState) {
                    exitToast(t.id);
                }
            }
        },
        promise: async <T,>(
            promise: Promise<T>,
            msgs: {
                loading: string;
                success: string | ((data: T) => string);
                error: string | ((err: unknown) => string);
            },
            options?: ToastOptions
        ) => {
            const id = options?.id ?? `promise-${Date.now()}`;
            addToast(
                msgs.loading,
                createElement(Loader2, {
                    className: "w-5 h-5 text-primary animate-spin",
                }),
                { ...options, duration: Infinity, id }
            );

            try {
                const data = await promise;
                exitToast(id);
                const successMsg =
                    typeof msgs.success === "function"
                        ? msgs.success(data)
                        : msgs.success;
                addToast(
                    successMsg,
                    createElement(CheckCircle2, {
                        className: "w-5 h-5 text-success",
                    }),
                    options
                );
                return data;
            } catch (err) {
                exitToast(id);
                const errorMsg =
                    typeof msgs.error === "function"
                        ? msgs.error(err)
                        : msgs.error;
                addToast(
                    errorMsg,
                    createElement(XCircle, {
                        className: "w-5 h-5 text-destructive",
                    }),
                    options
                );
                throw err;
            }
        },
    }
);

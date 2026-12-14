"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useToasts, type ToastStatus } from "../toast/toastStore";
import type { UIStyle } from "../tokens";
import { Button } from "./Button";
import { Typography } from "./Typography";

function getAnimation(status: ToastStatus) {
    switch (status) {
        case "entering":
            return "toast-slide-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards";
        case "pushing-back":
            return "toast-push-back 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards";
        case "pulling-front":
            return "toast-pull-front 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards";
        case "exiting":
            return "toast-slide-out 0.4s cubic-bezier(0.4, 0, 1, 1) forwards";
        default:
            return undefined;
    }
}

function getTransform(status: ToastStatus) {
    switch (status) {
        case "front":
            return "translateX(0) translateY(0) scale(1)";
        case "back":
            return "translateX(18px) translateY(0) scale(0.8)";
        default:
            return undefined;
    }
}

function getZIndex(status: ToastStatus) {
    switch (status) {
        case "front":
        case "entering":
        case "pulling-front":
            return "z-20";
        case "back":
        case "pushing-back":
            return "z-10";
        case "exiting":
            return "z-0";
        default:
            return "z-10";
    }
}

export interface ToasterProps {
    surfaceStyle?: UIStyle;
}

export function Toaster({ surfaceStyle }: ToasterProps = {}) {
    const toasts = useToasts();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || typeof document === "undefined" || toasts.length === 0) {
        return null;
    }

    return createPortal(
        <div
            role="region"
            aria-live="polite"
            aria-label="Notifications"
            data-style={surfaceStyle}
            className="fixed inset-0 isolate overflow-x-clip mx-auto z-9999 flex flex-col gap-2 pointer-events-none px-5 py-4 items-end"
        >
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className={`absolute bottom-4 right-4 ${getZIndex(t.status)}`}
                    style={{
                        transform: getTransform(t.status),
                        animation: getAnimation(t.status),
                        willChange: "transform, opacity",
                    }}
                >
                    <div className="glass-sm glass-overlay flex items-center gap-2 rounded-3xl px-4 min-h-12 text-foreground pointer-events-auto w-fit max-w-[calc(100vw-2.5rem)] transition-opacity duration-300">
                        {t.icon && (
                            <span className="size-5 shrink-0 flex items-center justify-center">
                                {t.icon}
                            </span>
                        )}
                        <Typography variant="xs" className="font-medium flex-1">
                            {t.message}
                        </Typography>
                        {t.action && (
                            <Button
                                size="sm"
                                variant="primary"
                                onClick={t.action.onClick}
                                className="shrink-0"
                            >
                                <Typography variant="xs" weight="semibold">
                                    {t.action.label}
                                </Typography>
                            </Button>
                        )}
                    </div>
                </div>
            ))}
        </div>,
        document.body
    );
}

export default Toaster;

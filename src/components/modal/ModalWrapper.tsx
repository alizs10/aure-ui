"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "@base-ui/react/drawer";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";

export type ModalSize = "sm" | "md" | "lg" | "xl";

export interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    open: boolean;
    size?: ModalSize;
    surfaceStyle?: UIStyle;
    className?: string;
}

const sizeClasses: Record<ModalSize, string> = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-2xl",
};

const MOBILE_MEDIA_QUERY = "(max-width: 639px)";

function subscribeIsMobile(callback: () => void) {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return () => {};
    }
    const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
    if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", callback);
        return () => mql.removeEventListener("change", callback);
    }
    mql.addListener(callback);
    return () => mql.removeListener(callback);
}

function getIsMobileSnapshot() {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return false;
    }
    return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function getIsMobileServerSnapshot() {
    return false;
}

function useIsMobile() {
    return useSyncExternalStore(
        subscribeIsMobile,
        getIsMobileSnapshot,
        getIsMobileServerSnapshot
    );
}

export function Modal({
    children,
    open,
    onClose,
    size = "md",
    surfaceStyle,
    className,
}: ModalProps) {
    const isMobile = useIsMobile();

    if (isMobile) {
        return (
            <Drawer.Root
                open={open}
                swipeDirection="down"
                onOpenChange={(isOpen) => {
                    if (!isOpen) onClose();
                }}
            >
                <Drawer.VirtualKeyboardProvider>
                    <Drawer.Portal>
                        <Drawer.Backdrop
                            data-style={surfaceStyle}
                            className="aure-modal-backdrop aure-modal-backdrop--drawer fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] pointer-events-auto"
                            style={{
                                zIndex: 999,
                                WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)",
                            }}
                        />
                        <Drawer.Viewport
                            data-style={surfaceStyle}
                            className="fixed inset-0 flex items-end justify-center pointer-events-none"
                            style={{
                                zIndex: 999,
                                paddingBottom: "var(--drawer-keyboard-inset, 0px)",
                            }}
                        >
                            <Drawer.Popup
                                className={cn(
                                    "aure-modal-drawer",
                                    "relative flex flex-col pointer-events-auto",
                                    "glass-overlay",
                                    "w-full max-w-none max-h-[85dvh]",
                                    "rounded-3xl",
                                    className
                                )}
                            >
                                <div
                                    aria-hidden="true"
                                    className="aure-modal-drawer__handle pointer-events-none absolute top-2.5 inset-x-0 z-20 flex justify-center"
                                >
                                    <span className="h-1 w-10 rounded-full bg-foreground/25" />
                                </div>
                                {children}
                            </Drawer.Popup>
                        </Drawer.Viewport>
                    </Drawer.Portal>
                </Drawer.VirtualKeyboardProvider>
            </Drawer.Root>
        );
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <Dialog.Portal>
                <Dialog.Backdrop
                    data-style={surfaceStyle}
                    className="aure-modal-backdrop fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] pointer-events-auto"
                    style={{
                        zIndex: 999,
                        WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)",
                    }}
                />
                <Dialog.Viewport
                    data-style={surfaceStyle}
                    className="fixed inset-0 flex-center pointer-events-none"
                    style={{ zIndex: 999 }}
                >
                    <Dialog.Popup
                        className={cn(
                            "aure-modal-dialog",
                            "flex flex-col pointer-events-auto",
                            "glass-overlay",
                            "data-starting-style:scale-95 data-ending-style:scale-95",
                            "transition-transform duration-200",
                            "w-[calc(100%-2rem)]",
                            sizeClasses[size],
                            "max-h-[85dvh]",
                            className
                        )}
                    >
                        {children}
                    </Dialog.Popup>
                </Dialog.Viewport>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export const ModalWrapper = Modal;
export default Modal;

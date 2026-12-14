"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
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

export function Modal({
    children,
    open,
    onClose,
    size = "md",
    surfaceStyle,
    className,
}: ModalProps) {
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
                    className="fixed inset-0 bg-(--aure-modal-backdrop) [backdrop-filter:var(--aure-modal-backdrop-filter)] flex-center pointer-events-auto"
                    style={{
                        zIndex: 999,
                        WebkitBackdropFilter: "var(--aure-modal-backdrop-filter)",
                    }}
                >
                    <Dialog.Popup
                        className={cn(
                            "flex flex-col",
                            "glass-overlay",
                            "transition-colors duration-200",
                            "w-[calc(100%-2rem)]",
                            sizeClasses[size],
                            "max-h-[85vh]",
                            className
                        )}
                    >
                        {children}
                    </Dialog.Popup>
                </Dialog.Backdrop>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export const ModalWrapper = Modal;
export default Modal;

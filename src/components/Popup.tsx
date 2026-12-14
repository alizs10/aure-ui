"use client";

import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export interface PopupProps {
    /**
     * Render function for the trigger element.
     * Spread `props` onto your returned single ReactElement.
     */
    trigger: (
        props: HTMLAttributes<HTMLElement>,
        state: { open: boolean }
    ) => ReactElement;
    children: ReactNode;
    open?: boolean;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    surfaceStyle?: UIStyle;
    className?: string;
    onOpenChange?: (open: boolean) => void;
}

export function Popup({
    trigger,
    children,
    open,
    side = "bottom",
    align = "end",
    sideOffset = 4,
    surfaceStyle,
    className,
    onOpenChange,
}: PopupProps) {
    return (
        <Popover.Root open={open} onOpenChange={onOpenChange}>
            <Popover.Trigger render={trigger} />

            <Popover.Portal>
                <Popover.Positioner
                    side={side}
                    align={align}
                    sideOffset={sideOffset}
                    className="z-9999"
                    style={{ zIndex: 9999 }}
                >
                    <Popover.Popup
                        data-style={surfaceStyle}
                        className={cn(
                            "relative rounded-3xl glass-overlay",
                            "data-starting-style:opacity-0 data-starting-style:scale-95",
                            "data-open:opacity-100 data-open:scale-100 border-none",
                            "transition-[opacity,transform] duration-150 origin-(--transform-origin)",
                            className
                        )}
                    >
                        <div
                            aria-hidden="true"
                            className="glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
                        />
                        {children}
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
}

export default Popup;

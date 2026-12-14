"use client";

import { forwardRef, useEffect, useRef, useState, type ReactNode } from "react";
import { Switch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export type ToggleSize = "sm" | "md" | "lg";

export interface ToggleProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    disabled?: boolean;
    size?: ToggleSize;
    leftLabel?: ReactNode;
    rightLabel?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
}

const sizeClasses: Record<
    ToggleSize,
    { track: string; thumb: string; travelPx: number }
> = {
    sm: {
        track: "w-[52px] min-w-[52px] h-6",
        thumb: "h-5 w-8",
        travelPx: 16,
    },
    md: {
        track: "w-16 min-w-16 h-7",
        thumb: "h-6 w-[38px]",
        travelPx: 22,
    },
    lg: {
        track: "w-[74px] min-w-[74px] h-8",
        thumb: "h-7 w-11",
        travelPx: 26,
    },
};

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
    (
        {
            checked,
            defaultChecked = false,
            onCheckedChange,
            disabled,
            size = "md",
            leftLabel,
            rightLabel,
            surfaceStyle,
            className,
        },
        ref
    ) => {
        const styles = sizeClasses[size];
        const [internalChecked, setInternalChecked] = useState(defaultChecked);
        const isChecked = checked !== undefined ? checked : internalChecked;

        const [isGrabbing, setIsGrabbing] = useState(false);
        const [dragX, setDragX] = useState<number | null>(null);

        const dragStateRef = useRef<{
            startX: number;
            startChecked: boolean;
            hasMoved: boolean;
            currentX: number;
        } | null>(null);
        const suppressNextClickRef = useRef(false);

        const commitChecked = (next: boolean) => {
            if (checked === undefined) {
                setInternalChecked(next);
            }
            onCheckedChange?.(next);
        };

        useEffect(() => {
            if (!isGrabbing) return;

            const handlePointerMove = (e: PointerEvent) => {
                const state = dragStateRef.current;
                if (!state) return;

                const deltaX = e.clientX - state.startX;
                if (Math.abs(deltaX) > 3) {
                    state.hasMoved = true;
                }

                const base = state.startChecked ? styles.travelPx : 0;
                const clamped = Math.max(0, Math.min(styles.travelPx, base + deltaX));
                state.currentX = clamped;

                if (state.hasMoved) {
                    setDragX(clamped);
                }
            };

            const handlePointerUp = () => {
                const state = dragStateRef.current;
                dragStateRef.current = null;
                setIsGrabbing(false);
                setDragX(null);

                if (state?.hasMoved) {
                    suppressNextClickRef.current = true;
                    window.setTimeout(() => {
                        suppressNextClickRef.current = false;
                    }, 0);

                    const nextChecked = state.currentX >= styles.travelPx / 2;
                    if (nextChecked !== state.startChecked) {
                        commitChecked(nextChecked);
                    }
                }
            };

            window.addEventListener("pointermove", handlePointerMove);
            window.addEventListener("pointerup", handlePointerUp);
            window.addEventListener("pointercancel", handlePointerUp);

            return () => {
                window.removeEventListener("pointermove", handlePointerMove);
                window.removeEventListener("pointerup", handlePointerUp);
                window.removeEventListener("pointercancel", handlePointerUp);
            };
        }, [isGrabbing, styles.travelPx]);

        const activeChecked =
            dragX !== null ? dragX >= styles.travelPx / 2 : isChecked;

        const thumbTranslateX =
            dragX !== null ? dragX : isChecked ? styles.travelPx : 0;

        return (
            <div
                data-style={surfaceStyle}
                className={cn(
                    "inline-flex justify-between items-center gap-3",
                    disabled && "opacity-50"
                )}
            >
                {leftLabel}

                <Switch.Root
                    ref={ref}
                    dir="ltr"
                    checked={isChecked}
                    onCheckedChange={(next) => {
                        if (suppressNextClickRef.current) return;
                        commitChecked(next);
                    }}
                    onClickCapture={(e) => {
                        if (suppressNextClickRef.current) {
                            e.preventDefault();
                            e.stopPropagation();
                            suppressNextClickRef.current = false;
                        }
                    }}
                    onPointerDown={(e) => {
                        if (disabled || e.button !== 0) return;
                        const initialX = isChecked ? styles.travelPx : 0;
                        dragStateRef.current = {
                            startX: e.clientX,
                            startChecked: isChecked,
                            hasMoved: false,
                            currentX: initialX,
                        };
                        setIsGrabbing(true);
                    }}
                    disabled={disabled}
                    className={cn(
                        "relative rounded-full cursor-pointer select-none touch-none",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                        styles.track,
                        className
                    )}
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            "glass-sm [backdrop-filter:none]! [-webkit-backdrop-filter:none]! absolute inset-0 rounded-full transition-colors duration-200 pointer-events-none",
                            activeChecked && "bg-(--aure-toggle-checked)!"
                        )}
                    />
                    <Switch.Thumb
                        style={{
                            transform: `translateX(${thumbTranslateX}px) scale(${
                                isGrabbing ? 1.55 : 1
                            })`,
                        }}
                        className={cn(
                            "absolute top-1/2 left-0.5 -translate-y-1/2 rounded-full z-10",
                            isGrabbing
                                ? "glass shadow-md"
                                : "bg-(--aure-toggle-thumb) shadow-sm",
                            dragX !== null
                                ? "transition-[background-color] duration-150"
                                : "transition-[transform,background-color] duration-200 ease-out",
                            styles.thumb
                        )}
                    />
                </Switch.Root>

                {rightLabel}
            </div>
        );
    }
);

Toggle.displayName = "Toggle";
export default Toggle;

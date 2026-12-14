"use client";

import { useEffect, useState } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export interface SliderProps {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    "aria-label"?: string;
}

export function Slider({
    value,
    onChange,
    min,
    max,
    step,
    disabled,
    surfaceStyle,
    className,
    "aria-label": ariaLabel,
}: SliderProps) {
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (!isDragging) return;

        const stopDragging = () => setIsDragging(false);
        window.addEventListener("pointerup", stopDragging);
        window.addEventListener("pointercancel", stopDragging);

        return () => {
            window.removeEventListener("pointerup", stopDragging);
            window.removeEventListener("pointercancel", stopDragging);
        };
    }, [isDragging]);

    const range = max - min;
    const rawPercent = range > 0 ? ((value - min) / range) * 100 : 0;
    const percent = Math.max(0, Math.min(100, rawPercent));
    const intervals =
        step > 0 && range > 0 ? Math.max(1, Math.round(range / step)) : 1;
    const halfThumb = "16px"; // half of w-8

    return (
        <div
            dir="ltr"
            data-style={surfaceStyle}
            className={cn(
                "relative w-full h-5 flex items-center",
                disabled && "opacity-50 pointer-events-none",
                className
            )}
        >
            <div className="absolute inset-0 rounded-full glass [backdrop-filter:none]! [-webkit-backdrop-filter:none]! bg-(--aure-inset-background)!">
                <div className="absolute inset-px rounded-full overflow-hidden pointer-events-none">
                    <div
                        className="absolute inset-y-0 left-0 bg-(--aure-slider-fill) rounded-l-full"
                        style={{ width: `${percent}%` }}
                    />

                    <div
                        className="absolute inset-0 grid pointer-events-none"
                        style={{ gridTemplateColumns: `repeat(${intervals}, 1fr)` }}
                    >
                        {Array.from({ length: intervals }).map((_, i) => (
                            <div
                                key={i}
                                className={`h-full ${
                                    i < intervals - 1
                                        ? "border-r border-(--aure-slider-tick) border-dashed"
                                        : ""
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                disabled={disabled}
                aria-label={ariaLabel}
                onPointerDown={() => setIsDragging(true)}
                onBlur={() => setIsDragging(false)}
                onChange={(e) => onChange(Number(e.target.value))}
                className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />

            <div
                className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 peer-focus-visible:[&>div]:ring-2 peer-focus-visible:[&>div]:ring-ring/60"
                style={{
                    left: `clamp(${halfThumb}, ${percent}%, calc(100% - ${halfThumb}))`,
                }}
            >
                <div
                    className={cn(
                        "h-5 w-8 rounded-full -translate-x-1/2 flex-center transition-[transform,scale,background-color] duration-150 ease-out",
                        isDragging
                            ? "glass shadow-md scale-[1.55]"
                            : "bg-(--aure-toggle-thumb) shadow-sm scale-100"
                    )}
                >
                    <div className="h-2 w-px bg-primary" />
                </div>
            </div>
        </div>
    );
}

export default Slider;

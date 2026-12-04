"use client";

import { useEffect, useState } from "react";
import { cn } from "../lib/cn";

export interface SliderProps {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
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
    const halfThumbPx = 20; // half of w-10 (40px)

    return (
        <div
            className={cn(
                "relative w-full h-8 flex items-center",
                disabled && "opacity-50 pointer-events-none",
                className
            )}
        >
            <div className="absolute inset-x-0 h-4 rounded-3xl glass bg-(--aure-inset-background)! overflow-hidden">
                <div
                    className="absolute inset-y-0 left-0 bg-(--aure-slider-fill) rounded-l-full"
                    style={{ width: `${percent}%` }}
                />

                <div
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 grid pointer-events-none"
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
                    left: `clamp(${halfThumbPx}px, ${percent}%, calc(100% - ${halfThumbPx}px))`,
                }}
            >
                <div
                    className={cn(
                        "h-8 w-10 rounded-full -translate-x-1/2 flex-center transition-[transform,scale] duration-150 ease-out",
                        isDragging
                            ? "glass scale-125"
                            : "bg-card dark:bg-secondary border border-(--aure-slider-thumb-border) shadow-md scale-100"
                    )}
                >
                    <div className="h-2.5 w-px bg-primary" />
                </div>
            </div>
        </div>
    );
}

export default Slider;

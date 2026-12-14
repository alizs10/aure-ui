import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    /** Controls the shimmer animation speed in seconds. */
    duration?: number;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export function Skeleton({
    className,
    duration = 1.5,
    surfaceStyle,
    style,
    ...props
}: SkeletonProps) {
    return (
        <div
            aria-hidden="true"
            data-style={surfaceStyle}
            className={cn(
                "relative overflow-hidden rounded-3xl glass bg-(--aure-inset-background)!",
                className
            )}
            style={
                {
                    ...style,
                    "--skeleton-duration": `${duration}s`,
                } as CSSProperties
            }
            {...props}
        >
            <div className="absolute inset-px rounded-[inherit] -translate-x-full animate-[skeleton-shimmer_var(--skeleton-duration)_ease-in-out_infinite] bg-linear-to-r from-transparent via-(--aure-skeleton-shimmer) to-transparent" />
        </div>
    );
}

export default Skeleton;

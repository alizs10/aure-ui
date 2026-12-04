import type { CSSProperties } from "react";
import { cn } from "../lib/cn";
import { Typography } from "./Typography";

export interface ProgressBarProps {
    value: number;
    fillClassName?: string;
    fillStyle?: CSSProperties;
    showThumb?: boolean;
    className?: string;
}

export function ProgressBar({
    value,
    fillClassName = "bg-(--aure-progress-fill)",
    fillStyle,
    showThumb = true,
    className,
}: ProgressBarProps) {
    const percent = Math.max(0, Math.min(100, value));
    const halfThumbPx = 24; // half of w-12 (48px)

    return (
        <div className={cn("relative w-full h-8 flex items-center", className)}>
            <div className="absolute inset-x-0 h-4 rounded-3xl glass bg-(--aure-inset-background)! overflow-hidden">
                <div
                    className={cn(
                        "absolute inset-y-0 left-0 rounded-full transition-[width] duration-1000 ease-linear",
                        fillClassName
                    )}
                    style={{ width: `${percent}%`, ...fillStyle }}
                />
            </div>

            {showThumb && (
                <div
                    className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 transition-[left] duration-1000 ease-linear"
                    style={{
                        left: `clamp(${halfThumbPx}px, ${percent}%, calc(100% - ${halfThumbPx}px))`,
                    }}
                >
                    <div className="h-8 w-12 rounded-full glass bg-(--aure-thumb-background)! flex-center -translate-x-1/2">
                        <Typography
                            variant="12"
                            weight="medium"
                            className="text-foreground tabular-nums"
                        >
                            {Math.round(percent)}%
                        </Typography>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProgressBar;

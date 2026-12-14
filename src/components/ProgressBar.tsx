import type { CSSProperties } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography, type TypographyVariant } from "./Typography";

export type ProgressBarSize = "sm" | "md" | "lg";

export interface ProgressBarProps {
    value: number;
    size?: ProgressBarSize;
    fillClassName?: string;
    fillStyle?: CSSProperties;
    showThumb?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
}

const sizeConfig: Record<
    ProgressBarSize,
    {
        containerWithThumb: string;
        containerNoThumb: string;
        track: string;
        thumb: string;
        halfThumb: string;
        labelVariant: TypographyVariant;
    }
> = {
    sm: {
        containerWithThumb: "h-5",
        containerNoThumb: "h-1.5",
        track: "h-1.5 rounded-full",
        thumb: "h-5 w-8",
        halfThumb: "calc(var(--spacing) * 4)",
        labelVariant: "10",
    },
    md: {
        containerWithThumb: "h-6",
        containerNoThumb: "h-4",
        track: "h-4 rounded-3xl",
        thumb: "h-6 w-[38px]",
        halfThumb: "19px",
        labelVariant: "11",
    },
    lg: {
        containerWithThumb: "h-7",
        containerNoThumb: "h-5",
        track: "h-5 rounded-3xl",
        thumb: "h-7 w-11",
        halfThumb: "calc(var(--spacing) * 5.5)",
        labelVariant: "12",
    },
};

export function ProgressBar({
    value,
    size = "md",
    fillClassName = "bg-(--aure-progress-fill)",
    fillStyle,
    showThumb = true,
    surfaceStyle,
    className,
}: ProgressBarProps) {
    const percent = Math.max(0, Math.min(100, value));
    const config = sizeConfig[size];

    return (
        <div
            dir="ltr"
            data-style={surfaceStyle}
            className={cn(
                "relative w-full flex items-center",
                showThumb ? config.containerWithThumb : config.containerNoThumb,
                className
            )}
        >
            <div
                className={cn(
                    "absolute inset-x-0 glass bg-(--aure-inset-background)! overflow-hidden",
                    config.track
                )}
            >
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
                        left: `clamp(${config.halfThumb}, ${percent}%, calc(100% - ${config.halfThumb}))`,
                    }}
                >
                    <div
                        className={cn(
                            "rounded-full glass flex-center -translate-x-1/2",
                            config.thumb
                        )}
                    >
                        <Typography
                            variant={config.labelVariant}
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

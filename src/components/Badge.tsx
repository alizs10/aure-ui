import React, { type HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export type BadgeVariant =
    | "default"
    | "secondary"
    | "destructive"
    | "warning"
    | "success"
    | "ghost"
    | "cherry"
    | "tangerine"
    | "lime"
    | "ocean"
    | "orchid"
    | "golden";

export type BadgeSize = "xs" | "sm" | "md" | "lg";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    withDot?: boolean;
    surfaceStyle?: UIStyle;
    children: React.ReactNode;
}

const SIZE_CONFIG = {
    xs: {
        container: "h-[18px] px-[6px] gap-[4px]",
        dot: "size-[4px]",
        typography: "10" as const,
    },
    sm: {
        container: "h-[20px] px-[8px] gap-[4px]",
        dot: "size-[6px]",
        typography: "11" as const,
    },
    md: {
        container: "h-[24px] px-[10px] gap-[6px]",
        dot: "size-[6px]",
        typography: "12" as const,
    },
    lg: {
        container: "h-[28px] px-[12px] gap-[6px]",
        dot: "size-[8px]",
        typography: "13" as const,
    },
} as const;

const TINTED_BADGE_BASE =
    "glass-sm bg-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--aure-badge-color)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
    default: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--primary)]`,
    secondary:
        "glass-sm bg-(--aure-badge-secondary)! text-(--aure-badge-secondary-fg)",
    destructive:
        "glass-sm bg-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--destructive)_56%,black)] dark:text-[color-mix(in_srgb,var(--destructive)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
    warning:
        "glass-sm bg-[color-mix(in_srgb,var(--warning)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--warning)_50%,black)] dark:text-[color-mix(in_srgb,var(--warning)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
    success:
        "glass-sm bg-[color-mix(in_srgb,var(--success)_var(--aure-badge-mix),var(--aure-mix-base))]! text-[color-mix(in_srgb,var(--success)_52%,black)] dark:text-[color-mix(in_srgb,var(--success)_var(--aure-badge-text-mix),var(--aure-badge-text-base))]",
    ghost:
        "bg-(--aure-badge-ghost) text-(--aure-badge-ghost-fg)",
    cherry: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-cherry)]`,
    tangerine: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-tangerine)]`,
    lime: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-lime)]`,
    ocean: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-ocean)]`,
    orchid: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-orchid)]`,
    golden: `${TINTED_BADGE_BASE} [--aure-badge-color:var(--accent-golden)]`,
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
    default: "bg-primary",
    secondary: "bg-(--aure-badge-dot-muted)",
    ghost: "bg-(--aure-badge-dot-muted)",
    destructive: "bg-destructive",
    warning: "bg-warning",
    success: "bg-success",
    cherry: "bg-cherry",
    tangerine: "bg-tangerine",
    lime: "bg-lime-accent",
    ocean: "bg-ocean",
    orchid: "bg-orchid",
    golden: "bg-golden",
};

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    (
        {
            className,
            variant = "default",
            size = "md",
            withDot = false,
            surfaceStyle,
            children,
            ...props
        },
        ref
    ) => {
        const config = SIZE_CONFIG[size];

        return (
            <div
                ref={ref}
                data-style={surfaceStyle}
                className={cn(
                    "inline-flex items-center justify-center rounded-full select-none transition-colors",
                    config.container,
                    VARIANT_CLASSES[variant],
                    className
                )}
                {...props}
            >
                {withDot && (
                    <span
                        className={cn(
                            "rounded-full shrink-0",
                            config.dot,
                            DOT_CLASSES[variant]
                        )}
                    />
                )}

                <Typography
                    variant={config.typography}
                    weight="medium"
                    className="leading-none tracking-wide whitespace-nowrap"
                >
                    {children}
                </Typography>
            </div>
        );
    }
);

Badge.displayName = "Badge";
export default Badge;

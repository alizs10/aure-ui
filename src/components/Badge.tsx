import React, { isValidElement, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { getCustomPaddingClasses } from "../lib/padding";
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
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    surfaceStyle?: UIStyle;
    children: React.ReactNode;
}

const SIZE_CONFIG = {
    xs: {
        container: "aure-badge--xs",
        dot: "size-[4px]",
        typography: "10" as const,
    },
    sm: {
        container: "aure-badge--sm",
        dot: "size-[6px]",
        typography: "11" as const,
    },
    md: {
        container: "aure-badge--md",
        dot: "size-[6px]",
        typography: "12" as const,
    },
    lg: {
        container: "aure-badge--lg",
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

function renderBadgeIcon(icon: ReactNode): ReactNode {
    if (!icon) return null;
    if (
        isValidElement<{ className?: string }>(icon) &&
        /\baure-badge__icon\b/.test(icon.props.className ?? "")
    ) {
        return icon;
    }
    return <span className="aure-badge__icon">{icon}</span>;
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    (
        {
            className,
            variant = "default",
            size = "md",
            withDot = false,
            leftIcon,
            rightIcon,
            surfaceStyle,
            children,
            ...props
        },
        ref
    ) => {
        const config = SIZE_CONFIG[size];
        const customPaddingClasses = getCustomPaddingClasses(className, "aure-badge");

        return (
            <div
                ref={ref}
                data-style={surfaceStyle}
                className={cn(
                    "aure-badge transition-colors",
                    config.container,
                    VARIANT_CLASSES[variant],
                    customPaddingClasses,
                    className
                )}
                {...props}
            >
                {withDot && (
                    <span
                        aria-hidden="true"
                        className={cn(
                            "aure-badge__icon rounded-full shrink-0",
                            config.dot,
                            DOT_CLASSES[variant]
                        )}
                    />
                )}

                {renderBadgeIcon(leftIcon)}

                <Typography
                    variant={config.typography}
                    weight="medium"
                    className="aure-badge__label leading-none tracking-wide whitespace-nowrap"
                >
                    {children}
                </Typography>

                {renderBadgeIcon(rightIcon)}
            </div>
        );
    }
);

Badge.displayName = "Badge";
export default Badge;

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Skeleton } from "./Skeleton";
import { Typography } from "./Typography";

export type ResultVariant = "default" | "success" | "error" | "warning";

export interface ResultProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Visual status variant for the icon container. */
    variant?: ResultVariant;
    /** Optional icon displayed at the top of the card. */
    icon?: ReactNode;
    /** Optional heading text or node. */
    title?: ReactNode;
    /** Optional supporting description text or node. */
    description?: ReactNode;
    /** When true, renders a Skeleton loading state inside the card. */
    loading?: boolean;
    /** Optional action buttons or extra content rendered below the description. */
    children?: ReactNode;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

const iconContainerVariants: Record<ResultVariant, string> = {
    default: "bg-(--aure-inset-background) text-muted-foreground",
    success: "bg-success/15 text-success",
    error: "bg-destructive/15 text-destructive",
    warning: "bg-warning/15 text-warning",
};

export function Result({
    variant = "default",
    icon,
    title,
    description,
    loading = false,
    children,
    surfaceStyle,
    className,
    ...props
}: ResultProps) {
    if (loading) {
        return (
            <div
                role="status"
                aria-busy="true"
                aria-label="Loading"
                data-style={surfaceStyle}
                className={cn(
                    "glass rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center gap-3",
                    className
                )}
                {...props}
            >
                <Skeleton className="size-12 rounded-full" />
                <div className="flex flex-col items-center gap-2 w-full mt-1">
                    <Skeleton className="h-5 w-40 rounded-full" />
                    <Skeleton className="h-3.5 w-64 max-w-full rounded-full" />
                    <Skeleton className="h-3.5 w-48 max-w-full rounded-full" />
                </div>
            </div>
        );
    }

    return (
        <div
            data-style={surfaceStyle}
            className={cn(
                "glass rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center text-center gap-3",
                className
            )}
            {...props}
        >
            {icon != null && (
                <div
                    className={cn(
                        "size-12 rounded-full flex items-center justify-center shrink-0 [&>svg]:size-6",
                        iconContainerVariants[variant]
                    )}
                >
                    {icon}
                </div>
            )}

            {(title != null || description != null) && (
                <div className="flex flex-col items-center gap-1 max-w-md">
                    {title != null && (
                        <Typography as="div" variant="lg" weight="semibold">
                            {title}
                        </Typography>
                    )}
                    {description != null && (
                        <Typography
                            as="div"
                            variant="sm"
                            className="text-muted-foreground"
                        >
                            {description}
                        </Typography>
                    )}
                </div>
            )}

            {children != null && (
                <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                    {children}
                </div>
            )}
        </div>
    );
}

export default Result;

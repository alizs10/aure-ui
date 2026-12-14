"use client";

import type { ReactNode } from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export interface CollapsibleProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}

export function Collapsible({
    open,
    defaultOpen,
    onOpenChange,
    disabled = false,
    surfaceStyle,
    className,
    children,
}: CollapsibleProps) {
    return (
        <BaseCollapsible.Root
            data-style={surfaceStyle}
            open={open}
            defaultOpen={defaultOpen}
            onOpenChange={(nextOpen) => onOpenChange?.(nextOpen)}
            disabled={disabled}
            className={cn("w-full", className)}
        >
            {children}
        </BaseCollapsible.Root>
    );
}

export interface CollapsibleTriggerProps {
    children: ReactNode;
    hideIcon?: boolean;
    icon?: ReactNode;
    className?: string;
}

export function CollapsibleTrigger({
    children,
    hideIcon = false,
    icon,
    className,
}: CollapsibleTriggerProps) {
    return (
        <BaseCollapsible.Trigger
            className={cn(
                "group w-full flex-center-between gap-2 text-start cursor-pointer",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl",
                className
            )}
        >
            <div className="min-w-0 flex-1">{children}</div>
            {!hideIcon &&
                (icon ?? (
                    <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180" />
                ))}
        </BaseCollapsible.Trigger>
    );
}

export interface CollapsiblePanelProps {
    children: ReactNode;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    className?: string;
}

export function CollapsiblePanel({
    children,
    keepMounted,
    hiddenUntilFound,
    className,
}: CollapsiblePanelProps) {
    return (
        <BaseCollapsible.Panel
            keepMounted={keepMounted}
            hiddenUntilFound={hiddenUntilFound}
            className={cn(
                "h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out",
                "data-starting-style:h-0 data-starting-style:opacity-0",
                "data-ending-style:h-0 data-ending-style:opacity-0",
                className
            )}
        >
            {children}
        </BaseCollapsible.Panel>
    );
}

export default Collapsible;

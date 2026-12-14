"use client";

import type { ReactNode } from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export interface AccordionProps<T = string> {
    value?: T[];
    defaultValue?: T[];
    onValueChange?: (value: T[]) => void;
    multiple?: boolean;
    disabled?: boolean;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}

export function Accordion<T = string>({
    value,
    defaultValue,
    onValueChange,
    multiple = false,
    disabled = false,
    keepMounted,
    hiddenUntilFound,
    surfaceStyle,
    className,
    children,
}: AccordionProps<T>) {
    return (
        <BaseAccordion.Root<T>
            data-style={surfaceStyle}
            value={value}
            defaultValue={defaultValue}
            onValueChange={(nextValue) => onValueChange?.(nextValue)}
            multiple={multiple}
            disabled={disabled}
            keepMounted={keepMounted}
            hiddenUntilFound={hiddenUntilFound}
            className={cn("flex flex-col gap-2 w-full", className)}
        >
            {children}
        </BaseAccordion.Root>
    );
}

export interface AccordionItemProps<T = string> {
    value: T;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}

export function AccordionItem<T = string>({
    value,
    disabled,
    surfaceStyle,
    className,
    children,
}: AccordionItemProps<T>) {
    return (
        <BaseAccordion.Item
            data-style={surfaceStyle}
            value={value}
            disabled={disabled}
            className={cn("rounded-3xl glass overflow-hidden", className)}
        >
            {children}
        </BaseAccordion.Item>
    );
}

export interface AccordionTriggerProps {
    children: ReactNode;
    hideIcon?: boolean;
    icon?: ReactNode;
    className?: string;
}

export function AccordionTrigger({
    children,
    hideIcon = false,
    icon,
    className,
}: AccordionTriggerProps) {
    return (
        <BaseAccordion.Header className="m-0">
            <BaseAccordion.Trigger
                className={cn(
                    "group w-full flex-center-between gap-2 px-4 py-3 text-start cursor-pointer",
                    "transition-colors hover:bg-(--aure-btn-ghost-hover)",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    className
                )}
            >
                <div className="min-w-0 flex-1">{children}</div>
                {!hideIcon &&
                    (icon ?? (
                        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180" />
                    ))}
            </BaseAccordion.Trigger>
        </BaseAccordion.Header>
    );
}

export interface AccordionPanelProps {
    children: ReactNode;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    className?: string;
}

export function AccordionPanel({
    children,
    keepMounted,
    hiddenUntilFound,
    className,
}: AccordionPanelProps) {
    return (
        <BaseAccordion.Panel
            keepMounted={keepMounted}
            hiddenUntilFound={hiddenUntilFound}
            className={cn(
                "h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out",
                "data-starting-style:h-0 data-starting-style:opacity-0",
                "data-ending-style:h-0 data-ending-style:opacity-0",
                className
            )}
        >
            <div className="px-4 pb-3 pt-1">{children}</div>
        </BaseAccordion.Panel>
    );
}

export default Accordion;

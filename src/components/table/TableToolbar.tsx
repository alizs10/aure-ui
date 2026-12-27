"use client";

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { TextInput } from "../TextInput";

export type TableToolbarVariant = "glass" | "ghost";

export interface TableToolbarProps extends HTMLAttributes<HTMLDivElement> {
    /** Controlled search input value. */
    searchValue?: string;
    /** Called with the new search query string. */
    onSearchChange?: (value: string) => void;
    /** Placeholder text for the search input. */
    searchPlaceholder?: string;
    /** Explicitly show/hide the search input (defaults to true when `onSearchChange` is provided). */
    showSearch?: boolean;
    /** Number of currently selected rows. */
    selectedCount?: number;
    /** Formatter for the selection count badge. */
    selectedLabel?: (count: number) => ReactNode;
    /** Optional callback to clear the active selection. */
    onClearSelection?: () => void;
    /** Label for the clear-selection button. */
    clearSelectionLabel?: string;
    /** Action controls displayed when `selectedCount > 0`. */
    bulkActions?: ReactNode;
    /** Custom content rendered at the start of the toolbar (after search). */
    leftContent?: ReactNode;
    /** Custom content rendered at the end of the toolbar. */
    rightContent?: ReactNode;
    /** `"glass"` wraps the toolbar in a `rounded-3xl` glass surface; `"ghost"` omits the outer surface. */
    variant?: TableToolbarVariant;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export const TableToolbar = forwardRef<HTMLDivElement, TableToolbarProps>(
    function TableToolbar(
        {
            searchValue = "",
            onSearchChange,
            searchPlaceholder = "Search...",
            showSearch,
            selectedCount = 0,
            selectedLabel = (count) => `${count} selected`,
            onClearSelection,
            clearSelectionLabel = "Clear",
            bulkActions,
            leftContent,
            rightContent,
            variant = "ghost",
            surfaceStyle,
            className,
            children,
            ...props
        },
        ref
    ) {
        const hasSearch = showSearch ?? typeof onSearchChange === "function";
        const hasSelection = selectedCount > 0;

        return (
            <div
                ref={ref}
                data-style={surfaceStyle}
                className={cn(
                    "relative w-full",
                    variant === "glass" && "rounded-3xl px-4 py-3",
                    className
                )}
                {...props}
            >
                {variant === "glass" && (
                    <div
                        aria-hidden="true"
                        className="glass absolute inset-0 rounded-[inherit] pointer-events-none"
                    />
                )}
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
                        {hasSearch && (
                            <div className="w-full sm:w-64 max-w-full">
                                <TextInput
                                    value={searchValue}
                                    onChange={(e) =>
                                        onSearchChange?.(e.target.value)
                                    }
                                    placeholder={searchPlaceholder}
                                    surfaceStyle={surfaceStyle}
                                    aria-label={searchPlaceholder}
                                    className="ps-9 pe-9 py-1.5 md:py-2 text-xs md:text-sm"
                                >
                                    <Search
                                        aria-hidden="true"
                                        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                                    />
                                    {searchValue.length > 0 && onSearchChange && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-xs"
                                            surfaceStyle={surfaceStyle}
                                            aria-label="Clear search"
                                            onClick={() => onSearchChange("")}
                                            className="absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="size-3.5" />
                                        </Button>
                                    )}
                                </TextInput>
                            </div>
                        )}

                        {hasSelection && (
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge
                                    variant="default"
                                    size="md"
                                    surfaceStyle={surfaceStyle}
                                >
                                    {selectedLabel(selectedCount)}
                                </Badge>
                                {bulkActions}
                                {onClearSelection && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="xs"
                                        surfaceStyle={surfaceStyle}
                                        onClick={onClearSelection}
                                    >
                                        {clearSelectionLabel}
                                    </Button>
                                )}
                            </div>
                        )}

                        {leftContent}
                    </div>

                    {(rightContent || children) && (
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {rightContent}
                            {children}
                        </div>
                    )}
                </div>
            </div>
        );
    }
);

TableToolbar.displayName = "TableToolbar";
export default TableToolbar;

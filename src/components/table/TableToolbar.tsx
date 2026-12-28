"use client";

import {
    forwardRef,
    useEffect,
    useRef,
    useState,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import {
    ArrowDownWideNarrow,
    ArrowUpDown,
    ArrowUpNarrowWide,
    Filter,
    RotateCcw,
    Search,
    X,
} from "lucide-react";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Dropdown, type DropdownValue } from "../Dropdown";
import { TextInput } from "../TextInput";

export type TableToolbarVariant = "glass" | "ghost";
export type TableToolbarSize = "xs" | "sm" | "md" | "lg";
export type TableFilterValue = DropdownValue;

export interface TableFilterOption {
    label: string;
    value: TableFilterValue;
}

export interface TableFilter {
    key: string;
    label: string;
    options: readonly TableFilterOption[];
    placeholder?: string;
}

export interface TableSortField {
    label: string;
    value: string;
}

export type TableFilterValues = Record<string, TableFilterValue>;

export interface TableToolbarProps extends HTMLAttributes<HTMLDivElement> {
    /** Controlled search input value. */
    searchValue?: string;
    /** Called with the new search query string. */
    onSearchChange?: (value: string) => void;
    /** Placeholder text for the search input. */
    searchPlaceholder?: string;
    /** Delay in milliseconds before `onSearchChange` fires while typing (0 = immediate). */
    searchDebounceMs?: number;
    /** Explicitly show/hide the search input (defaults to true when `onSearchChange` is provided). */
    showSearch?: boolean;

    /** Structured dropdown filters rendered in the toolbar. */
    filters?: readonly TableFilter[];
    /** Active filter values keyed by `TableFilter.key`. */
    filterValues?: TableFilterValues;
    /** Called when any structured filter changes. */
    onFiltersChange?: (values: TableFilterValues) => void;

    /** Sortable field options rendered as a toolbar sort-by dropdown. */
    sortFields?: readonly TableSortField[];
    /** Active sort field value. */
    sortBy?: string;
    /** Active sort direction. */
    sortDirection?: "asc" | "desc";
    /** Called when the toolbar sort-by dropdown changes. */
    onSortByChange?: (sortBy: string) => void;
    /** Called when the toolbar sort-direction dropdown changes. */
    onSortDirectionChange?: (direction: "asc" | "desc") => void;
    /** Placeholder label when no `sortBy` is selected. */
    sortPlaceholder?: string;
    /** Custom labels for `"asc"` and `"desc"` in the sort direction dropdown. */
    sortDirectionLabels?: { asc?: string; desc?: string };

    /** Default sort field used to detect whether sort state has changed for the Reset button. */
    defaultSortBy?: string;
    /** Default sort direction used to detect whether sort state has changed for the Reset button. */
    defaultSortDirection?: "asc" | "desc";
    /** Explicitly show/hide the Reset button (auto-shown when search/filters/sort are active). */
    showReset?: boolean;
    /** Callback invoked when the Reset button is clicked. */
    onReset?: () => void;
    /** Label for the Reset button. */
    resetLabel?: string;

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
    /** Custom content rendered at the start of the toolbar (after search & filters). */
    leftContent?: ReactNode;
    /** Custom content rendered at the end of the toolbar. */
    rightContent?: ReactNode;
    /** `"glass"` wraps the toolbar in a `rounded-3xl` glass surface; `"ghost"` omits the outer surface. */
    variant?: TableToolbarVariant;
    /** Control height and typography preset (`"xs" | "sm" | "md" | "lg"`), shared across search, filters, sort, and reset. */
    size?: TableToolbarSize;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export const TableToolbar = forwardRef<HTMLDivElement, TableToolbarProps>(
    function TableToolbar(
        {
            searchValue = "",
            onSearchChange,
            searchPlaceholder = "Search...",
            searchDebounceMs = 0,
            showSearch,
            filters,
            filterValues,
            onFiltersChange,
            sortFields,
            sortBy,
            sortDirection,
            onSortByChange,
            onSortDirectionChange,
            sortPlaceholder = "Sort by",
            sortDirectionLabels,
            defaultSortBy,
            defaultSortDirection,
            showReset,
            onReset,
            resetLabel = "Reset",
            selectedCount = 0,
            selectedLabel = (count) => `${count} selected`,
            onClearSelection,
            clearSelectionLabel = "Clear",
            bulkActions,
            leftContent,
            rightContent,
            variant = "ghost",
            size = "sm",
            surfaceStyle,
            className,
            children,
            ...props
        },
        ref
    ) {
        const [localSearch, setLocalSearch] = useState(searchValue);
        const lastEmittedSearchRef = useRef(searchValue);
        const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
            null
        );

        useEffect(() => {
            if (searchValue !== lastEmittedSearchRef.current) {
                if (debounceTimerRef.current) {
                    clearTimeout(debounceTimerRef.current);
                    debounceTimerRef.current = null;
                }
                lastEmittedSearchRef.current = searchValue;
                setLocalSearch(searchValue);
            }
        }, [searchValue]);

        useEffect(() => {
            return () => {
                if (debounceTimerRef.current) {
                    clearTimeout(debounceTimerRef.current);
                }
            };
        }, []);

        const emitSearchImmediate = (next: string) => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
                debounceTimerRef.current = null;
            }
            lastEmittedSearchRef.current = next;
            onSearchChange?.(next);
        };

        const handleSearchInput = (next: string) => {
            setLocalSearch(next);
            if (!onSearchChange) return;

            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }

            if (searchDebounceMs > 0) {
                debounceTimerRef.current = setTimeout(() => {
                    debounceTimerRef.current = null;
                    lastEmittedSearchRef.current = next;
                    onSearchChange(next);
                }, searchDebounceMs);
            } else {
                lastEmittedSearchRef.current = next;
                onSearchChange(next);
            }
        };

        const hasSearch = showSearch ?? typeof onSearchChange === "function";
        const hasFilters = Boolean(filters && filters.length > 0);
        const hasSortFields = Boolean(sortFields && sortFields.length > 0);
        const hasSelection = selectedCount > 0;

        const hasActiveFilterValues = Object.values(filterValues ?? {}).some(
            (v) => v !== undefined
        );
        const hasNonDefaultSort =
            hasSortFields &&
            ((defaultSortBy !== undefined && sortBy !== defaultSortBy) ||
                (defaultSortDirection !== undefined &&
                    sortDirection !== defaultSortDirection) ||
                (defaultSortBy === undefined && sortBy !== undefined));

        const hasActiveState =
            localSearch.trim().length > 0 ||
            hasActiveFilterValues ||
            hasNonDefaultSort;

        const shouldShowReset =
            showReset ??
            (hasActiveState &&
                Boolean(onReset || onSearchChange || onFiltersChange));

        const handleReset = () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
                debounceTimerRef.current = null;
            }
            setLocalSearch("");
            lastEmittedSearchRef.current = "";

            if (onReset) {
                onReset();
                return;
            }

            if (localSearch.length > 0) {
                onSearchChange?.("");
            }
            if (hasActiveFilterValues) {
                onFiltersChange?.({});
            }
        };

        const directionOptions = [
            {
                label: sortDirectionLabels?.asc ?? "Ascending",
                value: "asc" as const,
            },
            {
                label: sortDirectionLabels?.desc ?? "Descending",
                value: "desc" as const,
            },
        ];

        const activeDirection = sortDirection ?? "desc";

        return (
            <div
                ref={ref}
                data-style={surfaceStyle}
                className={cn(
                    "relative w-full min-w-0",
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
                <div className="relative flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                        {hasSearch && (
                            <div className="w-full sm:w-64 max-w-full">
                                <TextInput
                                    size={size}
                                    value={localSearch}
                                    onChange={(e) =>
                                        handleSearchInput(e.target.value)
                                    }
                                    placeholder={searchPlaceholder}
                                    surfaceStyle={surfaceStyle}
                                    aria-label={searchPlaceholder}
                                    leftIcon={<Search />}
                                    rightAction={
                                        localSearch.length > 0 && onSearchChange ? (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-xs"
                                                surfaceStyle={surfaceStyle}
                                                aria-label="Clear search"
                                                onClick={() => {
                                                    setLocalSearch("");
                                                    emitSearchImmediate("");
                                                }}
                                                className="text-muted-foreground hover:text-foreground"
                                            >
                                                <X className="size-3.5" />
                                            </Button>
                                        ) : undefined
                                    }
                                />
                            </div>
                        )}

                        {hasFilters &&
                            filters!.map((filter) => (
                                <Dropdown
                                    key={filter.key}
                                    size={size}
                                    value={filterValues?.[filter.key]}
                                    options={filter.options}
                                    placeholder={
                                        filter.placeholder ?? filter.label
                                    }
                                    leftIcon={
                                        <Filter className="size-3.5 text-muted-foreground" />
                                    }
                                    align="start"
                                    surfaceStyle={surfaceStyle}
                                    onValueChange={(nextVal) => {
                                        const nextFilters: TableFilterValues = {
                                            ...filterValues,
                                        };
                                        if (nextVal === undefined) {
                                            delete nextFilters[filter.key];
                                        } else {
                                            nextFilters[filter.key] = nextVal;
                                        }
                                        onFiltersChange?.(nextFilters);
                                    }}
                                />
                            ))}

                        {hasSortFields && (
                            <div className="flex flex-wrap items-center gap-2">
                                <Dropdown
                                    size={size}
                                    value={sortBy}
                                    options={sortFields!}
                                    placeholder={sortPlaceholder}
                                    leftIcon={
                                        <ArrowUpDown className="size-3.5 text-muted-foreground" />
                                    }
                                    align="start"
                                    surfaceStyle={surfaceStyle}
                                    onValueChange={(nextField) => {
                                        if (typeof nextField === "string") {
                                            onSortByChange?.(nextField);
                                        }
                                    }}
                                />
                                <Dropdown<"asc" | "desc">
                                    size={size}
                                    value={activeDirection}
                                    options={directionOptions}
                                    leftIcon={
                                        activeDirection === "asc" ? (
                                            <ArrowUpNarrowWide className="size-3.5 text-muted-foreground" />
                                        ) : (
                                            <ArrowDownWideNarrow className="size-3.5 text-muted-foreground" />
                                        )
                                    }
                                    align="start"
                                    surfaceStyle={surfaceStyle}
                                    onValueChange={(nextDir) => {
                                        if (
                                            nextDir === "asc" ||
                                            nextDir === "desc"
                                        ) {
                                            onSortDirectionChange?.(nextDir);
                                        }
                                    }}
                                />
                            </div>
                        )}

                        {shouldShowReset && (
                            <Button
                                type="button"
                                variant="destructive"
                                size={size}
                                surfaceStyle={surfaceStyle}
                                leftIcon={<RotateCcw className="size-3.5" />}
                                onClick={handleReset}
                            >
                                {resetLabel}
                            </Button>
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
                        <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 w-full sm:w-auto">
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

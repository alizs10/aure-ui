"use client";

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";
import { Dropdown } from "../Dropdown";
import {
    Pagination,
    type PaginationSize,
    type PaginationVariant,
} from "../Pagination";
import { Skeleton } from "../Skeleton";
import { Typography } from "../Typography";

export type TablePaginationVariant = "glass" | "ghost";

export interface TablePaginationSummary {
    from: number;
    to: number;
    total: number;
    page: number;
    totalPages: number;
}

export interface TablePaginationProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    /** Current 1-indexed page number. */
    page: number;
    /** Total number of pages (computed from `totalItems` / `pageSize` when omitted). */
    totalPages?: number;
    /** Total number of records across all pages. */
    totalItems?: number;
    /** Active number of rows per page. */
    pageSize?: number;
    /** Selectable rows-per-page options. */
    pageSizeOptions?: readonly number[];
    /** Called when the active page changes. */
    onPageChange: (page: number) => void;
    /** Called when the user chooses a different page size. */
    onPageSizeChange?: (pageSize: number) => void;
    /** Custom summary formatter; defaults to `"Showing X–Y of Z"` or `"Page X of Y"`. */
    formatSummary?: (info: TablePaginationSummary) => ReactNode;
    /** Label next to the page-size dropdown. */
    pageSizeLabel?: string;
    /** Controls visibility of the rows-per-page dropdown (defaults to true when `onPageSizeChange` is provided). */
    showPageSizeSelector?: boolean;
    /** Size preset forwarded to `Pagination`. */
    size?: PaginationSize;
    /** Visual variant for the inner `Pagination` control. */
    paginationVariant?: PaginationVariant;
    /** `"glass"` wraps the entire bar in a `rounded-3xl` glass surface; `"ghost"` omits the outer container surface. */
    variant?: TablePaginationVariant;
    /** Show first/last jump buttons on `Pagination`. */
    showFirstLast?: boolean;
    /** Number of sibling pages on each side of the active page. */
    siblingCount?: number;
    /** Number of boundary pages on each end. */
    boundaryCount?: number;
    /** Compact `page / totalPages` pagination layout. */
    compact?: boolean;
    /** Render skeleton placeholders for summary and pagination controls while fetching. */
    loading?: boolean;
    /** Disable pagination and page-size controls. */
    disabled?: boolean;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export const TablePagination = forwardRef<HTMLDivElement, TablePaginationProps>(
    function TablePagination(
        {
            page,
            totalPages,
            totalItems,
            pageSize = 10,
            pageSizeOptions = [5, 10, 20, 50],
            onPageChange,
            onPageSizeChange,
            formatSummary,
            pageSizeLabel = "Rows",
            showPageSizeSelector,
            size = "sm",
            paginationVariant = "glass",
            variant = "ghost",
            showFirstLast = false,
            siblingCount = 1,
            boundaryCount = 1,
            compact = false,
            loading = false,
            disabled = false,
            surfaceStyle,
            className,
            ...props
        },
        ref
    ) {
        const safePageSize = Math.max(1, pageSize);
        const resolvedTotalPages = Math.max(
            1,
            totalPages ??
                (typeof totalItems === "number"
                    ? Math.ceil(totalItems / safePageSize)
                    : 1)
        );
        const safePage = Math.min(Math.max(1, page), resolvedTotalPages);
        const safeTotal = totalItems ?? 0;
        const from = safeTotal === 0 ? 0 : (safePage - 1) * safePageSize + 1;
        const to =
            safeTotal === 0 ? 0 : Math.min(safePage * safePageSize, safeTotal);

        const summaryInfo: TablePaginationSummary = {
            from,
            to,
            total: safeTotal,
            page: safePage,
            totalPages: resolvedTotalPages,
        };

        const defaultSummary =
            typeof totalItems === "number"
                ? totalItems === 0
                    ? "0 results"
                    : `Showing ${from}–${to} of ${totalItems}`
                : `Page ${safePage} of ${resolvedTotalPages}`;

        const hasPageSizeSelector =
            showPageSizeSelector ?? typeof onPageSizeChange === "function";

        const dropdownOptions = pageSizeOptions.map((n) => ({
            label: String(n),
            value: n,
        }));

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
                <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    {loading ? (
                        <>
                            <div
                                role="status"
                                aria-busy="true"
                                aria-label="Loading pagination"
                                className="flex flex-wrap items-center justify-between sm:justify-start gap-3 w-full sm:w-auto"
                            >
                                <Skeleton
                                    surfaceStyle={surfaceStyle}
                                    className="h-4 w-36 rounded-full"
                                />
                                {hasPageSizeSelector && (
                                    <Skeleton
                                        surfaceStyle={surfaceStyle}
                                        className="h-8 w-20 rounded-full"
                                    />
                                )}
                            </div>
                            <div className="flex items-center justify-center sm:justify-end gap-1.5 w-full sm:w-auto">
                                <Skeleton
                                    surfaceStyle={surfaceStyle}
                                    className="size-8 rounded-full"
                                />
                                <Skeleton
                                    surfaceStyle={surfaceStyle}
                                    className="h-8 w-28 rounded-full"
                                />
                                <Skeleton
                                    surfaceStyle={surfaceStyle}
                                    className="size-8 rounded-full"
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground tabular-nums"
                                >
                                    {formatSummary
                                        ? formatSummary(summaryInfo)
                                        : defaultSummary}
                                </Typography>

                                {hasPageSizeSelector && onPageSizeChange && (
                                    <div className="flex items-center gap-1.5">
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            {pageSizeLabel}
                                        </Typography>
                                        <Dropdown
                                            value={safePageSize}
                                            options={dropdownOptions}
                                            onValueChange={(nextSize) => {
                                                onPageSizeChange(Number(nextSize));
                                            }}
                                            side="top"
                                            align="end"
                                            disabled={disabled}
                                            surfaceStyle={surfaceStyle}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-center sm:justify-end w-full sm:w-auto overflow-x-auto scrollbar-hide">
                                <Pagination
                                    page={safePage}
                                    totalPages={resolvedTotalPages}
                                    onPageChange={onPageChange}
                                    size={size}
                                    variant={paginationVariant}
                                    showFirstLast={showFirstLast}
                                    siblingCount={siblingCount}
                                    boundaryCount={boundaryCount}
                                    compact={compact}
                                    disabled={disabled}
                                    surfaceStyle={surfaceStyle}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    }
);

TablePagination.displayName = "TablePagination";
export default TablePagination;

"use client";

import {
    forwardRef,
    useMemo,
    useState,
    type HTMLAttributes,
} from "react";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    MoreHorizontal,
} from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Button, type ButtonSize } from "./Button";
import { Typography } from "./Typography";

export type PaginationSize = "xs" | "sm" | "md" | "lg";
export type PaginationVariant = "glass" | "ghost";

export type PaginationItem =
    | { type: "page"; page: number }
    | { type: "ellipsis"; key: "start-ellipsis" | "end-ellipsis" };

function range(start: number, end: number): number[] {
    if (end < start) return [];
    const length = end - start + 1;
    return Array.from({ length }, (_, i) => start + i);
}

export function getPaginationItems(
    page: number,
    totalPages: number,
    siblingCount = 1,
    boundaryCount = 1
): PaginationItem[] {
    const safeTotal = Math.max(1, Math.floor(totalPages));
    const safePage = Math.min(Math.max(1, Math.floor(page)), safeTotal);
    const safeSibling = Math.max(0, Math.floor(siblingCount));
    const safeBoundary = Math.max(0, Math.floor(boundaryCount));

    const startPages = range(1, Math.min(safeBoundary, safeTotal));
    const endPages = range(
        Math.max(safeTotal - safeBoundary + 1, safeBoundary + 1),
        safeTotal
    );

    const siblingsStart = Math.max(
        Math.min(
            safePage - safeSibling,
            safeTotal - safeBoundary - safeSibling * 2 - 1
        ),
        safeBoundary + 2
    );

    const siblingsEnd = Math.min(
        Math.max(
            safePage + safeSibling,
            safeBoundary + safeSibling * 2 + 2
        ),
        endPages.length > 0 ? endPages[0] - 2 : safeTotal - 1
    );

    const items: PaginationItem[] = [];

    for (const p of startPages) {
        items.push({ type: "page", page: p });
    }

    if (siblingsStart > safeBoundary + 2) {
        items.push({ type: "ellipsis", key: "start-ellipsis" });
    } else if (safeBoundary + 1 < safeTotal - safeBoundary) {
        items.push({ type: "page", page: safeBoundary + 1 });
    }

    for (const p of range(siblingsStart, siblingsEnd)) {
        items.push({ type: "page", page: p });
    }

    if (siblingsEnd < safeTotal - safeBoundary - 1) {
        items.push({ type: "ellipsis", key: "end-ellipsis" });
    } else if (safeTotal - safeBoundary > safeBoundary) {
        items.push({ type: "page", page: safeTotal - safeBoundary });
    }

    for (const p of endPages) {
        items.push({ type: "page", page: p });
    }

    return items;
}

const BUTTON_SIZE_MAP: Record<
    PaginationSize,
    { icon: ButtonSize; iconSize: string; text: "xxs" | "xs" | "sm" }
> = {
    xs: { icon: "icon-xs", iconSize: "size-3", text: "xxs" },
    sm: { icon: "icon-sm", iconSize: "size-3.5", text: "xs" },
    md: { icon: "icon", iconSize: "size-4", text: "xs" },
    lg: { icon: "icon-lg", iconSize: "size-4.5", text: "sm" },
};

export interface PaginationProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
    /** Controlled current page (1-indexed). */
    page?: number;
    /** Initial page for uncontrolled mode. */
    defaultPage?: number;
    /** Total number of pages (>= 1). */
    totalPages: number;
    /** Called when the user selects a new page. */
    onPageChange?: (page: number) => void;
    /** Number of sibling pages displayed on each side of the current page. */
    siblingCount?: number;
    /** Number of boundary pages always displayed at the start and end. */
    boundaryCount?: number;
    /** Button size preset matching `Button` sizes. */
    size?: PaginationSize;
    /** `"glass"` wraps controls in an inset glass pill; `"ghost"` renders without a container surface. */
    variant?: PaginationVariant;
    /** Show jump-to-first and jump-to-last buttons. */
    showFirstLast?: boolean;
    /** Show previous and next page buttons. */
    showPrevNext?: boolean;
    /** Compact layout showing Prev, `page / totalPages`, and Next. */
    compact?: boolean;
    /** Disable all pagination controls. */
    disabled?: boolean;
    /** Accessible label for the previous-page button. */
    prevLabel?: string;
    /** Accessible label for the next-page button. */
    nextLabel?: string;
    /** Accessible label for the first-page button. */
    firstLabel?: string;
    /** Accessible label for the last-page button. */
    lastLabel?: string;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
    function Pagination(
        {
            page,
            defaultPage = 1,
            totalPages,
            onPageChange,
            siblingCount = 1,
            boundaryCount = 1,
            size = "sm",
            variant = "glass",
            showFirstLast = false,
            showPrevNext = true,
            compact = false,
            disabled = false,
            prevLabel = "Previous page",
            nextLabel = "Next page",
            firstLabel = "First page",
            lastLabel = "Last page",
            surfaceStyle,
            className,
            "aria-label": ariaLabel = "Pagination",
            ...props
        },
        ref
    ) {
        const safeTotal = Math.max(1, Math.floor(totalPages));
        const [internalPage, setInternalPage] = useState(defaultPage);
        const isControlled = page !== undefined;
        const currentPage = Math.min(
            Math.max(1, Math.floor(isControlled ? page : internalPage)),
            safeTotal
        );

        const sizeCfg = BUTTON_SIZE_MAP[size];

        const goToPage = (target: number) => {
            if (disabled) return;
            const clamped = Math.min(Math.max(1, target), safeTotal);
            if (clamped === currentPage) return;
            if (!isControlled) {
                setInternalPage(clamped);
            }
            onPageChange?.(clamped);
        };

        const items = useMemo(
            () =>
                compact
                    ? []
                    : getPaginationItems(
                          currentPage,
                          safeTotal,
                          siblingCount,
                          boundaryCount
                      ),
            [compact, currentPage, safeTotal, siblingCount, boundaryCount]
        );

        const isFirst = currentPage <= 1;
        const isLast = currentPage >= safeTotal;

        return (
            <nav
                ref={ref}
                aria-label={ariaLabel}
                data-style={surfaceStyle}
                className={cn(
                    "relative inline-flex items-center max-w-full",
                    variant === "glass" ? "rounded-full p-1" : "gap-1",
                    className
                )}
                {...props}
            >
                {variant === "glass" && (
                    <div
                        aria-hidden="true"
                        className="glass-sm bg-(--aure-inset-background)! absolute inset-0 rounded-[inherit] pointer-events-none"
                    />
                )}

                <ul className="relative flex items-center gap-1 list-none m-0 p-0">
                    {showFirstLast && (
                        <li className={cn(!compact && "hidden sm:block")}>
                            <Button
                                type="button"
                                variant="ghost"
                                size={sizeCfg.icon}
                                surfaceStyle={surfaceStyle}
                                disabled={disabled || isFirst}
                                aria-label={firstLabel}
                                onClick={() => goToPage(1)}
                            >
                                <ChevronsLeft
                                    className={cn(sizeCfg.iconSize, "rtl:rotate-180")}
                                />
                            </Button>
                        </li>
                    )}

                    {showPrevNext && (
                        <li>
                            <Button
                                type="button"
                                variant="ghost"
                                size={sizeCfg.icon}
                                surfaceStyle={surfaceStyle}
                                disabled={disabled || isFirst}
                                aria-label={prevLabel}
                                onClick={() => goToPage(currentPage - 1)}
                            >
                                <ChevronLeft
                                    className={cn(sizeCfg.iconSize, "rtl:rotate-180")}
                                />
                            </Button>
                        </li>
                    )}

                    <li
                        className={cn(
                            "px-2.5 select-none",
                            !compact && "sm:hidden"
                        )}
                    >
                        <Typography
                            variant={sizeCfg.text}
                            weight="medium"
                            className="tabular-nums text-foreground whitespace-nowrap"
                        >
                            {currentPage} / {safeTotal}
                        </Typography>
                    </li>

                    {!compact &&
                        items.map((item) => {
                            if (item.type === "ellipsis") {
                                return (
                                    <li
                                        key={item.key}
                                        aria-hidden="true"
                                        className="hidden sm:inline-flex items-center justify-center px-1.5 text-muted-foreground select-none"
                                    >
                                        <MoreHorizontal className={sizeCfg.iconSize} />
                                    </li>
                                );
                            }

                            const isActive = item.page === currentPage;

                            return (
                                <li
                                    key={item.page}
                                    className="hidden sm:block"
                                >
                                    <Button
                                        type="button"
                                        variant={isActive ? "primary-active" : "ghost"}
                                        size={sizeCfg.icon}
                                        surfaceStyle={surfaceStyle}
                                        disabled={disabled}
                                        aria-label={`Page ${item.page}`}
                                        aria-current={isActive ? "page" : undefined}
                                        onClick={() => goToPage(item.page)}
                                        className={cn(
                                            "tabular-nums",
                                            !isActive &&
                                                "text-muted-foreground hover:text-foreground",
                                            isActive && "font-semibold"
                                        )}
                                    >
                                        {item.page}
                                    </Button>
                                </li>
                            );
                        })}

                    {showPrevNext && (
                        <li>
                            <Button
                                type="button"
                                variant="ghost"
                                size={sizeCfg.icon}
                                surfaceStyle={surfaceStyle}
                                disabled={disabled || isLast}
                                aria-label={nextLabel}
                                onClick={() => goToPage(currentPage + 1)}
                            >
                                <ChevronRight
                                    className={cn(sizeCfg.iconSize, "rtl:rotate-180")}
                                />
                            </Button>
                        </li>
                    )}

                    {showFirstLast && (
                        <li className={cn(!compact && "hidden sm:block")}>
                            <Button
                                type="button"
                                variant="ghost"
                                size={sizeCfg.icon}
                                surfaceStyle={surfaceStyle}
                                disabled={disabled || isLast}
                                aria-label={lastLabel}
                                onClick={() => goToPage(safeTotal)}
                            >
                                <ChevronsRight
                                    className={cn(sizeCfg.iconSize, "rtl:rotate-180")}
                                />
                            </Button>
                        </li>
                    )}
                </ul>
            </nav>
        );
    }
);

Pagination.displayName = "Pagination";
export default Pagination;

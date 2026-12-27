import { type HTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export type PaginationSize = "xs" | "sm" | "md" | "lg";
export type PaginationVariant = "glass" | "ghost";
export type PaginationItem = {
    type: "page";
    page: number;
} | {
    type: "ellipsis";
    key: "start-ellipsis" | "end-ellipsis";
};
export declare function getPaginationItems(page: number, totalPages: number, siblingCount?: number, boundaryCount?: number): PaginationItem[];
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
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
export declare const Pagination: import("react").ForwardRefExoticComponent<PaginationProps & import("react").RefAttributes<HTMLElement>>;
export default Pagination;
//# sourceMappingURL=Pagination.d.ts.map
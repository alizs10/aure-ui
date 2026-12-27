import { type HTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../../tokens";
import { type PaginationSize, type PaginationVariant } from "../Pagination";
export type TablePaginationVariant = "glass" | "ghost";
export interface TablePaginationSummary {
    from: number;
    to: number;
    total: number;
    page: number;
    totalPages: number;
}
export interface TablePaginationProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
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
export declare const TablePagination: import("react").ForwardRefExoticComponent<TablePaginationProps & import("react").RefAttributes<HTMLDivElement>>;
export default TablePagination;
//# sourceMappingURL=TablePagination.d.ts.map
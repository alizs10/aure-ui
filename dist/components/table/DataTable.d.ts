import { type ReactNode } from "react";
import type { UIStyle } from "../../tokens";
import { type TableAlign, type TableSize, type TableVariant } from "./Table";
import { type TablePaginationSummary } from "./TablePagination";
import { type TableFilter, type TableFilterValues, type TableSortField } from "./TableToolbar";
export type DataTableLayout = "contained" | "detached";
export interface DataTableColumn<T> {
    /** Unique column key. */
    id: string;
    /** Header content rendered inside `TableHead`. */
    header: ReactNode;
    /** Property key used for default sorting/filtering/cell rendering. */
    accessorKey?: keyof T;
    /** Custom value extractor used for sorting/filtering/cell rendering. */
    accessorFn?: (row: T) => unknown;
    /** Custom cell renderer; falls back to `accessorFn` or `accessorKey`. */
    cell?: (row: T, index: number) => ReactNode;
    /** Enables column sorting. */
    sortable?: boolean;
    /** Custom comparator when client-side sorting is active. */
    sortFn?: (a: T, b: T) => number;
    /** Logical horizontal alignment (`"start" | "center" | "end"`). */
    align?: TableAlign;
    /** Applies `tabular-nums` on data cells. */
    numeric?: boolean;
    /** Optional width applied to `<th style={{ width }}>`. */
    width?: string | number;
    /** Extra classes for this column's `TableHead`. */
    headerClassName?: string;
    /** Extra classes for this column's `TableCell`. */
    cellClassName?: string;
}
export interface DataTableSortState {
    columnId: string;
    direction: "asc" | "desc";
}
export interface DataTableProps<T> {
    /** Dataset rows to render. */
    data: readonly T[];
    /** Column definitions. */
    columns: readonly DataTableColumn<T>[];
    /** Row key extractor; defaults to `(row as { id?: string | number }).id ?? index`. */
    getRowId?: (row: T, index: number) => string | number;
    /** Cell density preset. */
    size?: TableSize;
    /** Outer container surface style. */
    variant?: TableVariant;
    /** `"contained"` wraps toolbar, table, and pagination in one `rounded-3xl` surface; `"detached"` stacks them separately with `gap-4`. */
    layout?: DataTableLayout;
    /** Zebra-stripe alternating rows. */
    striped?: boolean;
    /** Highlight rows on hover. */
    hoverable?: boolean;
    /** Pin table header during vertical scroll. */
    stickyHeader?: boolean;
    /** Table caption text. */
    caption?: ReactNode;
    /** Render skeleton loading rows and pagination skeleton instead of data. */
    loading?: boolean;
    /** Number of skeleton rows displayed when `loading` is true. */
    loadingRows?: number;
    /** Empty state icon. */
    emptyIcon?: ReactNode;
    /** Empty state heading. */
    emptyTitle?: ReactNode;
    /** Empty state description. */
    emptyDescription?: ReactNode;
    /** Empty state action slot. */
    emptyAction?: ReactNode;
    /** Controlled sort state. */
    sort?: DataTableSortState | null;
    /** Initial sort state for uncontrolled mode. */
    defaultSort?: DataTableSortState | null;
    /** Called when sort changes. */
    onSortChange?: (sort: DataTableSortState | null) => void;
    /** Disable built-in client sorting when sorting server-side. */
    manualSorting?: boolean;
    /** Sortable field options rendered as toolbar sort dropdowns (useful for fields not shown as table columns). */
    sortFields?: readonly TableSortField[];
    /** Explicitly show/hide toolbar sort dropdowns (defaults to true when `sortFields` is non-empty). */
    showToolbarSort?: boolean;
    /** Placeholder label for the toolbar sort-by dropdown. */
    sortPlaceholder?: string;
    /** Custom labels for `"asc"` and `"desc"` in the toolbar sort-direction dropdown. */
    sortDirectionLabels?: {
        asc?: string;
        desc?: string;
    };
    /** Show built-in search input in the toolbar. */
    searchable?: boolean;
    /** Controlled search query string. */
    searchValue?: string;
    /** Called when the search input changes. */
    onSearchChange?: (value: string) => void;
    /** Search input placeholder. */
    searchPlaceholder?: string;
    /** Delay in milliseconds before `onSearchChange` / filtering runs while typing (0 = immediate). */
    searchDebounceMs?: number;
    /** Disable built-in client filtering when filtering server-side. */
    manualFiltering?: boolean;
    /** Structured filter dropdown definitions rendered in the toolbar. */
    filters?: readonly TableFilter[];
    /** Controlled structured filter values keyed by `TableFilter.key`. */
    filterValues?: TableFilterValues;
    /** Initial structured filter values for uncontrolled mode. */
    defaultFilterValues?: TableFilterValues;
    /** Called when any structured filter changes. */
    onFiltersChange?: (values: TableFilterValues) => void;
    /** Explicitly show/hide the toolbar Reset button (auto-shown when search/filters/sort are active). */
    showReset?: boolean;
    /** Callback invoked after the toolbar Reset button clears search, filters, and sort. */
    onReset?: () => void;
    /** Label for the toolbar Reset button. */
    resetLabel?: string;
    /** Custom left toolbar slot. */
    toolbarLeft?: ReactNode;
    /** Custom right toolbar slot. */
    toolbarRight?: ReactNode;
    /** Enable row selection checkboxes. */
    selectable?: boolean;
    /** Controlled selected row IDs. */
    selectedRowIds?: readonly (string | number)[];
    /** Initial selected row IDs for uncontrolled mode. */
    defaultSelectedRowIds?: readonly (string | number)[];
    /** Called when selected row IDs change. */
    onSelectedRowIdsChange?: (ids: (string | number)[]) => void;
    /** Bulk actions rendered in the toolbar when rows are selected. */
    bulkActions?: ReactNode | ((selectedRows: T[], clearSelection: () => void) => ReactNode);
    /** Formatter for the selected-rows badge. */
    selectedLabel?: (count: number) => ReactNode;
    /** Enable pagination footer. */
    paginated?: boolean;
    /** Controlled 1-indexed page number. */
    page?: number;
    /** Initial page number for uncontrolled mode. */
    defaultPage?: number;
    /** Controlled rows-per-page count. */
    pageSize?: number;
    /** Initial rows-per-page count for uncontrolled mode. */
    defaultPageSize?: number;
    /** Rows-per-page options in the dropdown. */
    pageSizeOptions?: readonly number[];
    /** Total record count (required when `manualPagination` is true). */
    totalItems?: number;
    /** Called when the active page changes. */
    onPageChange?: (page: number) => void;
    /** Called when the page size changes. */
    onPageSizeChange?: (pageSize: number) => void;
    /** Disable built-in client slicing when paginating server-side. */
    manualPagination?: boolean;
    /** Summary formatter forwarded to `TablePagination`. */
    formatPaginationSummary?: (info: TablePaginationSummary) => ReactNode;
    /** Label next to the page-size dropdown. */
    pageSizeLabel?: string;
    /** Show first/last buttons in pagination. */
    showFirstLast?: boolean;
    /** Optional row click handler. */
    onRowClick?: (row: T, index: number) => void;
    /** Classes for the outer `DataTable` container. */
    className?: string;
    /** Classes for the inner `Table` scroll wrapper (e.g. `max-h-96`). */
    wrapperClassName?: string;
    /** Classes for the `<table>` element. */
    tableClassName?: string;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}
export declare function DataTable<T>({ data, columns, getRowId, size, variant, layout, striped, hoverable, stickyHeader, caption, loading, loadingRows, emptyIcon, emptyTitle, emptyDescription, emptyAction, sort, defaultSort, onSortChange, manualSorting, sortFields, showToolbarSort, sortPlaceholder, sortDirectionLabels, searchable, searchValue, onSearchChange, searchPlaceholder, searchDebounceMs, manualFiltering, filters, filterValues, defaultFilterValues, onFiltersChange, showReset, onReset, resetLabel, toolbarLeft, toolbarRight, selectable, selectedRowIds, defaultSelectedRowIds, onSelectedRowIdsChange, bulkActions, selectedLabel, paginated, page, defaultPage, pageSize, defaultPageSize, pageSizeOptions, totalItems, onPageChange, onPageSizeChange, manualPagination, formatPaginationSummary, pageSizeLabel, showFirstLast, onRowClick, className, wrapperClassName, tableClassName, surfaceStyle, }: DataTableProps<T>): import("react").JSX.Element;
export default DataTable;
//# sourceMappingURL=DataTable.d.ts.map
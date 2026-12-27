"use client";

import {
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";
import { Checkbox } from "../Checkbox";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableEmpty,
    TableHead,
    TableHeader,
    TableLoading,
    TableRow,
    type SortDirection,
    type TableAlign,
    type TableSize,
    type TableVariant,
} from "./Table";
import { TablePagination, type TablePaginationSummary } from "./TablePagination";
import {
    TableToolbar,
    type TableFilter,
    type TableFilterValues,
    type TableSortField,
} from "./TableToolbar";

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
    sortDirectionLabels?: { asc?: string; desc?: string };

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
    bulkActions?:
        | ReactNode
        | ((
              selectedRows: T[],
              clearSelection: () => void
          ) => ReactNode);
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

function getColumnRawValue<T>(row: T, col: DataTableColumn<T>): unknown {
    if (col.accessorFn) return col.accessorFn(row);
    if (col.accessorKey !== undefined) return row[col.accessorKey];
    return undefined;
}

function getRowFieldValue<T>(
    row: T,
    columns: readonly DataTableColumn<T>[],
    field: string
): unknown {
    const col = columns.find(
        (c) => c.id === field || String(c.accessorKey) === field
    );
    if (col) return getColumnRawValue(row, col);
    if (row != null && typeof row === "object" && field in row) {
        return (row as Record<string, unknown>)[field];
    }
    return undefined;
}

function matchesFilterValue(raw: unknown, expected: unknown): boolean {
    if (raw === expected) return true;
    if (raw == null || expected == null) return false;
    if (typeof expected === "boolean") {
        if (typeof raw === "boolean") return raw === expected;
        return String(raw).toLowerCase() === String(expected);
    }
    return String(raw) === String(expected);
}

function compareValues(a: unknown, b: unknown): number {
    if (a == null && b == null) return 0;
    if (a == null) return -1;
    if (b == null) return 1;
    if (typeof a === "number" && typeof b === "number") return a - b;
    if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
    if (typeof a === "boolean" && typeof b === "boolean") {
        return Number(a) - Number(b);
    }
    return String(a).localeCompare(String(b), undefined, {
        numeric: true,
        sensitivity: "base",
    });
}

function defaultGetRowId<T>(row: T, index: number): string | number {
    if (
        row != null &&
        typeof row === "object" &&
        "id" in row &&
        (typeof (row as { id?: unknown }).id === "string" ||
            typeof (row as { id?: unknown }).id === "number")
    ) {
        return (row as { id: string | number }).id;
    }
    return index;
}

export function DataTable<T>({
    data,
    columns,
    getRowId = defaultGetRowId,
    size = "md",
    variant = "glass",
    layout = "contained",
    striped = false,
    hoverable = true,
    stickyHeader = false,
    caption,
    loading = false,
    loadingRows = 5,
    emptyIcon,
    emptyTitle = "No results found",
    emptyDescription,
    emptyAction,
    sort,
    defaultSort = null,
    onSortChange,
    manualSorting = false,
    sortFields,
    showToolbarSort,
    sortPlaceholder,
    sortDirectionLabels,
    searchable = false,
    searchValue,
    onSearchChange,
    searchPlaceholder = "Search...",
    searchDebounceMs = 0,
    manualFiltering = false,
    filters,
    filterValues,
    defaultFilterValues = {},
    onFiltersChange,
    showReset,
    onReset,
    resetLabel,
    toolbarLeft,
    toolbarRight,
    selectable = false,
    selectedRowIds,
    defaultSelectedRowIds = [],
    onSelectedRowIdsChange,
    bulkActions,
    selectedLabel,
    paginated = false,
    page,
    defaultPage = 1,
    pageSize,
    defaultPageSize = 10,
    pageSizeOptions = [5, 10, 20, 50],
    totalItems,
    onPageChange,
    onPageSizeChange,
    manualPagination = false,
    formatPaginationSummary,
    pageSizeLabel,
    showFirstLast = false,
    onRowClick,
    className,
    wrapperClassName,
    tableClassName,
    surfaceStyle,
}: DataTableProps<T>) {
    const [internalSort, setInternalSort] = useState<DataTableSortState | null>(
        defaultSort
    );
    const activeSort = sort !== undefined ? sort : internalSort;

    const [internalSearch, setInternalSearch] = useState("");
    const activeSearch =
        searchValue !== undefined ? searchValue : internalSearch;

    const [internalFilters, setInternalFilters] =
        useState<TableFilterValues>(defaultFilterValues);
    const activeFilters =
        filterValues !== undefined ? filterValues : internalFilters;

    const [internalPage, setInternalPage] = useState(defaultPage);
    const activePage = page !== undefined ? page : internalPage;

    const [internalPageSize, setInternalPageSize] = useState(defaultPageSize);
    const activePageSize = pageSize !== undefined ? pageSize : internalPageSize;

    const [internalSelectedIds, setInternalSelectedIds] = useState<
        readonly (string | number)[]
    >(defaultSelectedRowIds);
    const activeSelectedIds =
        selectedRowIds !== undefined ? selectedRowIds : internalSelectedIds;
    const selectedSet = useMemo(
        () => new Set(activeSelectedIds),
        [activeSelectedIds]
    );

    const isPaginated =
        paginated ||
        page !== undefined ||
        onPageChange !== undefined ||
        manualPagination;

    const resetToFirstPage = () => {
        if (!isPaginated) return;
        if (page === undefined) setInternalPage(1);
        onPageChange?.(1);
    };

    const handleSearchChange = (next: string) => {
        if (searchValue === undefined) setInternalSearch(next);
        onSearchChange?.(next);
        resetToFirstPage();
    };

    const handleFiltersChange = (next: TableFilterValues) => {
        if (filterValues === undefined) setInternalFilters(next);
        onFiltersChange?.(next);
        resetToFirstPage();
    };

    const applySortChange = (nextSort: DataTableSortState | null) => {
        if (sort === undefined) setInternalSort(nextSort);
        onSortChange?.(nextSort);
        resetToFirstPage();
    };

    const handleSortToggle = (colId: string) => {
        let nextSort: DataTableSortState | null;
        if (!activeSort || activeSort.columnId !== colId) {
            nextSort = { columnId: colId, direction: "asc" };
        } else if (activeSort.direction === "asc") {
            nextSort = { columnId: colId, direction: "desc" };
        } else {
            nextSort = null;
        }
        applySortChange(nextSort);
    };

    const handleResetAll = () => {
        if (searchValue === undefined) setInternalSearch("");
        if (filterValues === undefined) setInternalFilters(defaultFilterValues);
        if (sort === undefined) setInternalSort(defaultSort);
        resetToFirstPage();
        onSearchChange?.("");
        onFiltersChange?.(defaultFilterValues);
        onSortChange?.(defaultSort);
        onReset?.();
    };

    const indexedData = useMemo(
        () =>
            data.map((row, originalIndex) => ({
                row,
                id: getRowId(row, originalIndex),
            })),
        [data, getRowId]
    );

    const filteredData = useMemo(() => {
        if (manualFiltering) {
            return indexedData;
        }
        const query =
            searchable && activeSearch.trim()
                ? activeSearch.trim().toLowerCase()
                : "";
        const activeFilterEntries = Object.entries(activeFilters).filter(
            ([, val]) => val !== undefined
        );

        if (!query && activeFilterEntries.length === 0) {
            return indexedData;
        }

        return indexedData.filter(({ row }) => {
            if (activeFilterEntries.length > 0) {
                const matchesAllFilters = activeFilterEntries.every(
                    ([key, expected]) => {
                        const raw = getRowFieldValue(row, columns, key);
                        return matchesFilterValue(raw, expected);
                    }
                );
                if (!matchesAllFilters) return false;
            }

            if (query) {
                return columns.some((col) => {
                    const raw = getColumnRawValue(row, col);
                    if (raw == null) return false;
                    return String(raw).toLowerCase().includes(query);
                });
            }

            return true;
        });
    }, [
        indexedData,
        columns,
        manualFiltering,
        searchable,
        activeSearch,
        activeFilters,
    ]);

    const sortedData = useMemo(() => {
        if (manualSorting || !activeSort) return filteredData;
        const col = columns.find(
            (c) =>
                c.id === activeSort.columnId ||
                String(c.accessorKey) === activeSort.columnId
        );
        const factor = activeSort.direction === "asc" ? 1 : -1;
        return [...filteredData].sort((a, b) => {
            const cmp = col?.sortFn
                ? col.sortFn(a.row, b.row)
                : compareValues(
                      getRowFieldValue(a.row, columns, activeSort.columnId),
                      getRowFieldValue(b.row, columns, activeSort.columnId)
                  );
            return cmp * factor;
        });
    }, [filteredData, columns, manualSorting, activeSort]);

    const resolvedTotalItems =
        totalItems !== undefined ? totalItems : sortedData.length;
    const totalPages = Math.max(
        1,
        Math.ceil(resolvedTotalItems / Math.max(1, activePageSize))
    );
    const clampedPage = Math.min(Math.max(1, activePage), totalPages);

    const visibleEntries = useMemo(() => {
        if (!isPaginated || manualPagination) return sortedData;
        const start = (clampedPage - 1) * activePageSize;
        return sortedData.slice(start, start + activePageSize);
    }, [isPaginated, manualPagination, sortedData, clampedPage, activePageSize]);

    const visibleRowIds = useMemo(
        () => visibleEntries.map((entry) => entry.id),
        [visibleEntries]
    );

    const allVisibleSelected =
        visibleRowIds.length > 0 &&
        visibleRowIds.every((id) => selectedSet.has(id));

    const updateSelection = (nextIds: (string | number)[]) => {
        if (selectedRowIds === undefined) setInternalSelectedIds(nextIds);
        onSelectedRowIdsChange?.(nextIds);
    };

    const toggleRowSelection = (id: string | number) => {
        if (selectedSet.has(id)) {
            updateSelection(activeSelectedIds.filter((item) => item !== id));
        } else {
            updateSelection([...activeSelectedIds, id]);
        }
    };

    const toggleAllVisible = () => {
        if (allVisibleSelected) {
            const visibleSet = new Set(visibleRowIds);
            updateSelection(
                activeSelectedIds.filter((id) => !visibleSet.has(id))
            );
        } else {
            const merged = new Set(activeSelectedIds);
            for (const id of visibleRowIds) merged.add(id);
            updateSelection(Array.from(merged));
        }
    };

    const selectedRows = useMemo(
        () =>
            indexedData
                .filter((entry) => selectedSet.has(entry.id))
                .map((entry) => entry.row),
        [indexedData, selectedSet]
    );

    const clearSelection = () => updateSelection([]);

    const resolvedBulkActions =
        typeof bulkActions === "function"
            ? bulkActions(selectedRows, clearSelection)
            : bulkActions;

    const hasToolbarSort =
        showToolbarSort ?? Boolean(sortFields && sortFields.length > 0);
    const hasFilters = Boolean(filters && filters.length > 0);

    const showToolbar =
        searchable ||
        hasFilters ||
        hasToolbarSort ||
        Boolean(showReset) ||
        Boolean(toolbarLeft) ||
        Boolean(toolbarRight) ||
        (selectable &&
            activeSelectedIds.length > 0 &&
            Boolean(resolvedBulkActions));

    const totalColumnCount = columns.length + (selectable ? 1 : 0);
    const isDetached = layout === "detached";

    const toolbarNode = showToolbar ? (
        <TableToolbar
            variant="ghost"
            surfaceStyle={surfaceStyle}
            showSearch={searchable}
            searchValue={activeSearch}
            onSearchChange={handleSearchChange}
            searchPlaceholder={searchPlaceholder}
            searchDebounceMs={searchDebounceMs}
            filters={filters}
            filterValues={activeFilters}
            onFiltersChange={handleFiltersChange}
            sortFields={hasToolbarSort ? sortFields : undefined}
            sortBy={activeSort?.columnId}
            sortDirection={activeSort?.direction ?? defaultSort?.direction}
            onSortByChange={(nextField) =>
                applySortChange({
                    columnId: nextField,
                    direction:
                        activeSort?.direction ??
                        defaultSort?.direction ??
                        "desc",
                })
            }
            onSortDirectionChange={(nextDir) => {
                const targetField =
                    activeSort?.columnId ??
                    defaultSort?.columnId ??
                    sortFields?.[0]?.value;
                if (targetField) {
                    applySortChange({
                        columnId: targetField,
                        direction: nextDir,
                    });
                }
            }}
            sortPlaceholder={sortPlaceholder}
            sortDirectionLabels={sortDirectionLabels}
            defaultSortBy={defaultSort?.columnId}
            defaultSortDirection={defaultSort?.direction}
            showReset={showReset}
            onReset={handleResetAll}
            resetLabel={resetLabel}
            selectedCount={selectable ? activeSelectedIds.length : 0}
            selectedLabel={selectedLabel}
            onClearSelection={clearSelection}
            bulkActions={resolvedBulkActions}
            leftContent={toolbarLeft}
            rightContent={toolbarRight}
            className={
                isDetached
                    ? undefined
                    : "relative px-4 py-3 border-b border-border/30"
            }
        />
    ) : null;

    const tableNode = (
        <Table
            variant={isDetached ? variant : "ghost"}
            size={size}
            striped={striped}
            hoverable={hoverable}
            stickyHeader={stickyHeader}
            surfaceStyle={surfaceStyle}
            wrapperClassName={cn(
                !isDetached && "rounded-[inherit]",
                !isDetached && showToolbar && "rounded-t-none",
                !isDetached && isPaginated && "rounded-b-none",
                wrapperClassName
            )}
            className={tableClassName}
        >
            {caption && <TableCaption>{caption}</TableCaption>}
            <TableHeader>
                <TableRow hoverable={false}>
                    {selectable && (
                        <TableHead className="w-11 text-center">
                            <div className="flex items-center justify-center">
                                <Checkbox
                                    size="sm"
                                    surfaceStyle={surfaceStyle}
                                    checked={allVisibleSelected}
                                    onChange={toggleAllVisible}
                                    disabled={
                                        loading || visibleEntries.length === 0
                                    }
                                    aria-label="Select all visible rows"
                                />
                            </div>
                        </TableHead>
                    )}
                    {columns.map((col) => {
                        const sortDir: SortDirection =
                            activeSort?.columnId === col.id
                                ? activeSort.direction
                                : false;

                        return (
                            <TableHead
                                key={col.id}
                                align={col.align}
                                sortable={col.sortable}
                                sortDirection={sortDir}
                                onSort={
                                    col.sortable
                                        ? () => handleSortToggle(col.id)
                                        : undefined
                                }
                                style={
                                    col.width !== undefined
                                        ? { width: col.width }
                                        : undefined
                                }
                                className={col.headerClassName}
                            >
                                {col.header}
                            </TableHead>
                        );
                    })}
                </TableRow>
            </TableHeader>

            <TableBody>
                {loading ? (
                    <TableLoading
                        columns={totalColumnCount}
                        rows={loadingRows}
                    />
                ) : visibleEntries.length === 0 ? (
                    <TableEmpty
                        colSpan={totalColumnCount}
                        icon={emptyIcon}
                        title={emptyTitle}
                        description={emptyDescription}
                    >
                        {emptyAction}
                    </TableEmpty>
                ) : (
                    visibleEntries.map(({ row, id: rowId }, rowIdx) => {
                        const isSelected = selectable && selectedSet.has(rowId);

                        return (
                            <TableRow
                                key={String(rowId)}
                                selected={isSelected}
                                onClick={
                                    onRowClick
                                        ? () => onRowClick(row, rowIdx)
                                        : undefined
                                }
                                className={cn(onRowClick && "cursor-pointer")}
                            >
                                {selectable && (
                                    <TableCell className="w-11 text-center">
                                        <div className="flex items-center justify-center">
                                            <Checkbox
                                                size="sm"
                                                surfaceStyle={surfaceStyle}
                                                checked={isSelected}
                                                onChange={() =>
                                                    toggleRowSelection(rowId)
                                                }
                                                aria-label={`Select row ${rowIdx + 1}`}
                                            />
                                        </div>
                                    </TableCell>
                                )}
                                {columns.map((col) => {
                                    const content = col.cell
                                        ? col.cell(row, rowIdx)
                                        : (getColumnRawValue(
                                              row,
                                              col
                                          ) as ReactNode);

                                    return (
                                        <TableCell
                                            key={col.id}
                                            align={col.align}
                                            numeric={col.numeric}
                                            className={col.cellClassName}
                                        >
                                            {content}
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        );
                    })
                )}
            </TableBody>
        </Table>
    );

    const paginationNode = isPaginated ? (
        <TablePagination
            variant="ghost"
            surfaceStyle={surfaceStyle}
            page={clampedPage}
            totalPages={totalPages}
            totalItems={resolvedTotalItems}
            pageSize={activePageSize}
            pageSizeOptions={pageSizeOptions}
            onPageChange={(nextPage) => {
                if (page === undefined) setInternalPage(nextPage);
                onPageChange?.(nextPage);
            }}
            onPageSizeChange={(nextSize) => {
                if (pageSize === undefined) setInternalPageSize(nextSize);
                if (page === undefined) setInternalPage(1);
                onPageSizeChange?.(nextSize);
                onPageChange?.(1);
            }}
            formatSummary={formatPaginationSummary}
            pageSizeLabel={pageSizeLabel}
            showFirstLast={showFirstLast}
            loading={loading}
            disabled={loading}
            className={
                isDetached
                    ? undefined
                    : "relative px-4 py-3 border-t border-border/30"
            }
        />
    ) : null;

    if (isDetached) {
        return (
            <div
                data-style={surfaceStyle}
                className={cn("flex flex-col gap-4 w-full min-w-0", className)}
            >
                {toolbarNode}
                {tableNode}
                {paginationNode}
            </div>
        );
    }

    return (
        <div
            data-style={surfaceStyle}
            className={cn(
                "relative flex flex-col w-full min-w-0 rounded-3xl",
                className
            )}
        >
            {variant === "glass" && (
                <div
                    aria-hidden="true"
                    className="glass absolute inset-0 rounded-[inherit] pointer-events-none"
                />
            )}

            {toolbarNode}
            {tableNode}
            {paginationNode}
        </div>
    );
}

export default DataTable;

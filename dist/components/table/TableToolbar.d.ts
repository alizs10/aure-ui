import { type HTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../../tokens";
import { type DropdownValue } from "../Dropdown";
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
    sortDirectionLabels?: {
        asc?: string;
        desc?: string;
    };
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
export declare const TableToolbar: import("react").ForwardRefExoticComponent<TableToolbarProps & import("react").RefAttributes<HTMLDivElement>>;
export default TableToolbar;
//# sourceMappingURL=TableToolbar.d.ts.map
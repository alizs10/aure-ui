import { type HTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../../tokens";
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
export declare const TableToolbar: import("react").ForwardRefExoticComponent<TableToolbarProps & import("react").RefAttributes<HTMLDivElement>>;
export default TableToolbar;
//# sourceMappingURL=TableToolbar.d.ts.map
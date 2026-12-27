import { type HTMLAttributes, type ReactNode, type TableHTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
import type { UIStyle } from "../../tokens";
export type TableSize = "sm" | "md" | "lg";
export type TableVariant = "glass" | "ghost";
export type TableAlign = "start" | "center" | "end";
export type SortDirection = "asc" | "desc" | false;
export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
    /** Cell density preset. */
    size?: TableSize;
    /** `"glass"` wraps the table in a Glass/Solid `rounded-3xl` surface; `"ghost"` omits the outer container surface. */
    variant?: TableVariant;
    /** Zebra-stripe alternating body rows. */
    striped?: boolean;
    /** Highlight body rows on pointer hover. */
    hoverable?: boolean;
    /** Pin `TableHeader` to the top when scrolling vertically. */
    stickyHeader?: boolean;
    /** Classes applied to the outer `rounded-3xl` container (e.g. `max-h-96`). */
    wrapperClassName?: string;
    /** Classes applied to the inner overflow scroll container. */
    scrollClassName?: string;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}
export declare const Table: import("react").ForwardRefExoticComponent<TableProps & import("react").RefAttributes<HTMLTableElement>>;
export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
}
export declare const TableHeader: import("react").ForwardRefExoticComponent<TableHeaderProps & import("react").RefAttributes<HTMLTableSectionElement>>;
export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
}
export declare const TableBody: import("react").ForwardRefExoticComponent<TableBodyProps & import("react").RefAttributes<HTMLTableSectionElement>>;
export interface TableFooterProps extends HTMLAttributes<HTMLTableSectionElement> {
}
export declare const TableFooter: import("react").ForwardRefExoticComponent<TableFooterProps & import("react").RefAttributes<HTMLTableSectionElement>>;
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
    /** Visually highlights the row and sets `aria-selected` / `data-selected`. */
    selected?: boolean;
    /** Overrides the table-level `hoverable` setting for this row. */
    hoverable?: boolean;
}
export declare const TableRow: import("react").ForwardRefExoticComponent<TableRowProps & import("react").RefAttributes<HTMLTableRowElement>>;
export interface TableHeadProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "align"> {
    /** Logical horizontal alignment (`"start" | "center" | "end"`). */
    align?: TableAlign;
    /** Enables interactive sort button styling and `aria-sort` semantics. */
    sortable?: boolean;
    /** Current sort state for this column. */
    sortDirection?: SortDirection;
    /** Callback invoked when the sortable header button is clicked. */
    onSort?: () => void;
}
export declare const TableHead: import("react").ForwardRefExoticComponent<TableHeadProps & import("react").RefAttributes<HTMLTableCellElement>>;
export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align"> {
    /** Logical horizontal alignment (`"start" | "center" | "end"`). */
    align?: TableAlign;
    /** Enables `tabular-nums` for aligned numbers, prices, and counts. */
    numeric?: boolean;
}
export declare const TableCell: import("react").ForwardRefExoticComponent<TableCellProps & import("react").RefAttributes<HTMLTableCellElement>>;
export interface TableCaptionProps extends HTMLAttributes<HTMLTableCaptionElement> {
}
export declare const TableCaption: import("react").ForwardRefExoticComponent<TableCaptionProps & import("react").RefAttributes<HTMLTableCaptionElement>>;
export interface TableEmptyProps {
    /** Number of table columns to span. */
    colSpan: number;
    /** Optional icon displayed in a soft circular badge. */
    icon?: ReactNode;
    /** Heading text or node. */
    title?: ReactNode;
    /** Supporting description text or node. */
    description?: ReactNode;
    /** Optional action buttons rendered below the description. */
    children?: ReactNode;
    className?: string;
}
export declare function TableEmpty({ colSpan, icon, title, description, children, className, }: TableEmptyProps): import("react").JSX.Element;
export interface TableLoadingProps {
    /** Number of columns per skeleton row. */
    columns: number;
    /** Number of skeleton rows to display. */
    rows?: number;
    className?: string;
}
export declare function TableLoading({ columns, rows, className, }: TableLoadingProps): import("react").JSX.Element;
export default Table;
//# sourceMappingURL=Table.d.ts.map
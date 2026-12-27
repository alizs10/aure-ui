"use client";

import {
    createContext,
    forwardRef,
    useContext,
    type HTMLAttributes,
    type ReactNode,
    type TableHTMLAttributes,
    type TdHTMLAttributes,
    type ThHTMLAttributes,
} from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Inbox } from "lucide-react";
import { cn } from "../../lib/cn";
import type { UIStyle } from "../../tokens";
import { Skeleton } from "../Skeleton";
import { Typography } from "../Typography";

export type TableSize = "sm" | "md" | "lg";
export type TableVariant = "glass" | "ghost";
export type TableAlign = "start" | "center" | "end";
export type SortDirection = "asc" | "desc" | false;

interface TableContextValue {
    size: TableSize;
    striped: boolean;
    hoverable: boolean;
    stickyHeader: boolean;
    surfaceStyle?: UIStyle;
}

const TableContext = createContext<TableContextValue>({
    size: "md",
    striped: false,
    hoverable: true,
    stickyHeader: false,
});

const HEAD_SIZE_CLASSES: Record<TableSize, string> = {
    sm: "h-9 px-3 text-xs",
    md: "h-11 px-4 text-xs md:text-sm",
    lg: "h-13 px-5 text-sm",
};

const CELL_SIZE_CLASSES: Record<TableSize, string> = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-xs md:text-sm",
    lg: "px-5 py-4 text-sm md:text-base",
};

const ALIGN_CLASSES: Record<TableAlign, string> = {
    start: "text-start",
    center: "text-center",
    end: "text-end",
};

const SORT_FLEX_ALIGN: Record<TableAlign, string> = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
};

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

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
    {
        size = "md",
        variant = "glass",
        striped = false,
        hoverable = true,
        stickyHeader = false,
        wrapperClassName,
        scrollClassName,
        surfaceStyle,
        className,
        children,
        ...props
    },
    ref
) {
    return (
        <TableContext.Provider
            value={{ size, striped, hoverable, stickyHeader, surfaceStyle }}
        >
            <div
                data-style={surfaceStyle}
                className={cn(
                    "relative flex flex-col w-full min-w-0 rounded-3xl",
                    wrapperClassName
                )}
            >
                {variant === "glass" && (
                    <div
                        aria-hidden="true"
                        className="glass absolute inset-0 rounded-[inherit] pointer-events-none"
                    />
                )}
                <div
                    className={cn(
                        "relative w-full flex-1 min-h-0 overflow-auto rounded-[inherit]",
                        scrollClassName
                    )}
                >
                    <table
                        ref={ref}
                        className={cn(
                            "w-full caption-bottom border-collapse text-start",
                            className
                        )}
                        {...props}
                    >
                        {children}
                    </table>
                </div>
            </div>
        </TableContext.Provider>
    );
});

Table.displayName = "Table";

export interface TableHeaderProps
    extends HTMLAttributes<HTMLTableSectionElement> {}

export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
    function TableHeader({ className, children, ...props }, ref) {
        const { stickyHeader } = useContext(TableContext);

        return (
            <thead
                ref={ref}
                className={cn(
                    "border-b border-border/35 bg-foreground/[0.03] dark:bg-white/[0.03]",
                    stickyHeader &&
                        "sticky top-0 z-10 bg-(--aure-thumb-background) backdrop-blur-md",
                    className
                )}
                {...props}
            >
                {children}
            </thead>
        );
    }
);

TableHeader.displayName = "TableHeader";

export interface TableBodyProps
    extends HTMLAttributes<HTMLTableSectionElement> {}

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
    function TableBody({ className, children, ...props }, ref) {
        const { striped } = useContext(TableContext);

        return (
            <tbody
                ref={ref}
                className={cn(
                    "[&_tr:last-child]:border-0",
                    striped &&
                        "[&_tr:nth-child(even)]:bg-foreground/[0.025] dark:[&_tr:nth-child(even)]:bg-white/[0.025]",
                    className
                )}
                {...props}
            >
                {children}
            </tbody>
        );
    }
);

TableBody.displayName = "TableBody";

export interface TableFooterProps
    extends HTMLAttributes<HTMLTableSectionElement> {}

export const TableFooter = forwardRef<HTMLTableSectionElement, TableFooterProps>(
    function TableFooter({ className, children, ...props }, ref) {
        return (
            <tfoot
                ref={ref}
                className={cn(
                    "border-t border-border/35 bg-foreground/[0.03] dark:bg-white/[0.03] font-medium [&>tr]:last:border-b-0",
                    className
                )}
                {...props}
            >
                {children}
            </tfoot>
        );
    }
);

TableFooter.displayName = "TableFooter";

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
    /** Visually highlights the row and sets `aria-selected` / `data-selected`. */
    selected?: boolean;
    /** Overrides the table-level `hoverable` setting for this row. */
    hoverable?: boolean;
}

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
    function TableRow(
        { selected = false, hoverable, className, children, ...props },
        ref
    ) {
        const ctx = useContext(TableContext);
        const isHoverable = hoverable ?? ctx.hoverable;

        return (
            <tr
                ref={ref}
                data-selected={selected ? "true" : undefined}
                aria-selected={selected || undefined}
                className={cn(
                    "border-b border-border/25 transition-colors duration-150",
                    isHoverable &&
                        "hover:bg-foreground/[0.04] dark:hover:bg-white/[0.04]",
                    selected && "bg-primary/10 hover:bg-primary/15",
                    className
                )}
                {...props}
            >
                {children}
            </tr>
        );
    }
);

TableRow.displayName = "TableRow";

export interface TableHeadProps
    extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "align"> {
    /** Logical horizontal alignment (`"start" | "center" | "end"`). */
    align?: TableAlign;
    /** Enables interactive sort button styling and `aria-sort` semantics. */
    sortable?: boolean;
    /** Current sort state for this column. */
    sortDirection?: SortDirection;
    /** Callback invoked when the sortable header button is clicked. */
    onSort?: () => void;
}

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
    function TableHead(
        {
            align = "start",
            sortable = false,
            sortDirection = false,
            onSort,
            className,
            children,
            ...props
        },
        ref
    ) {
        const { size } = useContext(TableContext);
        const isSortable = sortable || typeof onSort === "function";

        const ariaSort =
            sortDirection === "asc"
                ? "ascending"
                : sortDirection === "desc"
                  ? "descending"
                  : isSortable
                    ? "none"
                    : undefined;

        const SortIcon =
            sortDirection === "asc"
                ? ArrowUp
                : sortDirection === "desc"
                  ? ArrowDown
                  : ArrowUpDown;

        return (
            <th
                ref={ref}
                scope={props.scope ?? "col"}
                aria-sort={props["aria-sort"] ?? ariaSort}
                className={cn(
                    "font-semibold text-muted-foreground whitespace-nowrap select-none align-middle",
                    HEAD_SIZE_CLASSES[size],
                    ALIGN_CLASSES[align],
                    className
                )}
                {...props}
            >
                {isSortable ? (
                    <button
                        type="button"
                        onClick={onSort}
                        className={cn(
                            "inline-flex items-center gap-1.5 w-full rounded-lg py-0.5 cursor-pointer",
                            "transition-colors duration-150 hover:text-foreground",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                            SORT_FLEX_ALIGN[align],
                            sortDirection && "text-foreground"
                        )}
                    >
                        <span>{children}</span>
                        <SortIcon
                            className={cn(
                                "size-3.5 shrink-0 transition-opacity",
                                sortDirection
                                    ? "text-primary opacity-100"
                                    : "opacity-50"
                            )}
                            aria-hidden="true"
                        />
                    </button>
                ) : (
                    children
                )}
            </th>
        );
    }
);

TableHead.displayName = "TableHead";

export interface TableCellProps
    extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align"> {
    /** Logical horizontal alignment (`"start" | "center" | "end"`). */
    align?: TableAlign;
    /** Enables `tabular-nums` for aligned numbers, prices, and counts. */
    numeric?: boolean;
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
    function TableCell(
        { align = "start", numeric = false, className, children, ...props },
        ref
    ) {
        const { size } = useContext(TableContext);

        return (
            <td
                ref={ref}
                className={cn(
                    "align-middle text-foreground",
                    CELL_SIZE_CLASSES[size],
                    ALIGN_CLASSES[align],
                    numeric && "tabular-nums",
                    className
                )}
                {...props}
            >
                {children}
            </td>
        );
    }
);

TableCell.displayName = "TableCell";

export interface TableCaptionProps
    extends HTMLAttributes<HTMLTableCaptionElement> {}

export const TableCaption = forwardRef<
    HTMLTableCaptionElement,
    TableCaptionProps
>(function TableCaption({ className, children, ...props }, ref) {
    return (
        <caption
            ref={ref}
            className={cn(
                "py-3 px-4 text-xs text-muted-foreground text-center",
                className
            )}
            {...props}
        >
            {children}
        </caption>
    );
});

TableCaption.displayName = "TableCaption";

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

export function TableEmpty({
    colSpan,
    icon,
    title = "No results found",
    description,
    children,
    className,
}: TableEmptyProps) {
    return (
        <TableRow hoverable={false}>
            <TableCell
                colSpan={colSpan}
                className={cn("py-12 px-4 text-center", className)}
            >
                <div className="flex flex-col items-center justify-center gap-2.5">
                    <div className="size-11 rounded-full bg-(--aure-inset-background) flex items-center justify-center text-muted-foreground [&>svg]:size-5">
                        {icon ?? <Inbox aria-hidden="true" />}
                    </div>
                    <div className="flex flex-col items-center gap-1 max-w-sm">
                        {title != null && (
                            <Typography as="div" variant="sm" weight="semibold">
                                {title}
                            </Typography>
                        )}
                        {description != null && (
                            <Typography
                                as="div"
                                variant="xs"
                                className="text-muted-foreground"
                            >
                                {description}
                            </Typography>
                        )}
                    </div>
                    {children != null && (
                        <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                            {children}
                        </div>
                    )}
                </div>
            </TableCell>
        </TableRow>
    );
}

export interface TableLoadingProps {
    /** Number of columns per skeleton row. */
    columns: number;
    /** Number of skeleton rows to display. */
    rows?: number;
    className?: string;
}

const SKELETON_WIDTHS = ["w-3/4", "w-5/6", "w-2/3", "w-4/5", "w-1/2"] as const;

export function TableLoading({
    columns,
    rows = 5,
    className,
}: TableLoadingProps) {
    const safeRows = Math.max(1, rows);
    const safeCols = Math.max(1, columns);

    return (
        <>
            {Array.from({ length: safeRows }, (_, rowIdx) => (
                <TableRow
                    key={`loading-row-${rowIdx}`}
                    hoverable={false}
                    className={className}
                >
                    {Array.from({ length: safeCols }, (__, colIdx) => (
                        <TableCell key={`loading-cell-${rowIdx}-${colIdx}`}>
                            <Skeleton
                                className={cn(
                                    "h-4 rounded-full",
                                    SKELETON_WIDTHS[
                                        (rowIdx + colIdx) % SKELETON_WIDTHS.length
                                    ]
                                )}
                            />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    );
}

export default Table;

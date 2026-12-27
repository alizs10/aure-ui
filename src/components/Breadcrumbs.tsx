"use client";

import {
    Children,
    Fragment,
    createContext,
    forwardRef,
    useContext,
    useState,
    type AnchorHTMLAttributes,
    type ButtonHTMLAttributes,
    type ForwardedRef,
    type HTMLAttributes,
    type MouseEventHandler,
    type ReactNode,
} from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "../lib/cn";
import { useUIContext } from "../provider/UIProvider";
import type { UIStyle } from "../tokens";

export type BreadcrumbsSize = "sm" | "md" | "lg";
export type BreadcrumbsVariant = "glass" | "ghost";

export interface BreadcrumbItemData {
    label: ReactNode;
    href?: string;
    icon?: ReactNode;
    onClick?: MouseEventHandler<HTMLElement>;
    disabled?: boolean;
    className?: string;
}

interface BreadcrumbsContextValue {
    size: BreadcrumbsSize;
    variant: BreadcrumbsVariant;
    separator?: ReactNode;
    surfaceStyle?: UIStyle;
}

const BreadcrumbsContext = createContext<BreadcrumbsContextValue>({
    size: "md",
    variant: "glass",
});

const ITEM_SIZE_CLASSES: Record<BreadcrumbsSize, string> = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-2.5 py-1 text-xs md:text-sm gap-1.5",
    lg: "px-3 py-1.5 text-sm md:text-base gap-1.5",
};

const SEPARATOR_SIZE_CLASSES: Record<BreadcrumbsSize, string> = {
    sm: "[&>svg]:size-3",
    md: "[&>svg]:size-3.5",
    lg: "[&>svg]:size-4",
};

const LIST_PADDING_CLASSES: Record<BreadcrumbsSize, string> = {
    sm: "p-0.5 gap-0.5",
    md: "p-1 gap-0.5",
    lg: "p-1 gap-1",
};

const EXTERNAL_HREF_RE =
    /^(https?:\/\/|mailto:|tel:|tg:|chrome:|about:|moz-extension:)/i;

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
    /** Size preset for breadcrumb links, text, and separators. */
    size?: BreadcrumbsSize;
    /** Visual surface style: `"glass"` renders a glass pill container; `"ghost"` renders without an outer container. */
    variant?: BreadcrumbsVariant;
    /** Custom separator rendered by `BreadcrumbsSeparator` when no children are passed to it. */
    separator?: ReactNode;
    /** Optional data-driven items array. When provided without `children`, renders the list automatically. */
    items?: readonly BreadcrumbItemData[];
    /** Maximum number of visible items when using `items` before middle items collapse into an ellipsis. */
    maxItems?: number;
    /** Number of items kept at the start when collapsed via `maxItems`. */
    itemsBeforeCollapse?: number;
    /** Number of items kept at the end when collapsed via `maxItems`. */
    itemsAfterCollapse?: number;
    /** Extra classes applied to the auto-rendered `BreadcrumbsList` when using `items`. */
    listClassName?: string;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
    function Breadcrumbs(
        {
            size = "md",
            variant = "glass",
            separator,
            items,
            maxItems,
            itemsBeforeCollapse = 1,
            itemsAfterCollapse = 2,
            listClassName,
            surfaceStyle,
            className,
            children,
            "aria-label": ariaLabel = "Breadcrumb",
            ...props
        },
        ref
    ) {
        const [expanded, setExpanded] = useState(false);

        const renderItems = () => {
            if (!items || items.length === 0) return null;

            const shouldCollapse =
                !expanded &&
                typeof maxItems === "number" &&
                maxItems >= 2 &&
                items.length > maxItems &&
                itemsBeforeCollapse + itemsAfterCollapse < items.length;

            type Entry =
                | { kind: "item"; item: BreadcrumbItemData; index: number; isLast: boolean }
                | { kind: "ellipsis" };

            let entries: Entry[];

            if (shouldCollapse) {
                const startCount = Math.max(1, itemsBeforeCollapse);
                const endCount = Math.max(1, itemsAfterCollapse);
                const head = items.slice(0, startCount).map((item, idx) => ({
                    kind: "item" as const,
                    item,
                    index: idx,
                    isLast: false,
                }));
                const tailStart = items.length - endCount;
                const tail = items.slice(tailStart).map((item, idx) => ({
                    kind: "item" as const,
                    item,
                    index: tailStart + idx,
                    isLast: tailStart + idx === items.length - 1,
                }));
                entries = [...head, { kind: "ellipsis" }, ...tail];
            } else {
                entries = items.map((item, idx) => ({
                    kind: "item" as const,
                    item,
                    index: idx,
                    isLast: idx === items.length - 1,
                }));
            }

            return (
                <BreadcrumbsList className={listClassName}>
                    {entries.map((entry, idx) => (
                        <Fragment
                            key={
                                entry.kind === "ellipsis"
                                    ? "ellipsis"
                                    : `item-${entry.index}`
                            }
                        >
                            {idx > 0 && <BreadcrumbsSeparator />}
                            {entry.kind === "ellipsis" ? (
                                <BreadcrumbsItem>
                                    <BreadcrumbsEllipsis
                                        onClick={() => setExpanded(true)}
                                        aria-label="Show all breadcrumb items"
                                    />
                                </BreadcrumbsItem>
                            ) : (
                                <BreadcrumbsItem>
                                    {entry.isLast ? (
                                        <BreadcrumbsPage
                                            leftIcon={entry.item.icon}
                                            className={entry.item.className}
                                        >
                                            {entry.item.label}
                                        </BreadcrumbsPage>
                                    ) : (
                                        <BreadcrumbsLink
                                            href={entry.item.href}
                                            leftIcon={entry.item.icon}
                                            onClick={entry.item.onClick}
                                            disabled={entry.item.disabled}
                                            className={entry.item.className}
                                        >
                                            {entry.item.label}
                                        </BreadcrumbsLink>
                                    )}
                                </BreadcrumbsItem>
                            )}
                        </Fragment>
                    ))}
                </BreadcrumbsList>
            );
        };

        return (
            <BreadcrumbsContext.Provider
                value={{ size, variant, separator, surfaceStyle }}
            >
                <nav
                    ref={ref}
                    aria-label={ariaLabel}
                    data-style={surfaceStyle}
                    className={cn("max-w-full min-w-0", className)}
                    {...props}
                >
                    {Children.count(children) > 0 ? children : renderItems()}
                </nav>
            </BreadcrumbsContext.Provider>
        );
    }
);

Breadcrumbs.displayName = "Breadcrumbs";

export interface BreadcrumbsListProps extends HTMLAttributes<HTMLOListElement> {
    surfaceStyle?: UIStyle;
}

export const BreadcrumbsList = forwardRef<HTMLOListElement, BreadcrumbsListProps>(
    function BreadcrumbsList({ surfaceStyle, className, children, ...props }, ref) {
        const ctx = useContext(BreadcrumbsContext);
        const resolvedStyle = surfaceStyle ?? ctx.surfaceStyle;

        return (
            <ol
                ref={ref}
                data-style={resolvedStyle}
                className={cn(
                    "inline-flex flex-wrap items-center max-w-full",
                    ctx.variant === "glass"
                        ? cn(
                              "rounded-3xl glass-sm bg-(--aure-inset-background)!",
                              LIST_PADDING_CLASSES[ctx.size]
                          )
                        : "gap-1",
                    className
                )}
                {...props}
            >
                {children}
            </ol>
        );
    }
);

BreadcrumbsList.displayName = "BreadcrumbsList";

export interface BreadcrumbsItemProps extends HTMLAttributes<HTMLLIElement> {}

export const BreadcrumbsItem = forwardRef<HTMLLIElement, BreadcrumbsItemProps>(
    function BreadcrumbsItem({ className, children, ...props }, ref) {
        return (
            <li
                ref={ref}
                className={cn("inline-flex items-center gap-1 min-w-0", className)}
                {...props}
            >
                {children}
            </li>
        );
    }
);

BreadcrumbsItem.displayName = "BreadcrumbsItem";

type BreadcrumbsLinkBaseProps = {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    disabled?: boolean;
    active?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
};

export type BreadcrumbsLinkProps =
    | (BreadcrumbsLinkBaseProps &
          Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BreadcrumbsLinkBaseProps> & {
              href: string;
          })
    | (BreadcrumbsLinkBaseProps &
          Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BreadcrumbsLinkBaseProps> & {
              href?: undefined;
          });

export const BreadcrumbsLink = forwardRef<HTMLElement, BreadcrumbsLinkProps>(
    function BreadcrumbsLink(props, ref) {
        const {
            leftIcon,
            rightIcon,
            disabled = false,
            active = false,
            surfaceStyle,
            className,
            children,
            ...rest
        } = props;

        const ctx = useContext(BreadcrumbsContext);
        const { linkComponent: LinkComponent } = useUIContext();
        const resolvedStyle = surfaceStyle ?? ctx.surfaceStyle;

        const classes = cn(
            "inline-flex items-center rounded-full font-medium min-w-0",
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
            ITEM_SIZE_CLASSES[ctx.size],
            active
                ? "text-foreground font-semibold bg-(--aure-btn-ghost-hover)"
                : "text-muted-foreground hover:text-foreground hover:bg-(--aure-btn-ghost-hover)",
            disabled && "pointer-events-none opacity-40",
            className
        );

        const content = (
            <>
                {leftIcon && (
                    <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                        {leftIcon}
                    </span>
                )}
                <span className="truncate">{children}</span>
                {rightIcon && (
                    <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                        {rightIcon}
                    </span>
                )}
            </>
        );

        if ("href" in props && props.href) {
            const { href, ...anchorProps } = rest as Omit<
                AnchorHTMLAttributes<HTMLAnchorElement>,
                keyof BreadcrumbsLinkBaseProps
            > & { href: string };

            const isExternal = EXTERNAL_HREF_RE.test(href);

            if (isExternal || !LinkComponent) {
                return (
                    <a
                        ref={ref as ForwardedRef<HTMLAnchorElement>}
                        href={disabled ? undefined : href}
                        data-style={resolvedStyle}
                        aria-disabled={disabled || undefined}
                        aria-current={active ? "page" : undefined}
                        tabIndex={disabled ? -1 : anchorProps.tabIndex}
                        {...anchorProps}
                        className={classes}
                    >
                        {content}
                    </a>
                );
            }

            return (
                <LinkComponent
                    href={href}
                    data-style={resolvedStyle}
                    aria-disabled={disabled || undefined}
                    aria-current={active ? "page" : undefined}
                    tabIndex={disabled ? -1 : anchorProps.tabIndex}
                    {...anchorProps}
                    className={classes}
                >
                    {content}
                </LinkComponent>
            );
        }

        const buttonProps = rest as Omit<
            ButtonHTMLAttributes<HTMLButtonElement>,
            keyof BreadcrumbsLinkBaseProps
        >;

        return (
            <button
                ref={ref as ForwardedRef<HTMLButtonElement>}
                type={buttonProps.type ?? "button"}
                disabled={disabled}
                data-style={resolvedStyle}
                aria-current={active ? "page" : undefined}
                {...buttonProps}
                className={cn(classes, "cursor-pointer")}
            >
                {content}
            </button>
        );
    }
);

BreadcrumbsLink.displayName = "BreadcrumbsLink";

export interface BreadcrumbsPageProps extends HTMLAttributes<HTMLSpanElement> {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    surfaceStyle?: UIStyle;
}

export const BreadcrumbsPage = forwardRef<HTMLSpanElement, BreadcrumbsPageProps>(
    function BreadcrumbsPage(
        { leftIcon, rightIcon, surfaceStyle, className, children, ...props },
        ref
    ) {
        const ctx = useContext(BreadcrumbsContext);
        const resolvedStyle = surfaceStyle ?? ctx.surfaceStyle;

        return (
            <span
                ref={ref}
                role="link"
                aria-disabled="true"
                aria-current="page"
                data-style={resolvedStyle}
                className={cn(
                    "inline-flex items-center rounded-full font-semibold text-foreground min-w-0",
                    ITEM_SIZE_CLASSES[ctx.size],
                    className
                )}
                {...props}
            >
                {leftIcon && (
                    <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                        {leftIcon}
                    </span>
                )}
                <span className="truncate">{children}</span>
                {rightIcon && (
                    <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                        {rightIcon}
                    </span>
                )}
            </span>
        );
    }
);

BreadcrumbsPage.displayName = "BreadcrumbsPage";

export interface BreadcrumbsSeparatorProps extends HTMLAttributes<HTMLLIElement> {}

export const BreadcrumbsSeparator = forwardRef<
    HTMLLIElement,
    BreadcrumbsSeparatorProps
>(function BreadcrumbsSeparator({ className, children, ...props }, ref) {
    const ctx = useContext(BreadcrumbsContext);

    return (
        <li
            ref={ref}
            role="presentation"
            aria-hidden="true"
            className={cn(
                "inline-flex items-center justify-center shrink-0 select-none text-muted-foreground/60",
                SEPARATOR_SIZE_CLASSES[ctx.size],
                className
            )}
            {...props}
        >
            {children ?? ctx.separator ?? (
                <ChevronRight className="rtl:rotate-180" />
            )}
        </li>
    );
});

BreadcrumbsSeparator.displayName = "BreadcrumbsSeparator";

export interface BreadcrumbsEllipsisProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
}

export const BreadcrumbsEllipsis = forwardRef<
    HTMLButtonElement,
    BreadcrumbsEllipsisProps
>(function BreadcrumbsEllipsis(
    { label = "More pages", className, onClick, children, ...props },
    ref
) {
    const ctx = useContext(BreadcrumbsContext);
    const isInteractive = typeof onClick === "function";

    if (!isInteractive) {
        return (
            <span
                role="presentation"
                className={cn(
                    "inline-flex items-center justify-center rounded-full text-muted-foreground select-none",
                    ITEM_SIZE_CLASSES[ctx.size],
                    className
                )}
            >
                {children ?? <MoreHorizontal className="size-3.5" aria-hidden="true" />}
                <span className="sr-only">{label}</span>
            </span>
        );
    }

    return (
        <button
            ref={ref}
            type="button"
            onClick={onClick}
            aria-label={props["aria-label"] ?? label}
            className={cn(
                "inline-flex items-center justify-center rounded-full text-muted-foreground cursor-pointer",
                "transition-colors duration-150 hover:text-foreground hover:bg-(--aure-btn-ghost-hover)",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                ITEM_SIZE_CLASSES[ctx.size],
                className
            )}
            {...props}
        >
            {children ?? <MoreHorizontal className="size-3.5" aria-hidden="true" />}
        </button>
    );
});

BreadcrumbsEllipsis.displayName = "BreadcrumbsEllipsis";

export default Breadcrumbs;

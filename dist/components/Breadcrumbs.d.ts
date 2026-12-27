import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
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
export declare const Breadcrumbs: import("react").ForwardRefExoticComponent<BreadcrumbsProps & import("react").RefAttributes<HTMLElement>>;
export interface BreadcrumbsListProps extends HTMLAttributes<HTMLOListElement> {
    surfaceStyle?: UIStyle;
}
export declare const BreadcrumbsList: import("react").ForwardRefExoticComponent<BreadcrumbsListProps & import("react").RefAttributes<HTMLOListElement>>;
export interface BreadcrumbsItemProps extends HTMLAttributes<HTMLLIElement> {
}
export declare const BreadcrumbsItem: import("react").ForwardRefExoticComponent<BreadcrumbsItemProps & import("react").RefAttributes<HTMLLIElement>>;
type BreadcrumbsLinkBaseProps = {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    disabled?: boolean;
    active?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
};
export type BreadcrumbsLinkProps = (BreadcrumbsLinkBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BreadcrumbsLinkBaseProps> & {
    href: string;
}) | (BreadcrumbsLinkBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BreadcrumbsLinkBaseProps> & {
    href?: undefined;
});
export declare const BreadcrumbsLink: import("react").ForwardRefExoticComponent<BreadcrumbsLinkProps & import("react").RefAttributes<HTMLElement>>;
export interface BreadcrumbsPageProps extends HTMLAttributes<HTMLSpanElement> {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    surfaceStyle?: UIStyle;
}
export declare const BreadcrumbsPage: import("react").ForwardRefExoticComponent<BreadcrumbsPageProps & import("react").RefAttributes<HTMLSpanElement>>;
export interface BreadcrumbsSeparatorProps extends HTMLAttributes<HTMLLIElement> {
}
export declare const BreadcrumbsSeparator: import("react").ForwardRefExoticComponent<BreadcrumbsSeparatorProps & import("react").RefAttributes<HTMLLIElement>>;
export interface BreadcrumbsEllipsisProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
}
export declare const BreadcrumbsEllipsis: import("react").ForwardRefExoticComponent<BreadcrumbsEllipsisProps & import("react").RefAttributes<HTMLButtonElement>>;
export default Breadcrumbs;
//# sourceMappingURL=Breadcrumbs.d.ts.map
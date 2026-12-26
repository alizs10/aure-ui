"use client";

import {
    Children,
    Fragment,
    forwardRef,
    isValidElement,
    type AnchorHTMLAttributes,
    type ButtonHTMLAttributes,
    type ForwardedRef,
    type ReactNode,
} from "react";
import { Loader2 } from "lucide-react";
import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "../lib/cn";
import { getCustomPaddingClasses } from "../lib/padding";
import { useUIContext } from "../provider/UIProvider";
import type { UIStyle } from "../tokens";

export type ButtonVariant =
    | "primary"
    | "primary-active"
    | "muted"
    | "ghost"
    | "success"
    | "success-active"
    | "destructive"
    | "destructive-active"
    | "ghost-destructive"
    | "ghost-warning"
    | "ghost-success"
    | "warning"
    | "warning-active"
    | "none";

export type ButtonSize =
    | "icon"
    | "icon-sm"
    | "icon-xs"
    | "icon-lg"
    | "xs"
    | "sm"
    | "md"
    | "lg";

type SharedProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    topIcon?: ReactNode;
    bottomIcon?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
};

export type LinkButtonProps = SharedProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href"> & {
        href: string;
        disabled?: never;
    };

export type NativeButtonProps = SharedProps &
    ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: never;
    };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
    primary: "glass-sm hover:bg-(--aure-btn-primary-hover)!",
    "primary-active":
        "glass-sm bg-(--aure-btn-primary-active)! hover:bg-(--aure-btn-primary-active-hover)!",
    muted: "bg-(--aure-btn-muted) hover:bg-(--aure-btn-muted-hover)",
    ghost: "bg-transparent hover:bg-(--aure-btn-ghost-hover)",
    success: "glass-sm hover:bg-(--aure-btn-success-hover)!",
    "success-active":
        "glass-sm bg-(--aure-btn-success-active)! hover:bg-(--aure-btn-success-active-hover)!",
    destructive: "glass-sm hover:bg-(--aure-btn-destructive-hover)!",
    "destructive-active":
        "glass-sm bg-(--aure-btn-destructive-active)! hover:bg-(--aure-btn-destructive-active-hover)!",
    "ghost-destructive": "bg-transparent hover:bg-(--aure-btn-ghost-destructive-hover)",
    "ghost-warning": "bg-transparent hover:bg-(--aure-btn-ghost-warning-hover)",
    "ghost-success": "bg-transparent hover:bg-(--aure-btn-ghost-success-hover)",
    warning: "glass-sm hover:bg-(--aure-btn-warning-hover)!",
    "warning-active":
        "glass-sm bg-(--aure-btn-warning-active)! hover:bg-(--aure-btn-warning-active-hover)!",
    none: "",
};

const sizeConfig: Record<ButtonSize, { className: string; isIcon: boolean }> = {
    "icon-xs": { className: "aure-button--xs aure-button--icon", isIcon: true },
    "icon-sm": { className: "aure-button--sm aure-button--icon", isIcon: true },
    icon: { className: "aure-button--md aure-button--icon", isIcon: true },
    "icon-lg": { className: "aure-button--lg aure-button--icon", isIcon: true },
    xs: { className: "aure-button--xs", isIcon: false },
    sm: { className: "aure-button--sm", isIcon: false },
    md: { className: "aure-button--md", isIcon: false },
    lg: { className: "aure-button--lg", isIcon: false },
};

const AURE_BUTTON_CHILD_RE =
    /\baure-button__(?:icon|icon-container|content|label)\b/;

function renderButtonIcon(icon: ReactNode): ReactNode {
    if (!icon) return null;
    if (
        isValidElement<{ className?: string }>(icon) &&
        /\baure-button__icon(?:-container)?\b/.test(icon.props.className ?? "")
    ) {
        return icon;
    }
    return <span className="aure-button__icon">{icon}</span>;
}

function renderButtonChildren(
    children: ReactNode,
    isIconButton: boolean
): ReactNode {
    if (isIconButton) return children;
    if (isValidElement(children) && children.type !== Fragment) {
        return children;
    }

    const items = Children.toArray(children).filter((child) => child !== "");
    if (items.length === 0) return null;

    const hasButtonSlotChild = items.some(
        (item) =>
            isValidElement<{ className?: string }>(item) &&
            AURE_BUTTON_CHILD_RE.test(item.props.className ?? "")
    );

    if (hasButtonSlotChild) {
        return items.map((item, idx) =>
            isValidElement(item) ? (
                item
            ) : (
                <span key={idx} className="aure-button__label">
                    {item}
                </span>
            )
        );
    }

    return <span className="aure-button__label">{children}</span>;
}

const EXTERNAL_HREF_RE =
    /^(https?:\/\/|mailto:|tel:|tg:|chrome:|about:|moz-extension:)/i;

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
    props,
    ref
) {
    const {
        leftIcon,
        rightIcon,
        topIcon,
        bottomIcon,
        loading,
        variant = "primary",
        size = "sm",
        surfaceStyle,
        className,
        children,
        ...rest
    } = props;

    const { linkComponent: LinkComponent } = useUIContext();

    const isDisabled = !!loading || ("disabled" in props && !!props.disabled);
    const { className: sizeClass, isIcon } = sizeConfig[size];
    const hasVerticalIcons = Boolean(topIcon || bottomIcon);
    const hasHorizontalIcons = Boolean(leftIcon || rightIcon);
    const isVertical = !isIcon && hasVerticalIcons;
    const customPaddingClasses = getCustomPaddingClasses(className, "aure-button");

    const classes = cn(
        "aure-button text-foreground",
        "transition-[background,box-shadow,transform,opacity] duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        "active:scale-97 active:opacity-80",
        "disabled:pointer-events-none disabled:grayscale disabled:text-foreground/30",
        isDisabled && "pointer-events-none grayscale text-foreground/30",
        variantClasses[variant],
        sizeClass,
        isVertical && "aure-button--vertical",
        customPaddingClasses,
        className
    );

    const renderedChildren = renderButtonChildren(children, isIcon);
    const middleContent =
        hasVerticalIcons && hasHorizontalIcons ? (
            <span className="aure-button__content">
                {renderButtonIcon(leftIcon)}
                {renderedChildren}
                {renderButtonIcon(rightIcon)}
            </span>
        ) : (
            <>
                {renderButtonIcon(leftIcon)}
                {renderedChildren}
                {renderButtonIcon(rightIcon)}
            </>
        );

    const content = loading ? (
        <span className="aure-button__icon">
            <Loader2 className="size-4 animate-spin" />
        </span>
    ) : (
        <>
            {renderButtonIcon(topIcon)}
            {middleContent}
            {renderButtonIcon(bottomIcon)}
        </>
    );

    if ("href" in props && props.href) {
        const { href, ...linkProps } = rest as Omit<
            LinkButtonProps,
            keyof SharedProps
        >;
        const isExternal = EXTERNAL_HREF_RE.test(href);

        if (isExternal || !LinkComponent) {
            return (
                <a
                    ref={ref as ForwardedRef<HTMLAnchorElement>}
                    href={href}
                    data-style={surfaceStyle}
                    {...linkProps}
                    className={classes}
                    aria-disabled={isDisabled || undefined}
                    tabIndex={isDisabled ? -1 : linkProps.tabIndex}
                >
                    {content}
                </a>
            );
        }

        return (
            <LinkComponent
                href={href}
                data-style={surfaceStyle}
                {...linkProps}
                className={classes}
                aria-disabled={isDisabled || undefined}
                tabIndex={isDisabled ? -1 : linkProps.tabIndex}
            >
                {content}
            </LinkComponent>
        );
    }

    return (
        <BaseButton
            ref={ref as ForwardedRef<HTMLButtonElement>}
            data-style={surfaceStyle}
            {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
            disabled={loading || props.disabled}
            className={classes}
            focusableWhenDisabled={!!loading}
        >
            {content}
        </BaseButton>
    );
});

Button.displayName = "Button";
export default Button;

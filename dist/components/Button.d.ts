import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type ButtonVariant = "primary" | "primary-active" | "muted" | "ghost" | "success" | "success-active" | "destructive" | "destructive-active" | "ghost-destructive" | "ghost-warning" | "ghost-success" | "warning" | "warning-active" | "none";
export type ButtonSize = "icon" | "icon-sm" | "icon-xs" | "icon-lg" | "xs" | "sm" | "md" | "lg";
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
export type LinkButtonProps = SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href"> & {
    href: string;
    disabled?: never;
};
export type NativeButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
};
export type ButtonProps = LinkButtonProps | NativeButtonProps;
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLElement>>;
export default Button;
//# sourceMappingURL=Button.d.ts.map
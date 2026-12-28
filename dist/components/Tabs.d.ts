import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type TabsSize = "sm" | "md" | "lg";
export type TabsOrientation = "horizontal" | "vertical";
export interface TabsProps<T = string | number> {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
    orientation?: TabsOrientation;
    size?: TabsSize;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}
export declare function Tabs<T = string | number>({ value, defaultValue, onValueChange, orientation, size, surfaceStyle, className, children, }: TabsProps<T>): import("react").JSX.Element;
export interface TabsListProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    activateOnFocus?: boolean;
    loopFocus?: boolean;
    fullWidth?: boolean;
    leftAction?: ReactNode;
    rightAction?: ReactNode;
    indicatorClassName?: string;
    renderBeforeHydration?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}
export declare function TabsList({ activateOnFocus, loopFocus, fullWidth, leftAction, rightAction, indicatorClassName, renderBeforeHydration, surfaceStyle, className, children, ...props }: TabsListProps): import("react").JSX.Element;
export interface TabsTabProps<T = string | number> extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "children"> {
    value: T;
    disabled?: boolean;
    iconOnly?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}
export declare function TabsTab<T = string | number>({ value, disabled, iconOnly, leftIcon, rightIcon, surfaceStyle, className, children, ...props }: TabsTabProps<T>): import("react").JSX.Element;
export interface TabsPanelProps<T = string | number> {
    value: T;
    keepMounted?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}
export declare function TabsPanel<T = string | number>({ value, keepMounted, surfaceStyle, className, children, }: TabsPanelProps<T>): import("react").JSX.Element;
export default Tabs;
//# sourceMappingURL=Tabs.d.ts.map
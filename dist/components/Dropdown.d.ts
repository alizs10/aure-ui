import type { ReactNode } from "react";
import type { UIStyle } from "../tokens";
import { type TypographyVariant } from "./Typography";
export type DropdownSize = "xs" | "sm" | "md" | "lg";
export type DropdownValue = string | number | boolean | undefined;
export interface DropdownOption<T extends DropdownValue = DropdownValue> {
    label: string;
    value: T;
}
export interface DropdownProps<T extends DropdownValue = DropdownValue> {
    value: T;
    options: readonly DropdownOption<T>[];
    onValueChange?: (value: T) => void;
    placeholder?: string;
    size?: DropdownSize;
    triggerVariant?: "primary" | "ghost";
    hideLabel?: boolean;
    icon?: ReactNode;
    leftIcon?: ReactNode;
    triggerClassName?: string;
    labelVariant?: TypographyVariant;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    collisionPadding?: number;
    title?: string;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
}
export declare function Dropdown<T extends DropdownValue = DropdownValue>({ value, options, onValueChange, placeholder, size, triggerVariant, hideLabel, icon, leftIcon, triggerClassName, labelVariant, side, align, sideOffset, collisionPadding, title, disabled, surfaceStyle, }: DropdownProps<T>): import("react").JSX.Element;
export default Dropdown;
//# sourceMappingURL=Dropdown.d.ts.map
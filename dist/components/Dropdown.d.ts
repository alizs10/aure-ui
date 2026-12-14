import type { ReactNode } from "react";
import type { UIStyle } from "../tokens";
import { type TypographyVariant } from "./Typography";
export interface DropdownOption<T extends string | number> {
    label: string;
    value: T;
}
export interface DropdownProps<T extends string | number> {
    value: T;
    options: readonly DropdownOption<T>[];
    onValueChange?: (value: T) => void;
    placeholder?: string;
    triggerVariant?: "primary" | "ghost";
    hideLabel?: boolean;
    icon?: ReactNode;
    triggerClassName?: string;
    labelVariant?: TypographyVariant;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    title?: string;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
}
export declare function Dropdown<T extends string | number>({ value, options, onValueChange, placeholder, triggerVariant, hideLabel, icon, triggerClassName, labelVariant, side, align, sideOffset, title, disabled, surfaceStyle, }: DropdownProps<T>): import("react").JSX.Element;
export default Dropdown;
//# sourceMappingURL=Dropdown.d.ts.map
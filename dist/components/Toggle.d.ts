import { type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type ToggleSize = "sm" | "md" | "lg";
export interface ToggleProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    disabled?: boolean;
    size?: ToggleSize;
    leftLabel?: ReactNode;
    rightLabel?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
}
export declare const Toggle: import("react").ForwardRefExoticComponent<ToggleProps & import("react").RefAttributes<HTMLButtonElement>>;
export default Toggle;
//# sourceMappingURL=Toggle.d.ts.map
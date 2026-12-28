import { type InputHTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type LabelInputSize = "xs" | "sm" | "md" | "lg";
export interface LabelInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "size"> {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    size?: LabelInputSize;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    leftAction?: ReactNode;
    rightAction?: ReactNode;
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
}
export declare const LabelInput: import("react").ForwardRefExoticComponent<LabelInputProps & import("react").RefAttributes<HTMLInputElement>>;
export default LabelInput;
//# sourceMappingURL=LabelInput.d.ts.map
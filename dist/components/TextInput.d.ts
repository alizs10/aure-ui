import React, { type InputHTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export type TextInputSize = "xs" | "sm" | "md" | "lg";
export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    size?: TextInputSize;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    leftAction?: React.ReactNode;
    rightAction?: React.ReactNode;
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
    children?: React.ReactNode;
}
export declare const TextInput: React.ForwardRefExoticComponent<TextInputProps & React.RefAttributes<HTMLInputElement>>;
export default TextInput;
//# sourceMappingURL=TextInput.d.ts.map
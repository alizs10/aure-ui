import React, { type InputHTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
    children?: React.ReactNode;
}
export declare const TextInput: React.ForwardRefExoticComponent<TextInputProps & React.RefAttributes<HTMLInputElement>>;
export default TextInput;
//# sourceMappingURL=TextInput.d.ts.map
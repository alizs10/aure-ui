import React, { type TextareaHTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
    children?: React.ReactNode;
}
export declare const TextArea: React.ForwardRefExoticComponent<TextAreaProps & React.RefAttributes<HTMLTextAreaElement>>;
export default TextArea;
//# sourceMappingURL=TextArea.d.ts.map
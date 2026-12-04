import React, { type InputHTMLAttributes } from "react";
export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    wrapperClassName?: string;
    children?: React.ReactNode;
}
export declare const TextInput: React.ForwardRefExoticComponent<TextInputProps & React.RefAttributes<HTMLInputElement>>;
export default TextInput;
//# sourceMappingURL=TextInput.d.ts.map
import { type InputHTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export interface LabelInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
}
export declare const LabelInput: import("react").ForwardRefExoticComponent<LabelInputProps & import("react").RefAttributes<HTMLInputElement>>;
export default LabelInput;
//# sourceMappingURL=LabelInput.d.ts.map
import { type InputHTMLAttributes } from "react";
export interface LabelInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    error?: string;
    wrapperClassName?: string;
}
export declare const LabelInput: import("react").ForwardRefExoticComponent<LabelInputProps & import("react").RefAttributes<HTMLInputElement>>;
export default LabelInput;
//# sourceMappingURL=LabelInput.d.ts.map
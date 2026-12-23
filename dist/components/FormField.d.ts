import type { HTMLAttributes, ReactNode } from "react";
import type { UIStyle } from "../tokens";
export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
    label?: string;
    description?: string;
    error?: string | {
        message?: string;
    } | null;
    required?: boolean;
    hideLabel?: boolean;
    htmlFor?: string;
    surfaceStyle?: UIStyle;
    children: ReactNode;
}
export declare function FormField({ label, description, error, required, hideLabel, htmlFor, surfaceStyle, className, children, ...props }: FormFieldProps): import("react").JSX.Element;
export default FormField;
//# sourceMappingURL=FormField.d.ts.map
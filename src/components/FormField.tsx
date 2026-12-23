import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
    label?: string;
    description?: string;
    error?: string | { message?: string } | null;
    required?: boolean;
    hideLabel?: boolean;
    htmlFor?: string;
    surfaceStyle?: UIStyle;
    children: ReactNode;
}

function getErrorMessage(
    error: FormFieldProps["error"]
): string | undefined {
    if (!error) return undefined;
    if (typeof error === "string") return error;
    if (typeof error === "object" && typeof error.message === "string") {
        return error.message;
    }
    return undefined;
}

export function FormField({
    label,
    description,
    error,
    required = false,
    hideLabel = false,
    htmlFor,
    surfaceStyle,
    className,
    children,
    ...props
}: FormFieldProps) {
    const errorMessage = getErrorMessage(error);
    const showHeader = !hideLabel && Boolean(label || description);

    return (
        <div
            data-style={surfaceStyle}
            className={cn("flex flex-col gap-y-1.5", className)}
            {...props}
        >
            {showHeader && (
                <div className="flex items-center justify-between gap-2">
                    {label ? (
                        <label
                            htmlFor={htmlFor}
                            className="inline-flex items-center"
                        >
                            <Typography
                                variant="xs"
                                weight="medium"
                                className="text-foreground"
                            >
                                {label}
                                {required && (
                                    <span
                                        aria-hidden="true"
                                        className="text-destructive ms-0.5"
                                    >
                                        *
                                    </span>
                                )}
                            </Typography>
                        </label>
                    ) : (
                        <span />
                    )}

                    {description && (
                        <Typography
                            variant="xs"
                            className="text-muted-foreground text-end"
                        >
                            {description}
                        </Typography>
                    )}
                </div>
            )}

            {children}

            {errorMessage && (
                <Typography variant="xs" className="text-destructive">
                    {errorMessage}
                </Typography>
            )}
        </div>
    );
}

export default FormField;

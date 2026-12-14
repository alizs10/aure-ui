"use client";

import { Field } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import React, { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
    children?: React.ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    ({ error, errorClassName, wrapperClassName, surfaceStyle, children, className, ...props }, ref) => {
        return (
            <Field.Root
                invalid={!!error}
                data-style={surfaceStyle}
                className="flex h-full flex-col gap-y-0.5"
            >
                <div
                    className={cn(
                        "glass-sm relative h-full flex-1 w-full rounded-3xl overflow-clip",
                        wrapperClassName
                    )}
                >
                    <BaseInput
                        ref={ref}
                        {...props}
                        className={cn(
                            "w-full h-full bg-transparent px-4 py-2 md:py-2.5",
                            "text-xs md:text-sm lg:text-base text-foreground",
                            "placeholder:text-muted-foreground",
                            "focus:outline-none focus:ring-0",
                            "data-invalid:text-destructive",
                            className
                        )}
                    />

                    {children}
                </div>

                <Field.Error match="customError" className="sr-only" />

                {error && (
                    <Typography variant="xs" className={cn("text-destructive", errorClassName)}>
                        {error}
                    </Typography>
                )}
            </Field.Root>
        );
    }
);

TextInput.displayName = "TextInput";
export default TextInput;

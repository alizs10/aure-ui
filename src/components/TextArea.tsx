"use client";

import { Field } from "@base-ui/react/field";
import React, { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
    children?: React.ReactNode;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    ({ error, errorClassName, wrapperClassName, surfaceStyle, children, className, ...props }, ref) => {
        return (
            <Field.Root
                invalid={!!error}
                data-style={surfaceStyle}
                className="flex flex-col gap-y-0.5 w-full"
            >
                <div
                    className={cn(
                        "glass bg-(--aure-inset-background)! relative w-full rounded-3xl",
                        wrapperClassName
                    )}
                >
                    <textarea
                        ref={ref}
                        {...props}
                        className={cn(
                            "block w-full bg-transparent rounded-3xl px-4 py-2 md:py-2.5",
                            "text-xs md:text-sm lg:text-base text-foreground",
                            "placeholder:text-muted-foreground",
                            "focus:outline-none focus:ring-0",
                            "resize-none overflow-y-auto",
                            "data-invalid:text-destructive",
                            "scrollbar-none",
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

TextArea.displayName = "TextArea";
export default TextArea;

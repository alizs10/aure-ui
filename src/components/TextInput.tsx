"use client";

import { Field } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import React, { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export type TextInputSize = "xs" | "sm" | "md" | "lg";

export interface TextInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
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

const WRAPPER_SIZE_CLASSES: Record<TextInputSize, string> = {
    xs: "h-6 px-2.5 gap-1",
    sm: "h-8 px-3 gap-1.5",
    md: "h-10 px-3.5 gap-2",
    lg: "h-12 px-4 gap-2",
};

const INPUT_SIZE_CLASSES: Record<TextInputSize, string> = {
    xs: "text-xs",
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
};

const ICON_SIZE_CLASSES: Record<TextInputSize, string> = {
    xs: "[&>svg]:size-3",
    sm: "[&>svg]:size-3.5",
    md: "[&>svg]:size-4",
    lg: "[&>svg]:size-4.5",
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    (
        {
            size = "md",
            leftIcon,
            rightIcon,
            leftAction,
            rightAction,
            error,
            errorClassName,
            wrapperClassName,
            surfaceStyle,
            children,
            className,
            ...props
        },
        ref
    ) => {
        return (
            <Field.Root
                invalid={!!error}
                data-style={surfaceStyle}
                className="flex flex-col gap-y-0.5"
            >
                <div
                    className={cn(
                        "glass-sm relative flex items-center w-full rounded-3xl overflow-clip",
                        WRAPPER_SIZE_CLASSES[size],
                        Boolean(leftAction) && "ps-1",
                        Boolean(rightAction) && "pe-1",
                        wrapperClassName
                    )}
                >
                    {leftAction && (
                        <span className="inline-flex shrink-0 items-center">
                            {leftAction}
                        </span>
                    )}

                    {leftIcon && (
                        <span
                            aria-hidden="true"
                            className={cn(
                                "inline-flex shrink-0 items-center text-muted-foreground pointer-events-none",
                                ICON_SIZE_CLASSES[size]
                            )}
                        >
                            {leftIcon}
                        </span>
                    )}

                    <BaseInput
                        ref={ref}
                        {...props}
                        className={cn(
                            "min-w-0 flex-1 h-full bg-transparent py-0 text-foreground",
                            "placeholder:text-muted-foreground",
                            "focus:outline-none focus:ring-0",
                            "data-invalid:text-destructive",
                            INPUT_SIZE_CLASSES[size],
                            className
                        )}
                    />

                    {rightIcon && (
                        <span
                            aria-hidden="true"
                            className={cn(
                                "inline-flex shrink-0 items-center text-muted-foreground pointer-events-none",
                                ICON_SIZE_CLASSES[size]
                            )}
                        >
                            {rightIcon}
                        </span>
                    )}

                    {rightAction && (
                        <span className="inline-flex shrink-0 items-center">
                            {rightAction}
                        </span>
                    )}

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

"use client";

import { useMemo, forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { Field } from "@base-ui/react/field";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export type LabelInputSize = "xs" | "sm" | "md" | "lg";

export interface LabelInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "size"> {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    size?: LabelInputSize;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    leftAction?: ReactNode;
    rightAction?: ReactNode;
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
}

const WRAPPER_SIZE_CLASSES: Record<LabelInputSize, string> = {
    xs: "h-6 px-2.5 gap-1",
    sm: "h-8 px-3 gap-1.5",
    md: "h-10 px-3.5 gap-2",
    lg: "h-12 px-4 gap-2",
};

const INPUT_SIZE_CLASSES: Record<LabelInputSize, string> = {
    xs: "text-xs",
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
};

const ICON_SIZE_CLASSES: Record<LabelInputSize, string> = {
    xs: "[&>svg]:size-3",
    sm: "[&>svg]:size-3.5",
    md: "[&>svg]:size-4",
    lg: "[&>svg]:size-4.5",
};

export const LabelInput = forwardRef<HTMLInputElement, LabelInputProps>(
    (
        {
            value,
            onChange,
            options,
            size = "md",
            leftIcon,
            rightIcon,
            leftAction,
            rightAction,
            error,
            errorClassName,
            wrapperClassName,
            surfaceStyle,
            className,
            placeholder,
            ...props
        },
        ref
    ) => {
        const filteredOptions = useMemo(() => {
            if (!value) return options;
            return options.filter((opt) =>
                opt.toLowerCase().includes(value.toLowerCase())
            );
        }, [value, options]);

        return (
            <Field.Root
                invalid={!!error}
                data-style={surfaceStyle}
                className="flex h-full flex-col gap-y-0.5 relative"
            >
                <Combobox.Root
                    items={filteredOptions}
                    inputValue={value}
                    onInputValueChange={(val) => onChange(val ?? "")}
                    value={value}
                    onValueChange={(val) => onChange(val ?? "")}
                >
                    <div
                        className={cn(
                            "glass bg-(--aure-inset-background)! relative flex items-center w-full rounded-3xl overflow-clip",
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
                        <Combobox.Input
                            ref={ref}
                            {...props}
                            placeholder={placeholder}
                            className={cn(
                                "min-w-0 flex-1 h-full bg-transparent py-0 text-left",
                                "text-foreground placeholder:text-muted-foreground",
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
                    </div>

                    {filteredOptions.length > 0 && (
                        <Combobox.Portal>
                            <Combobox.Positioner
                                sideOffset={4}
                                style={{ zIndex: 9999 }}
                                className="z-9999"
                            >
                                <Combobox.Popup
                                    data-style={surfaceStyle}
                                    className={cn(
                                        "rounded-3xl glass glass-overlay p-1",
                                        "w-(--anchor-width) min-w-40",
                                        "data-starting-style:scale-0 data-ending-style:scale-0",
                                        "data-open:scale-100 border-none",
                                        "transition-transform duration-200 origin-(--transform-origin)"
                                    )}
                                >
                                    <Combobox.List className="flex flex-col w-full max-h-48 overflow-y-auto scrollbar-hide space-y-0.5">
                                        {filteredOptions.map((opt) => (
                                            <Combobox.Item
                                                key={opt}
                                                value={opt}
                                                className={cn(
                                                    "flex items-center justify-start h-auto py-1.5 px-3 w-full rounded-2xl cursor-pointer",
                                                    "hover:bg-(--aure-btn-ghost-hover) transition-colors",
                                                    "data-highlighted:bg-(--aure-btn-ghost-hover)",
                                                    "focus:outline-none select-none"
                                                )}
                                            >
                                                <Typography
                                                    variant="xs"
                                                    weight="medium"
                                                    className="truncate text-left w-full"
                                                >
                                                    {opt}
                                                </Typography>
                                            </Combobox.Item>
                                        ))}
                                    </Combobox.List>
                                </Combobox.Popup>
                            </Combobox.Positioner>
                        </Combobox.Portal>
                    )}
                </Combobox.Root>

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

LabelInput.displayName = "LabelInput";
export default LabelInput;

"use client";

import { useMemo, forwardRef, type InputHTMLAttributes } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { Field } from "@base-ui/react/field";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Typography } from "./Typography";

export interface LabelInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    error?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    surfaceStyle?: UIStyle;
}

export const LabelInput = forwardRef<HTMLInputElement, LabelInputProps>(
    (
        {
            value,
            onChange,
            options,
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
                            "glass bg-(--aure-inset-background)! relative flex-1 w-full rounded-3xl",
                            wrapperClassName
                        )}
                    >
                        <Combobox.Input
                            ref={ref}
                            {...props}
                            placeholder={placeholder}
                            className={cn(
                                "w-full bg-transparent rounded-3xl px-4 py-2 md:py-2.5 text-left",
                                "text-xs md:text-sm lg:text-base text-foreground",
                                "placeholder:text-muted-foreground",
                                "focus:outline-none focus:ring-0",
                                "data-invalid:text-destructive",
                                className
                            )}
                        />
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
                                        "data-starting-style:opacity-0 data-starting-style:scale-95",
                                        "data-open:opacity-100 data-open:scale-100 border-none",
                                        "transition-[opacity,transform] duration-200 origin-(--transform-origin)"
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

"use client";

import type { ReactNode } from "react";
import { Select } from "@base-ui/react/select";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Button } from "./Button";
import { Typography, type TypographyVariant } from "./Typography";

export interface DropdownOption<T extends string | number> {
    label: string;
    value: T;
}

export interface DropdownProps<T extends string | number> {
    value: T;
    options: readonly DropdownOption<T>[];
    onValueChange?: (value: T) => void;
    placeholder?: string;
    triggerVariant?: "primary" | "ghost";
    hideLabel?: boolean;
    icon?: ReactNode;
    triggerClassName?: string;
    labelVariant?: TypographyVariant;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    title?: string;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
}

export function Dropdown<T extends string | number>({
    value,
    options,
    onValueChange,
    placeholder = "Select...",
    triggerVariant = "primary",
    hideLabel = false,
    icon,
    triggerClassName,
    labelVariant = "xxs",
    side = "bottom",
    align = "end",
    sideOffset = 4,
    title,
    disabled = false,
    surfaceStyle,
}: DropdownProps<T>) {
    const selectedOption = options.find(
        (opt) => String(opt.value) === String(value)
    );

    const displayLabel = selectedOption ? selectedOption.label : placeholder;

    return (
        <Select.Root<T>
            modal={false}
            value={value}
            disabled={disabled}
            onValueChange={(newValue) => {
                if (newValue === null) return;

                const matchedOption = options.find(
                    (opt) => String(opt.value) === String(newValue)
                );

                if (matchedOption) {
                    onValueChange?.(matchedOption.value);
                }
            }}
        >
            <Select.Trigger
                render={
                    <Button
                        title={title ?? (hideLabel ? displayLabel : undefined)}
                        variant={triggerVariant}
                        size={hideLabel ? "icon-sm" : "sm"}
                        disabled={disabled}
                        surfaceStyle={surfaceStyle}
                        className={cn("active:scale-100!", triggerClassName)}
                        rightIcon={
                            !icon ? (
                                <Select.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
                                    <ChevronDownIcon className="size-4" />
                                </Select.Icon>
                            ) : (
                                icon
                            )
                        }
                    />
                }
            >
                {!hideLabel && (
                    <Typography
                        variant={labelVariant}
                        weight="medium"
                        className="text-nowrap"
                    >
                        {displayLabel}
                    </Typography>
                )}
            </Select.Trigger>

            <Select.Portal>
                <Select.Positioner
                    side={side}
                    align={align}
                    sideOffset={sideOffset}
                    alignItemWithTrigger={false}
                    className="z-9999"
                    style={{ zIndex: 9999 }}
                >
                    <Select.Popup
                        data-style={surfaceStyle}
                        className="
                            w-fit
                            min-w-30
                            max-h-60
                            overflow-y-auto
                            scrollbar-hide
                            glass
                            glass-overlay
                            p-1.5
                            gap-0.5
                            rounded-3xl
                            border-none
                            flex
                            flex-col
                            data-starting-style:opacity-0 data-starting-style:scale-95
                            data-open:opacity-100 data-open:scale-100
                            transition-[opacity,transform] duration-150 origin-(--transform-origin)
                        "
                    >
                        {options.map((option) => (
                            <Select.Item
                                key={String(option.value)}
                                value={option.value}
                                render={
                                    <Button
                                        variant={
                                            String(value) === String(option.value)
                                                ? "primary-active"
                                                : "ghost"
                                        }
                                        size="sm"
                                        className="h-auto py-1 px-4 gap-x-1 min-w-0 justify-start w-full"
                                    >
                                        <Select.ItemText>
                                            <Typography
                                                variant="xs"
                                                weight="medium"
                                                className="w-full text-start text-nowrap"
                                            >
                                                {option.label}
                                            </Typography>
                                        </Select.ItemText>
                                    </Button>
                                }
                            />
                        ))}
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
}

export default Dropdown;

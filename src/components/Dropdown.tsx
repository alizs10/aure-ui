"use client";

import type { ReactNode } from "react";
import { Select } from "@base-ui/react/select";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Button, type ButtonSize } from "./Button";
import { Typography, type TypographyVariant } from "./Typography";

export type DropdownSize = "xs" | "sm" | "md" | "lg";
export type DropdownValue = string | number | boolean | undefined;

export interface DropdownOption<T extends DropdownValue = DropdownValue> {
    label: string;
    value: T;
}

export interface DropdownProps<T extends DropdownValue = DropdownValue> {
    value: T;
    options: readonly DropdownOption<T>[];
    onValueChange?: (value: T) => void;
    placeholder?: string;
    size?: DropdownSize;
    triggerVariant?: "primary" | "ghost";
    hideLabel?: boolean;
    icon?: ReactNode;
    leftIcon?: ReactNode;
    triggerClassName?: string;
    labelVariant?: TypographyVariant;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    collisionPadding?: number;
    title?: string;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
}

const ICON_SIZE_MAP: Record<DropdownSize, ButtonSize> = {
    xs: "icon-xs",
    sm: "icon-sm",
    md: "icon",
    lg: "icon-lg",
};

function isSameDropdownValue(a: DropdownValue, b: DropdownValue): boolean {
    if (a === b) return true;
    if (a === undefined || b === undefined) return false;
    if (typeof a === "boolean" || typeof b === "boolean") {
        return a === b;
    }
    return String(a) === String(b);
}

export function Dropdown<T extends DropdownValue = DropdownValue>({
    value,
    options,
    onValueChange,
    placeholder = "Select...",
    size = "sm",
    triggerVariant = "primary",
    hideLabel = false,
    icon,
    leftIcon,
    triggerClassName,
    labelVariant,
    side = "bottom",
    align = "end",
    sideOffset = 4,
    collisionPadding = 8,
    title,
    disabled = false,
    surfaceStyle,
}: DropdownProps<T>) {
    const selectedIndex = options.findIndex((opt) =>
        isSameDropdownValue(opt.value, value)
    );
    const selectedOption =
        selectedIndex >= 0 ? options[selectedIndex] : undefined;
    const selectedKey = selectedIndex >= 0 ? String(selectedIndex) : null;

    const displayLabel = selectedOption ? selectedOption.label : placeholder;

    return (
        <Select.Root<string>
            modal={false}
            value={selectedKey}
            disabled={disabled}
            onValueChange={(newKey) => {
                if (newKey === null) return;

                const idx = Number(newKey);
                const matchedOption = Number.isInteger(idx)
                    ? options[idx]
                    : undefined;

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
                        size={hideLabel ? ICON_SIZE_MAP[size] : size}
                        disabled={disabled}
                        surfaceStyle={surfaceStyle}
                        className={cn("active:scale-100!", triggerClassName)}
                        leftIcon={leftIcon}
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
                {!hideLabel &&
                    (labelVariant ? (
                        <Typography
                            variant={labelVariant}
                            weight="medium"
                            className="whitespace-nowrap truncate"
                        >
                            {displayLabel}
                        </Typography>
                    ) : (
                        <span className="whitespace-nowrap truncate">
                            {displayLabel}
                        </span>
                    ))}
            </Select.Trigger>

            <Select.Portal>
                <Select.Positioner
                    side={side}
                    align={align}
                    sideOffset={sideOffset}
                    collisionPadding={collisionPadding}
                    alignItemWithTrigger={false}
                    className="z-9999"
                    style={{ zIndex: 9999 }}
                >
                    <Select.Popup
                        data-style={surfaceStyle}
                        className="
                            relative
                            w-fit
                            min-w-30
                            rounded-3xl
                            glass-overlay
                            border-none
                            data-starting-style:scale-0 data-ending-style:scale-0
                            data-open:scale-100
                            transition-transform duration-200 origin-(--transform-origin)
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
                        />
                        <div className="max-h-60 overflow-y-auto scrollbar-hide p-1.5 gap-0.5 flex flex-col">
                            {options.map((option, index) => {
                                const optionKey = String(index);
                                const isSelected = index === selectedIndex;

                                return (
                                    <Select.Item
                                        key={optionKey}
                                        value={optionKey}
                                        render={
                                            <Button
                                                variant={
                                                    isSelected
                                                        ? "primary-active"
                                                        : "ghost"
                                                }
                                                size="sm"
                                                surfaceStyle={surfaceStyle}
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
                                );
                            })}
                        </div>
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
}

export default Dropdown;

"use client";

import type { CSSProperties } from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Button } from "./Button";

export interface ColorOption<T extends string = string> {
    id: T;
    className?: string;
    style?: CSSProperties;
    foreground?: string;
    label?: string;
}

export interface ColorPickerProps<T extends string = string> {
    options: readonly ColorOption<T>[];
    selectedId: T;
    onSelect: (id: T) => void;
    surfaceStyle?: UIStyle;
    className?: string;
}

export function ColorPicker<T extends string = string>({
    options,
    selectedId,
    onSelect,
    surfaceStyle,
    className,
}: ColorPickerProps<T>) {
    return (
        <div data-style={surfaceStyle} className={cn("flex gap-1 flex-wrap", className)}>
            {options.map((option) => {
                const isSelected = selectedId === option.id;
                return (
                    <Button
                        key={option.id}
                        size="icon"
                        variant={isSelected ? "primary-active" : "primary"}
                        type="button"
                        onClick={() => onSelect(option.id)}
                        aria-label={option.label || `Select ${option.id}`}
                        aria-pressed={isSelected}
                    >
                        <div
                            className={cn(
                                "size-6 flex-center rounded-full",
                                option.className
                            )}
                            style={option.style}
                        >
                            {isSelected && (
                                <CheckIcon
                                    className="size-3.5"
                                    style={{
                                        color: option.foreground || "var(--background)",
                                    }}
                                />
                            )}
                        </div>
                    </Button>
                );
            })}
        </div>
    );
}

export default ColorPicker;

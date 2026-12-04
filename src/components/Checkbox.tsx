"use client";

import { CircleCheckIcon, CircleIcon } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../lib/cn";

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps {
    checked: boolean;
    onChange: () => void;
    className?: string;
    size?: CheckboxSize;
    disabled?: boolean;
    "aria-label"?: string;
}

const SIZE_CONFIG: Record<
    CheckboxSize,
    { buttonSize: "icon-xs" | "icon-sm" | "icon"; iconClass: string }
> = {
    sm: {
        buttonSize: "icon-xs",
        iconClass: "size-3.5",
    },
    md: {
        buttonSize: "icon-sm",
        iconClass: "size-4",
    },
    lg: {
        buttonSize: "icon",
        iconClass: "size-5",
    },
};

export function Checkbox({
    checked,
    onChange,
    className,
    size = "lg",
    disabled,
    "aria-label": ariaLabel,
}: CheckboxProps) {
    const config = SIZE_CONFIG[size];

    return (
        <Button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label={ariaLabel}
            disabled={disabled}
            className={cn("overflow-clip", className)}
            variant="success"
            onClick={(e) => {
                e.stopPropagation();
                onChange();
            }}
            size={config.buttonSize}
        >
            {checked ? (
                <span key="checked" className="aure-checkbox-icon inline-flex">
                    <CircleCheckIcon className={cn("text-success", config.iconClass)} />
                </span>
            ) : (
                <span key="unchecked" className="aure-checkbox-icon inline-flex">
                    <CircleIcon className={config.iconClass} />
                </span>
            )}
        </Button>
    );
}

export default Checkbox;

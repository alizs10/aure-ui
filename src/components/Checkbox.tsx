"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export type CheckboxSize = "sm" | "md" | "lg";
type CheckboxAnimState = "idle" | "enter" | "exit";

export interface CheckboxProps {
    checked: boolean;
    onChange: () => void;
    className?: string;
    size?: CheckboxSize;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    "aria-label"?: string;
}

const SIZE_CONFIG: Record<
    CheckboxSize,
    { buttonSize: "icon-xs" | "icon-sm" | "icon"; iconClass: string }
> = {
    sm: {
        buttonSize: "icon-xs",
        iconClass: "size-4",
    },
    md: {
        buttonSize: "icon-sm",
        iconClass: "size-5",
    },
    lg: {
        buttonSize: "icon",
        iconClass: "size-6",
    },
};

export function Checkbox({
    checked,
    onChange,
    className,
    size = "lg",
    disabled,
    surfaceStyle,
    "aria-label": ariaLabel,
}: CheckboxProps) {
    const config = SIZE_CONFIG[size];
    const [animState, setAnimState] = useState<CheckboxAnimState>("idle");
    const [prevChecked, setPrevChecked] = useState(checked);

    if (checked !== prevChecked) {
        setPrevChecked(checked);
        setAnimState(checked ? "enter" : "exit");
    }

    useEffect(() => {
        if (animState !== "exit") return;
        const reducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) {
            setAnimState("idle");
            return;
        }
        const timer = window.setTimeout(() => {
            setAnimState("idle");
        }, 160);
        return () => window.clearTimeout(timer);
    }, [animState]);

    const showIcon = checked || animState === "exit";

    return (
        <Button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label={ariaLabel}
            disabled={disabled}
            surfaceStyle={surfaceStyle}
            className={cn("overflow-clip", className)}
            variant="success"
            onClick={(e) => {
                e.stopPropagation();
                onChange();
            }}
            size={config.buttonSize}
        >
            {showIcon ? (
                <span
                    key="checked"
                    onAnimationEnd={() => {
                        if (animState === "exit") {
                            setAnimState("idle");
                        }
                    }}
                    className={cn(
                        "inline-flex",
                        animState === "enter" && "aure-checkbox-icon",
                        animState === "exit" && "aure-checkbox-icon-exit",
                    )}
                >
                    <CheckIcon className={cn("text-success", config.iconClass)} />
                </span>
            ) : null}
        </Button>
    );
}

export default Checkbox;

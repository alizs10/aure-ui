"use client";

import { forwardRef, useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { Button, type ButtonSize } from "./Button";
import { TextInput, type TextInputProps, type TextInputSize } from "./TextInput";

export interface PasswordInputProps extends TextInputProps {}

const TOGGLE_SIZE_MAP: Record<TextInputSize, ButtonSize> = {
    xs: "icon-xs",
    sm: "icon-xs",
    md: "icon-sm",
    lg: "icon",
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
    (
        {
            size = "md",
            error,
            errorClassName,
            wrapperClassName,
            surfaceStyle,
            className,
            disabled,
            rightAction,
            children: _children,
            ...props
        },
        ref
    ) => {
        const [isVisible, setIsVisible] = useState(false);

        const toggleButton = (
            <Button
                type="button"
                variant="ghost"
                size={TOGGLE_SIZE_MAP[size]}
                disabled={disabled}
                surfaceStyle={surfaceStyle}
                onClick={() => setIsVisible((prev) => !prev)}
                aria-label={isVisible ? "Hide password" : "Show password"}
                aria-pressed={isVisible}
                className="text-muted-foreground hover:text-foreground"
            >
                {isVisible ? (
                    <EyeOffIcon className="size-4" />
                ) : (
                    <EyeIcon className="size-4" />
                )}
            </Button>
        );

        return (
            <TextInput
                ref={ref}
                size={size}
                error={error}
                errorClassName={errorClassName}
                wrapperClassName={wrapperClassName}
                surfaceStyle={surfaceStyle}
                disabled={disabled}
                {...props}
                type={isVisible ? "text" : "password"}
                className={className}
                rightAction={
                    rightAction ? (
                        <span className="inline-flex items-center gap-1">
                            {toggleButton}
                            {rightAction}
                        </span>
                    ) : (
                        toggleButton
                    )
                }
            />
        );
    }
);

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;

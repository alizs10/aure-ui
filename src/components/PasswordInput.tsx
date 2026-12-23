"use client";

import { forwardRef, useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { Button } from "./Button";
import { TextInput, type TextInputProps } from "./TextInput";

export interface PasswordInputProps extends TextInputProps {}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
    (
        {
            error,
            errorClassName,
            wrapperClassName,
            surfaceStyle,
            className,
            disabled,
            children: _children,
            ...props
        },
        ref
    ) => {
        const [isVisible, setIsVisible] = useState(false);

        return (
            <TextInput
                ref={ref}
                error={error}
                errorClassName={errorClassName}
                wrapperClassName={wrapperClassName}
                surfaceStyle={surfaceStyle}
                disabled={disabled}
                {...props}
                type={isVisible ? "text" : "password"}
                className={cn("pe-11", className)}
            >
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={disabled}
                    surfaceStyle={surfaceStyle}
                    onClick={() => setIsVisible((prev) => !prev)}
                    aria-label={isVisible ? "Hide password" : "Show password"}
                    aria-pressed={isVisible}
                    className="absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                    {isVisible ? (
                        <EyeOffIcon className="size-4" />
                    ) : (
                        <EyeIcon className="size-4" />
                    )}
                </Button>
            </TextInput>
        );
    }
);

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;

"use client";

import { useState, useCallback, useEffect, useRef, type MouseEvent } from "react";
import { CopyCheckIcon, CopyIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { toast } from "../toast/toastStore";
import type { UIStyle } from "../tokens";
import { Button } from "./Button";
import { Typography } from "./Typography";

export interface ClickToCopyProps {
    text: string;
    label?: string;
    className?: string;
    successMessage?: string;
    errorMessage?: string;
    showToast?: boolean;
    surfaceStyle?: UIStyle;
    onCopy?: () => void;
}

async function copyText(text: string): Promise<boolean> {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        return false;
    }
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}

export function ClickToCopy({
    text,
    label,
    className,
    successMessage = "Copied to clipboard!",
    errorMessage = "Failed to copy to clipboard",
    showToast = true,
    surfaceStyle,
    onCopy,
}: ClickToCopyProps) {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleCopy = useCallback(
        async (e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();

            if (copied) return;

            const success = await copyText(text);
            if (success) {
                setCopied(true);
                if (showToast) {
                    toast.success(successMessage, { duration: 2000 });
                }
                onCopy?.();

                timeoutRef.current = setTimeout(() => {
                    timeoutRef.current = null;
                    setCopied(false);
                }, 2000);
            } else if (showToast) {
                toast.error(errorMessage, { duration: 2000 });
            }
        },
        [copied, text, successMessage, errorMessage, showToast, onCopy]
    );

    return (
        <Button
            type="button"
            size="xs"
            onClick={handleCopy}
            title="Click to copy"
            surfaceStyle={surfaceStyle}
            className={cn("group px-3", className)}
            rightIcon={
                copied ? (
                    <CopyCheckIcon className="size-3.5 text-success shrink-0 transition-transform duration-150 scale-110" />
                ) : (
                    <CopyIcon className="size-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-colors duration-150" />
                )
            }
        >
            <Typography variant="xxs">{label ?? text}</Typography>
        </Button>
    );
}

export default ClickToCopy;

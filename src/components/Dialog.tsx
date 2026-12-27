"use client";

import type { ChangeEvent, ReactNode } from "react";
import { Typography } from "./Typography";
import { Button, type ButtonVariant } from "./Button";
import { ModalHeader } from "./modal/ModalHeader";
import { ModalWrapper } from "./modal/ModalWrapper";
import { TextInput } from "./TextInput";
import type { UIStyle } from "../tokens";

export interface ConfirmDialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: ReactNode;

    confirmText: string;
    cancelText: string;
    onConfirm: () => void;
    onCancel: () => void;

    confirmVariant?: ButtonVariant;
    cancelVariant?: ButtonVariant;
    confirmIcon?: ReactNode;
    cancelIcon?: ReactNode;

    confirmInput?: {
        placeholder: string;
        value: string;
        onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    };
    surfaceStyle?: UIStyle;
}

export function ConfirmDialog({
    open,
    onClose,
    title,
    description,
    confirmText,
    cancelText,
    onConfirm,
    onCancel,
    confirmVariant = "primary",
    cancelVariant = "ghost-destructive",
    confirmIcon,
    cancelIcon,
    confirmInput,
    surfaceStyle,
}: ConfirmDialogProps) {
    const isConfirmDisabled = confirmInput
        ? confirmInput.value.trim().length === 0
        : false;

    return (
        <ModalWrapper open={open} onClose={onClose} surfaceStyle={surfaceStyle}>
            <div className="relative rounded-3xl p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-4 md:p-5 flex flex-col w-full overflow-hidden">
                <div
                    aria-hidden="true"
                    className="glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none"
                />
                <ModalHeader
                    title={title}
                    onClose={onClose}
                    surfaceStyle={surfaceStyle}
                />

                {(description || confirmInput) && (
                    <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
                        {description && (
                            <Typography
                                as="div"
                                variant="sm"
                                className="mt-4 text-center text-muted-foreground"
                            >
                                {description}
                            </Typography>
                        )}

                        {confirmInput && (
                            <div className="mt-4">
                                <TextInput
                                    className="text-xs placeholder:text-xs placeholder:text-muted-foreground"
                                    value={confirmInput.value}
                                    onChange={confirmInput.onChange}
                                    placeholder={confirmInput.placeholder}
                                    surfaceStyle={surfaceStyle}
                                />
                            </div>
                        )}
                    </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2 shrink-0">
                    <Button
                        onClick={onCancel}
                        variant={cancelVariant}
                        className="flex-1"
                        rightIcon={cancelIcon}
                    >
                        <Typography
                            variant="sm"
                            className="text-secondary-foreground"
                        >
                            {cancelText}
                        </Typography>
                    </Button>

                    <Button
                        onClick={onConfirm}
                        variant={confirmVariant}
                        className="flex-1"
                        rightIcon={confirmIcon}
                        disabled={isConfirmDisabled}
                    >
                        <Typography variant="sm" weight="semibold">
                            {confirmText}
                        </Typography>
                    </Button>
                </div>
            </div>
        </ModalWrapper>
    );
}

export default ConfirmDialog;

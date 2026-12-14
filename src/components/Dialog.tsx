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
            <div className="rounded-3xl glass p-4 md:p-5 flex flex-col w-full">
                <ModalHeader title={title} onClose={onClose} />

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
                        />
                    </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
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

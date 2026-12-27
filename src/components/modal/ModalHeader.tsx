"use client";

import { XIcon } from "lucide-react";
import { Typography } from "../Typography";
import { Button } from "../Button";
import type { UIStyle } from "../../tokens";

export interface ModalHeaderProps {
    title: string;
    onClose: () => void;
    hideClose?: boolean;
    surfaceStyle?: UIStyle;
}

export function ModalHeader({ onClose, title, hideClose, surfaceStyle }: ModalHeaderProps) {
    return (
        <div
            data-style={surfaceStyle}
            className="aure-modal-header relative flex-center-between shrink-0"
        >
            <Typography as="h4" variant="lg">
                {title}
            </Typography>

            {!hideClose && (
                <Button onClick={onClose} variant="ghost" size="icon" aria-label="Close modal">
                    <XIcon className="size-6" />
                </Button>
            )}
        </div>
    );
}

export default ModalHeader;

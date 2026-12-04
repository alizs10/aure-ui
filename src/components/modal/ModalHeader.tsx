"use client";

import { XIcon } from "lucide-react";
import { Typography } from "../Typography";
import { Button } from "../Button";

export interface ModalHeaderProps {
    title: string;
    onClose: () => void;
    hideClose?: boolean;
}

export function ModalHeader({ onClose, title, hideClose }: ModalHeaderProps) {
    return (
        <div className="relative flex-center-between">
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

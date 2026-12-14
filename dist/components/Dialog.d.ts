import type { ChangeEvent, ReactNode } from "react";
import { type ButtonVariant } from "./Button";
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
export declare function ConfirmDialog({ open, onClose, title, description, confirmText, cancelText, onConfirm, onCancel, confirmVariant, cancelVariant, confirmIcon, cancelIcon, confirmInput, surfaceStyle, }: ConfirmDialogProps): import("react").JSX.Element;
export default ConfirmDialog;
//# sourceMappingURL=Dialog.d.ts.map
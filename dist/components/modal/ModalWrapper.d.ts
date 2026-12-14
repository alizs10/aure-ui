import type { ReactNode } from "react";
import type { UIStyle } from "../../tokens";
export type ModalSize = "sm" | "md" | "lg" | "xl";
export interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    open: boolean;
    size?: ModalSize;
    surfaceStyle?: UIStyle;
    className?: string;
}
export declare function Modal({ children, open, onClose, size, surfaceStyle, className, }: ModalProps): import("react").JSX.Element;
export declare const ModalWrapper: typeof Modal;
export default Modal;
//# sourceMappingURL=ModalWrapper.d.ts.map
import type { ReactNode } from "react";
export type ModalSize = "sm" | "md" | "lg" | "xl";
export interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    open: boolean;
    size?: ModalSize;
    className?: string;
}
export declare function Modal({ children, open, onClose, size, className, }: ModalProps): import("react").JSX.Element;
export declare const ModalWrapper: typeof Modal;
export default Modal;
//# sourceMappingURL=ModalWrapper.d.ts.map
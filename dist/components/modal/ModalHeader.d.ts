import type { UIStyle } from "../../tokens";
export interface ModalHeaderProps {
    title: string;
    onClose: () => void;
    hideClose?: boolean;
    surfaceStyle?: UIStyle;
}
export declare function ModalHeader({ onClose, title, hideClose, surfaceStyle }: ModalHeaderProps): import("react").JSX.Element;
export default ModalHeader;
//# sourceMappingURL=ModalHeader.d.ts.map
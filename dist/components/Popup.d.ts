import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import type { UIStyle } from "../tokens";
export interface PopupProps {
    /**
     * Render function for the trigger element.
     * Spread `props` onto your returned single ReactElement.
     */
    trigger: (props: HTMLAttributes<HTMLElement>, state: {
        open: boolean;
    }) => ReactElement;
    children: ReactNode;
    open?: boolean;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    surfaceStyle?: UIStyle;
    className?: string;
    onOpenChange?: (open: boolean) => void;
}
export declare function Popup({ trigger, children, open, side, align, sideOffset, surfaceStyle, className, onOpenChange, }: PopupProps): import("react").JSX.Element;
export default Popup;
//# sourceMappingURL=Popup.d.ts.map
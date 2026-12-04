import type { HTMLAttributes, ReactElement, ReactNode } from "react";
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
    className?: string;
    onOpenChange?: (open: boolean) => void;
}
export declare function Popup({ trigger, children, open, side, align, sideOffset, className, onOpenChange, }: PopupProps): import("react").JSX.Element;
export default Popup;
//# sourceMappingURL=Popup.d.ts.map
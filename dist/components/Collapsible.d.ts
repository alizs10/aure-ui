import type { ReactNode } from "react";
import type { UIStyle } from "../tokens";
export interface CollapsibleProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}
export declare function Collapsible({ open, defaultOpen, onOpenChange, disabled, surfaceStyle, className, children, }: CollapsibleProps): import("react").JSX.Element;
export interface CollapsibleTriggerProps {
    children: ReactNode;
    hideIcon?: boolean;
    icon?: ReactNode;
    className?: string;
}
export declare function CollapsibleTrigger({ children, hideIcon, icon, className, }: CollapsibleTriggerProps): import("react").JSX.Element;
export interface CollapsiblePanelProps {
    children: ReactNode;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    className?: string;
}
export declare function CollapsiblePanel({ children, keepMounted, hiddenUntilFound, className, }: CollapsiblePanelProps): import("react").JSX.Element;
export default Collapsible;
//# sourceMappingURL=Collapsible.d.ts.map
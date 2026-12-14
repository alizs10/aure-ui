import type { ReactNode } from "react";
import type { UIStyle } from "../tokens";
export interface AccordionProps<T = string> {
    value?: T[];
    defaultValue?: T[];
    onValueChange?: (value: T[]) => void;
    multiple?: boolean;
    disabled?: boolean;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}
export declare function Accordion<T = string>({ value, defaultValue, onValueChange, multiple, disabled, keepMounted, hiddenUntilFound, surfaceStyle, className, children, }: AccordionProps<T>): import("react").JSX.Element;
export interface AccordionItemProps<T = string> {
    value: T;
    disabled?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children: ReactNode;
}
export declare function AccordionItem<T = string>({ value, disabled, surfaceStyle, className, children, }: AccordionItemProps<T>): import("react").JSX.Element;
export interface AccordionTriggerProps {
    children: ReactNode;
    hideIcon?: boolean;
    icon?: ReactNode;
    className?: string;
}
export declare function AccordionTrigger({ children, hideIcon, icon, className, }: AccordionTriggerProps): import("react").JSX.Element;
export interface AccordionPanelProps {
    children: ReactNode;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    className?: string;
}
export declare function AccordionPanel({ children, keepMounted, hiddenUntilFound, className, }: AccordionPanelProps): import("react").JSX.Element;
export default Accordion;
//# sourceMappingURL=Accordion.d.ts.map
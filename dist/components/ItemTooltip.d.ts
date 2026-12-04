import { type MouseEventHandler, type ReactElement } from "react";
export interface ItemTooltipProps {
    title: string;
    subtitle?: string;
    subtitleLength?: number;
    children: ReactElement;
    onClick?: MouseEventHandler<HTMLElement>;
}
export declare function ItemTooltip({ title, subtitle, subtitleLength, children, onClick, }: ItemTooltipProps): import("react").JSX.Element;
export default ItemTooltip;
//# sourceMappingURL=ItemTooltip.d.ts.map
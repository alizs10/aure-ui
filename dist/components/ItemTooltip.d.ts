import { type MouseEventHandler, type ReactElement } from "react";
import type { UIStyle } from "../tokens";
export interface ItemTooltipProps {
    title: string;
    subtitle?: string;
    subtitleLength?: number;
    children: ReactElement;
    surfaceStyle?: UIStyle;
    onClick?: MouseEventHandler<HTMLElement>;
}
export declare function ItemTooltip({ title, subtitle, subtitleLength, children, surfaceStyle, onClick, }: ItemTooltipProps): import("react").JSX.Element;
export default ItemTooltip;
//# sourceMappingURL=ItemTooltip.d.ts.map
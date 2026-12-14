import type { CSSProperties } from "react";
import type { UIStyle } from "../tokens";
export type ProgressBarSize = "sm" | "md" | "lg";
export interface ProgressBarProps {
    value: number;
    size?: ProgressBarSize;
    fillClassName?: string;
    fillStyle?: CSSProperties;
    showThumb?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
}
export declare function ProgressBar({ value, size, fillClassName, fillStyle, showThumb, surfaceStyle, className, }: ProgressBarProps): import("react").JSX.Element;
export default ProgressBar;
//# sourceMappingURL=ProgressBar.d.ts.map
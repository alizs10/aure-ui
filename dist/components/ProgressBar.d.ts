import type { CSSProperties } from "react";
export type ProgressBarSize = "sm" | "md" | "lg";
export interface ProgressBarProps {
    value: number;
    size?: ProgressBarSize;
    fillClassName?: string;
    fillStyle?: CSSProperties;
    showThumb?: boolean;
    className?: string;
}
export declare function ProgressBar({ value, size, fillClassName, fillStyle, showThumb, className, }: ProgressBarProps): import("react").JSX.Element;
export default ProgressBar;
//# sourceMappingURL=ProgressBar.d.ts.map
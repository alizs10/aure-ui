import { type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export interface CircularProgressSegment {
    value: number;
    color?: string;
    className?: string;
    label?: string;
    strokeWidth?: number;
    key?: string | number;
}
export interface CircularProgressBarProps {
    value?: number;
    fillColor?: string;
    fillClassName?: string;
    segments?: CircularProgressSegment[];
    total?: number;
    size?: number;
    strokeWidth?: number;
    gap?: number;
    rounded?: boolean;
    showTrack?: boolean;
    trackDashed?: boolean;
    trackDashArray?: string;
    trackColor?: string;
    trackClassName?: string;
    trackStrokeWidth?: number;
    children?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
}
export declare function CircularProgressBar({ value, fillColor, fillClassName, segments, total, size, strokeWidth, gap, rounded, showTrack, trackDashed, trackDashArray, trackColor, trackClassName, trackStrokeWidth, children, surfaceStyle, className, }: CircularProgressBarProps): import("react").JSX.Element;
export default CircularProgressBar;
//# sourceMappingURL=CircularProgressBar.d.ts.map
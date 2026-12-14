import type { HTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    /** Controls the shimmer animation speed in seconds. */
    duration?: number;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}
export declare function Skeleton({ className, duration, surfaceStyle, style, ...props }: SkeletonProps): import("react").JSX.Element;
export default Skeleton;
//# sourceMappingURL=Skeleton.d.ts.map
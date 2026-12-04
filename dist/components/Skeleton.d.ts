import type { HTMLAttributes } from "react";
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    /** Controls the shimmer animation speed in seconds. */
    duration?: number;
}
export declare function Skeleton({ className, duration, style, ...props }: SkeletonProps): import("react").JSX.Element;
export default Skeleton;
//# sourceMappingURL=Skeleton.d.ts.map
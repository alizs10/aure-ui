import React, { type HTMLAttributes } from "react";
import type { UIStyle } from "../tokens";
export type BadgeVariant = "default" | "secondary" | "destructive" | "warning" | "success" | "ghost" | "cherry" | "tangerine" | "lime" | "ocean" | "orchid" | "golden";
export type BadgeSize = "xs" | "sm" | "md" | "lg";
export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    withDot?: boolean;
    surfaceStyle?: UIStyle;
    children: React.ReactNode;
}
export declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLDivElement>>;
export default Badge;
//# sourceMappingURL=Badge.d.ts.map
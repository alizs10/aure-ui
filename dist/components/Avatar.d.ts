import { type HTMLAttributes, type ImgHTMLAttributes, type ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarDirection = "horizontal" | "vertical";
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    /** Image URL. Falls back to `fallback`, initials from `alt`, or a user icon when omitted or broken. */
    src?: string | null;
    /** Accessible alt text, also used to compute fallback initials when `fallback` is not provided. */
    alt?: string;
    /** Custom fallback content rendered when the image is unavailable or still loading. */
    fallback?: ReactNode;
    /** Avatar diameter and fallback font size. Inherits from `AvatarGroup` when omitted. */
    size?: AvatarSize;
    /** Additional classes applied to the fallback container. */
    fallbackClassName?: string;
    /** Additional classes applied to the `<img>` element. */
    imageClassName?: string;
    /** Extra props forwarded to the underlying `<img>` element. */
    imageProps?: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
}
export declare const Avatar: import("react").ForwardRefExoticComponent<AvatarProps & import("react").RefAttributes<HTMLSpanElement>>;
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Avatar elements (or wrappers such as `ItemTooltip`) to display in the stack. */
    children: ReactNode;
    /** Maximum number of avatars to display before showing a `+N` overflow badge. */
    max?: number;
    /** Size applied to the `+N` indicator and inherited by child `Avatar` components. */
    size?: AvatarSize;
    /** Stack layout direction. */
    direction?: AvatarDirection;
    /** Optional per-component surface style override ("glass" | "solid"). */
    surfaceStyle?: UIStyle;
    /** Additional classes applied to the `+N` overflow avatar. */
    overflowClassName?: string;
}
export declare const AvatarGroup: import("react").ForwardRefExoticComponent<AvatarGroupProps & import("react").RefAttributes<HTMLDivElement>>;
export default Avatar;
//# sourceMappingURL=Avatar.d.ts.map
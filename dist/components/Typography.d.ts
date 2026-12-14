import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import type { UIStyle } from "../tokens";
export type TypographyWeight = "thin" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";
export type TypographyPredefinedVariant = "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
export type TypographyVariant = TypographyPredefinedVariant | (string & {});
export interface TypographyProps extends Omit<HTMLAttributes<HTMLElement>, "color"> {
    /** Accepts predefined scale names ("xxs".."3xl") or responsive dash scales like "12-14-16". */
    variant?: TypographyVariant;
    weight?: TypographyWeight;
    as?: ElementType;
    surfaceStyle?: UIStyle;
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
}
export declare function Typography({ variant, weight, as, surfaceStyle, className, style, children, ...props }: TypographyProps): import("react").JSX.Element;
export default Typography;
//# sourceMappingURL=Typography.d.ts.map
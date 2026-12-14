import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export type TypographyWeight =
    | "thin"
    | "light"
    | "normal"
    | "medium"
    | "semibold"
    | "bold"
    | "extrabold";

export type TypographyPredefinedVariant =
    | "xxs"
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl";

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

const PREDEFINED_SCALES: Record<TypographyPredefinedVariant, string> = {
    xxs: "10-11-12",
    xs: "11-12-14",
    sm: "12-14-16",
    md: "12-16-20",
    lg: "14-18-24",
    xl: "20-24-30",
    "2xl": "24-30-36",
    "3xl": "30-36-48",
};

const weightClasses: Record<TypographyWeight, string> = {
    thin: "font-thin",
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
    extrabold: "font-extrabold",
};

const defaultWeights: Record<TypographyPredefinedVariant, TypographyWeight> = {
    xxs: "normal",
    xs: "normal",
    sm: "normal",
    md: "normal",
    lg: "medium",
    xl: "semibold",
    "2xl": "bold",
    "3xl": "extrabold",
};

function parseDynamicSizes(input: string): CSSProperties {
    const parts = input.split("-");
    const vars = [
        "--size-base",
        "--size-sm",
        "--size-md",
        "--size-lg",
        "--size-xl",
        "--size-2xl",
    ];

    const styles: Record<string, string> = {};
    parts.forEach((val, i) => {
        if (i < vars.length && val) {
            styles[vars[i]] = `${val}px`;
        }
    });
    return styles as CSSProperties;
}

export function Typography({
    variant = "md",
    weight,
    as,
    surfaceStyle,
    className,
    style,
    children,
    ...props
}: TypographyProps) {
    const scaleString =
        PREDEFINED_SCALES[variant as TypographyPredefinedVariant] ?? variant;

    const sizeStyles = parseDynamicSizes(scaleString);
    const resolvedWeight =
        weight ??
        (defaultWeights[variant as TypographyPredefinedVariant] || "normal");

    const isBlockVariant = ["md", "lg", "xl", "2xl", "3xl"].includes(variant);
    const Component = as ?? (isBlockVariant ? "p" : "span");

    return (
        <Component
            data-style={surfaceStyle}
            {...props}
            className={cn(
                "responsive-text",
                weightClasses[resolvedWeight],
                className
            )}
            style={{ ...sizeStyles, ...style }}
        >
            {children}
        </Component>
    );
}

export default Typography;

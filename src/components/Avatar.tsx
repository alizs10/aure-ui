"use client";

import {
    Children,
    createContext,
    forwardRef,
    isValidElement,
    useContext,
    useMemo,
    type HTMLAttributes,
    type ImgHTMLAttributes,
    type ReactNode,
} from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { User } from "lucide-react";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarDirection = "horizontal" | "vertical";

interface AvatarGroupContextValue {
    size?: AvatarSize;
    surfaceStyle?: UIStyle;
}

const AvatarGroupContext = createContext<AvatarGroupContextValue>({});

const SIZE_CLASSES: Record<AvatarSize, string> = {
    xs: "size-6 text-[10px]",
    sm: "size-8 text-xs",
    md: "size-10 text-sm",
    lg: "size-12 text-base",
    xl: "size-16 text-lg",
};

const GROUP_OVERLAP_CLASSES: Record<
    AvatarSize,
    { horizontal: string; vertical: string }
> = {
    xs: { horizontal: "-ms-1.5", vertical: "-mt-1.5" },
    sm: { horizontal: "-ms-2", vertical: "-mt-2" },
    md: { horizontal: "-ms-2.5", vertical: "-mt-2.5" },
    lg: { horizontal: "-ms-3", vertical: "-mt-3" },
    xl: { horizontal: "-ms-4", vertical: "-mt-4" },
};

function getInitials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "";
    return words
        .slice(0, 2)
        .map((word) => Array.from(word)[0] ?? "")
        .join("")
        .toUpperCase();
}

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

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
    (
        {
            src,
            alt = "",
            fallback,
            size,
            className,
            fallbackClassName,
            imageClassName,
            imageProps,
            surfaceStyle,
            ...props
        },
        ref
    ) => {
        const groupContext = useContext(AvatarGroupContext);
        const resolvedSize = size ?? groupContext.size ?? "md";
        const resolvedSurfaceStyle = surfaceStyle ?? groupContext.surfaceStyle;
        const normalizedSrc =
            typeof src === "string" && src.trim().length > 0 ? src : undefined;

        const resolvedFallback = useMemo(() => {
            if (fallback !== undefined && fallback !== null) return fallback;
            const initials = getInitials(alt);
            if (initials) return initials;
            return <User className="size-1/2 opacity-60" aria-hidden="true" />;
        }, [fallback, alt]);

        return (
            <BaseAvatar.Root
                ref={ref}
                data-style={resolvedSurfaceStyle}
                className={cn(
                    "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full align-middle",
                    "glass-sm text-foreground font-medium select-none",
                    SIZE_CLASSES[resolvedSize],
                    className
                )}
                {...props}
            >
                {normalizedSrc && (
                    <BaseAvatar.Image
                        src={normalizedSrc}
                        alt={alt}
                        {...imageProps}
                        className={cn(
                            "size-full object-cover p-0.5 rounded-full",
                            imageProps?.className,
                            imageClassName
                        )}
                    />
                )}
                <BaseAvatar.Fallback
                    className={cn(
                        "flex size-full items-center justify-center leading-none",
                        fallbackClassName
                    )}
                >
                    {resolvedFallback}
                </BaseAvatar.Fallback>
            </BaseAvatar.Root>
        );
    }
);

Avatar.displayName = "Avatar";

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

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
    (
        {
            children,
            max = 3,
            size = "md",
            direction = "horizontal",
            surfaceStyle,
            overflowClassName,
            className,
            ...props
        },
        ref
    ) => {
        const childArray = Children.toArray(children);
        const safeMax = Math.max(0, max);
        const visibleAvatars = childArray.slice(0, safeMax);
        const remainingCount = Math.max(0, childArray.length - safeMax);
        const isHorizontal = direction === "horizontal";
        const overlap = GROUP_OVERLAP_CLASSES[size];

        const contextValue = useMemo<AvatarGroupContextValue>(
            () => ({ size, surfaceStyle }),
            [size, surfaceStyle]
        );

        return (
            <AvatarGroupContext.Provider value={contextValue}>
                <div
                    ref={ref}
                    data-style={surfaceStyle}
                    className={cn(
                        "inline-flex items-center",
                        isHorizontal ? "flex-row" : "flex-col",
                        className
                    )}
                    {...props}
                >
                    {visibleAvatars.length > 0 && (
                        <div
                            className={cn(
                                "flex items-center",
                                isHorizontal ? "flex-row" : "flex-col"
                            )}
                        >
                            {visibleAvatars.map((child, index) => (
                                <div
                                    key={
                                        isValidElement(child) && child.key != null
                                            ? child.key
                                            : index
                                    }
                                    className={cn(
                                        "relative shrink-0",
                                        index > 0 &&
                                            (isHorizontal
                                                ? overlap.horizontal
                                                : overlap.vertical)
                                    )}
                                >
                                    {child}
                                </div>
                            ))}
                        </div>
                    )}
                    {remainingCount > 0 && (
                        <Avatar
                            size={size}
                            surfaceStyle={surfaceStyle}
                            fallback={`+${remainingCount}`}
                            fallbackClassName="text-muted-foreground"
                            className={cn(
                                visibleAvatars.length > 0 &&
                                    (isHorizontal ? "ms-2" : "mt-2"),
                                overflowClassName
                            )}
                        />
                    )}
                </div>
            </AvatarGroupContext.Provider>
        );
    }
);

AvatarGroup.displayName = "AvatarGroup";

export default Avatar;

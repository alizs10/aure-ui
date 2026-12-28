"use client";

import {
    Children,
    createContext,
    useContext,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";
import type { UIStyle } from "../tokens";
import { Button, type ButtonSize } from "./Button";

export type TabsSize = "sm" | "md" | "lg";
export type TabsOrientation = "horizontal" | "vertical";

interface TabsContextValue {
    size: TabsSize;
    orientation: TabsOrientation;
}

const TabsContext = createContext<TabsContextValue>({
    size: "md",
    orientation: "horizontal",
});

interface TabsListContextValue {
    fullWidth: boolean;
}

const TabsListContext = createContext<TabsListContextValue>({
    fullWidth: false,
});

export interface TabsProps<T = string | number> {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
    orientation?: TabsOrientation;
    size?: TabsSize;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}

export function Tabs<T = string | number>({
    value,
    defaultValue,
    onValueChange,
    orientation = "horizontal",
    size = "md",
    surfaceStyle,
    className,
    children,
}: TabsProps<T>) {
    return (
        <TabsContext.Provider value={{ size, orientation }}>
            <BaseTabs.Root
                data-style={surfaceStyle}
                value={value}
                defaultValue={defaultValue}
                onValueChange={(nextValue) => onValueChange?.(nextValue as T)}
                orientation={orientation}
                className={cn(
                    "flex w-full",
                    orientation === "vertical"
                        ? "flex-row gap-4"
                        : "flex-col gap-3",
                    className
                )}
            >
                {children}
            </BaseTabs.Root>
        </TabsContext.Provider>
    );
}

export interface TabsListProps
    extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    activateOnFocus?: boolean;
    loopFocus?: boolean;
    fullWidth?: boolean;
    leftAction?: ReactNode;
    rightAction?: ReactNode;
    indicatorClassName?: string;
    renderBeforeHydration?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}

export function TabsList({
    activateOnFocus = false,
    loopFocus = true,
    fullWidth = false,
    leftAction,
    rightAction,
    indicatorClassName,
    renderBeforeHydration = true,
    surfaceStyle,
    className,
    children,
    ...props
}: TabsListProps) {
    const { orientation } = useContext(TabsContext);
    const isVertical = orientation === "vertical";
    const hasTabs = Children.toArray(children).length > 0;
    const dividerClass = cn(
        "shrink-0 bg-border/60",
        isVertical ? "h-px w-full my-0.5" : "w-px h-4 mx-0.5"
    );

    return (
        <TabsListContext.Provider value={{ fullWidth }}>
            <div
                data-style={surfaceStyle}
                className={cn(
                    "p-1 glass-sm bg-(--aure-inset-background)! flex gap-1",
                    isVertical
                        ? "flex-col items-stretch rounded-3xl"
                        : "items-center rounded-full",
                    fullWidth ? "w-full" : "w-fit max-w-full",
                    className
                )}
            >
                {leftAction && (
                    <>
                        <div className="shrink-0 flex items-center">{leftAction}</div>
                        {hasTabs && <span aria-hidden="true" className={dividerClass} />}
                    </>
                )}
                {hasTabs && (
                    <BaseTabs.List
                        {...props}
                        activateOnFocus={activateOnFocus}
                        loopFocus={loopFocus}
                        className={cn(
                            "relative z-0 gap-1 min-w-0",
                            isVertical
                                ? "flex flex-col items-stretch rounded-2xl"
                                : "flex items-center overflow-x-auto scrollbar-hide rounded-full",
                            fullWidth && "flex-1"
                        )}
                    >
                        {children}
                        <BaseTabs.Indicator
                            renderBeforeHydration={renderBeforeHydration}
                            className={cn(
                                "absolute z-0 pointer-events-none",
                                "data-[activation-direction=left]:transition-[left,top,width,height]",
                                "data-[activation-direction=right]:transition-[left,top,width,height]",
                                "data-[activation-direction=up]:transition-[left,top,width,height]",
                                "data-[activation-direction=down]:transition-[left,top,width,height]",
                                "duration-200 ease-out",
                                "left-(--active-tab-left) top-(--active-tab-top) w-(--active-tab-width) h-(--active-tab-height)",
                                "glass-sm bg-(--aure-btn-primary-active)!",
                                isVertical ? "rounded-2xl" : "rounded-full",
                                indicatorClassName
                            )}
                        />
                    </BaseTabs.List>
                )}
                {rightAction && (
                    <>
                        {(hasTabs || Boolean(leftAction)) && (
                            <span aria-hidden="true" className={dividerClass} />
                        )}
                        <div className="shrink-0 flex items-center">{rightAction}</div>
                    </>
                )}
            </div>
        </TabsListContext.Provider>
    );
}

const tabButtonSize: Record<TabsSize, ButtonSize> = {
    sm: "xs",
    md: "sm",
    lg: "md",
};

const tabIconButtonSize: Record<TabsSize, ButtonSize> = {
    sm: "icon-xs",
    md: "icon-sm",
    lg: "icon",
};

export interface TabsTabProps<T = string | number>
    extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "children"> {
    value: T;
    disabled?: boolean;
    iconOnly?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}

export function TabsTab<T = string | number>({
    value,
    disabled,
    iconOnly = false,
    leftIcon,
    rightIcon,
    surfaceStyle,
    className,
    children,
    ...props
}: TabsTabProps<T>) {
    const { size, orientation } = useContext(TabsContext);
    const { fullWidth } = useContext(TabsListContext);
    const isVertical = orientation === "vertical";

    return (
        <BaseTabs.Tab
            value={value}
            disabled={disabled}
            render={
                <Button
                    {...props}
                    variant="ghost"
                    size={iconOnly ? tabIconButtonSize[size] : tabButtonSize[size]}
                    disabled={disabled}
                    surfaceStyle={surfaceStyle}
                    leftIcon={leftIcon}
                    rightIcon={rightIcon}
                    className={cn(
                        "relative z-1 shrink-0 active:scale-100!",
                        "text-muted-foreground hover:text-foreground data-active:text-foreground data-active:hover:bg-transparent",
                        "disabled:opacity-40 data-disabled:opacity-40 disabled:text-foreground/30 data-disabled:text-foreground/30 disabled:hover:bg-transparent data-disabled:hover:bg-transparent",
                        isVertical
                            ? cn("rounded-2xl!", !iconOnly && "justify-start w-full")
                            : "rounded-full",
                        fullWidth && !iconOnly && "flex-1",
                        className
                    )}
                />
            }
        >
            {children}
        </BaseTabs.Tab>
    );
}

export interface TabsPanelProps<T = string | number> {
    value: T;
    keepMounted?: boolean;
    surfaceStyle?: UIStyle;
    className?: string;
    children?: ReactNode;
}

export function TabsPanel<T = string | number>({
    value,
    keepMounted,
    surfaceStyle,
    className,
    children,
}: TabsPanelProps<T>) {
    return (
        <BaseTabs.Panel
            data-style={surfaceStyle}
            value={value}
            keepMounted={keepMounted}
            className={cn(
                "flex-1 min-w-0 rounded-2xl",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "data-starting-style:opacity-0 transition-opacity duration-150",
                className
            )}
        >
            {children}
        </BaseTabs.Panel>
    );
}

export default Tabs;

"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import {
    cloneElement,
    type HTMLAttributes,
    type MouseEvent,
    type MouseEventHandler,
    type ReactElement,
} from "react";
import { Typography } from "./Typography";
import type { UIStyle } from "../tokens";

export interface ItemTooltipProps {
    title: string;
    subtitle?: string;
    subtitleLength?: number;
    children: ReactElement;
    surfaceStyle?: UIStyle;
    onClick?: MouseEventHandler<HTMLElement>;
}

type SafeTriggerProps = HTMLAttributes<HTMLElement> & {
    onClick?: MouseEventHandler<HTMLElement>;
};

function sliceText(text: string, length: number, dots = true) {
    if (text.length === 0) return "";
    if (text.length <= length) return text;
    return text.slice(0, length) + (dots ? "..." : "");
}

export function ItemTooltip({
    title,
    subtitle,
    subtitleLength = 100,
    children,
    surfaceStyle,
    onClick,
}: ItemTooltipProps) {
    return (
        <Tooltip.Root>
            <Tooltip.Trigger
                delay={100}
                closeDelay={100}
                render={(props: SafeTriggerProps) => {
                    const childElement = children as ReactElement<SafeTriggerProps>;

                    return cloneElement(childElement, {
                        ...childElement.props,
                        ...props,
                        onClick: (e: MouseEvent<HTMLElement>) => {
                            props.onClick?.(e);
                            childElement.props.onClick?.(e);
                            onClick?.(e);
                        },
                    });
                }}
            />
            <Tooltip.Portal>
                <Tooltip.Positioner side="bottom" sideOffset={8} style={{ zIndex: 9999 }}>
                    <Tooltip.Popup
                        data-style={surfaceStyle}
                        className="rounded-2xl glass-sm glass-overlay px-4 py-2 flex flex-col z-9999
                        data-closed:opacity-0 data-closed:scale-95
                        data-open:opacity-100 data-open:scale-100
                        transition-colors duration-200 origin-(--transform-origin)"
                    >
                        <Typography
                            className="text-nowrap"
                            variant="12-12-16"
                            weight="semibold"
                        >
                            {sliceText(title, 25)}
                        </Typography>
                        {subtitle && (
                            <Typography
                                className="text-nowrap text-muted-foreground"
                                variant="10-10-14"
                                as="span"
                            >
                                {sliceText(subtitle, subtitleLength)}
                            </Typography>
                        )}
                    </Tooltip.Popup>
                </Tooltip.Positioner>
            </Tooltip.Portal>
        </Tooltip.Root>
    );
}

export default ItemTooltip;

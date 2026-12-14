import { useMemo, type ReactNode } from "react";
import { cn } from "../lib/cn";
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

interface ComputedDash {
    key: number;
    dashLength: number;
    startAngle: number;
}

export function CircularProgressBar({
    value,
    fillColor,
    fillClassName = "text-primary",
    segments,
    total,
    size = 160,
    strokeWidth = 8,
    gap = 6,
    rounded = true,
    showTrack = false,
    trackDashed = false,
    trackDashArray,
    trackColor,
    trackClassName = "text-(--aure-circular-track)",
    trackStrokeWidth,
    children,
    surfaceStyle,
    className,
}: CircularProgressBarProps) {
    const normalizedSegments = useMemo<CircularProgressSegment[]>(() => {
        if (segments && segments.length > 0) {
            return segments;
        }
        if (typeof value === "number") {
            return [
                {
                    value,
                    color: fillColor,
                    className: fillClassName,
                },
            ];
        }
        return [];
    }, [segments, value, fillColor, fillClassName]);

    const effectiveTrackWidth = trackStrokeWidth ?? strokeWidth;
    const maxStroke = Math.max(strokeWidth, effectiveTrackWidth);
    const cx = size / 2;
    const cy = size / 2;
    const radius = Math.max(1, (size - maxStroke) / 2);
    const circumference = 2 * Math.PI * radius;

    const { items, dashes, showSolidFullTrack, emptySolidArc } = useMemo(() => {
        const active = normalizedSegments.filter((s) => s.value > 0);
        const sum = active.reduce((acc, s) => acc + s.value, 0);
        const isSegmented = Boolean(segments && segments.length > 0);

        const effectiveTotal =
            typeof total === "number" && total > 0 ? total : Math.max(sum, 100);
        const hasEmptySpace = sum < effectiveTotal;

        const parsedCustom = trackDashArray
            ? trackDashArray
                  .trim()
                  .split(/[\s,]+/)
                  .map(Number)
                  .filter((n) => Number.isFinite(n) && n > 0)
            : [];
        const customDashTarget = parsedCustom[0];
        const minDashVisual = rounded ? effectiveTrackWidth : 2;
        const targetDashVisual =
            customDashTarget && customDashTarget >= minDashVisual
                ? customDashTarget
                : rounded
                  ? Math.max(effectiveTrackWidth * 1.15, effectiveTrackWidth + 1)
                  : Math.max(4, effectiveTrackWidth * 0.75);

        // 0% filled: full 360° track
        if (sum === 0 || active.length === 0) {
            if (!showTrack) {
                return {
                    items: [],
                    dashes: [] as ComputedDash[],
                    showSolidFullTrack: false,
                    emptySolidArc: null as { dashLength: number; startAngle: number } | null,
                };
            }

            if (!trackDashed) {
                return {
                    items: [],
                    dashes: [] as ComputedDash[],
                    showSolidFullTrack: true,
                    emptySolidArc: null,
                };
            }

            const dashGapArc =
                gap > 0
                    ? (Math.min(gap, 180) / 360) * circumference
                    : rounded
                      ? effectiveTrackWidth
                      : 4;
            const maxN = Math.floor(
                circumference / (minDashVisual + dashGapArc)
            );
            if (maxN < 1) {
                return {
                    items: [],
                    dashes: [] as ComputedDash[],
                    showSolidFullTrack: false,
                    emptySolidArc: null,
                };
            }

            const count = Math.max(
                1,
                Math.min(
                    maxN,
                    Math.round(circumference / (targetDashVisual + dashGapArc))
                )
            );
            const dashVisualLen = circumference / count - dashGapArc;
            const dashLength = rounded
                ? Math.max(0.001, dashVisualLen - effectiveTrackWidth)
                : dashVisualLen;

            const fullCircleDashes: ComputedDash[] = Array.from(
                { length: count },
                (_, i) => {
                    const offsetArc =
                        i * (dashVisualLen + dashGapArc) +
                        (rounded ? effectiveTrackWidth / 2 : 0);
                    return {
                        key: i,
                        dashLength,
                        startAngle: (offsetArc / circumference) * 360,
                    };
                }
            );

            return {
                items: [],
                dashes: fullCircleDashes,
                showSolidFullTrack: false,
                emptySolidArc: null,
            };
        }

        const k = active.length;
        const isFullCircle = !hasEmptySpace;

        const separateEmptyRegion =
            hasEmptySpace && showTrack && (trackDashed || isSegmented);

        const numGaps = isFullCircle
            ? k <= 1
                ? 0
                : k
            : separateEmptyRegion
              ? k + 1
              : k <= 1
                ? 0
                : k - 1;

        const maxGap = numGaps > 0 ? 360 / (numGaps * 2) : 0;
        const effectiveGap = Math.min(gap, maxGap);
        const totalGapDegrees = numGaps * effectiveGap;
        const availableDegrees = Math.max(0, 360 - totalGapDegrees);

        const filledDegrees = isFullCircle
            ? availableDegrees
            : Math.min(availableDegrees, (sum / effectiveTotal) * availableDegrees);

        let currentAngle =
            (isFullCircle && k > 1) || separateEmptyRegion ? effectiveGap / 2 : 0;

        const calculatedItems = active.map((seg, i) => {
            const segRatio = sum > 0 ? seg.value / sum : 0;
            const segDegrees = segRatio * filledDegrees;
            const arcLength = (segDegrees / 360) * circumference;
            const segWidth = seg.strokeWidth ?? strokeWidth;
            const capAngle = (segWidth / circumference) * 360;

            let dashLength = arcLength;
            let startAngle = currentAngle;
            const isCompleteSingleCircle = k === 1 && isFullCircle;

            if (rounded) {
                if (isCompleteSingleCircle) {
                    dashLength = circumference;
                    startAngle = 0;
                } else {
                    dashLength = Math.max(0.001, arcLength - segWidth);
                    startAngle = currentAngle + capAngle / 2;
                }
            }

            currentAngle += segDegrees + effectiveGap;

            return {
                ...seg,
                key: seg.key ?? i,
                dashLength,
                startAngle,
                isCompleteSingleCircle,
                effectiveStrokeWidth: segWidth,
            };
        });

        let computedDashes: ComputedDash[] = [];
        let solidEmpty: { dashLength: number; startAngle: number } | null = null;
        let solidFull = false;

        if (showTrack) {
            if (!separateEmptyRegion) {
                solidFull = !trackDashed;
            } else if (hasEmptySpace) {
                const emptyDegrees = Math.max(0, availableDegrees - filledDegrees);
                const emptyVisualArc = (emptyDegrees / 360) * circumference;
                const emptyStartAngle = currentAngle;

                if (trackDashed) {
                    // Use the exact same gap arc between dashes as between segments.
                    const dashGapArc =
                        effectiveGap > 0
                            ? (effectiveGap / 360) * circumference
                            : rounded
                              ? effectiveTrackWidth
                              : 4;

                    const maxN = Math.floor(
                        (emptyVisualArc + dashGapArc) /
                            (minDashVisual + dashGapArc)
                    );

                    if (maxN >= 1) {
                        const count = Math.max(
                            1,
                            Math.min(
                                maxN,
                                Math.round(
                                    (emptyVisualArc + dashGapArc) /
                                        (targetDashVisual + dashGapArc)
                                )
                            )
                        );
                        const dashVisualLen =
                            (emptyVisualArc - (count - 1) * dashGapArc) / count;
                        const dashLength = rounded
                            ? Math.max(0.001, dashVisualLen - effectiveTrackWidth)
                            : dashVisualLen;

                        computedDashes = Array.from({ length: count }, (_, i) => {
                            const offsetArc =
                                i * (dashVisualLen + dashGapArc) +
                                (rounded ? effectiveTrackWidth / 2 : 0);
                            return {
                                key: i,
                                dashLength,
                                startAngle:
                                    emptyStartAngle + (offsetArc / circumference) * 360,
                            };
                        });
                    }
                } else {
                    const trackCapAngle = (effectiveTrackWidth / circumference) * 360;
                    const dashLength = rounded
                        ? Math.max(0.001, emptyVisualArc - effectiveTrackWidth)
                        : emptyVisualArc;

                    if (emptyVisualArc >= (rounded ? effectiveTrackWidth : 1)) {
                        solidEmpty = {
                            dashLength,
                            startAngle: rounded
                                ? emptyStartAngle + trackCapAngle / 2
                                : emptyStartAngle,
                        };
                    }
                }
            }
        }

        return {
            items: calculatedItems,
            dashes: computedDashes,
            showSolidFullTrack: solidFull,
            emptySolidArc: solidEmpty,
        };
    }, [
        normalizedSegments,
        segments,
        total,
        strokeWidth,
        effectiveTrackWidth,
        circumference,
        gap,
        rounded,
        showTrack,
        trackDashed,
        trackDashArray,
    ]);

    return (
        <div
            data-style={surfaceStyle}
            className={cn("relative flex-center shrink-0", className)}
            style={{ width: size, height: size }}
        >
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="transform -rotate-90 overflow-visible"
            >
                {showSolidFullTrack && (
                    <circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="transparent"
                        stroke={trackColor || "currentColor"}
                        strokeWidth={effectiveTrackWidth}
                        className={cn("text-(--aure-circular-track)", trackClassName)}
                        style={trackColor ? { stroke: trackColor } : undefined}
                    />
                )}

                {emptySolidArc && (
                    <circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="transparent"
                        stroke={trackColor || "currentColor"}
                        strokeWidth={effectiveTrackWidth}
                        strokeDasharray={`${emptySolidArc.dashLength} ${circumference}`}
                        strokeDashoffset={0}
                        strokeLinecap={rounded ? "round" : "butt"}
                        transform={`rotate(${emptySolidArc.startAngle} ${cx} ${cy})`}
                        className={cn(
                            "text-(--aure-circular-track) transition-all duration-500 ease-out",
                            trackClassName
                        )}
                        style={trackColor ? { stroke: trackColor } : undefined}
                    />
                )}

                {dashes.map((dash) => (
                    <circle
                        key={`dash-${dash.key}`}
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="transparent"
                        stroke={trackColor || "currentColor"}
                        strokeWidth={effectiveTrackWidth}
                        strokeDasharray={`${dash.dashLength} ${circumference}`}
                        strokeDashoffset={0}
                        strokeLinecap={rounded ? "round" : "butt"}
                        transform={`rotate(${dash.startAngle} ${cx} ${cy})`}
                        className={cn(
                            "text-(--aure-circular-track) transition-all duration-500 ease-out",
                            trackClassName
                        )}
                        style={trackColor ? { stroke: trackColor } : undefined}
                    />
                ))}

                {items.map((item) => (
                    <circle
                        key={item.key}
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="transparent"
                        stroke={item.color || "currentColor"}
                        strokeWidth={item.effectiveStrokeWidth}
                        strokeDasharray={
                            item.isCompleteSingleCircle
                                ? `${circumference} 0`
                                : `${item.dashLength} ${circumference}`
                        }
                        strokeDashoffset={0}
                        strokeLinecap={
                            item.isCompleteSingleCircle
                                ? "butt"
                                : rounded
                                  ? "round"
                                  : "butt"
                        }
                        transform={`rotate(${item.startAngle} ${cx} ${cy})`}
                        className={cn("transition-all duration-500 ease-out", item.className)}
                        style={item.color ? { stroke: item.color } : undefined}
                    >
                        {item.label && <title>{item.label}</title>}
                    </circle>
                ))}
            </svg>

            {children && (
                <div className="absolute inset-0 flex-center flex-col pointer-events-auto">
                    {children}
                </div>
            )}
        </div>
    );
}

export default CircularProgressBar;

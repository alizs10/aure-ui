import { useState } from "react";
import {
    Button,
    CircularProgressBar,
    ProgressBar,
    Skeleton,
    Slider,
    Typography,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function FeedbackSection({ t }: { t: PlaygroundTranslations }) {
    const [progressVal, setProgressVal] = useState(68);
    const [segFocus, setSegFocus] = useState(35);
    const [segReview, setSegReview] = useState(25);
    const [segBreak, setSegBreak] = useState(15);
    const [segGap, setSegGap] = useState(8);

    return (
        <SectionCard
            id="feedback"
            title={t.feedback.title}
            description={t.feedback.description}
            importPath="@aure/ui/progress-bar"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-6">
                    <SubGroup
                        label={t.feedback.linearProgress}
                        hint={`${progressVal}%`}
                    >
                        <div className="flex flex-col gap-3">
                            <ProgressBar
                                value={progressVal}
                                size="sm"
                                showThumb={false}
                            />
                            <ProgressBar value={progressVal} />
                            <ProgressBar value={progressVal} size="lg" />
                            <div className="flex flex-wrap gap-2 pt-0.5">
                                <Button
                                    size="xs"
                                    variant="muted"
                                    onClick={() => setProgressVal(0)}
                                >
                                    0%
                                </Button>
                                <Button
                                    size="xs"
                                    variant="muted"
                                    onClick={() =>
                                        setProgressVal((v) => Math.max(0, v - 15))
                                    }
                                >
                                    -15%
                                </Button>
                                <Button
                                    size="xs"
                                    variant="muted"
                                    onClick={() =>
                                        setProgressVal((v) => Math.min(100, v + 15))
                                    }
                                >
                                    +15%
                                </Button>
                                <Button
                                    size="xs"
                                    variant="muted"
                                    onClick={() => setProgressVal(100)}
                                >
                                    100%
                                </Button>
                            </div>
                        </div>
                    </SubGroup>

                    <SubGroup label={t.feedback.skeleton}>
                        <div className="rounded-2xl glass-sm bg-(--aure-inset-background)! p-4 flex items-center gap-3.5">
                            <Skeleton className="size-10 rounded-full shrink-0" />
                            <div className="flex flex-col gap-2 flex-1 min-w-0">
                                <Skeleton className="h-3.5 w-1/2" />
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-3 w-3/4" />
                            </div>
                        </div>
                    </SubGroup>
                </div>

                <SubGroup label={t.feedback.circularProgress}>
                    <div className="rounded-2xl glass-sm p-4 flex flex-col sm:flex-row items-center gap-6">
                        <div className="flex items-center gap-4 shrink-0">
                            <CircularProgressBar
                                value={progressVal}
                                size={92}
                                showTrack
                            >
                                <Typography
                                    variant="sm"
                                    weight="bold"
                                    className="tabular-nums"
                                >
                                    {progressVal}%
                                </Typography>
                            </CircularProgressBar>

                            <CircularProgressBar
                                size={108}
                                gap={segGap}
                                showTrack
                                trackDashed
                                segments={[
                                    {
                                        value: segFocus,
                                        color: "var(--accent-cherry)",
                                        label: t.feedback.focus,
                                    },
                                    {
                                        value: segReview,
                                        color: "var(--accent-ocean)",
                                        label: t.feedback.review,
                                    },
                                    {
                                        value: segBreak,
                                        color: "var(--accent-lime)",
                                        label: t.feedback.break,
                                    },
                                ]}
                            >
                                <Typography
                                    variant="xs"
                                    weight="semibold"
                                    className="tabular-nums"
                                >
                                    {Math.min(100, segFocus + segReview + segBreak)}%
                                </Typography>
                            </CircularProgressBar>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 flex-1 w-full">
                            <div className="flex flex-col gap-1">
                                <Typography
                                    variant="xxs"
                                    className="text-muted-foreground tabular-nums"
                                >
                                    {t.feedback.focus}: {segFocus}
                                </Typography>
                                <Slider
                                    value={segFocus}
                                    onChange={setSegFocus}
                                    min={0}
                                    max={50}
                                    step={5}
                                    aria-label="Focus segment value"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <Typography
                                    variant="xxs"
                                    className="text-muted-foreground tabular-nums"
                                >
                                    {t.feedback.review}: {segReview}
                                </Typography>
                                <Slider
                                    value={segReview}
                                    onChange={setSegReview}
                                    min={0}
                                    max={50}
                                    step={5}
                                    aria-label="Review segment value"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <Typography
                                    variant="xxs"
                                    className="text-muted-foreground tabular-nums"
                                >
                                    {t.feedback.break}: {segBreak}
                                </Typography>
                                <Slider
                                    value={segBreak}
                                    onChange={setSegBreak}
                                    min={0}
                                    max={50}
                                    step={5}
                                    aria-label="Break segment value"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <Typography
                                    variant="xxs"
                                    className="text-muted-foreground tabular-nums"
                                >
                                    {t.feedback.gap}: {segGap}°
                                </Typography>
                                <Slider
                                    value={segGap}
                                    onChange={setSegGap}
                                    min={2}
                                    max={20}
                                    step={2}
                                    aria-label="Segment and dash gap"
                                />
                            </div>
                        </div>
                    </div>
                </SubGroup>
            </div>
        </SectionCard>
    );
}

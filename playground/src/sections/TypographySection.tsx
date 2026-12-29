import { Badge, Typography } from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function TypographySection({ t }: { t: PlaygroundTranslations }) {
    const specimens = [
        { variant: "3xl" as const, weight: "extrabold" as const, sample: t.typography.h3xl, scale: "30-36-48" },
        { variant: "2xl" as const, weight: "bold" as const, sample: t.typography.h2xl, scale: "24-30-36" },
        { variant: "xl" as const, weight: "semibold" as const, sample: t.typography.hxl, scale: "20-24-30" },
        { variant: "lg" as const, weight: "medium" as const, sample: t.typography.lg, scale: "14-18-24" },
        { variant: "md" as const, weight: "normal" as const, sample: t.typography.md, scale: "12-16-20" },
        { variant: "sm" as const, weight: "normal" as const, sample: t.typography.sm, scale: "12-14-16", muted: true },
        { variant: "xs" as const, weight: "normal" as const, sample: t.typography.xs, scale: "11-12-14", muted: true },
        { variant: "xxs" as const, weight: "semibold" as const, sample: t.typography.xxs, scale: "10-11-12", muted: true },
    ];

    return (
        <SectionCard
            id="typography"
            title={t.typography.title}
            description={t.typography.description}
            importPath="@aure/ui/typography"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <SubGroup
                    label={t.typography.scaleSpecimens}
                    className="lg:col-span-8"
                >
                    <div className="rounded-2xl glass-sm bg-(--aure-inset-background)! divide-y divide-border/30">
                        {specimens.map((item) => (
                            <div
                                key={item.variant}
                                className="flex items-baseline justify-between gap-4 px-4 py-2.5"
                            >
                                <Typography
                                    variant={item.variant}
                                    weight={item.weight}
                                    className={
                                        item.muted
                                            ? "text-muted-foreground min-w-0"
                                            : "min-w-0"
                                    }
                                >
                                    {item.sample}
                                </Typography>
                                <div className="flex items-center gap-1.5 shrink-0 dir-ltr">
                                    <Badge size="xs" variant="ghost" className="font-mono">
                                        {item.variant}
                                    </Badge>
                                    <Typography
                                        variant="xxs"
                                        className="text-muted-foreground font-mono hidden sm:inline"
                                    >
                                        {item.scale}
                                    </Typography>
                                </div>
                            </div>
                        ))}
                    </div>
                </SubGroup>

                <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="rounded-2xl glass-sm p-4 flex flex-col gap-2">
                        <Typography
                            variant="xxs"
                            weight="semibold"
                            className="uppercase tracking-wider text-muted-foreground"
                        >
                            {t.typography.dynamicTitle}
                        </Typography>
                        <Typography
                            as="p"
                            variant="14-18-24"
                            weight="semibold"
                            className="text-primary dir-ltr font-mono whitespace-nowrap"
                        >
                            variant=&quot;14-18-24&quot;
                        </Typography>
                        <Typography
                            variant="xs"
                            className="text-muted-foreground leading-relaxed"
                        >
                            {t.typography.dynamicDescPrefix}
                            <code className="dir-ltr inline-block">--size-base</code>,{" "}
                            <code className="dir-ltr inline-block">--size-sm</code>
                            {t.typography.dynamicDescAnd}
                            <code className="dir-ltr inline-block">--size-md</code>
                            {t.typography.dynamicDescEnd}
                        </Typography>
                    </div>

                    <div className="rounded-2xl glass-sm p-4 flex flex-col gap-2.5">
                        <Typography
                            variant="xxs"
                            weight="semibold"
                            className="uppercase tracking-wider text-muted-foreground"
                        >
                            {t.typography.weightsLabel}
                        </Typography>
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                            {(
                                [
                                    "light",
                                    "normal",
                                    "medium",
                                    "semibold",
                                    "bold",
                                    "extrabold",
                                ] as const
                            ).map((w) => (
                                <Typography
                                    key={w}
                                    variant="xs"
                                    weight={w}
                                    className="capitalize dir-ltr"
                                >
                                    {w}
                                </Typography>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </SectionCard>
    );
}

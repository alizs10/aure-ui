import { useState } from "react";
import {
    AlertCircle,
    ExternalLink,
    Sparkles,
    Terminal,
} from "lucide-react";
import {
    Badge,
    Button,
    ClickToCopy,
    Tabs,
    TabsList,
    TabsTab,
    Typography,
} from "../../../src";
import { GitHubIcon } from "./GitHubIcon";
import type { PlaygroundTranslations } from "../i18n";
import { PACKAGE_INFO } from "../packageInfo";

type PkgManager = keyof typeof PACKAGE_INFO.installCommands;

export function PackageHero({ t }: { t: PlaygroundTranslations }) {
    const [pkgManager, setPkgManager] = useState<PkgManager>("bun");

    return (
        <section className="relative rounded-3xl p-5 sm:p-7 overflow-hidden">
            <div
                aria-hidden="true"
                className="glass absolute inset-0 rounded-3xl pointer-events-none"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left: Package identity, capabilities, and GitHub links */}
                <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge
                            variant="ocean"
                            size="sm"
                            leftIcon={<Sparkles />}
                            className="dir-ltr"
                        >
                            {t.hero.eyebrow}
                        </Badge>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Typography
                            as="h2"
                            variant="xl"
                            weight="bold"
                            className="tracking-tight leading-snug"
                        >
                            {t.hero.title}
                        </Typography>
                        <Typography
                            variant="sm"
                            className="text-muted-foreground max-w-2xl leading-relaxed"
                        >
                            {t.hero.subtitle}
                        </Typography>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                        <Badge size="xs" withDot variant="default">
                            {t.hero.badges.glassSolid}
                        </Badge>
                        <Badge size="xs" withDot variant="orchid">
                            {t.hero.badges.zeroZustand}
                        </Badge>
                        <Badge size="xs" withDot variant="success">
                            {t.hero.badges.ssrReady}
                        </Badge>
                        <Badge size="xs" withDot variant="tangerine">
                            {t.hero.badges.rtlReady}
                        </Badge>
                        <Badge size="xs" withDot variant="golden">
                            {t.hero.badges.treeShakeable}
                        </Badge>
                        <Badge size="xs" variant="ghost">
                            {t.hero.badges.license}
                        </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Button
                            href={PACKAGE_INFO.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            variant="primary-active"
                            size="sm"
                            leftIcon={<GitHubIcon className="size-4" />}
                            rightIcon={<ExternalLink className="size-3.5" />}
                        >
                            {t.hero.githubRepo}
                        </Button>
                        <Button
                            href={PACKAGE_INFO.issuesUrl}
                            target="_blank"
                            rel="noreferrer"
                            variant="ghost"
                            size="sm"
                            leftIcon={<AlertCircle className="size-4" />}
                        >
                            {t.hero.reportIssue}
                        </Button>
                    </div>
                </div>

                {/* Right: Quick Start install + CSS setup card */}
                <div className="lg:col-span-5 rounded-2xl glass-sm bg-(--aure-inset-background)! p-4 flex flex-col gap-3.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                            <Terminal className="size-3.5 text-primary" />
                            <Typography variant="xs" weight="semibold">
                                {t.hero.quickStart}
                            </Typography>
                        </div>
                        <Tabs
                            value={pkgManager}
                            onValueChange={(v) => setPkgManager(v as PkgManager)}
                            size="sm"
                            className="w-auto"
                        >
                            <TabsList>
                                <TabsTab value="bun" className="px-2">
                                    bun
                                </TabsTab>
                                <TabsTab value="npm" className="px-2">
                                    npm
                                </TabsTab>
                                <TabsTab value="pnpm" className="px-2">
                                    pnpm
                                </TabsTab>
                            </TabsList>
                        </Tabs>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Typography
                            variant="xxs"
                            className="text-muted-foreground"
                        >
                            {t.hero.installLabel}
                        </Typography>
                        <div className="flex items-center justify-between gap-2 rounded-2xl bg-background/45 border border-border/40 px-3 py-2 dir-ltr">
                            <code className="text-xs font-mono text-foreground truncate">
                                {PACKAGE_INFO.installCommands[pkgManager]}
                            </code>
                            <ClickToCopy
                                text={PACKAGE_INFO.installCommands[pkgManager]}
                                label="Copy"
                                className="shrink-0"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                            <Typography
                                variant="xxs"
                                className="text-muted-foreground"
                            >
                                {t.hero.cssLabel}
                            </Typography>
                            <ClickToCopy
                                text={PACKAGE_INFO.cssImport}
                                label={t.hero.copyCss}
                                className="whitespace-nowrap shrink-0"
                            />
                        </div>
                        <pre className="rounded-2xl bg-background/45 border border-border/40 px-3 py-2 text-[11px] leading-relaxed font-mono text-foreground/90 overflow-x-auto dir-ltr">
                            <code>{PACKAGE_INFO.cssImport}</code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
}

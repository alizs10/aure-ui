import { useState } from "react";
import {
    AlertTriangle,
    ArrowRight,
    Bell,
    Check,
    Download,
    ExternalLink,
    Plus,
    Sparkles,
    ThumbsDown,
    ThumbsUp,
    Trash2,
} from "lucide-react";
import { Badge, Button, ClickToCopy } from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";
import { PACKAGE_INFO } from "../packageInfo";

export function ActionsSection({ t }: { t: PlaygroundTranslations }) {
    const [loadingBtn, setLoadingBtn] = useState(false);
    const [vote, setVote] = useState<"like" | "dislike" | null>(null);

    return (
        <SectionCard
            id="actions"
            title={t.actions.title}
            description={t.actions.description}
            importPath="@aure/ui/button"
        >
            <SubGroup label={t.actions.variants}>
                <div className="flex flex-wrap gap-2 items-center">
                    <Button variant="primary">{t.actions.primary}</Button>
                    <Button variant="primary-active">{t.actions.primaryActive}</Button>
                    <Button variant="muted">{t.actions.muted}</Button>
                    <Button variant="ghost">{t.actions.ghost}</Button>
                    <Button variant="success">{t.actions.success}</Button>
                    <Button variant="success-active">{t.actions.successActive}</Button>
                    <Button variant="warning">{t.actions.warning}</Button>
                    <Button variant="warning-active">{t.actions.warningActive}</Button>
                    <Button variant="destructive">{t.actions.destructive}</Button>
                    <Button variant="destructive-active">
                        {t.actions.destructiveActive}
                    </Button>
                    <Button variant="ghost-destructive">
                        {t.actions.ghostDestructive}
                    </Button>
                    <Button variant="ghost-warning">{t.actions.ghostWarning}</Button>
                    <Button variant="ghost-success">{t.actions.ghostSuccess}</Button>
                </div>
            </SubGroup>

            <SubGroup label={t.actions.withIcons}>
                <div className="flex flex-wrap gap-2 items-center">
                    <Button leftIcon={<Plus className="size-4" />}>
                        {t.actions.createNew}
                    </Button>
                    <Button
                        variant="primary-active"
                        rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                    >
                        {t.actions.continue}
                    </Button>
                    <Button
                        variant="success"
                        leftIcon={<Check className="size-4" />}
                    >
                        {t.actions.saveChanges}
                    </Button>
                    <Button
                        variant="warning"
                        leftIcon={<AlertTriangle className="size-4" />}
                    >
                        {t.actions.review}
                    </Button>
                    <Button
                        variant="destructive"
                        leftIcon={<Trash2 className="size-4" />}
                    >
                        {t.actions.delete}
                    </Button>
                    <Button
                        variant="muted"
                        leftIcon={<Download className="size-4" />}
                    >
                        {t.actions.export}
                    </Button>
                    <Button
                        variant="ghost"
                        leftIcon={<Bell className="size-4" />}
                        rightIcon={
                            <ArrowRight className="size-3.5 rtl:rotate-180" />
                        }
                    >
                        {t.actions.notifications}
                    </Button>
                </div>

                <div className="flex flex-wrap gap-3 items-center pt-1">
                    <div className="flex items-center gap-1.5">
                        <Button
                            variant={vote === "like" ? "success-active" : "primary"}
                            size="sm"
                            topIcon={<ThumbsUp className="size-4" />}
                            onClick={() =>
                                setVote((v) => (v === "like" ? null : "like"))
                            }
                            aria-pressed={vote === "like"}
                            aria-label="Like"
                        >
                            {42 + (vote === "like" ? 1 : 0)}
                        </Button>
                        <Button
                            variant={
                                vote === "dislike"
                                    ? "destructive-active"
                                    : "primary"
                            }
                            size="sm"
                            bottomIcon={<ThumbsDown className="size-4" />}
                            onClick={() =>
                                setVote((v) => (v === "dislike" ? null : "dislike"))
                            }
                            aria-pressed={vote === "dislike"}
                            aria-label="Dislike"
                        >
                            {3 + (vote === "dislike" ? 1 : 0)}
                        </Button>
                    </div>
                    <Button
                        variant="primary"
                        topIcon={<Sparkles className="size-4" />}
                    >
                        {t.actions.createNew}
                    </Button>
                    <Button
                        variant="primary-active"
                        size="md"
                        bottomIcon={
                            <ArrowRight className="size-4 rtl:rotate-180" />
                        }
                    >
                        {t.actions.continue}
                    </Button>
                    <Button
                        variant="muted"
                        size="md"
                        topIcon={<Download className="size-4" />}
                        bottomIcon={<ExternalLink className="size-3.5" />}
                    >
                        {t.actions.export}
                    </Button>
                </div>
            </SubGroup>

            <SubGroup label={t.actions.sizesStates}>
                <div className="flex flex-wrap gap-2 items-center">
                    <Button size="xs">XS</Button>
                    <Button size="sm">SM</Button>
                    <Button size="md">MD</Button>
                    <Button size="lg">LG</Button>
                    <Button size="icon-xs" aria-label="Icon XS">
                        <Check className="size-3.5" />
                    </Button>
                    <Button size="icon-sm" aria-label="Icon SM">
                        <Bell className="size-4" />
                    </Button>
                    <Button size="icon" aria-label="Icon">
                        <Sparkles className="size-4" />
                    </Button>
                    <Button size="icon-lg" aria-label="Icon LG">
                        <Sparkles className="size-5" />
                    </Button>
                    <Button
                        loading={loadingBtn}
                        onClick={() => {
                            setLoadingBtn(true);
                            setTimeout(() => setLoadingBtn(false), 1200);
                        }}
                    >
                        {t.actions.triggerLoading}
                    </Button>
                    <Button disabled>{t.actions.disabled}</Button>
                    <Button
                        href={PACKAGE_INFO.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        rightIcon={<ExternalLink className="size-3.5" />}
                    >
                        {t.actions.link}
                    </Button>
                    <ClickToCopy text='import { Button } from "@aure/ui/button";' label='@aure/ui/button' />
                </div>
            </SubGroup>

            <SubGroup label={t.actions.badges}>
                <div className="flex flex-wrap gap-2 items-center">
                    <Badge withDot variant="default">
                        {t.actions.defaultBadge}
                    </Badge>
                    <Badge withDot variant="secondary">
                        {t.actions.secondaryBadge}
                    </Badge>
                    <Badge withDot variant="success">
                        {t.actions.success}
                    </Badge>
                    <Badge withDot variant="warning">
                        {t.actions.warning}
                    </Badge>
                    <Badge withDot variant="destructive">
                        {t.actions.destructive}
                    </Badge>
                    <Badge variant="ghost">{t.actions.ghost}</Badge>
                    <Badge withDot variant="cherry">
                        {t.actions.cherry}
                    </Badge>
                    <Badge withDot variant="tangerine">
                        {t.actions.tangerine}
                    </Badge>
                    <Badge withDot variant="lime">
                        {t.actions.lime}
                    </Badge>
                    <Badge withDot variant="ocean">
                        {t.actions.ocean}
                    </Badge>
                    <Badge withDot variant="orchid">
                        {t.actions.orchid}
                    </Badge>
                    <Badge withDot variant="golden">
                        {t.actions.golden}
                    </Badge>
                </div>
                <div className="flex flex-wrap gap-2 items-center pt-1">
                    <Badge size="xs" withDot>
                        XS
                    </Badge>
                    <Badge size="sm" withDot>
                        SM
                    </Badge>
                    <Badge size="md" withDot>
                        MD
                    </Badge>
                    <Badge size="lg" withDot>
                        LG
                    </Badge>
                    <Badge variant="orchid" leftIcon={<Sparkles />}>
                        {t.actions.badgeWithIcons}
                    </Badge>
                    <Badge variant="success" rightIcon={<Check />}>
                        {t.actions.badgeVerified}
                    </Badge>
                    <Badge
                        variant="ocean"
                        size="lg"
                        leftIcon={<Sparkles />}
                        rightIcon={<ArrowRight className="rtl:rotate-180" />}
                    >
                        {t.actions.badgeNext}
                    </Badge>
                </div>
            </SubGroup>
        </SectionCard>
    );
}

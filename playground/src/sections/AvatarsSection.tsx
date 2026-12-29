import { Sparkles } from "lucide-react";
import { Avatar, AvatarGroup, ItemTooltip } from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function AvatarsSection({ t }: { t: PlaygroundTranslations }) {
    return (
        <SectionCard
            id="avatars"
            title={t.avatars.title}
            description={t.avatars.description}
            importPath="@aure/ui/avatar"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubGroup label={t.avatars.sizes}>
                    <div className="flex flex-wrap items-center gap-3">
                        <Avatar size="xs" alt="Extra Small" />
                        <Avatar size="sm" alt="Small User" />
                        <Avatar size="md" alt="Medium User" />
                        <Avatar size="lg" alt="Large User" />
                        <Avatar size="xl" src="/favicon.svg" alt="Aure UI" />
                    </div>
                </SubGroup>

                <SubGroup label={t.avatars.fallbacks}>
                    <div className="flex flex-wrap items-center gap-3">
                        <Avatar src="/favicon.svg" alt="Aure UI" />
                        <Avatar
                            src="/non-existent-avatar.png"
                            alt={t.avatars.brokenImage}
                        />
                        <Avatar alt="Jane Doe" />
                        <Avatar aria-label="Anonymous user" />
                        <Avatar
                            fallback={<Sparkles className="size-4 text-primary" />}
                            aria-label={t.avatars.customFallback}
                        />
                        <Avatar alt="Glass Mode" surfaceStyle="glass" />
                        <Avatar alt="Solid Mode" surfaceStyle="solid" />
                    </div>
                </SubGroup>

                <SubGroup label={t.avatars.groupHorizontal}>
                    <div className="flex flex-wrap items-center gap-6">
                        <AvatarGroup size="sm" max={3}>
                            <ItemTooltip title="React">
                                <Avatar src="/favicon.svg" alt="React" />
                            </ItemTooltip>
                            <ItemTooltip title="TypeScript">
                                <Avatar alt="TypeScript" />
                            </ItemTooltip>
                            <ItemTooltip title="Tailwind CSS">
                                <Avatar alt="Tailwind CSS" />
                            </ItemTooltip>
                            <Avatar alt="Base UI" />
                            <Avatar alt="Vite" />
                        </AvatarGroup>

                        <AvatarGroup size="md" max={4} surfaceStyle="solid">
                            <Avatar alt="Ada Lovelace" />
                            <Avatar alt="Grace Hopper" />
                            <Avatar alt="Alan Turing" />
                            <Avatar alt="Margaret Hamilton" />
                            <Avatar alt="Linus Torvalds" />
                            <Avatar alt="Ken Thompson" />
                        </AvatarGroup>
                    </div>
                </SubGroup>

                <SubGroup label={t.avatars.groupVertical}>
                    <div className="flex items-start gap-6">
                        <AvatarGroup size="sm" max={3} direction="vertical">
                            <Avatar src="/favicon.svg" alt="Aure UI" />
                            <Avatar alt="Design System" />
                            <Avatar alt="Component Library" />
                            <Avatar alt="TypeScript" />
                            <Avatar alt="React" />
                        </AvatarGroup>
                    </div>
                </SubGroup>
            </div>
        </SectionCard>
    );
}

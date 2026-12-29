import {
    Bell,
    Layers,
    Moon,
    Palette,
    Plus,
    RefreshCw,
    SlidersHorizontal,
    Sparkles,
    Sun,
} from "lucide-react";
import {
    Accordion,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    Button,
    Collapsible,
    CollapsiblePanel,
    CollapsibleTrigger,
    ProgressBar,
    Tabs,
    TabsList,
    TabsPanel,
    TabsTab,
    Typography,
    toast,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function DisclosureTabsSection({ t }: { t: PlaygroundTranslations }) {
    return (
        <SectionCard
            id="disclosure"
            title={t.disclosure.title}
            description={t.disclosure.description}
            importPath="@aure/ui/tabs"
        >
            {/* Tabs showcase */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubGroup label={t.disclosure.tabsHorizontal}>
                    <Tabs defaultValue="overview">
                        <TabsList>
                            <TabsTab value="overview">
                                {t.disclosure.tabOverview}
                            </TabsTab>
                            <TabsTab value="analytics">
                                {t.disclosure.tabAnalytics}
                            </TabsTab>
                            <TabsTab value="settings">
                                {t.disclosure.tabSettings}
                            </TabsTab>
                            <TabsTab value="disabled" disabled>
                                {t.disclosure.tabDisabled}
                            </TabsTab>
                        </TabsList>
                        <TabsPanel
                            value="overview"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelOverview}
                            </Typography>
                        </TabsPanel>
                        <TabsPanel
                            value="analytics"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelAnalytics}
                            </Typography>
                        </TabsPanel>
                        <TabsPanel
                            value="settings"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelSettings}
                            </Typography>
                        </TabsPanel>
                    </Tabs>
                </SubGroup>

                <SubGroup label={t.disclosure.tabsVariants}>
                    <div className="flex flex-col gap-3">
                        <Tabs defaultValue="appearance">
                            <TabsList>
                                <TabsTab
                                    value="appearance"
                                    leftIcon={<Palette className="size-4" />}
                                >
                                    {t.disclosure.tabAppearance}
                                </TabsTab>
                                <TabsTab
                                    value="alerts"
                                    leftIcon={<Bell className="size-4" />}
                                >
                                    {t.disclosure.tabAlerts}
                                </TabsTab>
                                <TabsTab
                                    value="filters"
                                    leftIcon={<SlidersHorizontal className="size-4" />}
                                >
                                    {t.disclosure.tabFilters}
                                </TabsTab>
                            </TabsList>
                        </Tabs>

                        <div className="flex flex-wrap items-center gap-3">
                            <Tabs defaultValue="light" className="w-auto">
                                <TabsList>
                                    <TabsTab value="light" iconOnly aria-label="Light">
                                        <Sun className="size-4" />
                                    </TabsTab>
                                    <TabsTab value="dark" iconOnly aria-label="Dark">
                                        <Moon className="size-4" />
                                    </TabsTab>
                                    <TabsTab value="auto" iconOnly aria-label="Auto">
                                        <Sparkles className="size-4" />
                                    </TabsTab>
                                </TabsList>
                            </Tabs>

                            <Tabs defaultValue="tab-1" className="w-auto">
                                <TabsList
                                    leftAction={
                                        <Button
                                            size="icon-sm"
                                            variant="ghost"
                                            aria-label="Refresh tabs"
                                            onClick={() => toast.info("Refreshed")}
                                        >
                                            <RefreshCw className="size-3.5" />
                                        </Button>
                                    }
                                    rightAction={
                                        <Button
                                            size="icon-sm"
                                            variant="primary"
                                            aria-label="Add tab"
                                            onClick={() =>
                                                toast.success("Add tab clicked")
                                            }
                                        >
                                            <Plus className="size-3.5" />
                                        </Button>
                                    }
                                >
                                    <TabsTab value="tab-1">
                                        {t.disclosure.tabHome}
                                    </TabsTab>
                                    <TabsTab value="tab-2">
                                        {t.disclosure.tabExplore}
                                    </TabsTab>
                                    <TabsTab value="tab-3">
                                        {t.disclosure.tabLibrary}
                                    </TabsTab>
                                </TabsList>
                            </Tabs>
                        </div>
                    </div>
                </SubGroup>

                <SubGroup label={t.disclosure.tabsSizes}>
                    <div className="flex flex-col gap-2.5">
                        <Tabs defaultValue="a" size="sm">
                            <TabsList>
                                <TabsTab value="a">SM</TabsTab>
                                <TabsTab value="b">Compact</TabsTab>
                                <TabsTab value="c">Dense</TabsTab>
                            </TabsList>
                        </Tabs>
                        <Tabs defaultValue="a" size="md">
                            <TabsList>
                                <TabsTab value="a">MD</TabsTab>
                                <TabsTab value="b">Default</TabsTab>
                                <TabsTab value="c">Balanced</TabsTab>
                            </TabsList>
                        </Tabs>
                        <Tabs defaultValue="a" size="lg">
                            <TabsList>
                                <TabsTab value="a">LG</TabsTab>
                                <TabsTab value="b">Spacious</TabsTab>
                                <TabsTab value="c">Prominent</TabsTab>
                            </TabsList>
                        </Tabs>
                    </div>
                </SubGroup>

                <SubGroup label={t.disclosure.tabsVertical}>
                    <Tabs defaultValue="general" orientation="vertical">
                        <TabsList>
                            <TabsTab
                                value="general"
                                leftIcon={<Layers className="size-4" />}
                            >
                                {t.disclosure.tabGeneral}
                            </TabsTab>
                            <TabsTab
                                value="appearance"
                                leftIcon={<Palette className="size-4" />}
                            >
                                {t.disclosure.tabAppearance}
                            </TabsTab>
                            <TabsTab
                                value="notifications"
                                leftIcon={<Bell className="size-4" />}
                            >
                                {t.disclosure.tabNotifications}
                            </TabsTab>
                        </TabsList>
                        <TabsPanel
                            value="general"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelOverview}
                            </Typography>
                        </TabsPanel>
                        <TabsPanel
                            value="appearance"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelAnalytics}
                            </Typography>
                        </TabsPanel>
                        <TabsPanel
                            value="notifications"
                            className="glass-sm bg-(--aure-inset-background)! p-3.5"
                        >
                            <Typography variant="xs" className="text-muted-foreground">
                                {t.disclosure.tabPanelSettings}
                            </Typography>
                        </TabsPanel>
                    </Tabs>
                </SubGroup>
            </div>

            <div className="h-px bg-border/35" />

            {/* Accordion & Collapsible */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubGroup label={t.disclosure.accordion}>
                    <Accordion defaultValue={["item-1"]}>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>
                                <Typography variant="sm" weight="medium">
                                    {t.disclosure.item1Title}
                                </Typography>
                            </AccordionTrigger>
                            <AccordionPanel>
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground"
                                >
                                    {t.disclosure.item1Desc}
                                </Typography>
                            </AccordionPanel>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>
                                <Typography variant="sm" weight="medium">
                                    {t.disclosure.item2Title}
                                </Typography>
                            </AccordionTrigger>
                            <AccordionPanel>
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground"
                                >
                                    {t.disclosure.item2Desc}
                                </Typography>
                            </AccordionPanel>
                        </AccordionItem>
                        <AccordionItem value="item-3" disabled>
                            <AccordionTrigger>
                                <Typography variant="sm" weight="medium">
                                    {t.disclosure.item3Title}
                                </Typography>
                            </AccordionTrigger>
                            <AccordionPanel>
                                <Typography
                                    variant="xs"
                                    className="text-muted-foreground"
                                >
                                    {t.disclosure.item3Desc}
                                </Typography>
                            </AccordionPanel>
                        </AccordionItem>
                    </Accordion>
                </SubGroup>

                <SubGroup label={t.disclosure.collapsible}>
                    <div className="rounded-3xl glass-sm p-4">
                        <Collapsible defaultOpen>
                            <CollapsibleTrigger>
                                <Typography variant="sm" weight="medium">
                                    {t.disclosure.chapterTitle}
                                </Typography>
                            </CollapsibleTrigger>
                            <CollapsiblePanel>
                                <div className="pt-3 flex flex-col gap-2.5">
                                    <Typography
                                        variant="xs"
                                        className="text-muted-foreground"
                                    >
                                        {t.disclosure.chapterDesc}
                                    </Typography>
                                    <ProgressBar
                                        value={65}
                                        size="sm"
                                        showThumb={false}
                                    />
                                </div>
                            </CollapsiblePanel>
                        </Collapsible>
                    </div>
                </SubGroup>
            </div>
        </SectionCard>
    );
}

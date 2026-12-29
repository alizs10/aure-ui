import { useState } from "react";
import { Folder, Home } from "lucide-react";
import {
    Breadcrumbs,
    BreadcrumbsItem,
    BreadcrumbsLink,
    BreadcrumbsList,
    BreadcrumbsPage,
    BreadcrumbsSeparator,
    Pagination,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function NavigationSection({ t }: { t: PlaygroundTranslations }) {
    const [demoPage, setDemoPage] = useState(3);

    return (
        <SectionCard
            id="navigation"
            title={t.navigation.title}
            description={t.navigation.description}
            importPath="@aure/ui/breadcrumbs"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubGroup label={t.navigation.breadcrumbsGlass}>
                    <div className="flex flex-col gap-3 items-start">
                        <Breadcrumbs size="sm">
                            <BreadcrumbsList>
                                <BreadcrumbsItem>
                                    <BreadcrumbsLink
                                        href="#home"
                                        leftIcon={<Home className="size-3" />}
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        Home
                                    </BreadcrumbsLink>
                                </BreadcrumbsItem>
                                <BreadcrumbsSeparator />
                                <BreadcrumbsItem>
                                    <BreadcrumbsLink
                                        href="#docs"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        Docs
                                    </BreadcrumbsLink>
                                </BreadcrumbsItem>
                                <BreadcrumbsSeparator />
                                <BreadcrumbsItem>
                                    <BreadcrumbsPage>Breadcrumbs</BreadcrumbsPage>
                                </BreadcrumbsItem>
                            </BreadcrumbsList>
                        </Breadcrumbs>

                        <Breadcrumbs
                            size="md"
                            items={[
                                {
                                    label: "Workspace",
                                    href: "#ws",
                                    icon: <Folder className="size-3.5" />,
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Aure UI",
                                    href: "#aure",
                                    onClick: (e) => e.preventDefault(),
                                },
                                { label: "Components" },
                            ]}
                        />

                        <Breadcrumbs
                            size="lg"
                            variant="ghost"
                            items={[
                                {
                                    label: "Root",
                                    href: "#root",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Settings",
                                    href: "#settings",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Disabled",
                                    href: "#disabled",
                                    disabled: true,
                                },
                                { label: "Billing" },
                            ]}
                        />
                    </div>
                </SubGroup>

                <SubGroup label={t.navigation.breadcrumbsCollapsed}>
                    <div className="flex flex-col gap-3 items-start">
                        <Breadcrumbs
                            maxItems={3}
                            itemsBeforeCollapse={1}
                            itemsAfterCollapse={2}
                            items={[
                                {
                                    label: "Home",
                                    href: "#home",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Projects",
                                    href: "#projects",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Aure UI",
                                    href: "#aure",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "Packages",
                                    href: "#packages",
                                    onClick: (e) => e.preventDefault(),
                                },
                                { label: "Table" },
                            ]}
                        />

                        <Breadcrumbs
                            separator={<span className="text-xs px-1">/</span>}
                            items={[
                                {
                                    label: "src",
                                    href: "#src",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "components",
                                    href: "#comp",
                                    onClick: (e) => e.preventDefault(),
                                },
                                {
                                    label: "table",
                                    href: "#tbl",
                                    onClick: (e) => e.preventDefault(),
                                },
                                { label: "DataTable.tsx" },
                            ]}
                        />
                    </div>
                </SubGroup>

                <div className="md:col-span-2">
                    <SubGroup label={t.navigation.paginationVariants}>
                        <div className="flex flex-col gap-3 items-start">
                            <Pagination
                                page={demoPage}
                                totalPages={12}
                                onPageChange={setDemoPage}
                                showFirstLast
                            />
                            <div className="flex flex-wrap items-center gap-3">
                                <Pagination
                                    page={demoPage}
                                    totalPages={12}
                                    onPageChange={setDemoPage}
                                    variant="ghost"
                                    size="xs"
                                />
                                <Pagination
                                    page={demoPage}
                                    totalPages={12}
                                    onPageChange={setDemoPage}
                                    compact
                                    size="sm"
                                />
                            </div>
                        </div>
                    </SubGroup>
                </div>
            </div>
        </SectionCard>
    );
}

import {
    AlertTriangle,
    CheckCircle2,
    Inbox,
    Plus,
    RefreshCw,
    XCircle,
} from "lucide-react";
import { Button, Result } from "../../../src";
import { SectionCard } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

export function ResultSection({ t }: { t: PlaygroundTranslations }) {
    return (
        <SectionCard
            id="result"
            title={t.result.title}
            description={t.result.description}
            importPath="@aure/ui/result"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Result loading />

                <Result
                    variant="success"
                    icon={<CheckCircle2 />}
                    title={t.result.successTitle}
                    description={t.result.successDesc}
                >
                    <Button size="xs" variant="success">
                        {t.result.continue}
                    </Button>
                </Result>

                <Result
                    variant="error"
                    icon={<XCircle />}
                    title={t.result.errorTitle}
                    description={t.result.errorDesc}
                >
                    <Button
                        size="xs"
                        variant="destructive"
                        leftIcon={<RefreshCw className="size-3.5" />}
                    >
                        {t.result.retry}
                    </Button>
                </Result>

                <Result
                    variant="warning"
                    icon={<AlertTriangle />}
                    title={t.result.warningTitle}
                    description={t.result.warningDesc}
                />

                <Result
                    icon={<Inbox />}
                    title={t.result.emptyTitle}
                    description={t.result.emptyDesc}
                >
                    <Button size="xs" leftIcon={<Plus className="size-3.5" />}>
                        {t.result.newItem}
                    </Button>
                </Result>

                <Result
                    title={t.result.titleOnly}
                    description={t.result.titleOnlyDesc}
                />
            </div>
        </SectionCard>
    );
}

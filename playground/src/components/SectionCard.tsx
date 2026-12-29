import type { ReactNode } from "react";
import { ClickToCopy, Typography } from "../../../src";

export function SectionCard({
    id,
    title,
    description,
    importPath,
    headerAction,
    className = "",
    children,
}: {
    id?: string;
    title: string;
    description?: string;
    importPath?: string;
    headerAction?: ReactNode;
    className?: string;
    children: ReactNode;
}) {
    return (
        <section
            id={id}
            className={`relative scroll-mt-24 rounded-3xl p-5 md:p-6 flex flex-col gap-5 min-w-0 ${className}`}
        >
            <div
                aria-hidden="true"
                className="glass absolute inset-0 rounded-3xl pointer-events-none"
            />
            <div className="relative flex flex-wrap items-start justify-between gap-3 border-b border-border/40 pb-3.5">
                <div className="flex flex-col gap-1 min-w-0">
                    <Typography as="h2" variant="md" weight="semibold">
                        {title}
                    </Typography>
                    {description && (
                        <Typography
                            variant="xs"
                            className="text-muted-foreground max-w-2xl"
                        >
                            {description}
                        </Typography>
                    )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    {headerAction}
                    {importPath && (
                        <span dir="ltr" className="inline-flex">
                            <ClickToCopy
                                text={`import { ... } from "${importPath}";`}
                                label={importPath}
                                className="font-mono whitespace-nowrap"
                            />
                        </span>
                    )}
                </div>
            </div>
            <div className="relative flex flex-col gap-6">{children}</div>
        </section>
    );
}

export function SubGroup({
    label,
    hint,
    children,
    className = "",
}: {
    label: string;
    hint?: string;
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex flex-col gap-2.5 min-w-0 ${className}`}>
            <div className="flex items-baseline justify-between gap-2">
                <Typography
                    variant="xxs"
                    weight="semibold"
                    className="uppercase tracking-wider text-muted-foreground"
                >
                    {label}
                </Typography>
                {hint && (
                    <Typography variant="xxs" className="text-muted-foreground/80">
                        {hint}
                    </Typography>
                )}
            </div>
            {children}
        </div>
    );
}

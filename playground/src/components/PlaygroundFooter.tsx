import { ArrowUp } from "lucide-react";
import { Button, Typography } from "../../../src";
import type { PlaygroundTranslations } from "../i18n";
import { PACKAGE_INFO } from "../packageInfo";

export function PlaygroundFooter({ t }: { t: PlaygroundTranslations }) {
    return (
        <footer className="relative rounded-3xl p-5 sm:p-6 mt-2">
            <div
                aria-hidden="true"
                className="glass absolute inset-0 rounded-3xl pointer-events-none"
            />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1 min-w-0">
                    <Typography variant="xs" className="text-muted-foreground">
                        {t.footer.tagline}
                    </Typography>
                    <Typography variant="xxs" className="text-muted-foreground/80">
                        {t.footer.authorPrefix}{" "}
                        <a
                            href={PACKAGE_INFO.authorUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-foreground hover:underline font-medium"
                        >
                            @{PACKAGE_INFO.author}
                        </a>{" "}
                        · {t.footer.licensePrefix} {PACKAGE_INFO.license}
                    </Typography>
                </div>

                <Button
                    size="xs"
                    variant="muted"
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    leftIcon={<ArrowUp className="size-3.5" />}
                    className="shrink-0"
                >
                    {t.footer.backToTop}
                </Button>
            </div>
        </footer>
    );
}

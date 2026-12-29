import { BACKDROP_IMAGES, type BackdropPreset } from "../packageInfo";

export function PlaygroundBackdrop({
    preset,
    dark,
    customImageUrl,
}: {
    preset: BackdropPreset;
    dark: boolean;
    customImageUrl?: string | null;
}) {
    if (preset === "clean") return null;

    const imageMatch = BACKDROP_IMAGES.find((img) => img.id === preset);
    const activeImageSrc =
        preset === "custom" ? customImageUrl : imageMatch?.src;

    if (activeImageSrc) {
        return (
            <div
                aria-hidden="true"
                className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
            >
                <img
                    src={activeImageSrc}
                    alt=""
                    className="size-full object-cover object-center"
                />
            </div>
        );
    }

    if (preset === "grid") {
        return (
            <div
                aria-hidden="true"
                className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: dark
                            ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)"
                            : "radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                    }}
                />
                <div
                    className="absolute -top-40 left-1/4 size-136 rounded-full blur-3xl"
                    style={{
                        background: dark
                            ? "radial-gradient(circle, color-mix(in srgb, var(--primary) 18%, transparent), transparent 70%)"
                            : "radial-gradient(circle, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%)",
                    }}
                />
            </div>
        );
    }

    if (preset === "aurora") {
        return (
            <div
                aria-hidden="true"
                className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
            >
                <div
                    className="absolute -top-32 -start-24 size-144 rounded-full blur-3xl"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(99, 102, 241, 0.28), transparent 68%)",
                    }}
                />
                <div
                    className="absolute top-1/4 -end-24 size-136 rounded-full blur-3xl"
                    style={{
                        background: dark
                            ? "radial-gradient(circle, rgba(236, 72, 153, 0.22), transparent 68%)"
                            : "radial-gradient(circle, rgba(236, 72, 153, 0.24), transparent 68%)",
                    }}
                />
                <div
                    className="absolute -bottom-32 start-1/3 size-144 rounded-full blur-3xl"
                    style={{
                        background: dark
                            ? "radial-gradient(circle, rgba(20, 184, 166, 0.22), transparent 68%)"
                            : "radial-gradient(circle, rgba(14, 165, 233, 0.24), transparent 68%)",
                    }}
                />
            </div>
        );
    }

    // Default: "ambient" — soft mesh anchored to the active primary accent
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
        >
            <div
                className="absolute -top-44 start-[8%] size-152 rounded-full blur-3xl"
                style={{
                    background: dark
                        ? "radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%)"
                        : "radial-gradient(circle, color-mix(in srgb, var(--primary) 20%, transparent), transparent 70%)",
                }}
            />
            <div
                className="absolute top-[38%] -end-32 size-128 rounded-full blur-3xl"
                style={{
                    background: dark
                        ? "radial-gradient(circle, rgba(56, 189, 248, 0.14), transparent 70%)"
                        : "radial-gradient(circle, rgba(56, 189, 248, 0.18), transparent 70%)",
                }}
            />
            <div
                className="absolute -bottom-40 start-[22%] size-136 rounded-full blur-3xl"
                style={{
                    background: dark
                        ? "radial-gradient(circle, rgba(168, 85, 247, 0.14), transparent 70%)"
                        : "radial-gradient(circle, rgba(244, 114, 182, 0.15), transparent 70%)",
                }}
            />
        </div>
    );
}

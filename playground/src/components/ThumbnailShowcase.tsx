import { useEffect, useState, type ReactNode } from "react";
import {
    ArrowLeft,
    Check,
    Folder,
    Image as ImageIcon,
    ImagePlus,
    Layers,
    Moon,
    Palette,
    Plus,
    Search,
    Sparkles,
    Square,
    Sun,
    X,
} from "lucide-react";
import {
    Avatar,
    AvatarGroup,
    Badge,
    Breadcrumbs,
    Button,
    Checkbox,
    CircularProgressBar,
    ClickToCopy,
    ColorPicker,
    Pagination,
    Popup,
    ProgressBar,
    Slider,
    Tabs,
    TabsList,
    TabsTab,
    TextInput,
    Toggle,
    Typography,
    accentOptions,
    styleOptions,
    type Accent,
    type ColorOption,
    type UIStyle,
} from "../../../src";
import type { Lang, PlaygroundTranslations } from "../i18n";
import { BACKDROP_IMAGES, PACKAGE_INFO } from "../packageInfo";

export type ThumbnailThemeMode = "dark" | "light";
export type AuraIntensity = "subtle" | "vibrant" | "clean";
export type ThumbnailBgConfig =
    | { kind: "aura"; intensity: AuraIntensity }
    | { kind: "image"; id: string; src: string }
    | { kind: "solid"; color: string };

const SOLID_BG_PRESETS = [
    { id: "obsidian", label: "Obsidian", color: "#0b0b0f" },
    { id: "slate", label: "Deep Slate", color: "#0f172a" },
    { id: "indigo", label: "Midnight Indigo", color: "#131126" },
    { id: "ash", label: "Neutral Gray", color: "#d4d4d4" },
    { id: "cloud", label: "Cloud", color: "#e8edf5" },
    { id: "sand", label: "Warm Sand", color: "#ede6dc" },
] as const;

export interface ThumbnailShowcaseProps {
    t: PlaygroundTranslations;
    lang: Lang;
    setLang: (lang: Lang) => void;
    themeMode: ThumbnailThemeMode;
    setThemeMode: (mode: ThumbnailThemeMode) => void;
    uiStyle: UIStyle;
    setUiStyle: (style: UIStyle) => void;
    accent: Accent;
    setAccent: (accent: Accent) => void;
    onBackToPlayground: () => void;
}

interface BentoCardProps {
    title: string;
    rightSlot?: ReactNode;
    className?: string;
    children: ReactNode;
}

/**
 * Glass/Solid bento card using a sibling `.glass` background layer so inner
 * glass controls (Toggle, Slider, ProgressBar, etc.) keep working backdrop-filter.
 */
function BentoCard({ title, rightSlot, className = "", children }: BentoCardProps) {
    return (
        <div className={`relative rounded-3xl p-4 flex flex-col gap-3 min-w-0 ${className}`}>
            <div
                aria-hidden="true"
                className="glass absolute inset-0 rounded-3xl pointer-events-none"
            />
            <div className="relative flex items-center justify-between gap-2">
                <Typography
                    variant="11"
                    weight="semibold"
                    className="uppercase tracking-wider text-muted-foreground"
                >
                    {title}
                </Typography>
                {rightSlot}
            </div>
            <div className="relative flex flex-col gap-3 flex-1 justify-between">
                {children}
            </div>
        </div>
    );
}

export function ThumbnailShowcase({
    t,
    lang,
    setLang,
    themeMode,
    setThemeMode,
    uiStyle,
    setUiStyle,
    accent,
    setAccent,
    onBackToPlayground,
}: ThumbnailShowcaseProps) {
    const [bg, setBg] = useState<ThumbnailBgConfig>({
        kind: "aura",
        intensity: "vibrant",
    });
    const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
    const [solidColorInput, setSolidColorInput] = useState<string>("#0f172a");

    const [bentoTab, setBentoTab] = useState<string>("overview");
    const [searchText, setSearchText] = useState<string>(t.thumbnail.searchValue);
    const [toggleOn, setToggleOn] = useState<boolean>(true);
    const [checkboxOn, setCheckboxOn] = useState<boolean>(true);
    const [sliderVal, setSliderVal] = useState<number>(70);
    const [page, setPage] = useState<number>(2);

    useEffect(() => {
        return () => {
            if (customImageUrl) URL.revokeObjectURL(customImageUrl);
        };
    }, [customImageUrl]);

    const handleLangSwitch = (nextLang: Lang) => {
        setLang(nextLang);
        setSearchText(
            nextLang === "fa" ? "رابط کاربری شیشه‌ای" : "Glassmorphism UI"
        );
    };

    const handleUploadImage = (file: File) => {
        const nextUrl = URL.createObjectURL(file);
        if (customImageUrl) URL.revokeObjectURL(customImageUrl);
        setCustomImageUrl(nextUrl);
        setBg({ kind: "image", id: "custom", src: nextUrl });
    };

    const isDark = themeMode === "dark";
    const themeKey = isDark ? "dark" : "light";
    const activeAccent =
        accentOptions.find((a) => a.id === accent) ?? accentOptions[0];
    const accentColor = activeAccent[uiStyle][themeKey];

    const colorOptions: ColorOption<Accent>[] = accentOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        style: { backgroundColor: opt[uiStyle][themeKey] },
        foreground: opt[uiStyle].foreground[themeKey],
    }));

    const orb2Color =
        accent === "ocean" || accent === "lime"
            ? "var(--accent-orchid)"
            : "var(--accent-ocean)";
    const orb3Color =
        accent === "orchid" || accent === "cherry"
            ? "var(--accent-tangerine)"
            : "var(--accent-orchid)";

    const auraIntensity = bg.kind === "aura" ? bg.intensity : "clean";
    const orbAlphaPrimary =
        auraIntensity === "vibrant" ? (isDark ? 42 : 34) : auraIntensity === "subtle" ? (isDark ? 22 : 18) : 0;
    const orbAlphaSecondary =
        auraIntensity === "vibrant" ? (isDark ? 34 : 28) : auraIntensity === "subtle" ? (isDark ? 16 : 14) : 0;
    const orbAlphaLeft =
        auraIntensity === "vibrant" ? (isDark ? 16 : 14) : auraIntensity === "subtle" ? (isDark ? 8 : 7) : 0;

    const imageLabels: Record<string, string> = {
        "wave-violet": t.thumbnail.bgWaveViolet,
        "wave-amber": t.thumbnail.bgWaveAmber,
    };

    const activeBgLabel =
        bg.kind === "image"
            ? imageLabels[bg.id] ?? t.thumbnail.bgUpload
            : bg.kind === "solid"
              ? bg.color.toUpperCase()
              : bg.intensity === "vibrant"
                ? t.thumbnail.auraVibrant
                : bg.intensity === "subtle"
                  ? t.thumbnail.auraSubtle
                  : t.thumbnail.auraClean;

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-5 px-4 py-6">
            {/* External Control Bar — strictly outside #aure-thumbnail-canvas so it never enters screenshots */}
            <header className="relative z-40 w-full max-w-[1280px] rounded-3xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                <div
                    aria-hidden="true"
                    className="glass glass-overlay absolute inset-0 -z-10 rounded-3xl pointer-events-none"
                />

                <div className="flex items-center gap-2 shrink-0">
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={onBackToPlayground}
                        leftIcon={<ArrowLeft className="size-4 rtl:rotate-180" />}
                    >
                        {t.thumbnail.backToPlayground}
                    </Button>
                    <Badge
                        size="xs"
                        variant="ghost"
                        className="dir-ltr hidden sm:inline-flex"
                    >
                        1280 × 720 · #aure-thumbnail-canvas
                    </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {/* Theme: Dark | Light */}
                    <Tabs
                        key={`theme-${lang}`}
                        value={themeMode}
                        onValueChange={(v) => setThemeMode(v as ThumbnailThemeMode)}
                        size="sm"
                        className="w-auto"
                    >
                        <TabsList aria-label={t.thumbnail.themeLabel}>
                            <TabsTab
                                value="dark"
                                leftIcon={<Moon className="size-3.5" />}
                                className="px-2.5 gap-1.5"
                            >
                                {t.thumbnail.themeDark}
                            </TabsTab>
                            <TabsTab
                                value="light"
                                leftIcon={<Sun className="size-3.5" />}
                                className="px-2.5 gap-1.5"
                            >
                                {t.thumbnail.themeLight}
                            </TabsTab>
                        </TabsList>
                    </Tabs>

                    {/* Surface: Glass | Solid */}
                    <Tabs
                        key={`surface-${lang}`}
                        value={uiStyle}
                        onValueChange={(v) => setUiStyle(v as UIStyle)}
                        size="sm"
                        className="w-auto"
                    >
                        <TabsList aria-label={t.thumbnail.surfaceLabel}>
                            {styleOptions.map((opt) => (
                                <TabsTab
                                    key={opt.id}
                                    value={opt.id}
                                    leftIcon={
                                        opt.id === "glass" ? (
                                            <Layers className="size-3.5" />
                                        ) : (
                                            <Square className="size-3.5" />
                                        )
                                    }
                                    className="px-2.5 gap-1.5"
                                >
                                    {t.styles[opt.id]}
                                </TabsTab>
                            ))}
                        </TabsList>
                    </Tabs>

                    {/* Direction / Locale: EN (LTR) | فا (RTL) */}
                    <Tabs
                        key={`lang-${lang}`}
                        value={lang}
                        onValueChange={(v) => handleLangSwitch(v as Lang)}
                        size="sm"
                        className="w-auto"
                    >
                        <TabsList aria-label={t.header.language}>
                            <TabsTab value="en" className="px-2.5">
                                EN
                            </TabsTab>
                            <TabsTab value="fa" className="px-2.5">
                                فا
                            </TabsTab>
                        </TabsList>
                    </Tabs>

                    {/* Background Picker: Ambient Aura | Background Images | Solid Color */}
                    <Popup
                        align="end"
                        trigger={(props) => (
                            <Button
                                {...props}
                                size="sm"
                                variant="ghost"
                                className="px-2.5 gap-2"
                                aria-label={t.thumbnail.bgLabel}
                                leftIcon={
                                    bg.kind === "solid" ? (
                                        <span
                                            className="size-3.5 rounded-full ring-1 ring-border/60 shrink-0"
                                            style={{ backgroundColor: bg.color }}
                                        />
                                    ) : bg.kind === "image" ? (
                                        <img
                                            src={bg.src}
                                            alt=""
                                            className="size-3.5 rounded-full object-cover ring-1 ring-border/60 shrink-0"
                                        />
                                    ) : (
                                        <ImageIcon className="size-3.5 text-muted-foreground" />
                                    )
                                }
                            >
                                <Typography variant="xs" weight="medium">
                                    {t.thumbnail.bgLabel}: {activeBgLabel}
                                </Typography>
                            </Button>
                        )}
                    >
                        <div className="p-4 w-76 flex flex-col gap-3.5">
                            {/* Ambient Aura */}
                            <div className="flex flex-col gap-1.5">
                                <Typography variant="xs" weight="semibold">
                                    {t.thumbnail.bgAuraHeading}
                                </Typography>
                                <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-3 gap-0.5">
                                    {(
                                        [
                                            { id: "vibrant", label: t.thumbnail.auraVibrant },
                                            { id: "subtle", label: t.thumbnail.auraSubtle },
                                            { id: "clean", label: t.thumbnail.auraClean },
                                        ] as const
                                    ).map((opt) => (
                                        <Button
                                            key={opt.id}
                                            size="xs"
                                            variant={
                                                bg.kind === "aura" && bg.intensity === opt.id
                                                    ? "primary-active"
                                                    : "ghost"
                                            }
                                            onClick={() =>
                                                setBg({ kind: "aura", intensity: opt.id })
                                            }
                                            className="h-7 px-2"
                                        >
                                            {opt.label}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <div className="h-px bg-border/40" />

                            {/* Background Images */}
                            <div className="flex flex-col gap-2">
                                <Typography variant="xs" weight="semibold">
                                    {t.thumbnail.bgImagesHeading}
                                </Typography>
                                <div className="grid grid-cols-3 gap-1.5">
                                    {BACKDROP_IMAGES.map((img) => {
                                        const selected =
                                            bg.kind === "image" && bg.id === img.id;
                                        return (
                                            <button
                                                key={img.id}
                                                type="button"
                                                onClick={() =>
                                                    setBg({
                                                        kind: "image",
                                                        id: img.id,
                                                        src: img.src,
                                                    })
                                                }
                                                className={`group relative h-12 rounded-2xl overflow-hidden cursor-pointer transition-all ring-1 ${
                                                    selected
                                                        ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                        : "ring-border/60 hover:ring-foreground/40"
                                                }`}
                                            >
                                                <img
                                                    src={img.src}
                                                    alt={imageLabels[img.id] ?? img.id}
                                                    className="size-full object-cover"
                                                />
                                                <span className="absolute inset-x-0 bottom-0 px-1 py-0.5 bg-black/55 text-[10px] font-medium text-white text-center truncate">
                                                    {imageLabels[img.id]}
                                                </span>
                                            </button>
                                        );
                                    })}

                                    <label
                                        className={`relative h-12 rounded-2xl overflow-hidden cursor-pointer flex flex-col items-center justify-center gap-0.5 border border-dashed transition-colors ${
                                            bg.kind === "image" && bg.id === "custom"
                                                ? "border-primary bg-primary/10 text-primary"
                                                : "border-foreground/25 hover:border-foreground/50 text-foreground/85 hover:text-foreground"
                                        }`}
                                    >
                                        <input
                                            type="file"
                                            accept="image/*"
                                            aria-label={t.thumbnail.bgUpload}
                                            className="sr-only"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) handleUploadImage(file);
                                                e.target.value = "";
                                            }}
                                        />
                                        <ImagePlus className="size-3.5" />
                                        <span className="text-[10px] font-medium">
                                            {t.thumbnail.bgUpload}
                                        </span>
                                    </label>
                                </div>
                            </div>

                            <div className="h-px bg-border/40" />

                            {/* Solid Colors */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between gap-2">
                                    <Typography variant="xs" weight="semibold">
                                        {t.thumbnail.bgSolidHeading}
                                    </Typography>
                                    {bg.kind === "solid" && (
                                        <Typography
                                            variant="xxs"
                                            className="text-muted-foreground font-mono dir-ltr"
                                        >
                                            {bg.color.toUpperCase()}
                                        </Typography>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <label className="relative size-7 rounded-full overflow-hidden ring-1 ring-border/60 shrink-0 cursor-pointer">
                                        <input
                                            type="color"
                                            aria-label={t.thumbnail.bgSolidHeading}
                                            value={solidColorInput}
                                            onChange={(e) => {
                                                setSolidColorInput(e.target.value);
                                                setBg({ kind: "solid", color: e.target.value });
                                            }}
                                            className="absolute inset-0 size-full opacity-0 cursor-pointer"
                                        />
                                        <span
                                            className="block size-full"
                                            style={{ backgroundColor: solidColorInput }}
                                        />
                                    </label>

                                    {SOLID_BG_PRESETS.map((preset) => {
                                        const selected =
                                            bg.kind === "solid" &&
                                            bg.color.toLowerCase() ===
                                                preset.color.toLowerCase();
                                        return (
                                            <button
                                                key={preset.id}
                                                type="button"
                                                title={preset.label}
                                                aria-label={preset.label}
                                                onClick={() => {
                                                    setSolidColorInput(preset.color);
                                                    setBg({
                                                        kind: "solid",
                                                        color: preset.color,
                                                    });
                                                }}
                                                className={`size-6 rounded-full ring-1 cursor-pointer transition-transform hover:scale-110 ${
                                                    selected
                                                        ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                        : "ring-border/60"
                                                }`}
                                                style={{ backgroundColor: preset.color }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </Popup>

                    {/* Accent Picker */}
                    <Popup
                        align="end"
                        trigger={(props) => (
                            <Button
                                {...props}
                                size="sm"
                                variant="ghost"
                                className="px-2.5 gap-2"
                                aria-label={t.header.selectAccent}
                                leftIcon={
                                    <span
                                        className="size-3.5 rounded-full ring-1 ring-border/50 shrink-0"
                                        style={{ backgroundColor: accentColor }}
                                    />
                                }
                                rightIcon={
                                    <Palette className="size-3.5 text-muted-foreground" />
                                }
                            >
                                <Typography variant="xs" weight="medium">
                                    {activeAccent.label}
                                </Typography>
                            </Button>
                        )}
                    >
                        <div className="p-4 w-64 flex flex-col gap-2.5">
                            <div className="flex items-center justify-between">
                                <Typography variant="xs" weight="semibold">
                                    {t.header.accentColor}
                                </Typography>
                                <Typography
                                    variant="xxs"
                                    className="text-muted-foreground"
                                >
                                    {activeAccent.label}
                                </Typography>
                            </div>
                            <ColorPicker
                                options={colorOptions}
                                selectedId={accent}
                                onSelect={setAccent}
                            />
                        </div>
                    </Popup>
                </div>
            </header>

            {/* Capture Stage — centered, allows horizontal scroll on narrow screens without shrinking 1280×720 */}
            <div className="w-full overflow-x-auto flex justify-center py-2">
                <div className="ring-1 ring-border/50 shadow-2xl shrink-0">
                    <div
                        id="aure-thumbnail-canvas"
                        style={{
                            width: 1280,
                            height: 720,
                            backgroundColor:
                                bg.kind === "solid" ? bg.color : undefined,
                        }}
                        className="relative overflow-hidden shrink-0 bg-background text-foreground"
                    >
                        {/* Backdrop Layer */}
                        {bg.kind === "image" ? (
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 pointer-events-none"
                            >
                                <img
                                    src={bg.src}
                                    alt=""
                                    className="size-full object-cover object-center scale-[1.01]"
                                />
                                <div
                                    className={
                                        isDark
                                            ? "absolute inset-0 bg-black/25"
                                            : "absolute inset-0 bg-white/30"
                                    }
                                />
                            </div>
                        ) : bg.kind === "aura" ? (
                            <>
                                {/* Architectural dot-matrix + subtle hairline grid */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none"
                                >
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            backgroundImage: isDark
                                                ? "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)"
                                                : "radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1px)",
                                            backgroundSize: "24px 24px",
                                            maskImage:
                                                "radial-gradient(ellipse 90% 90% at 55% 50%, black 45%, transparent 100%)",
                                            WebkitMaskImage:
                                                "radial-gradient(ellipse 90% 90% at 55% 50%, black 45%, transparent 100%)",
                                        }}
                                    />
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            backgroundImage: isDark
                                                ? "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)"
                                                : "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)",
                                            backgroundSize: "96px 96px",
                                        }}
                                    />
                                </div>

                                {/* Ambient Aura Orbs */}
                                {bg.intensity !== "clean" && (
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 pointer-events-none"
                                    >
                                        <div
                                            className="absolute -top-20 end-[10%] size-[460px] rounded-full blur-3xl"
                                            style={{
                                                background: `radial-gradient(circle, color-mix(in srgb, ${accentColor} ${orbAlphaPrimary}%, transparent), transparent 68%)`,
                                            }}
                                        />
                                        <div
                                            className="absolute -bottom-24 -end-10 size-[440px] rounded-full blur-3xl"
                                            style={{
                                                background: `radial-gradient(circle, color-mix(in srgb, ${orb2Color} ${orbAlphaSecondary}%, transparent), transparent 68%)`,
                                            }}
                                        />
                                        <div
                                            className="absolute top-[24%] end-[32%] size-[380px] rounded-full blur-3xl"
                                            style={{
                                                background: `radial-gradient(circle, color-mix(in srgb, ${orb3Color} ${orbAlphaSecondary}%, transparent), transparent 70%)`,
                                            }}
                                        />
                                        <div
                                            className="absolute top-[18%] -start-24 size-[360px] rounded-full blur-3xl"
                                            style={{
                                                background: `radial-gradient(circle, color-mix(in srgb, ${accentColor} ${orbAlphaLeft}%, transparent), transparent 72%)`,
                                            }}
                                        />
                                    </div>
                                )}
                            </>
                        ) : null}

                        {/* Safe-area padded 2-column showcase content (48px vertical / 56px horizontal) */}
                        <div className="relative z-10 size-full px-14 py-12 grid grid-cols-[446px_minmax(0,1fr)] gap-10 items-center">
                            {/* Left Column (~42%): Brand Identity, Headline, Capabilities & Live Micro-Controls */}
                            <div className="flex flex-col justify-center gap-5 min-w-0">
                                {/* Logo + Wordmark + Dynamic Version Badge */}
                                <div className="flex items-center gap-3.5">
                                    <img
                                        src="/favicon.svg"
                                        alt={PACKAGE_INFO.name}
                                        className="size-13 rounded-2xl shadow-md shrink-0"
                                    />
                                    <div className="flex items-center gap-2.5 flex-wrap">
                                        <Typography
                                            as="span"
                                            variant="30-32-34"
                                            weight="bold"
                                            className="tracking-tight leading-none dir-ltr"
                                        >
                                            <span dir="ltr">{PACKAGE_INFO.name}</span>
                                        </Typography>
                                        <Badge
                                            size="sm"
                                            variant="default"
                                            withDot
                                            className="dir-ltr"
                                        >
                                            v{PACKAGE_INFO.version}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Headline + Punchy 1-line Tagline */}
                                <div className="flex flex-col gap-2">
                                    <Typography
                                        as="h1"
                                        variant="22-24-26"
                                        weight="bold"
                                        className="tracking-tight leading-[1.2]"
                                    >
                                        {t.thumbnail.headline}
                                    </Typography>
                                    <Typography
                                        as="p"
                                        variant="14-14-15"
                                        className="text-muted-foreground leading-relaxed"
                                    >
                                        {t.thumbnail.tagline}
                                    </Typography>
                                </div>

                                {/* Capability Badges */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge
                                        size="sm"
                                        variant="ocean"
                                        leftIcon={<Layers />}
                                    >
                                        {t.thumbnail.capGlassSolid}
                                    </Badge>
                                    <Badge size="sm" variant="orchid" withDot>
                                        {t.thumbnail.capBaseUi}
                                    </Badge>
                                    <Badge size="sm" variant="success" withDot>
                                        {t.thumbnail.capTailwind}
                                    </Badge>
                                    <Badge size="sm" variant="tangerine" withDot>
                                        {t.thumbnail.capRtl}
                                    </Badge>
                                </div>

                                {/* Live Micro-Controls Row (Glass|Solid + EN|فا + Active Accent Pill) */}
                                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                    <Tabs
                                        key={`left-surface-${lang}`}
                                        value={uiStyle}
                                        onValueChange={(v) => setUiStyle(v as UIStyle)}
                                        size="sm"
                                        className="w-auto"
                                    >
                                        <TabsList aria-label={t.header.surfaceStyle}>
                                            {styleOptions.map((opt) => (
                                                <TabsTab
                                                    key={opt.id}
                                                    value={opt.id}
                                                    leftIcon={
                                                        opt.id === "glass" ? (
                                                            <Layers className="size-3.5" />
                                                        ) : (
                                                            <Square className="size-3.5" />
                                                        )
                                                    }
                                                    className="px-2.5 gap-1.5"
                                                >
                                                    {t.styles[opt.id]}
                                                </TabsTab>
                                            ))}
                                        </TabsList>
                                    </Tabs>

                                    <Tabs
                                        key={`left-lang-${lang}`}
                                        value={lang}
                                        onValueChange={(v) =>
                                            handleLangSwitch(v as Lang)
                                        }
                                        size="sm"
                                        className="w-auto"
                                    >
                                        <TabsList aria-label={t.header.language}>
                                            <TabsTab value="en" className="px-2.5">
                                                EN
                                            </TabsTab>
                                            <TabsTab value="fa" className="px-2.5">
                                                فا
                                            </TabsTab>
                                        </TabsList>
                                    </Tabs>

                                    <Button
                                        size="sm"
                                        variant="primary"
                                        onClick={() => {
                                            const idx = accentOptions.findIndex(
                                                (a) => a.id === accent
                                            );
                                            const next =
                                                accentOptions[
                                                    (idx + 1) % accentOptions.length
                                                ];
                                            setAccent(next.id);
                                        }}
                                        leftIcon={
                                            <span
                                                className="size-3 rounded-full ring-1 ring-border/50 shrink-0"
                                                style={{ backgroundColor: accentColor }}
                                            />
                                        }
                                    >
                                        {activeAccent.label}
                                    </Button>
                                </div>
                            </div>

                            {/* Right Column (~58%): Curated 4-Card Bento Showcase */}
                            <div className="grid grid-cols-12 gap-4 items-stretch min-w-0">
                                {/* Card 1 (Top-Left, 7 cols): Tabs, Buttons, Badges & ClickToCopy */}
                                <BentoCard
                                    title={t.thumbnail.cardActionsTitle}
                                    rightSlot={
                                        <span dir="ltr" className="inline-flex">
                                            <ClickToCopy
                                                text={PACKAGE_INFO.installCommands.bun}
                                                label="@aure/ui"
                                                className="font-mono"
                                            />
                                        </span>
                                    }
                                    className="col-span-7"
                                >
                                    <Tabs
                                        key={`bento-tabs-${lang}`}
                                        value={bentoTab}
                                        onValueChange={setBentoTab}
                                        size="sm"
                                    >
                                        <TabsList fullWidth>
                                            <TabsTab value="overview">
                                                {t.thumbnail.tabOverview}
                                            </TabsTab>
                                            <TabsTab value="tokens">
                                                {t.thumbnail.tabTokens}
                                            </TabsTab>
                                            <TabsTab value="exports">
                                                {t.thumbnail.tabExports}
                                            </TabsTab>
                                        </TabsList>
                                    </Tabs>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            size="sm"
                                            variant="primary-active"
                                            leftIcon={<Sparkles className="size-3.5" />}
                                        >
                                            {t.thumbnail.btnDeploy}
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="success"
                                            leftIcon={<Check className="size-3.5" />}
                                        >
                                            {t.thumbnail.btnVerified}
                                        </Button>
                                        <Button size="sm" variant="muted">
                                            {t.thumbnail.btnPreview}
                                        </Button>
                                        <Button
                                            size="icon-sm"
                                            variant="primary"
                                            aria-label="Quick add"
                                        >
                                            <Plus className="size-3.5" />
                                        </Button>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <Badge size="xs" withDot variant="success">
                                            {t.thumbnail.badgeSsr}
                                        </Badge>
                                        <Badge
                                            size="xs"
                                            withDot
                                            variant="ocean"
                                            className="dir-ltr"
                                        >
                                            {t.thumbnail.badgeEsm}
                                        </Badge>
                                        <Badge
                                            size="xs"
                                            withDot
                                            variant="warning"
                                            className="dir-ltr"
                                        >
                                            v{PACKAGE_INFO.version}
                                        </Badge>
                                        <Badge size="xs" withDot variant="cherry">
                                            {t.thumbnail.badgeZeroJs}
                                        </Badge>
                                    </div>
                                </BentoCard>

                                {/* Card 2 (Top-Right, 5 cols): CircularProgressBar, ProgressBar & AvatarGroup */}
                                <BentoCard
                                    title={t.thumbnail.cardProgressTitle}
                                    className="col-span-5"
                                >
                                    <div className="flex items-center gap-3.5">
                                        <CircularProgressBar
                                            size={78}
                                            strokeWidth={7}
                                            gap={7}
                                            showTrack
                                            trackDashed
                                            className="shrink-0"
                                            segments={[
                                                {
                                                    value: 42,
                                                    color: "var(--accent-ocean)",
                                                    label: t.thumbnail.metricUi,
                                                },
                                                {
                                                    value: 26,
                                                    color: "var(--accent-orchid)",
                                                    label: t.thumbnail.metricCss,
                                                },
                                                {
                                                    value: 16,
                                                    color: "var(--accent-lime)",
                                                    label: t.thumbnail.metricA11y,
                                                },
                                            ]}
                                        >
                                            <Typography
                                                variant="13"
                                                weight="bold"
                                                className="tabular-nums dir-ltr"
                                            >
                                                84%
                                            </Typography>
                                        </CircularProgressBar>

                                        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                                    <span className="size-2 rounded-full bg-ocean shrink-0" />
                                                    <Typography
                                                        variant="11"
                                                        className="text-muted-foreground truncate"
                                                    >
                                                        {t.thumbnail.metricUi}
                                                    </Typography>
                                                </span>
                                                <Typography
                                                    variant="11"
                                                    weight="semibold"
                                                    className="tabular-nums dir-ltr"
                                                >
                                                    42%
                                                </Typography>
                                            </div>
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                                    <span className="size-2 rounded-full bg-orchid shrink-0" />
                                                    <Typography
                                                        variant="11"
                                                        className="text-muted-foreground truncate"
                                                    >
                                                        {t.thumbnail.metricCss}
                                                    </Typography>
                                                </span>
                                                <Typography
                                                    variant="11"
                                                    weight="semibold"
                                                    className="tabular-nums dir-ltr"
                                                >
                                                    26%
                                                </Typography>
                                            </div>
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                                    <span className="size-2 rounded-full bg-lime-accent shrink-0" />
                                                    <Typography
                                                        variant="11"
                                                        className="text-muted-foreground truncate"
                                                    >
                                                        {t.thumbnail.metricA11y}
                                                    </Typography>
                                                </span>
                                                <Typography
                                                    variant="11"
                                                    weight="semibold"
                                                    className="tabular-nums dir-ltr"
                                                >
                                                    16%
                                                </Typography>
                                            </div>
                                        </div>
                                    </div>

                                    <ProgressBar value={76} size="md" showThumb />

                                    <div className="flex items-center justify-between gap-2">
                                        <AvatarGroup size="sm" max={4}>
                                            <Avatar src="/favicon.svg" alt="Aure UI" />
                                            <Avatar alt="Ada Lovelace" />
                                            <Avatar alt="Grace Hopper" />
                                            <Avatar alt="Alan Turing" />
                                            <Avatar alt="Margaret Hamilton" />
                                            <Avatar alt="Linus Torvalds" />
                                        </AvatarGroup>
                                        <Badge
                                            size="xs"
                                            variant="ghost"
                                            className="dir-ltr"
                                        >
                                            30+ UI
                                        </Badge>
                                    </div>
                                </BentoCard>

                                {/* Card 3 (Bottom-Left, 6 cols): TextInput, Toggle, Checkbox & Slider */}
                                <BentoCard
                                    title={t.thumbnail.cardControlsTitle}
                                    className="col-span-6"
                                >
                                    <TextInput
                                        size="sm"
                                        leftIcon={<Search className="size-3.5" />}
                                        placeholder={t.thumbnail.searchPlaceholder}
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        rightAction={
                                            searchText ? (
                                                <Button
                                                    size="icon-xs"
                                                    variant="ghost"
                                                    aria-label="Clear"
                                                    onClick={() => setSearchText("")}
                                                >
                                                    <X className="size-3" />
                                                </Button>
                                            ) : undefined
                                        }
                                    />

                                    <div className="flex items-center justify-between gap-3">
                                        <Toggle
                                            size="md"
                                            checked={toggleOn}
                                            onCheckedChange={setToggleOn}
                                            rightLabel={
                                                <Typography variant="12" weight="medium">
                                                    {t.thumbnail.toggleLabel}
                                                </Typography>
                                            }
                                        />
                                        <div className="flex items-center gap-2">
                                            <Checkbox
                                                size="sm"
                                                checked={checkboxOn}
                                                onChange={() =>
                                                    setCheckboxOn(!checkboxOn)
                                                }
                                                aria-label="Feature enabled"
                                            />
                                            <Checkbox
                                                size="md"
                                                checked={true}
                                                onChange={() => {}}
                                                aria-label="Active checkmark"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <Typography
                                                variant="11"
                                                weight="medium"
                                                className="text-muted-foreground"
                                            >
                                                {t.thumbnail.sliderLabel}
                                            </Typography>
                                            <Typography
                                                variant="11"
                                                weight="semibold"
                                                className="tabular-nums dir-ltr"
                                            >
                                                {sliderVal}%
                                            </Typography>
                                        </div>
                                        <Slider
                                            value={sliderVal}
                                            onChange={setSliderVal}
                                            min={0}
                                            max={100}
                                            step={10}
                                            aria-label={t.thumbnail.sliderLabel}
                                        />
                                    </div>
                                </BentoCard>

                                {/* Card 4 (Bottom-Right, 6 cols): Breadcrumbs, Responsive Typography DX & Pagination */}
                                <BentoCard
                                    title={t.thumbnail.cardNavTitle}
                                    className="col-span-6"
                                >
                                    <Breadcrumbs
                                        size="sm"
                                        items={[
                                            {
                                                label: t.thumbnail.crumbWorkspace,
                                                href: "#ws",
                                                icon: <Folder className="size-3" />,
                                                onClick: (e) => e.preventDefault(),
                                            },
                                            {
                                                label: t.thumbnail.crumbLibrary,
                                                href: "#aure",
                                                onClick: (e) => e.preventDefault(),
                                            },
                                            { label: t.thumbnail.crumbComponents },
                                        ]}
                                    />

                                    <div className="rounded-2xl glass-sm bg-(--aure-inset-background)! px-3.5 py-2.5 flex flex-col gap-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <Typography
                                                as="p"
                                                variant="14-15-16"
                                                weight="semibold"
                                                className="text-primary font-mono dir-ltr"
                                            >
                                                variant=&quot;14-18-24&quot;
                                            </Typography>
                                            <Badge
                                                size="xs"
                                                variant="ghost"
                                                className="font-mono dir-ltr"
                                            >
                                                CSS vars
                                            </Badge>
                                        </div>
                                        <Typography
                                            variant="11"
                                            className="text-muted-foreground leading-snug"
                                        >
                                            {t.thumbnail.dxDesc}
                                        </Typography>
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <Pagination
                                            page={page}
                                            totalPages={5}
                                            onPageChange={setPage}
                                            siblingCount={0}
                                            size="xs"
                                        />
                                    </div>
                                </BentoCard>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

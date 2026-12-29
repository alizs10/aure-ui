import {
    Camera,
    Droplets,
    ImagePlus,
    Layers,
    Moon,
    Palette,
    RefreshCw,
    SlidersHorizontal,
    Square,
    Sun,
} from "lucide-react";
import {
    Badge,
    Button,
    ColorPicker,
    Popup,
    Slider,
    Tabs,
    TabsList,
    TabsTab,
    Typography,
    accentOptions,
    styleOptions,
    type Accent,
    type ColorOption,
    type UIStyle,
} from "../../../src";
import type { Lang, PlaygroundTranslations } from "../i18n";
import {
    BACKDROP_IMAGES,
    PACKAGE_INFO,
    type BackdropPreset,
} from "../packageInfo";

export interface PlaygroundHeaderProps {
    t: PlaygroundTranslations;
    lang: Lang;
    setLang: (lang: Lang) => void;
    dark: boolean;
    setDark: (fn: (prev: boolean) => boolean) => void;
    uiStyle: UIStyle;
    setUiStyle: (style: UIStyle) => void;
    accent: Accent;
    setAccent: (accent: Accent) => void;
    backdrop: BackdropPreset;
    setBackdrop: (preset: BackdropPreset) => void;
    customBgUrl: string | null;
    onSelectCustomBg: (file: File) => void;
    glassBlur: number;
    setGlassBlur: (v: number) => void;
    glassSaturation: number;
    setGlassSaturation: (v: number) => void;
    glassBgCustom: boolean;
    setGlassBgCustom: (v: boolean) => void;
    glassBgHex: string;
    setGlassBgHex: (v: string) => void;
    glassBgAlpha: number;
    setGlassBgAlpha: (v: number) => void;
    isGlassCustomized: boolean;
    resetGlassSettings: () => void;
    solidBgCustom: boolean;
    setSolidBgCustom: (v: boolean) => void;
    solidBgHex: string;
    setSolidBgHex: (v: string) => void;
    solidShadow: "none" | "default" | "elevated";
    setSolidShadow: (v: "none" | "default" | "elevated") => void;
    solidBorder: "none" | "default" | "crisp";
    setSolidBorder: (v: "none" | "default" | "crisp") => void;
    isSolidCustomized: boolean;
    resetSolidSettings: () => void;
    glassBgPresets: Array<{ id: string; label: string; hex: string }>;
    solidBgPresets: Array<{ id: string; label: string; hex: string }>;
    onOpenThumbnail?: () => void;
}

export function PlaygroundHeader({
    t,
    lang,
    setLang,
    dark,
    setDark,
    uiStyle,
    setUiStyle,
    accent,
    setAccent,
    backdrop,
    setBackdrop,
    customBgUrl,
    onSelectCustomBg,
    glassBlur,
    setGlassBlur,
    glassSaturation,
    setGlassSaturation,
    glassBgCustom,
    setGlassBgCustom,
    glassBgHex,
    setGlassBgHex,
    glassBgAlpha,
    setGlassBgAlpha,
    isGlassCustomized,
    resetGlassSettings,
    solidBgCustom,
    setSolidBgCustom,
    solidBgHex,
    setSolidBgHex,
    solidShadow,
    setSolidShadow,
    solidBorder,
    setSolidBorder,
    isSolidCustomized,
    resetSolidSettings,
    glassBgPresets,
    solidBgPresets,
    onOpenThumbnail,
}: PlaygroundHeaderProps) {
    const activeAccent =
        accentOptions.find((a) => a.id === accent) ?? accentOptions[0];
    const themeKey = dark ? "dark" : "light";

    const colorOptions: ColorOption<Accent>[] = accentOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        style: { backgroundColor: opt[uiStyle][themeKey] },
        foreground: opt[uiStyle].foreground[themeKey],
    }));

    const backdropOptions: Array<{ id: BackdropPreset; label: string }> = [
        { id: "ambient", label: t.header.backdropAmbient },
        { id: "aurora", label: t.header.backdropAurora },
        { id: "grid", label: t.header.backdropGrid },
        { id: "clean", label: t.header.backdropClean },
    ];

    return (
        <header className="sticky top-3 z-40 rounded-3xl px-3.5 py-2.5 flex items-center justify-between gap-2.5">
            <div
                aria-hidden="true"
                className="glass glass-overlay absolute inset-0 -z-10 rounded-3xl pointer-events-none"
            />

            {/* Brand */}
            <a
                href="#top"
                className="flex items-center gap-2 shrink-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                <img
                    src="/favicon.svg"
                    alt={PACKAGE_INFO.name}
                    className="size-8 rounded-2xl shrink-0 shadow-xs"
                />
                <div className="flex items-center gap-2 shrink-0">
                    <Typography
                        as="span"
                        variant="md"
                        weight="semibold"
                        className="leading-none whitespace-nowrap [unicode-bidi:isolate] dir-ltr"
                    >
                        <span dir="ltr">{PACKAGE_INFO.name}</span>
                    </Typography>
                    <Badge
                        size="xs"
                        variant="ghost"
                        className="hidden sm:inline-flex dir-ltr"
                    >
                        v{PACKAGE_INFO.version}
                    </Badge>
                </div>
            </a>

            {/* Preview Controls */}
            <nav
                aria-label={t.header.previewControls}
                className="flex items-center gap-1 sm:gap-1.5 shrink-0"
            >
                {/* Language switcher (EN / فا) — visible on sm+ in bar, inside Tuning popover on mobile */}
                <Tabs
                    value={lang}
                    onValueChange={setLang}
                    size="sm"
                    className="w-auto hidden sm:flex"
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

                {/* Surface style switcher (Glass vs Solid) */}
                <Tabs
                    value={uiStyle}
                    onValueChange={setUiStyle}
                    size="sm"
                    className="w-auto"
                >
                    <TabsList aria-label={t.header.surfaceStyle}>
                        {styleOptions.map((opt) => (
                            <TabsTab
                                key={opt.id}
                                value={opt.id}
                                aria-label={t.styles[opt.id]}
                                leftIcon={
                                    opt.id === "glass" ? (
                                        <Layers className="size-3.5" />
                                    ) : (
                                        <Square className="size-3.5" />
                                    )
                                }
                                className="px-2 sm:px-2.5 gap-1.5"
                            >
                                <span className="hidden md:inline">
                                    {t.styles[opt.id]}
                                </span>
                            </TabsTab>
                        ))}
                    </TabsList>
                </Tabs>

                {/* Accent picker popover */}
                <Popup
                    align="end"
                    trigger={(props) => (
                        <Button
                            {...props}
                            size="sm"
                            variant="ghost"
                            className="px-2 sm:px-2.5 gap-2"
                            aria-label={t.header.selectAccent}
                            leftIcon={
                                <span
                                    className="size-3.5 rounded-full ring-1 ring-border/50 shrink-0"
                                    style={{
                                        backgroundColor:
                                            activeAccent[uiStyle][themeKey],
                                    }}
                                />
                            }
                            rightIcon={
                                <Palette className="size-3.5 text-muted-foreground hidden sm:inline lg:hidden" />
                            }
                        >
                            <Typography
                                variant="xs"
                                weight="medium"
                                className="hidden lg:inline"
                            >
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

                {/* Surface & Backdrop tuning popover */}
                <Popup
                    align="end"
                    trigger={(props) => (
                        <Button
                            {...props}
                            size="sm"
                            variant={
                                (uiStyle === "glass"
                                    ? isGlassCustomized
                                    : isSolidCustomized) || backdrop !== "ambient"
                                    ? "primary-active"
                                    : "ghost"
                            }
                            className="px-2 sm:px-2.5 gap-1.5"
                            aria-label={
                                uiStyle === "glass"
                                    ? t.header.glassSettings
                                    : t.header.solidSettings
                            }
                            title={
                                uiStyle === "glass"
                                    ? t.header.glassSettings
                                    : t.header.solidSettings
                            }
                            leftIcon={
                                uiStyle === "glass" ? (
                                    <Droplets className="size-3.5" />
                                ) : (
                                    <SlidersHorizontal className="size-3.5" />
                                )
                            }
                        >
                            <Typography
                                variant="xs"
                                weight="medium"
                                className="hidden lg:inline"
                            >
                                {uiStyle === "glass"
                                    ? t.header.glassLabel
                                    : t.header.solidLabel}
                            </Typography>
                        </Button>
                    )}
                >
                    <div className="p-4 w-76 flex flex-col gap-4">
                        {/* Mobile-only Language Switcher */}
                        <div className="flex sm:hidden items-center justify-between gap-2">
                            <Typography variant="xs" weight="semibold">
                                {t.header.language}
                            </Typography>
                            <Tabs
                                value={lang}
                                onValueChange={setLang}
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
                        </div>

                        {/* Canvas Backdrop Preset */}
                        <div className="flex flex-col gap-2">
                            <Typography variant="xs" weight="semibold">
                                {t.header.backdropLabel}
                            </Typography>
                            <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-4 gap-0.5">
                                {backdropOptions.map((opt) => (
                                    <Button
                                        key={opt.id}
                                        size="xs"
                                        variant={
                                            backdrop === opt.id
                                                ? "primary-active"
                                                : "ghost"
                                        }
                                        onClick={() => setBackdrop(opt.id)}
                                        className="h-7 px-1.5"
                                    >
                                        {opt.label}
                                    </Button>
                                ))}
                            </div>

                            {/* Image Wallpapers */}
                            <Typography
                                variant="xxs"
                                weight="medium"
                                className="text-muted-foreground pt-0.5"
                            >
                                {t.header.backdropImages}
                            </Typography>
                            <div className="grid grid-cols-3 gap-2">
                                {BACKDROP_IMAGES.map((img) => {
                                    const label =
                                        img.id === "wave-violet"
                                            ? t.header.backdropWaveViolet
                                            : t.header.backdropWaveAmber;
                                    const isActive = backdrop === img.id;
                                    return (
                                        <button
                                            key={img.id}
                                            type="button"
                                            onClick={() => setBackdrop(img.id)}
                                            title={label}
                                            aria-label={label}
                                            aria-pressed={isActive}
                                            className={`group relative h-12 rounded-2xl overflow-hidden cursor-pointer transition-all ${
                                                isActive
                                                    ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                    : "ring-1 ring-border/50 hover:ring-border"
                                            }`}
                                        >
                                            <img
                                                src={img.src}
                                                alt={label}
                                                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </button>
                                    );
                                })}

                                {/* Custom local image upload */}
                                <label
                                    className={`relative h-12 rounded-2xl overflow-hidden cursor-pointer flex flex-col items-center justify-center gap-0.5 glass-sm transition-all ${
                                        backdrop === "custom" && customBgUrl
                                            ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                            : "ring-1 ring-border/50 hover:ring-border"
                                    }`}
                                >
                                    <input
                                        type="file"
                                        accept="image/*"
                                        aria-label={t.header.backdropUpload}
                                        className="sr-only"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                onSelectCustomBg(file);
                                            }
                                            e.target.value = "";
                                        }}
                                    />
                                    {customBgUrl ? (
                                        <img
                                            src={customBgUrl}
                                            alt={t.header.backdropUpload}
                                            title={t.header.backdropUpload}
                                            className="size-full object-cover"
                                        />
                                    ) : (
                                        <>
                                            <ImagePlus className="size-3.5 text-muted-foreground" />
                                            <span className="text-[10px] font-medium text-muted-foreground">
                                                {t.header.backdropUpload}
                                            </span>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>

                        <div className="h-px bg-border/40" />

                        {uiStyle === "glass" ? (
                            <>
                                <div className="flex items-center justify-between gap-2">
                                    <Typography variant="xs" weight="semibold">
                                        {t.header.glassSettings}
                                    </Typography>
                                    {isGlassCustomized && (
                                        <Button
                                            size="xs"
                                            variant="ghost"
                                            onClick={resetGlassSettings}
                                            leftIcon={<RefreshCw className="size-3" />}
                                        >
                                            {t.header.glassReset}
                                        </Button>
                                    )}
                                </div>

                                {/* Background Color & Opacity */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <Typography variant="xs" weight="medium">
                                            {t.header.glassBgColor}
                                        </Typography>
                                        <Typography
                                            variant="xxs"
                                            className="text-muted-foreground dir-ltr"
                                        >
                                            {glassBgCustom
                                                ? `${glassBgHex.toUpperCase()} · ${glassBgAlpha}%`
                                                : t.header.glassDefault}
                                        </Typography>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <label className="relative size-7 rounded-full overflow-hidden ring-1 ring-border/60 shrink-0 cursor-pointer">
                                            <input
                                                type="color"
                                                aria-label={t.header.glassBgColor}
                                                value={glassBgHex}
                                                onChange={(e) => {
                                                    setGlassBgHex(e.target.value);
                                                    setGlassBgCustom(true);
                                                }}
                                                className="absolute inset-0 size-full opacity-0 cursor-pointer"
                                            />
                                            <span
                                                className="block size-full"
                                                style={{ backgroundColor: glassBgHex }}
                                            />
                                        </label>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {glassBgPresets.map((preset) => {
                                                const isSelected =
                                                    glassBgCustom &&
                                                    glassBgHex.toLowerCase() ===
                                                        preset.hex.toLowerCase();
                                                return (
                                                    <button
                                                        key={preset.id}
                                                        type="button"
                                                        title={preset.label}
                                                        aria-label={preset.label}
                                                        onClick={() => {
                                                            setGlassBgHex(preset.hex);
                                                            if (!glassBgCustom) {
                                                                setGlassBgAlpha(12);
                                                            }
                                                            setGlassBgCustom(true);
                                                        }}
                                                        className={`size-5 rounded-full ring-1 cursor-pointer transition-transform hover:scale-110 ${
                                                            isSelected
                                                                ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                                : "ring-border/60"
                                                        }`}
                                                        style={{
                                                            backgroundColor: preset.hex,
                                                        }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1 pt-1">
                                        <div className="flex items-center justify-between">
                                            <Typography
                                                variant="xxs"
                                                className="text-muted-foreground"
                                            >
                                                {t.header.glassBgOpacity}
                                            </Typography>
                                            <Typography
                                                variant="xxs"
                                                className="text-muted-foreground dir-ltr"
                                            >
                                                {glassBgAlpha}%
                                            </Typography>
                                        </div>
                                        <Slider
                                            aria-label={t.header.glassBgOpacity}
                                            min={0}
                                            max={80}
                                            step={1}
                                            value={glassBgAlpha}
                                            onChange={(val) => {
                                                setGlassBgAlpha(val);
                                                setGlassBgCustom(true);
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Blur */}
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <Typography variant="xs" weight="medium">
                                            {t.header.glassBlur}
                                        </Typography>
                                        <Typography
                                            variant="xxs"
                                            className="text-muted-foreground dir-ltr"
                                        >
                                            {glassBlur}px
                                        </Typography>
                                    </div>
                                    <Slider
                                        aria-label={t.header.glassBlur}
                                        min={0}
                                        max={32}
                                        step={1}
                                        value={glassBlur}
                                        onChange={setGlassBlur}
                                    />
                                </div>

                                {/* Saturation */}
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <Typography variant="xs" weight="medium">
                                            {t.header.glassSaturation}
                                        </Typography>
                                        <Typography
                                            variant="xxs"
                                            className="text-muted-foreground dir-ltr"
                                        >
                                            {glassSaturation}%
                                        </Typography>
                                    </div>
                                    <Slider
                                        aria-label={t.header.glassSaturation}
                                        min={0}
                                        max={300}
                                        step={5}
                                        value={glassSaturation}
                                        onChange={setGlassSaturation}
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center justify-between gap-2">
                                    <Typography variant="xs" weight="semibold">
                                        {t.header.solidSettings}
                                    </Typography>
                                    {isSolidCustomized && (
                                        <Button
                                            size="xs"
                                            variant="ghost"
                                            onClick={resetSolidSettings}
                                            leftIcon={<RefreshCw className="size-3" />}
                                        >
                                            {t.header.glassReset}
                                        </Button>
                                    )}
                                </div>

                                {/* Surface Background Color */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <Typography variant="xs" weight="medium">
                                            {t.header.solidBgColor}
                                        </Typography>
                                        <Typography
                                            variant="xxs"
                                            className="text-muted-foreground dir-ltr"
                                        >
                                            {solidBgCustom
                                                ? solidBgHex.toUpperCase()
                                                : t.header.glassDefault}
                                        </Typography>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <label className="relative size-7 rounded-full overflow-hidden ring-1 ring-border/60 shrink-0 cursor-pointer">
                                            <input
                                                type="color"
                                                aria-label={t.header.solidBgColor}
                                                value={solidBgHex}
                                                onChange={(e) => {
                                                    setSolidBgHex(e.target.value);
                                                    setSolidBgCustom(true);
                                                }}
                                                className="absolute inset-0 size-full opacity-0 cursor-pointer"
                                            />
                                            <span
                                                className="block size-full"
                                                style={{ backgroundColor: solidBgHex }}
                                            />
                                        </label>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {solidBgPresets.map((preset) => {
                                                const isSelected =
                                                    solidBgCustom &&
                                                    solidBgHex.toLowerCase() ===
                                                        preset.hex.toLowerCase();
                                                return (
                                                    <button
                                                        key={preset.id}
                                                        type="button"
                                                        title={preset.label}
                                                        aria-label={preset.label}
                                                        onClick={() => {
                                                            if (preset.id === "neutral") {
                                                                setSolidBgCustom(false);
                                                                setSolidBgHex(preset.hex);
                                                            } else {
                                                                setSolidBgHex(preset.hex);
                                                                setSolidBgCustom(true);
                                                            }
                                                        }}
                                                        className={`size-5 rounded-full ring-1 cursor-pointer transition-transform hover:scale-110 ${
                                                            isSelected
                                                                ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                                : "ring-border/60"
                                                        }`}
                                                        style={{
                                                            backgroundColor: preset.hex,
                                                        }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {/* Elevation / Shadow */}
                                <div className="flex flex-col gap-1.5">
                                    <Typography variant="xs" weight="medium">
                                        {t.header.solidShadow}
                                    </Typography>
                                    <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-3 gap-0.5">
                                        {(
                                            [
                                                { id: "none", label: t.header.presetNone },
                                                {
                                                    id: "default",
                                                    label: t.header.presetDefault,
                                                },
                                                {
                                                    id: "elevated",
                                                    label: t.header.presetElevated,
                                                },
                                            ] as const
                                        ).map((opt) => (
                                            <Button
                                                key={opt.id}
                                                size="xs"
                                                variant={
                                                    solidShadow === opt.id
                                                        ? "primary-active"
                                                        : "ghost"
                                                }
                                                onClick={() => setSolidShadow(opt.id)}
                                                className="h-7 px-2"
                                            >
                                                {opt.label}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                {/* Rim Border */}
                                <div className="flex flex-col gap-1.5">
                                    <Typography variant="xs" weight="medium">
                                        {t.header.solidBorder}
                                    </Typography>
                                    <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-3 gap-0.5">
                                        {(
                                            [
                                                { id: "none", label: t.header.presetNone },
                                                {
                                                    id: "default",
                                                    label: t.header.presetDefault,
                                                },
                                                {
                                                    id: "crisp",
                                                    label: t.header.presetCrisp,
                                                },
                                            ] as const
                                        ).map((opt) => (
                                            <Button
                                                key={opt.id}
                                                size="xs"
                                                variant={
                                                    solidBorder === opt.id
                                                        ? "primary-active"
                                                        : "ghost"
                                                }
                                                onClick={() => setSolidBorder(opt.id)}
                                                className="h-7 px-2"
                                            >
                                                {opt.label}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </Popup>

                {/* Thumbnail showcase mode */}
                {onOpenThumbnail && (
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={onOpenThumbnail}
                        aria-label={t.header.thumbnailMode}
                        title={t.header.thumbnailMode}
                        className="px-2 sm:px-2.5 gap-1.5"
                        leftIcon={<Camera className="size-3.5" />}
                    >
                        <Typography
                            variant="xs"
                            weight="medium"
                            className="hidden lg:inline"
                        >
                            {t.header.thumbnailMode}
                        </Typography>
                    </Button>
                )}

                {/* Light / Dark mode toggle */}
                <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => setDark((d) => !d)}
                    aria-label={dark ? t.header.switchToLight : t.header.switchToDark}
                    title={dark ? t.header.switchToLight : t.header.switchToDark}
                >
                    {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                </Button>
            </nav>
        </header>
    );
}

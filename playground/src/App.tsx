import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
    Activity,
    CheckCircle2,
    ChevronRight,
    Compass,
    Layers,
    MousePointerClick,
    Package,
    Search,
    Sliders,
    Table2,
    TextCursorInput,
    Type,
    UserRound,
    X,
} from "lucide-react";
import {
    Badge,
    Button,
    Result,
    TextInput,
    Toaster,
    Typography,
    UIProvider,
    accentOptions,
    type Accent,
    type UIStyle,
} from "../../src";
import { PackageHero } from "./components/PackageHero";
import { PlaygroundBackdrop } from "./components/PlaygroundBackdrop";
import { PlaygroundFooter } from "./components/PlaygroundFooter";
import { PlaygroundHeader } from "./components/PlaygroundHeader";
import { ThumbnailShowcase } from "./components/ThumbnailShowcase";
import { translations, type Lang } from "./i18n";
import { type BackdropPreset, type Category } from "./packageInfo";
import { ActionsSection } from "./sections/ActionsSection";
import { AvatarsSection } from "./sections/AvatarsSection";
import { ControlsSection } from "./sections/ControlsSection";
import { DisclosureTabsSection } from "./sections/DisclosureTabsSection";
import { FeedbackSection } from "./sections/FeedbackSection";
import { InputsSection } from "./sections/InputsSection";
import { NavigationSection } from "./sections/NavigationSection";
import { OverlaysSection } from "./sections/OverlaysSection";
import { ResultSection } from "./sections/ResultSection";
import { TableSection } from "./sections/TableSection";
import { TypographySection } from "./sections/TypographySection";

const DEFAULT_GLASS_BLUR = 12;
const DEFAULT_GLASS_SATURATION = 150;

function hslToHex(hsl: string): string {
    const match = hsl.match(/hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)/i);
    if (!match) return "#000000";
    const h = Number(match[1]) / 360;
    const s = Number(match[2]) / 100;
    const l = Number(match[3]) / 100;
    const hue2rgb = (p: number, q: number, t: number) => {
        const nt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
        if (nt < 1 / 6) return p + (q - p) * 6 * nt;
        if (nt < 1 / 2) return q;
        if (nt < 2 / 3) return p + (q - p) * (2 / 3 - nt) * 6;
        return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const toHex = (x: number) =>
        Math.round(x * 255)
            .toString(16)
            .padStart(2, "0");
    return `#${toHex(hue2rgb(p, q, h + 1 / 3))}${toHex(hue2rgb(p, q, h))}${toHex(hue2rgb(p, q, h - 1 / 3))}`;
}

function hexToRgba(hex: string, alphaPercent: number): string {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16) || 0;
    const g = parseInt(clean.slice(2, 4), 16) || 0;
    const b = parseInt(clean.slice(4, 6), 16) || 0;
    const alpha = Math.max(0, Math.min(1, alphaPercent / 100));
    return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(2))})`;
}

interface SectionMeta {
    id: Exclude<Category, "all">;
    icon: ReactNode;
    keywords: string[];
    count: number;
}

const SECTION_META: SectionMeta[] = [
    {
        id: "typography",
        icon: <Type className="size-3.5" />,
        keywords: ["typography", "text", "heading", "font", "scale", "weight"],
        count: 1,
    },
    {
        id: "actions",
        icon: <MousePointerClick className="size-3.5" />,
        keywords: ["button", "badge", "clicktocopy", "copy", "clipboard", "icon", "link"],
        count: 3,
    },
    {
        id: "avatars",
        icon: <UserRound className="size-3.5" />,
        keywords: ["avatar", "avatargroup", "user", "initials", "profile"],
        count: 2,
    },
    {
        id: "inputs",
        icon: <TextCursorInput className="size-3.5" />,
        keywords: [
            "textinput",
            "passwordinput",
            "textarea",
            "formfield",
            "labelinput",
            "combobox",
            "dropdown",
            "select",
            "popup",
            "popover",
            "fileupload",
            "upload",
        ],
        count: 8,
    },
    {
        id: "controls",
        icon: <Sliders className="size-3.5" />,
        keywords: ["toggle", "switch", "checkbox", "slider", "colorpicker", "accent"],
        count: 4,
    },
    {
        id: "disclosure",
        icon: <Layers className="size-3.5" />,
        keywords: ["tabs", "tabspanel", "accordion", "collapsible", "disclosure"],
        count: 3,
    },
    {
        id: "feedback",
        icon: <Activity className="size-3.5" />,
        keywords: ["progressbar", "circularprogressbar", "progress", "skeleton", "loading"],
        count: 3,
    },
    {
        id: "result",
        icon: <CheckCircle2 className="size-3.5" />,
        keywords: ["result", "empty", "status", "error", "success", "warning"],
        count: 1,
    },
    {
        id: "overlays",
        icon: <Package className="size-3.5" />,
        keywords: ["modal", "dialog", "confirmdialog", "tooltip", "itemtooltip", "toast", "toaster"],
        count: 5,
    },
    {
        id: "navigation",
        icon: <Compass className="size-3.5" />,
        keywords: ["breadcrumbs", "pagination", "pager", "trail"],
        count: 2,
    },
    {
        id: "table",
        icon: <Table2 className="size-3.5" />,
        keywords: ["table", "datatable", "toolbar", "sorting", "filter", "grid"],
        count: 2,
    },
];

function isThumbnailRoute(): boolean {
    if (typeof window === "undefined") return false;
    return (
        window.location.pathname === "/thumbnail" ||
        new URLSearchParams(window.location.search).get("view") === "thumbnail"
    );
}

export default function App() {
    // Playground preview state (not part of @aure/ui)
    const [isThumbnail, setIsThumbnail] = useState<boolean>(isThumbnailRoute);
    const [lang, setLang] = useState<Lang>("en");
    const [dark, setDark] = useState(false);
    const [uiStyle, setUiStyle] = useState<UIStyle>("glass");
    const [accent, setAccent] = useState<Accent>("default");
    const [backdrop, setBackdrop] = useState<BackdropPreset>("ambient");
    const [customBgUrl, setCustomBgUrl] = useState<string | null>(null);
    const [glassBlur, setGlassBlur] = useState<number>(DEFAULT_GLASS_BLUR);
    const [glassSaturation, setGlassSaturation] = useState<number>(
        DEFAULT_GLASS_SATURATION
    );
    const [glassBgCustom, setGlassBgCustom] = useState<boolean>(false);
    const [glassBgHex, setGlassBgHex] = useState<string>("#ffffff");
    const [glassBgAlpha, setGlassBgAlpha] = useState<number>(8);
    const [solidBgCustom, setSolidBgCustom] = useState<boolean>(false);
    const [solidBgHex, setSolidBgHex] = useState<string>("#c4c4c4");
    const [solidShadow, setSolidShadow] = useState<"none" | "default" | "elevated">(
        "default"
    );
    const [solidBorder, setSolidBorder] = useState<"none" | "default" | "crisp">(
        "default"
    );
    const [category, setCategory] = useState<Category>("all");
    const [searchQuery, setSearchQuery] = useState("");

    const t = translations[lang];

    useEffect(() => {
        const onPopState = () => {
            setIsThumbnail(isThumbnailRoute());
        };
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, []);

    const navigateThumbnail = (open: boolean) => {
        setIsThumbnail(open);
        if (typeof window !== "undefined") {
            const targetPath = open ? "/thumbnail" : "/";
            if (window.location.pathname !== targetPath) {
                window.history.pushState({}, "", targetPath);
            }
        }
    };

    const effectiveDark = dark;

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    }, [lang]);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", effectiveDark);
    }, [effectiveDark]);

    useEffect(() => {
        document.documentElement.setAttribute("data-style", uiStyle);
    }, [uiStyle]);

    useEffect(() => {
        document.documentElement.setAttribute("data-accent", accent);
    }, [accent]);

    useEffect(() => {
        const rootStyle = document.documentElement.style;
        if (uiStyle !== "glass") {
            rootStyle.removeProperty("--glass-blur");
            rootStyle.removeProperty("--glass-blur-sm");
            rootStyle.removeProperty("--glass-saturation");
            if (!solidBgCustom) {
                rootStyle.removeProperty("--glass-background");
                rootStyle.removeProperty("--glass-background-sm");
                rootStyle.removeProperty("--card");
                rootStyle.removeProperty("--popover");
            } else {
                const smMix = dark
                    ? `color-mix(in srgb, ${solidBgHex} 92%, white)`
                    : `color-mix(in srgb, ${solidBgHex} 92%, black)`;
                const popMix = dark
                    ? `color-mix(in srgb, ${solidBgHex} 95%, white)`
                    : `color-mix(in srgb, ${solidBgHex} 94%, white)`;
                rootStyle.setProperty("--glass-background", solidBgHex);
                rootStyle.setProperty("--glass-background-sm", smMix);
                rootStyle.setProperty("--card", solidBgHex);
                rootStyle.setProperty("--popover", popMix);
            }

            if (solidShadow === "none") {
                rootStyle.setProperty("--glass-shadow", "none");
                rootStyle.setProperty("--glass-shadow-sm", "none");
            } else if (solidShadow === "elevated") {
                rootStyle.setProperty(
                    "--glass-shadow",
                    dark
                        ? "0 16px 36px -6px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.06)"
                        : "0 14px 32px -6px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.08)"
                );
                rootStyle.setProperty(
                    "--glass-shadow-sm",
                    dark
                        ? "0 8px 18px -4px rgba(0, 0, 0, 0.4)"
                        : "0 6px 14px -3px rgba(15, 23, 42, 0.14)"
                );
            } else {
                rootStyle.removeProperty("--glass-shadow");
                rootStyle.removeProperty("--glass-shadow-sm");
            }

            if (solidBorder === "none") {
                rootStyle.setProperty("--glass-border", "transparent");
                rootStyle.setProperty("--glass-corner-tr", "transparent");
                rootStyle.setProperty("--glass-corner-bl", "transparent");
            } else if (solidBorder === "crisp") {
                rootStyle.setProperty(
                    "--glass-border",
                    dark ? "rgba(255, 255, 255, 0.24)" : "rgba(255, 255, 255, 0.72)"
                );
                rootStyle.setProperty(
                    "--glass-corner-tr",
                    dark ? "rgba(255, 255, 255, 0.65)" : "rgba(255, 255, 255, 1)"
                );
                rootStyle.setProperty(
                    "--glass-corner-bl",
                    dark ? "rgba(255, 255, 255, 0.45)" : "rgba(255, 255, 255, 0.95)"
                );
            } else {
                rootStyle.removeProperty("--glass-border");
                rootStyle.removeProperty("--glass-corner-tr");
                rootStyle.removeProperty("--glass-corner-bl");
            }
            return;
        }

        rootStyle.removeProperty("--card");
        rootStyle.removeProperty("--popover");
        rootStyle.removeProperty("--glass-shadow");
        rootStyle.removeProperty("--glass-shadow-sm");
        rootStyle.removeProperty("--glass-border");
        rootStyle.removeProperty("--glass-corner-tr");
        rootStyle.removeProperty("--glass-corner-bl");

        if (glassBlur === DEFAULT_GLASS_BLUR) {
            rootStyle.removeProperty("--glass-blur");
            rootStyle.removeProperty("--glass-blur-sm");
        } else {
            rootStyle.setProperty("--glass-blur", `${glassBlur}px`);
            rootStyle.setProperty(
                "--glass-blur-sm",
                `${Math.round(glassBlur * (8 / 12))}px`
            );
        }

        if (glassSaturation === DEFAULT_GLASS_SATURATION) {
            rootStyle.removeProperty("--glass-saturation");
        } else {
            rootStyle.setProperty("--glass-saturation", `${glassSaturation}%`);
        }

        if (!glassBgCustom) {
            rootStyle.removeProperty("--glass-background");
            rootStyle.removeProperty("--glass-background-sm");
        } else {
            const bg = hexToRgba(glassBgHex, glassBgAlpha);
            const bgSm = hexToRgba(glassBgHex, Math.min(100, glassBgAlpha + 2));
            rootStyle.setProperty("--glass-background", bg);
            rootStyle.setProperty("--glass-background-sm", bgSm);
        }
    }, [
        uiStyle,
        dark,
        glassBlur,
        glassSaturation,
        glassBgCustom,
        glassBgHex,
        glassBgAlpha,
        solidBgCustom,
        solidBgHex,
        solidShadow,
        solidBorder,
    ]);

    const isGlassCustomized =
        glassBgCustom ||
        glassBlur !== DEFAULT_GLASS_BLUR ||
        glassSaturation !== DEFAULT_GLASS_SATURATION;

    const isSolidCustomized =
        solidBgCustom ||
        solidShadow !== "default" ||
        solidBorder !== "default";

    const resetGlassSettings = () => {
        setGlassBgCustom(false);
        setGlassBgHex("#ffffff");
        setGlassBgAlpha(8);
        setGlassBlur(DEFAULT_GLASS_BLUR);
        setGlassSaturation(DEFAULT_GLASS_SATURATION);
    };

    const resetSolidSettings = () => {
        setSolidBgCustom(false);
        setSolidBgHex(dark ? "#1d1d1d" : "#c4c4c4");
        setSolidShadow("default");
        setSolidBorder("default");
    };

    useEffect(() => {
        return () => {
            if (customBgUrl) {
                URL.revokeObjectURL(customBgUrl);
            }
        };
    }, [customBgUrl]);

    const handleSelectCustomBg = (file: File) => {
        const nextUrl = URL.createObjectURL(file);
        setCustomBgUrl(nextUrl);
        setBackdrop("custom");
    };

    const themeKey = effectiveDark ? "dark" : "light";

    const glassBgPresets = [
        { id: "neutral-dark", label: "Black", hex: "#000000" },
        { id: "neutral-light", label: "White", hex: "#ffffff" },
        ...accentOptions.map((opt) => ({
            id: opt.id,
            label: opt.label,
            hex: hslToHex(opt.glass[themeKey]),
        })),
    ];

    const solidBgPresets = [
        {
            id: "neutral",
            label: t.header.glassDefault,
            hex: dark ? "#1d1d1d" : "#c4c4c4",
        },
        ...accentOptions.map((opt) => {
            const accentHex = hslToHex(opt.solid[themeKey]);
            const base = dark ? 29 : 196;
            const r = Math.round(
                base * 0.84 + parseInt(accentHex.slice(1, 3), 16) * 0.16
            );
            const g = Math.round(
                base * 0.84 + parseInt(accentHex.slice(3, 5), 16) * 0.16
            );
            const b = Math.round(
                base * 0.84 + parseInt(accentHex.slice(5, 7), 16) * 0.16
            );
            const toHex = (n: number) => n.toString(16).padStart(2, "0");
            return {
                id: opt.id,
                label: opt.label,
                hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`,
            };
        }),
    ];

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const visibleSections = useMemo(() => {
        return SECTION_META.filter((sec) => {
            const matchesCategory = category === "all" || category === sec.id;
            if (!matchesCategory) return false;
            if (!normalizedQuery) return true;
            const label = t.categories[sec.id].toLowerCase();
            return (
                label.includes(normalizedQuery) ||
                sec.id.includes(normalizedQuery) ||
                sec.keywords.some((kw) => kw.includes(normalizedQuery))
            );
        });
    }, [category, normalizedQuery, t.categories]);

    const visibleIds = new Set(visibleSections.map((s) => s.id));
    const showSection = (id: Exclude<Category, "all">) => visibleIds.has(id);

    const totalComponents = SECTION_META.reduce((acc, s) => acc + s.count, 0);

    return (
        <UIProvider>
            {isThumbnail ? (
                <>
                    <Toaster />
                    <ThumbnailShowcase
                        t={t}
                        lang={lang}
                        setLang={setLang}
                        themeMode={dark ? "dark" : "light"}
                        setThemeMode={(mode) => setDark(mode === "dark")}
                        uiStyle={uiStyle}
                        setUiStyle={setUiStyle}
                        accent={accent}
                        setAccent={setAccent}
                        onBackToPlayground={() => navigateThumbnail(false)}
                    />
                </>
            ) : (
            <div
                id="top"
                className="relative z-0 min-h-screen text-foreground transition-colors duration-200"
            >
                <PlaygroundBackdrop
                    preset={backdrop}
                    dark={dark}
                    customImageUrl={customBgUrl}
                />
                <Toaster />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-12 flex flex-col gap-6">
                    <PlaygroundHeader
                        t={t}
                        lang={lang}
                        setLang={setLang}
                        dark={dark}
                        setDark={setDark}
                        uiStyle={uiStyle}
                        setUiStyle={setUiStyle}
                        accent={accent}
                        setAccent={setAccent}
                        backdrop={backdrop}
                        setBackdrop={setBackdrop}
                        customBgUrl={customBgUrl}
                        onSelectCustomBg={handleSelectCustomBg}
                        glassBlur={glassBlur}
                        setGlassBlur={setGlassBlur}
                        glassSaturation={glassSaturation}
                        setGlassSaturation={setGlassSaturation}
                        glassBgCustom={glassBgCustom}
                        setGlassBgCustom={setGlassBgCustom}
                        glassBgHex={glassBgHex}
                        setGlassBgHex={setGlassBgHex}
                        glassBgAlpha={glassBgAlpha}
                        setGlassBgAlpha={setGlassBgAlpha}
                        isGlassCustomized={isGlassCustomized}
                        resetGlassSettings={resetGlassSettings}
                        solidBgCustom={solidBgCustom}
                        setSolidBgCustom={setSolidBgCustom}
                        solidBgHex={solidBgHex}
                        setSolidBgHex={setSolidBgHex}
                        solidShadow={solidShadow}
                        setSolidShadow={setSolidShadow}
                        solidBorder={solidBorder}
                        setSolidBorder={setSolidBorder}
                        isSolidCustomized={isSolidCustomized}
                        resetSolidSettings={resetSolidSettings}
                        glassBgPresets={glassBgPresets}
                        solidBgPresets={solidBgPresets}
                        onOpenThumbnail={() => navigateThumbnail(true)}
                    />

                    {/* Package Info & Quick Start Hero (shown in Overview when not searching) */}
                    {category === "all" && !normalizedQuery && (
                        <PackageHero t={t} />
                    )}

                    {/* Mobile / Tablet Search + Category Strip */}
                    <div className="flex flex-col gap-2.5 lg:hidden">
                        <TextInput
                            size="sm"
                            leftIcon={<Search className="size-3.5" />}
                            rightAction={
                                searchQuery ? (
                                    <Button
                                        size="icon-xs"
                                        variant="ghost"
                                        aria-label={t.nav.clearSearch}
                                        onClick={() => setSearchQuery("")}
                                    >
                                        <X className="size-3.5" />
                                    </Button>
                                ) : undefined
                            }
                            placeholder={t.nav.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-0.5 pe-6 [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] rtl:[mask-image:linear-gradient(to_left,black_calc(100%-24px),transparent)]">
                            <Button
                                size="xs"
                                variant={category === "all" ? "primary-active" : "ghost"}
                                onClick={() => setCategory("all")}
                                className="px-3 h-7 shrink-0"
                            >
                                {t.categories.all}
                            </Button>
                            {SECTION_META.map((sec) => (
                                <Button
                                    key={sec.id}
                                    size="xs"
                                    variant={
                                        category === sec.id
                                            ? "primary-active"
                                            : "ghost"
                                    }
                                    onClick={() => setCategory(sec.id)}
                                    leftIcon={sec.icon}
                                    className="px-3 h-7 shrink-0"
                                >
                                    {t.categories[sec.id]}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Main Layout: Sticky Sidebar (Desktop) + Single-Column Component Showcase */}
                    <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-6 items-start">
                        {/* Desktop Sticky Sidebar */}
                        <aside className="hidden lg:flex flex-col gap-4 sticky top-20">
                            <div className="relative rounded-3xl p-3.5 flex flex-col gap-3">
                                <div
                                    aria-hidden="true"
                                    className="glass absolute inset-0 rounded-3xl pointer-events-none"
                                />
                                <div className="relative flex flex-col gap-3">
                                    <TextInput
                                        size="sm"
                                        leftIcon={<Search className="size-3.5" />}
                                        rightAction={
                                            searchQuery ? (
                                                <Button
                                                    size="icon-xs"
                                                    variant="ghost"
                                                    aria-label={t.nav.clearSearch}
                                                    onClick={() => setSearchQuery("")}
                                                >
                                                    <X className="size-3.5" />
                                                </Button>
                                            ) : undefined
                                        }
                                        placeholder={t.nav.searchPlaceholder}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />

                                    <div className="flex items-center justify-between px-1.5">
                                        <Typography
                                            variant="xxs"
                                            weight="semibold"
                                            className="uppercase tracking-wider text-muted-foreground"
                                        >
                                            {t.nav.componentsHeading}
                                        </Typography>
                                        <Badge size="xs" variant="ghost" className="dir-ltr">
                                            {totalComponents}
                                        </Badge>
                                    </div>

                                    <nav
                                        aria-label={t.nav.componentsHeading}
                                        className="flex flex-col gap-1"
                                    >
                                        <Button
                                            size="sm"
                                            variant={
                                                category === "all"
                                                    ? "primary-active"
                                                    : "ghost"
                                            }
                                            onClick={() => setCategory("all")}
                                            className="w-full justify-between px-3"
                                            rightIcon={
                                                <Badge
                                                    size="xs"
                                                    variant="ghost"
                                                    className="dir-ltr"
                                                >
                                                    {SECTION_META.length}
                                                </Badge>
                                            }
                                        >
                                            <span className="truncate flex-1 text-start">
                                                {t.categories.all}
                                            </span>
                                        </Button>

                                        {SECTION_META.map((sec) => {
                                            const active = category === sec.id;
                                            return (
                                                <Button
                                                    key={sec.id}
                                                    size="sm"
                                                    variant={
                                                        active
                                                            ? "primary-active"
                                                            : "ghost"
                                                    }
                                                    onClick={() => setCategory(sec.id)}
                                                    leftIcon={sec.icon}
                                                    rightIcon={
                                                        active ? (
                                                            <ChevronRight className="size-3.5 rtl:rotate-180" />
                                                        ) : (
                                                            <Typography
                                                                variant="xxs"
                                                                className="text-muted-foreground tabular-nums dir-ltr"
                                                            >
                                                                {sec.count}
                                                            </Typography>
                                                        )
                                                    }
                                                    className="w-full justify-between px-3"
                                                >
                                                    <span className="truncate flex-1 text-start">
                                                        {t.categories[sec.id]}
                                                    </span>
                                                </Button>
                                            );
                                        })}
                                    </nav>
                                </div>
                            </div>
                        </aside>

                        {/* Showcase Content */}
                        <main className="flex flex-col gap-5 min-w-0">
                            {visibleSections.length === 0 ? (
                                <Result
                                    icon={<Search />}
                                    title={t.nav.noResultsTitle}
                                    description={t.nav.noResultsDesc}
                                >
                                    <Button
                                        size="sm"
                                        variant="primary-active"
                                        onClick={() => {
                                            setCategory("all");
                                            setSearchQuery("");
                                        }}
                                    >
                                        {t.nav.resetFilters}
                                    </Button>
                                </Result>
                            ) : (
                                <>
                                    {showSection("typography") && (
                                        <TypographySection t={t} />
                                    )}
                                    {showSection("actions") && (
                                        <ActionsSection t={t} />
                                    )}
                                    {showSection("avatars") && (
                                        <AvatarsSection t={t} />
                                    )}
                                    {showSection("inputs") && (
                                        <InputsSection t={t} />
                                    )}
                                    {showSection("controls") && (
                                        <ControlsSection
                                            t={t}
                                            accent={accent}
                                            setAccent={setAccent}
                                            uiStyle={uiStyle}
                                            dark={dark}
                                        />
                                    )}
                                    {showSection("disclosure") && (
                                        <DisclosureTabsSection t={t} />
                                    )}
                                    {showSection("feedback") && (
                                        <FeedbackSection t={t} />
                                    )}
                                    {showSection("result") && (
                                        <ResultSection t={t} />
                                    )}
                                    {showSection("overlays") && (
                                        <OverlaysSection t={t} />
                                    )}
                                    {showSection("navigation") && (
                                        <NavigationSection t={t} />
                                    )}
                                    {showSection("table") && (
                                        <TableSection t={t} />
                                    )}
                                </>
                            )}
                        </main>
                    </div>

                    <PlaygroundFooter t={t} />
                </div>
            </div>
            )}
        </UIProvider>
    );
}

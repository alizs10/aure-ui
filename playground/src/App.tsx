import { useEffect, useState, type ReactNode } from "react";
import {
    Sparkles,
    Moon,
    Sun,
    Trash2,
    Check,
    Bell,
    Info,
    SlidersHorizontal,
    ExternalLink,
    Palette,
    Droplets,
    Layers,
    Square,
    Plus,
    ArrowRight,
    Download,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Inbox,
    RefreshCw,
    ThumbsUp,
    ThumbsDown,
    Home,
    Folder,
    Archive,
} from "lucide-react";
import {
    UIProvider,
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionPanel,
    Avatar,
    AvatarGroup,
    Badge,
    Breadcrumbs,
    BreadcrumbsList,
    BreadcrumbsItem,
    BreadcrumbsLink,
    BreadcrumbsPage,
    BreadcrumbsSeparator,
    Button,
    Checkbox,
    CircularProgressBar,
    ClickToCopy,
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
    ColorPicker,
    ConfirmDialog,
    DataTable,
    Dropdown,
    FileUpload,
    FormField,
    ItemTooltip,
    LabelInput,
    Modal,
    ModalHeader,
    Pagination,
    PasswordInput,
    Popup,
    ProgressBar,
    Result,
    Skeleton,
    Slider,
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    Tabs,
    TabsList,
    TabsTab,
    TextArea,
    TextInput,
    Toaster,
    Toggle,
    Typography,
    accentOptions,
    styleOptions,
    toast,
    type Accent,
    type UIStyle,
    type ColorOption,
    type DataTableColumn,
} from "../../src";
import { translations, type Lang } from "./i18n";

type Category =
    | "all"
    | "typography"
    | "actions"
    | "avatars"
    | "inputs"
    | "controls"
    | "feedback"
    | "result"
    | "overlays"
    | "navigation"
    | "table";

const CATEGORY_IDS: Category[] = [
    "all",
    "typography",
    "actions",
    "avatars",
    "inputs",
    "controls",
    "feedback",
    "result",
    "overlays",
    "navigation",
    "table",
];

interface DemoMember {
    id: string;
    name: string;
    role: string;
    status: "Active" | "Pending" | "Idle";
    isLead: boolean;
    commits: number;
    joinedAt: string;
    avatar?: string;
}

const DEMO_MEMBERS: DemoMember[] = [
    { id: "1", name: "Ada Lovelace", role: "Principal Architect", status: "Active", isLead: true, commits: 412, joinedAt: "2023-01-12" },
    { id: "2", name: "Grace Hopper", role: "Compiler Lead", status: "Active", isLead: true, commits: 389, joinedAt: "2023-03-04" },
    { id: "3", name: "Alan Turing", role: "Systems Researcher", status: "Pending", isLead: false, commits: 275, joinedAt: "2023-06-19" },
    { id: "4", name: "Margaret Hamilton", role: "Flight Software", status: "Active", isLead: true, commits: 518, joinedAt: "2022-11-28" },
    { id: "5", name: "Linus Torvalds", role: "Kernel Maintainer", status: "Active", isLead: true, commits: 640, joinedAt: "2022-09-01" },
    { id: "6", name: "Ken Thompson", role: "Unix Engineer", status: "Idle", isLead: false, commits: 194, joinedAt: "2024-02-10" },
    { id: "7", name: "Barbara Liskov", role: "Distributed Systems", status: "Active", isLead: false, commits: 302, joinedAt: "2023-08-22" },
    { id: "8", name: "Donald Knuth", role: "Algorithms Lead", status: "Pending", isLead: true, commits: 221, joinedAt: "2024-01-15" },
];

function Section({
    title,
    description,
    className = "",
    children,
}: {
    title: string;
    description?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <section
            className={`relative rounded-3xl p-5 md:p-6 flex flex-col gap-5 min-w-0 ${className}`}
        >
            <div
                aria-hidden="true"
                className="glass absolute inset-0 rounded-3xl pointer-events-none"
            />
            <div className="relative flex flex-col gap-1 border-b border-border/40 pb-3">
                <Typography as="h2" variant="md" weight="semibold">
                    {title}
                </Typography>
                {description && (
                    <Typography variant="xs" className="text-muted-foreground">
                        {description}
                    </Typography>
                )}
            </div>
            <div className="relative flex flex-col gap-5">{children}</div>
        </section>
    );
}

function SubGroup({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-2.5">
            <Typography
                variant="xxs"
                weight="semibold"
                className="uppercase tracking-wider text-muted-foreground"
            >
                {label}
            </Typography>
            {children}
        </div>
    );
}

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

export default function App() {
    // Playground preview state (not part of @aure/ui)
    const [lang, setLang] = useState<Lang>("en");
    const [dark, setDark] = useState(false);
    const [uiStyle, setUiStyle] = useState<UIStyle>("glass");
    const [accent, setAccent] = useState<Accent>("default");
    const [glassBlur, setGlassBlur] = useState<number>(DEFAULT_GLASS_BLUR);
    const [glassSaturation, setGlassSaturation] = useState<number>(DEFAULT_GLASS_SATURATION);
    const [glassBgCustom, setGlassBgCustom] = useState<boolean>(false);
    const [glassBgHex, setGlassBgHex] = useState<string>("#ffffff");
    const [glassBgAlpha, setGlassBgAlpha] = useState<number>(8);
    const [solidBgCustom, setSolidBgCustom] = useState<boolean>(false);
    const [solidBgHex, setSolidBgHex] = useState<string>("#c4c4c4");
    const [solidShadow, setSolidShadow] = useState<"none" | "default" | "elevated">("default");
    const [solidBorder, setSolidBorder] = useState<"none" | "default" | "crisp">("default");
    const [category, setCategory] = useState<Category>("all");

    const t = translations[lang];

    // Interactive component states
    const [loadingBtn, setLoadingBtn] = useState(false);
    const [vote, setVote] = useState<"like" | "dislike" | null>(null);
    const [checkedSm, setCheckedSm] = useState(false);
    const [checkedMd, setCheckedMd] = useState(true);
    const [checkedLg, setCheckedLg] = useState(true);
    const [toggled, setToggled] = useState(true);
    const [textVal, setTextVal] = useState("");
    const [passwordVal, setPasswordVal] = useState("aure-secret");
    const [areaVal, setAreaVal] = useState("");
    const [singleFiles, setSingleFiles] = useState<File[]>([]);
    const [multiFiles, setMultiFiles] = useState<File[]>([]);
    const [hasCurrentPreview, setHasCurrentPreview] = useState(true);
    const [labelVal, setLabelVal] = useState("Design");
    const [dropdownVal, setDropdownVal] = useState("react");
    const [sliderVal, setSliderVal] = useState(60);
    const [progressVal, setProgressVal] = useState(68);
    const [segFocus, setSegFocus] = useState(35);
    const [segReview, setSegReview] = useState(25);
    const [segBreak, setSegBreak] = useState(15);
    const [segGap, setSegGap] = useState(8);
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [confirmTextInput, setConfirmTextInput] = useState("");
    const [demoPage, setDemoPage] = useState(3);
    const [tableLoading, setTableLoading] = useState(false);
    const [tableEmpty, setTableEmpty] = useState(false);
    const [tableDetached, setTableDetached] = useState(false);

    const memberColumns: DataTableColumn<DemoMember>[] = [
        {
            id: "name",
            header: "Member",
            accessorKey: "name",
            sortable: true,
            cell: (row) => (
                <div className="flex items-center gap-2.5">
                    <Avatar size="xs" alt={row.name} />
                    <span className="font-medium">{row.name}</span>
                </div>
            ),
        },
        {
            id: "role",
            header: "Role",
            accessorKey: "role",
            sortable: true,
            cell: (row) => (
                <span className="text-muted-foreground">{row.role}</span>
            ),
        },
        {
            id: "status",
            header: "Status",
            accessorKey: "status",
            sortable: true,
            cell: (row) => (
                <Badge
                    size="xs"
                    withDot
                    variant={
                        row.status === "Active"
                            ? "success"
                            : row.status === "Pending"
                              ? "warning"
                              : "secondary"
                    }
                >
                    {row.status}
                </Badge>
            ),
        },
        {
            id: "commits",
            header: "Commits",
            accessorKey: "commits",
            sortable: true,
            align: "end",
            numeric: true,
        },
    ];

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    }, [lang]);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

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

    const activeAccent =
        accentOptions.find((a) => a.id === accent) ?? accentOptions[0];
    const themeKey = dark ? "dark" : "light";

    const colorOptions: ColorOption<Accent>[] = accentOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        style: { backgroundColor: opt[uiStyle][themeKey] },
        foreground: opt[uiStyle].foreground[themeKey],
    }));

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
            // Subtle 16% tint blended into the neutral solid surface for readable contrast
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

    const show = (id: Category) => category === "all" || category === id;

    return (
        <UIProvider>
            <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
                <Toaster />

                <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 flex flex-col gap-6">
                    {/* Clean single-row sticky header */}
                    <header className="sticky top-3 z-40 rounded-3xl glass px-3.5 py-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <img
                                src="/favicon.svg"
                                alt="@aure/ui"
                                className="size-8 rounded-2xl shrink-0 shadow-xs"
                            />
                            <div className="flex items-center gap-2 min-w-0">
                                <Typography
                                    as="h1"
                                    variant="md"
                                    weight="semibold"
                                    className="truncate leading-none"
                                >
                                    @aure/ui
                                </Typography>
                                <Badge
                                    size="xs"
                                    variant="ghost"
                                    className="hidden sm:inline-flex"
                                >
                                    v0.1.0
                                </Badge>
                            </div>
                        </div>

                        <nav
                            aria-label={t.header.previewControls}
                            className="flex items-center gap-1.5 shrink-0"
                        >
                            {/* Language switcher (EN / فا) */}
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
                                            className="px-2.5 gap-1.5"
                                        >
                                            <span className="hidden sm:inline">
                                                {t.styles[opt.id]}
                                            </span>
                                        </TabsTab>
                                    ))}
                                </TabsList>
                            </Tabs>

                            {/* Accent picker inside a clean popover */}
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
                                                style={{
                                                    backgroundColor:
                                                        activeAccent[uiStyle][themeKey],
                                                }}
                                            />
                                        }
                                        rightIcon={
                                            <Palette className="size-3.5 text-muted-foreground sm:hidden" />
                                        }
                                    >
                                        <Typography
                                            variant="xs"
                                            weight="medium"
                                            className="hidden sm:inline"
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

                            {/* Dynamic Glass settings popover (Glass mode only) */}
                            {uiStyle === "glass" && (
                                <Popup
                                    align="end"
                                    trigger={(props) => (
                                        <Button
                                            {...props}
                                            size="sm"
                                            variant={
                                                isGlassCustomized
                                                    ? "primary-active"
                                                    : "ghost"
                                            }
                                            className="px-2.5 gap-1.5"
                                            aria-label={t.header.glassSettings}
                                            title={t.header.glassSettings}
                                            leftIcon={
                                                <Droplets className="size-3.5" />
                                            }
                                        >
                                            <Typography
                                                variant="xs"
                                                weight="medium"
                                                className="hidden sm:inline"
                                            >
                                                {t.header.glassLabel}
                                            </Typography>
                                        </Button>
                                    )}
                                >
                                    <div className="p-4 w-72 flex flex-col gap-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <Typography
                                                variant="xs"
                                                weight="semibold"
                                            >
                                                {t.header.glassSettings}
                                            </Typography>
                                            {isGlassCustomized && (
                                                <Button
                                                    size="xs"
                                                    variant="ghost"
                                                    onClick={resetGlassSettings}
                                                    leftIcon={
                                                        <RefreshCw className="size-3" />
                                                    }
                                                >
                                                    {t.header.glassReset}
                                                </Button>
                                            )}
                                        </div>

                                        {/* Background Color & Opacity */}
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center justify-between gap-2">
                                                <Typography
                                                    variant="xs"
                                                    weight="medium"
                                                >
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
                                                        aria-label={
                                                            t.header.glassBgColor
                                                        }
                                                        value={glassBgHex}
                                                        onChange={(e) => {
                                                            setGlassBgHex(
                                                                e.target.value
                                                            );
                                                            setGlassBgCustom(true);
                                                        }}
                                                        className="absolute inset-0 size-full opacity-0 cursor-pointer"
                                                    />
                                                    <span
                                                        className="block size-full"
                                                        style={{
                                                            backgroundColor:
                                                                glassBgHex,
                                                        }}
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
                                                                    setGlassBgHex(
                                                                        preset.hex
                                                                    );
                                                                    if (
                                                                        !glassBgCustom
                                                                    ) {
                                                                        setGlassBgAlpha(
                                                                            12
                                                                        );
                                                                    }
                                                                    setGlassBgCustom(
                                                                        true
                                                                    );
                                                                }}
                                                                className={`size-5 rounded-full ring-1 cursor-pointer transition-transform hover:scale-110 ${
                                                                    isSelected
                                                                        ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                                        : "ring-border/60"
                                                                }`}
                                                                style={{
                                                                    backgroundColor:
                                                                        preset.hex,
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
                                                    aria-label={
                                                        t.header.glassBgOpacity
                                                    }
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
                                                <Typography
                                                    variant="xs"
                                                    weight="medium"
                                                >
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
                                                <Typography
                                                    variant="xs"
                                                    weight="medium"
                                                >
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
                                                aria-label={
                                                    t.header.glassSaturation
                                                }
                                                min={0}
                                                max={300}
                                                step={5}
                                                value={glassSaturation}
                                                onChange={setGlassSaturation}
                                            />
                                        </div>
                                    </div>
                                </Popup>
                            )}

                            {/* Dynamic Solid settings popover (Solid mode only) */}
                            {uiStyle === "solid" && (
                                <Popup
                                    align="end"
                                    trigger={(props) => (
                                        <Button
                                            {...props}
                                            size="sm"
                                            variant={
                                                isSolidCustomized
                                                    ? "primary-active"
                                                    : "ghost"
                                            }
                                            className="px-2.5 gap-1.5"
                                            aria-label={t.header.solidSettings}
                                            title={t.header.solidSettings}
                                            leftIcon={
                                                <SlidersHorizontal className="size-3.5" />
                                            }
                                        >
                                            <Typography
                                                variant="xs"
                                                weight="medium"
                                                className="hidden sm:inline"
                                            >
                                                {t.header.solidLabel}
                                            </Typography>
                                        </Button>
                                    )}
                                >
                                    <div className="p-4 w-72 flex flex-col gap-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <Typography
                                                variant="xs"
                                                weight="semibold"
                                            >
                                                {t.header.solidSettings}
                                            </Typography>
                                            {isSolidCustomized && (
                                                <Button
                                                    size="xs"
                                                    variant="ghost"
                                                    onClick={resetSolidSettings}
                                                    leftIcon={
                                                        <RefreshCw className="size-3" />
                                                    }
                                                >
                                                    {t.header.glassReset}
                                                </Button>
                                            )}
                                        </div>

                                        {/* Surface Background Color */}
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center justify-between gap-2">
                                                <Typography
                                                    variant="xs"
                                                    weight="medium"
                                                >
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
                                                        aria-label={
                                                            t.header.solidBgColor
                                                        }
                                                        value={solidBgHex}
                                                        onChange={(e) => {
                                                            setSolidBgHex(
                                                                e.target.value
                                                            );
                                                            setSolidBgCustom(true);
                                                        }}
                                                        className="absolute inset-0 size-full opacity-0 cursor-pointer"
                                                    />
                                                    <span
                                                        className="block size-full"
                                                        style={{
                                                            backgroundColor:
                                                                solidBgHex,
                                                        }}
                                                    />
                                                </label>
                                                <div className="flex items-center gap-1.5 flex-wrap">
                                                    {solidBgPresets.map(
                                                        (preset) => {
                                                            const isSelected =
                                                                solidBgCustom &&
                                                                solidBgHex.toLowerCase() ===
                                                                    preset.hex.toLowerCase();
                                                            return (
                                                                <button
                                                                    key={preset.id}
                                                                    type="button"
                                                                    title={
                                                                        preset.label
                                                                    }
                                                                    aria-label={
                                                                        preset.label
                                                                    }
                                                                    onClick={() => {
                                                                        if (
                                                                            preset.id ===
                                                                            "neutral"
                                                                        ) {
                                                                            setSolidBgCustom(
                                                                                false
                                                                            );
                                                                            setSolidBgHex(
                                                                                preset.hex
                                                                            );
                                                                        } else {
                                                                            setSolidBgHex(
                                                                                preset.hex
                                                                            );
                                                                            setSolidBgCustom(
                                                                                true
                                                                            );
                                                                        }
                                                                    }}
                                                                    className={`size-5 rounded-full ring-1 cursor-pointer transition-transform hover:scale-110 ${
                                                                        isSelected
                                                                            ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                                                                            : "ring-border/60"
                                                                    }`}
                                                                    style={{
                                                                        backgroundColor:
                                                                            preset.hex,
                                                                    }}
                                                                />
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Elevation / Shadow */}
                                        <div className="flex flex-col gap-1.5">
                                            <Typography
                                                variant="xs"
                                                weight="medium"
                                            >
                                                {t.header.solidShadow}
                                            </Typography>
                                            <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-3 gap-0.5">
                                                {(
                                                    [
                                                        {
                                                            id: "none",
                                                            label: t.header
                                                                .presetNone,
                                                        },
                                                        {
                                                            id: "default",
                                                            label: t.header
                                                                .presetDefault,
                                                        },
                                                        {
                                                            id: "elevated",
                                                            label: t.header
                                                                .presetElevated,
                                                        },
                                                    ] as const
                                                ).map((opt) => (
                                                    <Button
                                                        key={opt.id}
                                                        size="xs"
                                                        variant={
                                                            solidShadow ===
                                                            opt.id
                                                                ? "primary-active"
                                                                : "ghost"
                                                        }
                                                        onClick={() =>
                                                            setSolidShadow(
                                                                opt.id
                                                            )
                                                        }
                                                        className="h-7 px-2"
                                                    >
                                                        {opt.label}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Rim Border */}
                                        <div className="flex flex-col gap-1.5">
                                            <Typography
                                                variant="xs"
                                                weight="medium"
                                            >
                                                {t.header.solidBorder}
                                            </Typography>
                                            <div className="rounded-3xl glass-sm p-0.5 grid grid-cols-3 gap-0.5">
                                                {(
                                                    [
                                                        {
                                                            id: "none",
                                                            label: t.header
                                                                .presetNone,
                                                        },
                                                        {
                                                            id: "default",
                                                            label: t.header
                                                                .presetDefault,
                                                        },
                                                        {
                                                            id: "crisp",
                                                            label: t.header
                                                                .presetCrisp,
                                                        },
                                                    ] as const
                                                ).map((opt) => (
                                                    <Button
                                                        key={opt.id}
                                                        size="xs"
                                                        variant={
                                                            solidBorder ===
                                                            opt.id
                                                                ? "primary-active"
                                                                : "ghost"
                                                        }
                                                        onClick={() =>
                                                            setSolidBorder(
                                                                opt.id
                                                            )
                                                        }
                                                        className="h-7 px-2"
                                                    >
                                                        {opt.label}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Popup>
                            )}

                            {/* Light / Dark mode toggle */}
                            <Button
                                size="icon-sm"
                                variant="ghost"
                                onClick={() => setDark((d) => !d)}
                                aria-label={
                                    dark ? t.header.switchToLight : t.header.switchToDark
                                }
                                title={
                                    dark ? t.header.switchToLight : t.header.switchToDark
                                }
                            >
                                {dark ? (
                                    <Sun className="size-4" />
                                ) : (
                                    <Moon className="size-4" />
                                )}
                            </Button>
                        </nav>
                    </header>

                    {/* Category Filter Bar */}
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-0.5">
                        {CATEGORY_IDS.map((catId) => (
                            <Button
                                key={catId}
                                size="xs"
                                variant={
                                    category === catId ? "primary-active" : "ghost"
                                }
                                onClick={() => setCategory(catId)}
                                className="px-3 h-7 shrink-0"
                            >
                                {t.categories[catId]}
                            </Button>
                        ))}
                    </div>

                    {/* Main Grid */}
                    <main className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Typography */}
                        {show("typography") && (
                            <Section
                                title={t.typography.title}
                                description={t.typography.description}
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                                    <div className="flex flex-col gap-2">
                                        <Typography variant="2xl" weight="bold">
                                            {t.typography.h2xl}
                                        </Typography>
                                        <Typography variant="xl" weight="semibold">
                                            {t.typography.hxl}
                                        </Typography>
                                        <Typography variant="lg" weight="medium">
                                            {t.typography.lg}
                                        </Typography>
                                        <Typography variant="md">
                                            {t.typography.md}
                                        </Typography>
                                        <Typography
                                            variant="sm"
                                            className="text-muted-foreground"
                                        >
                                            {t.typography.sm}
                                        </Typography>
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            {t.typography.xs}
                                        </Typography>
                                    </div>

                                    <div className="rounded-2xl glass-sm p-4 flex flex-col gap-2">
                                        <Typography
                                            variant="xxs"
                                            weight="semibold"
                                            className="uppercase tracking-wider text-muted-foreground"
                                        >
                                            {t.typography.dynamicTitle}
                                        </Typography>
                                        <Typography
                                            variant="14-18-24"
                                            weight="semibold"
                                            className="text-primary dir-ltr"
                                        >
                                            variant="14-18-24"
                                        </Typography>
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            {t.typography.dynamicDescPrefix}
                                            <code>--size-base</code>, <code>--size-sm</code>
                                            {t.typography.dynamicDescAnd}
                                            <code>--size-md</code>
                                            {t.typography.dynamicDescEnd}
                                        </Typography>
                                    </div>
                                </div>
                            </Section>
                        )}

                        {/* Buttons & Badges */}
                        {show("actions") && (
                            <Section
                                title={t.actions.title}
                                description={t.actions.description}
                                className="lg:col-span-2"
                            >
                                <SubGroup label={t.actions.variants}>
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Button variant="primary">{t.actions.primary}</Button>
                                        <Button variant="primary-active">{t.actions.primaryActive}</Button>
                                        <Button variant="muted">{t.actions.muted}</Button>
                                        <Button variant="ghost">{t.actions.ghost}</Button>
                                        <Button variant="success">{t.actions.success}</Button>
                                        <Button variant="success-active">{t.actions.successActive}</Button>
                                        <Button variant="warning">{t.actions.warning}</Button>
                                        <Button variant="warning-active">{t.actions.warningActive}</Button>
                                        <Button variant="destructive">{t.actions.destructive}</Button>
                                        <Button variant="destructive-active">{t.actions.destructiveActive}</Button>
                                        <Button variant="ghost-destructive">{t.actions.ghostDestructive}</Button>
                                        <Button variant="ghost-warning">{t.actions.ghostWarning}</Button>
                                        <Button variant="ghost-success">{t.actions.ghostSuccess}</Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.actions.withIcons}>
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Button leftIcon={<Plus className="size-4" />}>
                                            {t.actions.createNew}
                                        </Button>
                                        <Button
                                            variant="primary-active"
                                            rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                                        >
                                            {t.actions.continue}
                                        </Button>
                                        <Button
                                            variant="success"
                                            leftIcon={<Check className="size-4" />}
                                        >
                                            {t.actions.saveChanges}
                                        </Button>
                                        <Button
                                            variant="warning"
                                            leftIcon={<AlertTriangle className="size-4" />}
                                        >
                                            {t.actions.review}
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            leftIcon={<Trash2 className="size-4" />}
                                        >
                                            {t.actions.delete}
                                        </Button>
                                        <Button
                                            variant="muted"
                                            leftIcon={<Download className="size-4" />}
                                        >
                                            {t.actions.export}
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            leftIcon={<Bell className="size-4" />}
                                            rightIcon={<ArrowRight className="size-3.5 rtl:rotate-180" />}
                                        >
                                            {t.actions.notifications}
                                        </Button>
                                    </div>
                                    <div className="flex flex-wrap gap-3 items-center pt-1">
                                        <div className="flex flex-col gap-1.5 w-fit">
                                            <Button
                                                variant={vote === "like" ? "success-active" : "primary"}
                                                size="sm"
                                                topIcon={<ThumbsUp className="size-4" />}
                                                onClick={() =>
                                                    setVote((v) => (v === "like" ? null : "like"))
                                                }
                                                aria-pressed={vote === "like"}
                                                aria-label="Like"
                                            >
                                                {42 + (vote === "like" ? 1 : 0)}
                                            </Button>
                                            <Button
                                                variant={
                                                    vote === "dislike"
                                                        ? "destructive-active"
                                                        : "primary"
                                                }
                                                size="sm"
                                                bottomIcon={<ThumbsDown className="size-4" />}
                                                onClick={() =>
                                                    setVote((v) =>
                                                        v === "dislike" ? null : "dislike"
                                                    )
                                                }
                                                aria-pressed={vote === "dislike"}
                                                aria-label="Dislike"
                                            >
                                                {3 + (vote === "dislike" ? 1 : 0)}
                                            </Button>
                                        </div>
                                        <Button
                                            variant="primary"
                                            topIcon={<Sparkles className="size-4" />}
                                        >
                                            {t.actions.createNew}
                                        </Button>
                                        <Button
                                            variant="primary-active"
                                            size="md"
                                            bottomIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                                        >
                                            {t.actions.continue}
                                        </Button>
                                        <Button
                                            variant="muted"
                                            size="md"
                                            topIcon={<Download className="size-4" />}
                                            bottomIcon={<ExternalLink className="size-3.5" />}
                                        >
                                            {t.actions.export}
                                        </Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.actions.sizesStates}>
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Button size="xs">XS</Button>
                                        <Button size="sm">SM</Button>
                                        <Button size="md">MD</Button>
                                        <Button size="lg">LG</Button>
                                        <Button size="icon-xs" aria-label="Icon XS">
                                            <Check className="size-3.5" />
                                        </Button>
                                        <Button size="icon-sm" aria-label="Icon SM">
                                            <Bell className="size-4" />
                                        </Button>
                                        <Button size="icon" aria-label="Icon">
                                            <Sparkles className="size-4" />
                                        </Button>
                                        <Button size="icon-lg" aria-label="Icon LG">
                                            <Sparkles className="size-5" />
                                        </Button>
                                        <Button
                                            loading={loadingBtn}
                                            onClick={() => {
                                                setLoadingBtn(true);
                                                setTimeout(() => setLoadingBtn(false), 1200);
                                            }}
                                        >
                                            {t.actions.triggerLoading}
                                        </Button>
                                        <Button disabled>{t.actions.disabled}</Button>
                                        <Button
                                            href="https://example.com"
                                            target="_blank"
                                            rel="noreferrer"
                                            rightIcon={<ExternalLink className="size-3.5" />}
                                        >
                                            {t.actions.link}
                                        </Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.actions.badges}>
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Badge withDot variant="default">{t.actions.defaultBadge}</Badge>
                                        <Badge withDot variant="secondary">{t.actions.secondaryBadge}</Badge>
                                        <Badge withDot variant="success">{t.actions.success}</Badge>
                                        <Badge withDot variant="warning">{t.actions.warning}</Badge>
                                        <Badge withDot variant="destructive">{t.actions.destructive}</Badge>
                                        <Badge variant="ghost">{t.actions.ghost}</Badge>
                                        <Badge withDot variant="cherry">{t.actions.cherry}</Badge>
                                        <Badge withDot variant="tangerine">{t.actions.tangerine}</Badge>
                                        <Badge withDot variant="lime">{t.actions.lime}</Badge>
                                        <Badge withDot variant="ocean">{t.actions.ocean}</Badge>
                                        <Badge withDot variant="orchid">{t.actions.orchid}</Badge>
                                        <Badge withDot variant="golden">{t.actions.golden}</Badge>
                                    </div>
                                    <div className="flex flex-wrap gap-2 items-center pt-1">
                                        <Badge size="xs" withDot>XS</Badge>
                                        <Badge size="sm" withDot>SM</Badge>
                                        <Badge size="md" withDot>MD</Badge>
                                        <Badge size="lg" withDot>LG</Badge>
                                    </div>
                                    <div className="flex flex-wrap gap-2 items-center pt-1">
                                        <Badge
                                            variant="orchid"
                                            leftIcon={<Sparkles />}
                                        >
                                            {t.actions.badgeWithIcons}
                                        </Badge>
                                        <Badge
                                            variant="success"
                                            rightIcon={<Check />}
                                        >
                                            {t.actions.badgeVerified}
                                        </Badge>
                                        <Badge
                                            variant="ocean"
                                            size="lg"
                                            leftIcon={<Sparkles />}
                                            rightIcon={<ArrowRight />}
                                        >
                                            {t.actions.badgeNext}
                                        </Badge>
                                    </div>
                                </SubGroup>
                            </Section>
                        )}

                        {/* Avatar & AvatarGroup */}
                        {show("avatars") && (
                            <Section
                                title={t.avatars.title}
                                description={t.avatars.description}
                                className="lg:col-span-2"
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
                                            <AvatarGroup
                                                size="sm"
                                                max={3}
                                                direction="vertical"
                                            >
                                                <Avatar src="/favicon.svg" alt="Aure UI" />
                                                <Avatar alt="Design System" />
                                                <Avatar alt="Component Library" />
                                                <Avatar alt="TypeScript" />
                                                <Avatar alt="React" />
                                            </AvatarGroup>
                                        </div>
                                    </SubGroup>
                                </div>
                            </Section>
                        )}

                        {/* Inputs & Pickers */}
                        {show("inputs") && (
                            <Section
                                title={t.inputs.title}
                                description={t.inputs.description}
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            {t.inputs.textInput}
                                        </Typography>
                                        <TextInput
                                            placeholder={t.inputs.textPlaceholder}
                                            value={textVal}
                                            onChange={(e) => setTextVal(e.target.value)}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            {t.inputs.textInputError}
                                        </Typography>
                                        <TextInput
                                            placeholder={t.inputs.emailPlaceholder}
                                            value="not-an-email"
                                            onChange={() => {}}
                                            error={t.inputs.emailError}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5 md:col-span-2">
                                        <Typography as="label" variant="xs" weight="medium">
                                            {t.inputs.textInputCustomError}
                                        </Typography>
                                        <TextInput
                                            placeholder={t.inputs.emailPlaceholder}
                                            value="not-an-email"
                                            onChange={() => {}}
                                            error={t.inputs.customErrorMsg}
                                            errorClassName="text-center text-warning"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            {t.inputs.labelInput}
                                        </Typography>
                                        <LabelInput
                                            placeholder={t.inputs.labelPlaceholder}
                                            value={labelVal}
                                            onChange={setLabelVal}
                                            options={[...t.inputs.labelOptions]}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography variant="xs" weight="medium">
                                            {t.inputs.dropdownAndPopup}
                                        </Typography>
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <Dropdown
                                                value={dropdownVal}
                                                onValueChange={setDropdownVal}
                                                options={[
                                                    { label: "React 19", value: "react" },
                                                    { label: "Next.js App Router", value: "nextjs" },
                                                    { label: "Vite + TypeScript", value: "vite" },
                                                ]}
                                            />

                                            <Dropdown
                                                value={dropdownVal}
                                                disabled
                                                options={[
                                                    { label: "React 19", value: "react" },
                                                    { label: "Next.js App Router", value: "nextjs" },
                                                    { label: "Vite + TypeScript", value: "vite" },
                                                ]}
                                            />

                                            <Popup
                                                align="start"
                                                trigger={(props) => (
                                                    <Button
                                                        {...props}
                                                        variant="primary"
                                                        leftIcon={
                                                            <SlidersHorizontal className="size-4" />
                                                        }
                                                    >
                                                        {t.inputs.openPopup}
                                                    </Button>
                                                )}
                                            >
                                                <div className="p-4 w-56 flex flex-col gap-1.5">
                                                    <Typography variant="sm" weight="semibold">
                                                        {t.inputs.popupTitle}
                                                    </Typography>
                                                    <Typography
                                                        variant="xs"
                                                        className="text-muted-foreground"
                                                    >
                                                        {t.inputs.popupDesc}
                                                    </Typography>
                                                </div>
                                            </Popup>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <Typography as="label" variant="xs" weight="medium">
                                        {t.inputs.textArea}
                                    </Typography>
                                    <TextArea
                                        rows={3}
                                        placeholder={t.inputs.areaPlaceholder}
                                        value={areaVal}
                                        onChange={(e) => setAreaVal(e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        label={t.inputs.passwordInput}
                                        description={t.inputs.passwordDescription}
                                        required
                                        error={
                                            passwordVal.length > 0 && passwordVal.length < 8
                                                ? { message: "Password must be at least 8 characters" }
                                                : null
                                        }
                                    >
                                        <PasswordInput
                                            placeholder={t.inputs.passwordPlaceholder}
                                            value={passwordVal}
                                            onChange={(e) => setPasswordVal(e.target.value)}
                                        />
                                    </FormField>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField label={t.inputs.fileUploadSingle}>
                                        <FileUpload
                                            accept="image/*,.pdf"
                                            maxSize={5 * 1024 * 1024}
                                            files={singleFiles}
                                            onChange={setSingleFiles}
                                            currentFile={
                                                hasCurrentPreview
                                                    ? {
                                                          src: "/favicon.svg",
                                                          name: "aure-logo.svg",
                                                          type: "image",
                                                      }
                                                    : null
                                            }
                                            onRemoveCurrentFile={() => setHasCurrentPreview(false)}
                                        />
                                    </FormField>

                                    <FormField label={t.inputs.fileUploadMultiple}>
                                        <FileUpload
                                            multiple
                                            accept="image/*,video/*,.pdf"
                                            maxSize={10 * 1024 * 1024}
                                            files={multiFiles}
                                            onChange={setMultiFiles}
                                        />
                                    </FormField>
                                </div>
                            </Section>
                        )}

                        {/* Controls */}
                        {show("controls") && (
                            <Section
                                title={t.controls.title}
                                description={t.controls.description}
                            >
                                <SubGroup label={t.controls.toggle}>
                                    <div className="flex flex-wrap items-center gap-5">
                                        <Toggle
                                            size="sm"
                                            checked={toggled}
                                            onCheckedChange={setToggled}
                                            rightLabel={<Typography variant="xs">SM</Typography>}
                                        />
                                        <Toggle
                                            size="md"
                                            checked={toggled}
                                            onCheckedChange={setToggled}
                                            rightLabel={<Typography variant="xs">MD</Typography>}
                                        />
                                        <Toggle
                                            size="lg"
                                            checked={toggled}
                                            onCheckedChange={setToggled}
                                            rightLabel={<Typography variant="xs">LG</Typography>}
                                        />
                                        <Toggle
                                            size="md"
                                            disabled
                                            defaultChecked
                                            rightLabel={
                                                <Typography
                                                    variant="xs"
                                                    className="text-muted-foreground"
                                                >
                                                    {t.controls.disabled}
                                                </Typography>
                                            }
                                        />
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.controls.checkbox}>
                                    <div className="flex items-center gap-3">
                                        <Checkbox
                                            size="sm"
                                            checked={checkedSm}
                                            onChange={() => setCheckedSm((v) => !v)}
                                            aria-label="Small checkbox"
                                        />
                                        <Checkbox
                                            size="md"
                                            checked={checkedMd}
                                            onChange={() => setCheckedMd((v) => !v)}
                                            aria-label="Medium checkbox"
                                        />
                                        <Checkbox
                                            size="lg"
                                            checked={checkedLg}
                                            onChange={() => setCheckedLg((v) => !v)}
                                            aria-label="Large checkbox"
                                        />
                                    </div>
                                </SubGroup>

                                <SubGroup label={`${t.controls.slider} — ${sliderVal}%`}>
                                    <Slider
                                        value={sliderVal}
                                        onChange={setSliderVal}
                                        min={0}
                                        max={100}
                                        step={10}
                                        aria-label="Demo slider"
                                    />
                                </SubGroup>
                            </Section>
                        )}

                        {/* Progress & Skeleton */}
                        {show("feedback") && (
                            <Section
                                title={t.feedback.title}
                                description={t.feedback.description}
                            >
                                <SubGroup label={`${t.feedback.linearProgress} — ${progressVal}%`}>
                                    <div className="flex flex-col gap-3">
                                        <ProgressBar value={progressVal} size="sm" showThumb={false} />
                                        <ProgressBar value={progressVal} />
                                        <ProgressBar value={progressVal} size="lg" />
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                size="xs"
                                                variant="muted"
                                                onClick={() => setProgressVal(0)}
                                            >
                                                0%
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="muted"
                                                onClick={() =>
                                                    setProgressVal((v) => Math.max(0, v - 15))
                                                }
                                            >
                                                -15%
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="muted"
                                                onClick={() =>
                                                    setProgressVal((v) => Math.min(100, v + 15))
                                                }
                                            >
                                                +15%
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="muted"
                                                onClick={() => setProgressVal(100)}
                                            >
                                                100%
                                            </Button>
                                        </div>
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.feedback.circularProgress}>
                                    <div className="flex flex-wrap items-center gap-6">
                                        <CircularProgressBar
                                            value={progressVal}
                                            size={96}
                                            showTrack
                                        >
                                            <Typography
                                                variant="sm"
                                                weight="bold"
                                                className="tabular-nums"
                                            >
                                                {progressVal}%
                                            </Typography>
                                        </CircularProgressBar>

                                        <CircularProgressBar
                                            size={112}
                                            gap={segGap}
                                            showTrack
                                            trackDashed
                                            segments={[
                                                {
                                                    value: segFocus,
                                                    color: "var(--accent-cherry)",
                                                    label: t.feedback.focus,
                                                },
                                                {
                                                    value: segReview,
                                                    color: "var(--accent-ocean)",
                                                    label: t.feedback.review,
                                                },
                                                {
                                                    value: segBreak,
                                                    color: "var(--accent-lime)",
                                                    label: t.feedback.break,
                                                },
                                            ]}
                                        >
                                            <Typography variant="xs" weight="semibold" className="tabular-nums">
                                                {Math.min(100, segFocus + segReview + segBreak)}%
                                            </Typography>
                                        </CircularProgressBar>

                                        <div className="flex flex-col gap-2.5 flex-1 min-w-52">
                                            <div className="flex flex-col gap-1">
                                                <Typography variant="xxs" className="text-muted-foreground tabular-nums">
                                                    {t.feedback.focus}: {segFocus}
                                                </Typography>
                                                <Slider
                                                    value={segFocus}
                                                    onChange={setSegFocus}
                                                    min={0}
                                                    max={50}
                                                    step={5}
                                                    aria-label="Focus segment value"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <Typography variant="xxs" className="text-muted-foreground tabular-nums">
                                                    {t.feedback.review}: {segReview}
                                                </Typography>
                                                <Slider
                                                    value={segReview}
                                                    onChange={setSegReview}
                                                    min={0}
                                                    max={50}
                                                    step={5}
                                                    aria-label="Review segment value"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <Typography variant="xxs" className="text-muted-foreground tabular-nums">
                                                    {t.feedback.break}: {segBreak}
                                                </Typography>
                                                <Slider
                                                    value={segBreak}
                                                    onChange={setSegBreak}
                                                    min={0}
                                                    max={50}
                                                    step={5}
                                                    aria-label="Break segment value"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <Typography variant="xxs" className="text-muted-foreground tabular-nums">
                                                    {t.feedback.gap}: {segGap}°
                                                </Typography>
                                                <Slider
                                                    value={segGap}
                                                    onChange={setSegGap}
                                                    min={2}
                                                    max={20}
                                                    step={2}
                                                    aria-label="Segment and dash gap"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </SubGroup>

                                <SubGroup label={t.feedback.skeleton}>
                                    <div className="flex flex-col gap-2">
                                        <Skeleton className="h-4 w-2/3" />
                                        <Skeleton className="h-9 w-full" />
                                    </div>
                                </SubGroup>
                            </Section>
                        )}

                        {/* Result */}
                        {show("result") && (
                            <Section
                                title={t.result.title}
                                description={t.result.description}
                                className="lg:col-span-2"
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
                            </Section>
                        )}

                        {/* Overlays & Toasts */}
                        {show("overlays") && (
                            <Section
                                title={t.overlays.title}
                                description={t.overlays.description}
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <SubGroup label={t.overlays.dialogsGroup}>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Button onClick={() => setModalOpen(true)}>
                                                {t.overlays.openModal}
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                onClick={() => setConfirmOpen(true)}
                                            >
                                                {t.overlays.confirmDialog}
                                            </Button>
                                            <ItemTooltip
                                                title={t.overlays.tooltipTitle}
                                                subtitle={t.overlays.tooltipSubtitle}
                                            >
                                                <Button
                                                    variant="muted"
                                                    leftIcon={<Info className="size-4" />}
                                                >
                                                    {t.overlays.hoverMe}
                                                </Button>
                                            </ItemTooltip>
                                            <ClickToCopy text="bun add @aure/ui" />
                                        </div>
                                    </SubGroup>

                                    <SubGroup label={t.overlays.toastQueue}>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Button
                                                size="xs"
                                                variant="success"
                                                onClick={() =>
                                                    toast.success(t.overlays.toastSuccessMsg)
                                                }
                                            >
                                                {t.actions.success}
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="destructive"
                                                onClick={() =>
                                                    toast.error(t.overlays.toastErrorMsg)
                                                }
                                            >
                                                {t.actions.destructive}
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="warning"
                                                onClick={() =>
                                                    toast.warning(t.overlays.toastWarningMsg)
                                                }
                                            >
                                                {t.actions.warning}
                                            </Button>
                                            <Button
                                                size="xs"
                                                onClick={() =>
                                                    toast.info(t.overlays.toastInfoMsg)
                                                }
                                            >
                                                Info
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="muted"
                                                onClick={() =>
                                                    toast.promise(
                                                        new Promise((res) =>
                                                            setTimeout(res, 1400)
                                                        ),
                                                        {
                                                            loading: t.overlays.promiseLoading,
                                                            success: t.overlays.promiseSuccess,
                                                            error: t.overlays.promiseError,
                                                        }
                                                    )
                                                }
                                            >
                                                {t.overlays.promise}
                                            </Button>
                                        </div>
                                    </SubGroup>
                                </div>
                            </Section>
                        )}

                        {/* Accordion & Collapsible */}
                        {show("controls") && (
                            <Section
                                title={t.disclosure.title}
                                description={t.disclosure.description}
                            >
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
                                                    <Typography variant="xs" className="text-muted-foreground">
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
                                                    <Typography variant="xs" className="text-muted-foreground">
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
                                                    <Typography variant="xs" className="text-muted-foreground">
                                                        {t.disclosure.item3Desc}
                                                    </Typography>
                                                </AccordionPanel>
                                            </AccordionItem>
                                        </Accordion>
                                    </SubGroup>

                                    <SubGroup label={t.disclosure.collapsible}>
                                        <div className="rounded-3xl glass p-4">
                                            <Collapsible defaultOpen>
                                                <CollapsibleTrigger>
                                                    <Typography variant="sm" weight="medium">
                                                        {t.disclosure.chapterTitle}
                                                    </Typography>
                                                </CollapsibleTrigger>
                                                <CollapsiblePanel>
                                                    <div className="pt-3 flex flex-col gap-2">
                                                        <Typography variant="xs" className="text-muted-foreground">
                                                            {t.disclosure.chapterDesc}
                                                        </Typography>
                                                        <ProgressBar value={65} size="sm" showThumb={false} />
                                                    </div>
                                                </CollapsiblePanel>
                                            </Collapsible>
                                        </div>
                                    </SubGroup>
                                </div>
                            </Section>
                        )}

                        {/* Tabs */}
                        {show("controls") && (
                            <Section
                                title="Tabs"
                                description="Accessible pill tabs with a sliding indicator in horizontal and vertical orientations."
                            >
                                <div className="flex flex-col gap-6">
                                    <SubGroup label="Horizontal">
                                        <Tabs defaultValue="overview">
                                            <TabsList>
                                                <TabsTab value="overview">Overview</TabsTab>
                                                <TabsTab value="analytics">Analytics</TabsTab>
                                                <TabsTab value="settings">Settings</TabsTab>
                                                <TabsTab value="disabled" disabled>Disabled</TabsTab>
                                            </TabsList>
                                        </Tabs>
                                    </SubGroup>

                                    <SubGroup label="With Icons">
                                        <Tabs defaultValue="appearance">
                                            <TabsList>
                                                <TabsTab value="appearance" leftIcon={<Palette className="size-4" />}>
                                                    Appearance
                                                </TabsTab>
                                                <TabsTab value="alerts" leftIcon={<Bell className="size-4" />}>
                                                    Alerts
                                                </TabsTab>
                                                <TabsTab value="filters" leftIcon={<SlidersHorizontal className="size-4" />}>
                                                    Filters
                                                </TabsTab>
                                            </TabsList>
                                        </Tabs>
                                    </SubGroup>

                                    <SubGroup label="Icon Only">
                                        <Tabs defaultValue="light">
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
                                    </SubGroup>

                                    <SubGroup label="With Side Actions">
                                        <Tabs defaultValue="tab-1">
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
                                                        onClick={() => toast.success("Add tab clicked")}
                                                    >
                                                        <Plus className="size-3.5" />
                                                    </Button>
                                                }
                                            >
                                                <TabsTab value="tab-1">Home</TabsTab>
                                                <TabsTab value="tab-2">Explore</TabsTab>
                                                <TabsTab value="tab-3">Library</TabsTab>
                                            </TabsList>
                                        </Tabs>
                                    </SubGroup>

                                    <SubGroup label="Sizes (sm / md / lg)">
                                        <div className="flex flex-col gap-3">
                                            <Tabs defaultValue="a" size="sm">
                                                <TabsList>
                                                    <TabsTab value="a">Small</TabsTab>
                                                    <TabsTab value="b">Compact</TabsTab>
                                                    <TabsTab value="c">Dense</TabsTab>
                                                </TabsList>
                                            </Tabs>
                                            <Tabs defaultValue="a" size="md">
                                                <TabsList>
                                                    <TabsTab value="a">Medium</TabsTab>
                                                    <TabsTab value="b">Default</TabsTab>
                                                    <TabsTab value="c">Balanced</TabsTab>
                                                </TabsList>
                                            </Tabs>
                                            <Tabs defaultValue="a" size="lg">
                                                <TabsList>
                                                    <TabsTab value="a">Large</TabsTab>
                                                    <TabsTab value="b">Spacious</TabsTab>
                                                    <TabsTab value="c">Prominent</TabsTab>
                                                </TabsList>
                                            </Tabs>
                                        </div>
                                    </SubGroup>

                                    <SubGroup label="Vertical">
                                        <Tabs defaultValue="general" orientation="vertical">
                                            <TabsList>
                                                <TabsTab value="general" leftIcon={<Layers className="size-4" />}>
                                                    General
                                                </TabsTab>
                                                <TabsTab value="appearance" leftIcon={<Palette className="size-4" />}>
                                                    Appearance
                                                </TabsTab>
                                                <TabsTab value="notifications" leftIcon={<Bell className="size-4" />}>
                                                    Notifications
                                                </TabsTab>
                                            </TabsList>
                                        </Tabs>
                                    </SubGroup>
                                </div>
                            </Section>
                        )}

                        {/* Breadcrumbs & Pagination */}
                        {show("navigation") && (
                            <Section
                                title={t.navigation.title}
                                description={t.navigation.description}
                                className="lg:col-span-2"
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
                                                    { label: "Workspace", href: "#ws", icon: <Folder className="size-3.5" />, onClick: (e) => e.preventDefault() },
                                                    { label: "Aure UI", href: "#aure", onClick: (e) => e.preventDefault() },
                                                    { label: "Components" },
                                                ]}
                                            />

                                            <Breadcrumbs
                                                size="lg"
                                                variant="ghost"
                                                items={[
                                                    { label: "Root", href: "#root", onClick: (e) => e.preventDefault() },
                                                    { label: "Settings", href: "#settings", onClick: (e) => e.preventDefault() },
                                                    { label: "Disabled", href: "#disabled", disabled: true },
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
                                                    { label: "Home", href: "#home", onClick: (e) => e.preventDefault() },
                                                    { label: "Projects", href: "#projects", onClick: (e) => e.preventDefault() },
                                                    { label: "Aure UI", href: "#aure", onClick: (e) => e.preventDefault() },
                                                    { label: "Packages", href: "#packages", onClick: (e) => e.preventDefault() },
                                                    { label: "Table" },
                                                ]}
                                            />

                                            <Breadcrumbs
                                                separator={<span className="text-xs px-1">/</span>}
                                                items={[
                                                    { label: "src", href: "#src", onClick: (e) => e.preventDefault() },
                                                    { label: "components", href: "#comp", onClick: (e) => e.preventDefault() },
                                                    { label: "table", href: "#tbl", onClick: (e) => e.preventDefault() },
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
                            </Section>
                        )}

                        {/* Table & DataTable */}
                        {show("table") && (
                            <Section
                                title={t.table.title}
                                description={t.table.description}
                                className="lg:col-span-2"
                            >
                                <SubGroup label={t.table.dataTableLabel}>
                                    <DataTable
                                        data={tableEmpty ? [] : DEMO_MEMBERS}
                                        columns={memberColumns}
                                        layout={tableDetached ? "detached" : "contained"}
                                        searchable
                                        searchDebounceMs={300}
                                        searchPlaceholder={t.table.searchPlaceholder}
                                        filters={[
                                            {
                                                key: "status",
                                                label: "Status",
                                                options: [
                                                    { label: "All Statuses", value: undefined },
                                                    { label: "Active", value: "Active" },
                                                    { label: "Pending", value: "Pending" },
                                                    { label: "Idle", value: "Idle" },
                                                ],
                                            },
                                            {
                                                key: "isLead",
                                                label: "Role Level",
                                                options: [
                                                    { label: "All Roles", value: undefined },
                                                    { label: "Team Lead", value: true },
                                                    { label: "Contributor", value: false },
                                                ],
                                            },
                                        ]}
                                        sortFields={[
                                            { label: "Commits", value: "commits" },
                                            { label: "Name", value: "name" },
                                            { label: "Joined Date", value: "joinedAt" },
                                        ]}
                                        defaultSort={{ columnId: "commits", direction: "desc" }}
                                        selectable
                                        paginated
                                        defaultPageSize={5}
                                        pageSizeOptions={[5, 8, 10]}
                                        showFirstLast
                                        loading={tableLoading}
                                        loadingRows={5}
                                        emptyTitle={t.table.emptyTitle}
                                        emptyDescription={t.table.emptyDesc}
                                        bulkActions={(rows, clear) => (
                                            <Button
                                                size="xs"
                                                variant="destructive"
                                                leftIcon={<Archive className="size-3.5" />}
                                                onClick={() => {
                                                    toast.info(`Archived ${rows.length} member(s)`);
                                                    clear();
                                                }}
                                            >
                                                {t.table.bulkArchive}
                                            </Button>
                                        )}
                                        toolbarRight={
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    size="xs"
                                                    variant={tableDetached ? "primary-active" : "primary"}
                                                    onClick={() => setTableDetached((v) => !v)}
                                                >
                                                    {t.table.detachedToggle}
                                                </Button>
                                                <Button
                                                    size="xs"
                                                    variant={tableLoading ? "primary-active" : "primary"}
                                                    onClick={() => setTableLoading((v) => !v)}
                                                >
                                                    {t.table.loadingToggle}
                                                </Button>
                                                <Button
                                                    size="xs"
                                                    variant={tableEmpty ? "warning-active" : "primary"}
                                                    onClick={() => setTableEmpty((v) => !v)}
                                                >
                                                    {t.table.emptyToggle}
                                                </Button>
                                            </div>
                                        }
                                    />
                                </SubGroup>

                                <SubGroup label={t.table.composableLabel}>
                                    <Table size="sm" striped>
                                        <TableHeader>
                                            <TableRow hoverable={false}>
                                                <TableHead>Invoice</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Method</TableHead>
                                                <TableHead align="end">Amount</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell className="font-medium">INV-001</TableCell>
                                                <TableCell>
                                                    <Badge size="xs" variant="success">Paid</Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">Card</TableCell>
                                                <TableCell align="end" numeric>$250.00</TableCell>
                                            </TableRow>
                                            <TableRow selected>
                                                <TableCell className="font-medium">INV-002</TableCell>
                                                <TableCell>
                                                    <Badge size="xs" variant="warning">Pending</Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">Wire</TableCell>
                                                <TableCell align="end" numeric>$150.00</TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className="font-medium">INV-003</TableCell>
                                                <TableCell>
                                                    <Badge size="xs" variant="success">Paid</Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">Card</TableCell>
                                                <TableCell align="end" numeric>$350.00</TableCell>
                                            </TableRow>
                                        </TableBody>
                                        <TableFooter>
                                            <TableRow hoverable={false}>
                                                <TableCell colSpan={3}>Total</TableCell>
                                                <TableCell align="end" numeric>$750.00</TableCell>
                                            </TableRow>
                                        </TableFooter>
                                    </Table>
                                </SubGroup>
                            </Section>
                        )}
                    </main>
                </div>

                {/* Modal Demo */}
                <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                    <div className="rounded-3xl glass p-4 md:p-5 flex flex-col gap-4 w-full">
                        <ModalHeader
                            title={t.modal.title}
                            onClose={() => setModalOpen(false)}
                        />
                        <Typography variant="sm" className="text-muted-foreground">
                            {t.modal.description}
                        </Typography>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setModalOpen(false)}>
                                {t.modal.close}
                            </Button>
                            <Button
                                onClick={() => {
                                    setModalOpen(false);
                                    toast.success(t.modal.confirmedToast);
                                }}
                            >
                                {t.modal.done}
                            </Button>
                        </div>
                    </div>
                </Modal>

                {/* ConfirmDialog Demo */}
                <ConfirmDialog
                    open={confirmOpen}
                    onClose={() => setConfirmOpen(false)}
                    title={t.confirm.title}
                    description={t.confirm.description}
                    confirmText={t.confirm.confirmText}
                    cancelText={t.confirm.cancelText}
                    confirmVariant="destructive"
                    confirmIcon={<Trash2 className="size-4" />}
                    confirmInput={{
                        placeholder: t.confirm.placeholder,
                        value: confirmTextInput,
                        onChange: (e) => setConfirmTextInput(e.target.value),
                    }}
                    onCancel={() => {
                        setConfirmOpen(false);
                        setConfirmTextInput("");
                    }}
                    onConfirm={() => {
                        setConfirmOpen(false);
                        setConfirmTextInput("");
                        toast.success(t.confirm.deletedToast);
                    }}
                />
            </div>
        </UIProvider>
    );
}

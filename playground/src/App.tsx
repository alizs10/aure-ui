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
} from "lucide-react";
import {
    UIProvider,
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionPanel,
    Badge,
    Button,
    Checkbox,
    CircularProgressBar,
    ClickToCopy,
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
    ColorPicker,
    ConfirmDialog,
    Dropdown,
    ItemTooltip,
    LabelInput,
    Modal,
    ModalHeader,
    Popup,
    ProgressBar,
    Result,
    Skeleton,
    Slider,
    TextArea,
    TextInput,
    Toaster,
    Toggle,
    Typography,
    accentOptions,
    blurOptions,
    styleOptions,
    toast,
    type Accent,
    type BlurSize,
    type UIStyle,
    type ColorOption,
} from "../../src";
import { translations, type Lang } from "./i18n";

type Category =
    | "all"
    | "typography"
    | "actions"
    | "inputs"
    | "controls"
    | "feedback"
    | "result"
    | "overlays";

const CATEGORY_IDS: Category[] = [
    "all",
    "typography",
    "actions",
    "inputs",
    "controls",
    "feedback",
    "result",
    "overlays",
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
            className={`rounded-3xl glass p-5 md:p-6 flex flex-col gap-5 ${className}`}
        >
            <div className="flex flex-col gap-1 border-b border-border/40 pb-3">
                <Typography as="h2" variant="md" weight="semibold">
                    {title}
                </Typography>
                {description && (
                    <Typography variant="xs" className="text-muted-foreground">
                        {description}
                    </Typography>
                )}
            </div>
            {children}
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

export default function App() {
    // Playground preview state (not part of @aure/ui)
    const [lang, setLang] = useState<Lang>("en");
    const [dark, setDark] = useState(false);
    const [uiStyle, setUiStyle] = useState<UIStyle>("glass");
    const [accent, setAccent] = useState<Accent>("default");
    const [blurKey, setBlurKey] = useState<BlurSize>("md");
    const [category, setCategory] = useState<Category>("all");

    const t = translations[lang];

    // Interactive component states
    const [loadingBtn, setLoadingBtn] = useState(false);
    const [checkedSm, setCheckedSm] = useState(false);
    const [checkedMd, setCheckedMd] = useState(true);
    const [checkedLg, setCheckedLg] = useState(true);
    const [toggled, setToggled] = useState(true);
    const [textVal, setTextVal] = useState("");
    const [areaVal, setAreaVal] = useState("");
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
        if (uiStyle !== "glass") {
            document.documentElement.style.removeProperty("--glass-blur");
            document.documentElement.style.removeProperty("--glass-blur-sm");
            return;
        }
        const option = blurOptions.find((b) => b.key === blurKey);
        if (option) {
            document.documentElement.style.setProperty(
                "--glass-blur",
                option.value
            );
            document.documentElement.style.setProperty(
                "--glass-blur-sm",
                option.value
            );
        }
    }, [blurKey, uiStyle]);

    const activeAccent =
        accentOptions.find((a) => a.id === accent) ?? accentOptions[0];
    const themeKey = dark ? "dark" : "light";

    const colorOptions: ColorOption<Accent>[] = accentOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        style: { backgroundColor: opt[uiStyle][themeKey] },
        foreground: opt[uiStyle].foreground[themeKey],
    }));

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
                            <div
                                role="group"
                                aria-label={t.header.language}
                                className="rounded-3xl glass-sm p-0.5 flex items-center gap-0.5"
                            >
                                {(
                                    [
                                        { id: "en", label: "EN" },
                                        { id: "fa", label: "فا" },
                                    ] as const
                                ).map((opt) => (
                                    <Button
                                        key={opt.id}
                                        size="xs"
                                        variant={
                                            lang === opt.id
                                                ? "primary-active"
                                                : "ghost"
                                        }
                                        onClick={() => setLang(opt.id)}
                                        aria-pressed={lang === opt.id}
                                        className="h-7 px-2.5"
                                    >
                                        {opt.label}
                                    </Button>
                                ))}
                            </div>

                            {/* Surface style switcher (Glass vs Solid) */}
                            <div
                                role="group"
                                aria-label={t.header.surfaceStyle}
                                className="rounded-3xl glass-sm p-0.5 flex items-center gap-0.5"
                            >
                                {styleOptions.map((opt) => (
                                    <Button
                                        key={opt.id}
                                        size="xs"
                                        variant={
                                            uiStyle === opt.id
                                                ? "primary-active"
                                                : "ghost"
                                        }
                                        onClick={() => setUiStyle(opt.id)}
                                        aria-pressed={uiStyle === opt.id}
                                        className="h-7 px-2.5 gap-1.5"
                                        leftIcon={
                                            opt.id === "glass" ? (
                                                <Layers className="size-3.5" />
                                            ) : (
                                                <Square className="size-3.5" />
                                            )
                                        }
                                    >
                                        <span className="hidden sm:inline">
                                            {t.styles[opt.id]}
                                        </span>
                                    </Button>
                                ))}
                            </div>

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

                            {/* Blur preset dropdown (Glass mode only) */}
                            {uiStyle === "glass" && (
                                <Dropdown
                                    value={blurKey}
                                    onValueChange={setBlurKey}
                                    triggerVariant="ghost"
                                    triggerClassName="px-2.5"
                                    labelVariant="xs"
                                    title={t.header.blurTitle}
                                    icon={<Droplets className="size-3.5 text-muted-foreground" />}
                                    options={blurOptions.map((b) => ({
                                        label: `${t.header.blurPrefix}: ${b.label}`,
                                        value: b.key,
                                    }))}
                                />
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
                                </SubGroup>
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
                    </main>
                </div>

                {/* Modal Demo */}
                <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                    <div className="rounded-3xl glass bg-(--aure-overlay-background)! p-4 md:p-5 flex flex-col gap-4 w-full">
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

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

type Category =
    | "all"
    | "typography"
    | "actions"
    | "inputs"
    | "controls"
    | "feedback"
    | "result"
    | "overlays";

const CATEGORIES: { id: Category; label: string }[] = [
    { id: "all", label: "All" },
    { id: "typography", label: "Typography" },
    { id: "actions", label: "Buttons & Badges" },
    { id: "inputs", label: "Inputs & Pickers" },
    { id: "controls", label: "Controls" },
    { id: "feedback", label: "Progress & Skeleton" },
    { id: "result", label: "Result" },
    { id: "overlays", label: "Overlays & Toasts" },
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
    const [dark, setDark] = useState(false);
    const [uiStyle, setUiStyle] = useState<UIStyle>("glass");
    const [accent, setAccent] = useState<Accent>("default");
    const [blurKey, setBlurKey] = useState<BlurSize>("md");
    const [category, setCategory] = useState<Category>("all");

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
                            aria-label="Preview controls"
                            className="flex items-center gap-1.5 shrink-0"
                        >
                            {/* Surface style switcher (Glass vs Solid) */}
                            <div
                                role="group"
                                aria-label="Surface style"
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
                                            {opt.label}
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
                                        aria-label="Select accent color"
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
                                            Accent Color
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
                                    title="Glass blur intensity"
                                    icon={<Droplets className="size-3.5 text-muted-foreground" />}
                                    options={blurOptions.map((b) => ({
                                        label: `Blur: ${b.label}`,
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
                                    dark ? "Switch to light mode" : "Switch to dark mode"
                                }
                                title={
                                    dark ? "Switch to light mode" : "Switch to dark mode"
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
                        {CATEGORIES.map((cat) => (
                            <Button
                                key={cat.id}
                                size="xs"
                                variant={
                                    category === cat.id ? "primary-active" : "ghost"
                                }
                                onClick={() => setCategory(cat.id)}
                                className="px-3 h-7 shrink-0"
                            >
                                {cat.label}
                            </Button>
                        ))}
                    </div>

                    {/* Main Grid */}
                    <main className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Typography */}
                        {show("typography") && (
                            <Section
                                title="Typography"
                                description="Responsive scale aliases & custom dash syntax ('12-16-24'), inheriting host project font."
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                                    <div className="flex flex-col gap-2">
                                        <Typography variant="2xl" weight="bold">
                                            Heading 2XL
                                        </Typography>
                                        <Typography variant="xl" weight="semibold">
                                            Heading XL
                                        </Typography>
                                        <Typography variant="lg" weight="medium">
                                            Section Title (LG)
                                        </Typography>
                                        <Typography variant="md">
                                            Body text (MD) scales across breakpoints.
                                        </Typography>
                                        <Typography
                                            variant="sm"
                                            className="text-muted-foreground"
                                        >
                                            Secondary copy (SM)
                                        </Typography>
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            Caption / helper (XS) · Micro label (XXS)
                                        </Typography>
                                    </div>

                                    <div className="rounded-2xl glass-sm p-4 flex flex-col gap-2">
                                        <Typography
                                            variant="xxs"
                                            weight="semibold"
                                            className="uppercase tracking-wider text-muted-foreground"
                                        >
                                            Dynamic Scale Prop
                                        </Typography>
                                        <Typography
                                            variant="14-18-24"
                                            weight="semibold"
                                            className="text-primary"
                                        >
                                            variant="14-18-24"
                                        </Typography>
                                        <Typography
                                            variant="xs"
                                            className="text-muted-foreground"
                                        >
                                            Maps hyphen-separated pixel values directly to{" "}
                                            <code>--size-base</code>, <code>--size-sm</code>, and{" "}
                                            <code>--size-md</code>.
                                        </Typography>
                                    </div>
                                </div>
                            </Section>
                        )}

                        {/* Buttons & Badges */}
                        {show("actions") && (
                            <Section
                                title="Button & Badge"
                                description="Glass surfaces, semantic & accent tints, sizes, loading state, and link adapter."
                                className="lg:col-span-2"
                            >
                                <SubGroup label="Button Variants">
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Button variant="primary">Primary</Button>
                                        <Button variant="primary-active">Primary Active</Button>
                                        <Button variant="muted">Muted</Button>
                                        <Button variant="ghost">Ghost</Button>
                                        <Button variant="success">Success</Button>
                                        <Button variant="success-active">Success Active</Button>
                                        <Button variant="warning">Warning</Button>
                                        <Button variant="warning-active">Warning Active</Button>
                                        <Button variant="destructive">Destructive</Button>
                                        <Button variant="destructive-active">Destructive Active</Button>
                                        <Button variant="ghost-destructive">Ghost Destructive</Button>
                                        <Button variant="ghost-warning">Ghost Warning</Button>
                                        <Button variant="ghost-success">Ghost Success</Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label="Buttons with Icons">
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Button leftIcon={<Plus className="size-4" />}>
                                            Create New
                                        </Button>
                                        <Button
                                            variant="primary-active"
                                            rightIcon={<ArrowRight className="size-4" />}
                                        >
                                            Continue
                                        </Button>
                                        <Button
                                            variant="success"
                                            leftIcon={<Check className="size-4" />}
                                        >
                                            Save Changes
                                        </Button>
                                        <Button
                                            variant="warning"
                                            leftIcon={<AlertTriangle className="size-4" />}
                                        >
                                            Review
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            leftIcon={<Trash2 className="size-4" />}
                                        >
                                            Delete
                                        </Button>
                                        <Button
                                            variant="muted"
                                            leftIcon={<Download className="size-4" />}
                                        >
                                            Export
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            leftIcon={<Bell className="size-4" />}
                                            rightIcon={<ArrowRight className="size-3.5" />}
                                        >
                                            Notifications
                                        </Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label="Sizes, States & Links">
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
                                            Trigger Loading
                                        </Button>
                                        <Button disabled>Disabled</Button>
                                        <Button
                                            href="https://example.com"
                                            target="_blank"
                                            rel="noreferrer"
                                            rightIcon={<ExternalLink className="size-3.5" />}
                                        >
                                            Link
                                        </Button>
                                    </div>
                                </SubGroup>

                                <SubGroup label="Badges">
                                    <div className="flex flex-wrap gap-2 items-center">
                                        <Badge withDot variant="default">Default</Badge>
                                        <Badge withDot variant="secondary">Secondary</Badge>
                                        <Badge withDot variant="success">Success</Badge>
                                        <Badge withDot variant="warning">Warning</Badge>
                                        <Badge withDot variant="destructive">Destructive</Badge>
                                        <Badge variant="ghost">Ghost</Badge>
                                        <Badge withDot variant="cherry">Cherry</Badge>
                                        <Badge withDot variant="tangerine">Tangerine</Badge>
                                        <Badge withDot variant="lime">Lime</Badge>
                                        <Badge withDot variant="ocean">Ocean</Badge>
                                        <Badge withDot variant="orchid">Orchid</Badge>
                                        <Badge withDot variant="golden">Golden</Badge>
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
                                title="Inputs, Combobox & Pickers"
                                description="Base UI Field validation, autocomplete LabelInput, Select Dropdown, and Popover."
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            TextInput
                                        </Typography>
                                        <TextInput
                                            placeholder="Type something..."
                                            value={textVal}
                                            onChange={(e) => setTextVal(e.target.value)}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            TextInput (Error state)
                                        </Typography>
                                        <TextInput
                                            placeholder="Email"
                                            value="not-an-email"
                                            onChange={() => {}}
                                            error="Please enter a valid email address"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography as="label" variant="xs" weight="medium">
                                            LabelInput (Combobox)
                                        </Typography>
                                        <LabelInput
                                            placeholder="Pick or type a tag..."
                                            value={labelVal}
                                            onChange={setLabelVal}
                                            options={[
                                                "Design",
                                                "Engineering",
                                                "Next.js",
                                                "React",
                                                "TypeScript",
                                                "Glass UI",
                                            ]}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <Typography variant="xs" weight="medium">
                                            Dropdown & Popup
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
                                                        Open Popup
                                                    </Button>
                                                )}
                                            >
                                                <div className="p-4 w-56 flex flex-col gap-1.5">
                                                    <Typography variant="sm" weight="semibold">
                                                        Glass Popup
                                                    </Typography>
                                                    <Typography
                                                        variant="xs"
                                                        className="text-muted-foreground"
                                                    >
                                                        Positioned via Base UI Popover with z-9999.
                                                    </Typography>
                                                </div>
                                            </Popup>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <Typography as="label" variant="xs" weight="medium">
                                        TextArea
                                    </Typography>
                                    <TextArea
                                        rows={3}
                                        placeholder="Write a longer note..."
                                        value={areaVal}
                                        onChange={(e) => setAreaVal(e.target.value)}
                                    />
                                </div>
                            </Section>
                        )}

                        {/* Controls */}
                        {show("controls") && (
                            <Section
                                title="Toggle, Checkbox & Slider"
                                description="Pure-CSS animated Checkbox, Base UI Switch, and stepped Slider."
                            >
                                <SubGroup label="Toggle (Switch)">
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
                                                    Disabled
                                                </Typography>
                                            }
                                        />
                                    </div>
                                </SubGroup>

                                <SubGroup label="Checkbox">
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

                                <SubGroup label={`Slider — ${sliderVal}%`}>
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
                                title="Progress & Skeleton"
                                description="Linear thumb progress, circular & multi-segment rings, and shimmer skeletons."
                            >
                                <SubGroup label={`Linear Progress — ${progressVal}%`}>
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

                                <SubGroup label="Circular Progress">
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
                                                    label: "Focus",
                                                },
                                                {
                                                    value: segReview,
                                                    color: "var(--accent-ocean)",
                                                    label: "Review",
                                                },
                                                {
                                                    value: segBreak,
                                                    color: "var(--accent-lime)",
                                                    label: "Break",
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
                                                    Focus: {segFocus}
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
                                                    Review: {segReview}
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
                                                    Break: {segBreak}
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
                                                    Gap: {segGap}°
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

                                <SubGroup label="Skeleton">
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
                                title="Result"
                                description="Status & empty-state card with optional icon, title, description, actions, and Skeleton loading state."
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <Result loading />

                                    <Result
                                        variant="success"
                                        icon={<CheckCircle2 />}
                                        title="Verification Complete"
                                        description="Your account and workspace settings are up to date."
                                    >
                                        <Button size="xs" variant="success">
                                            Continue
                                        </Button>
                                    </Result>

                                    <Result
                                        variant="error"
                                        icon={<XCircle />}
                                        title="Failed to Fetch Data"
                                        description="We couldn't reach the server. Please check your connection and try again."
                                    >
                                        <Button
                                            size="xs"
                                            variant="destructive"
                                            leftIcon={<RefreshCw className="size-3.5" />}
                                        >
                                            Retry
                                        </Button>
                                    </Result>

                                    <Result
                                        variant="warning"
                                        icon={<AlertTriangle />}
                                        title="Rate Limit Approaching"
                                        description="You have used 90% of your monthly API quota."
                                    />

                                    <Result
                                        icon={<Inbox />}
                                        title="No Items Found"
                                        description="Try adjusting your filters or create a new item to get started."
                                    >
                                        <Button size="xs" leftIcon={<Plus className="size-3.5" />}>
                                            New Item
                                        </Button>
                                    </Result>

                                    <Result
                                        title="Title Only"
                                        description="Icon, title, and description are all optional."
                                    />
                                </div>
                            </Section>
                        )}

                        {/* Overlays & Toasts */}
                        {show("overlays") && (
                            <Section
                                title="Overlays, Tooltip, ClickToCopy & Toaster"
                                description="Base UI dialogs, tooltip trigger merging, clipboard helper, and zero-Zustand toast stack."
                                className="lg:col-span-2"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <SubGroup label="Dialogs, Tooltip & Clipboard">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Button onClick={() => setModalOpen(true)}>
                                                Open Modal
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                onClick={() => setConfirmOpen(true)}
                                            >
                                                Confirm Dialog
                                            </Button>
                                            <ItemTooltip
                                                title="Glass Tooltip"
                                                subtitle="Preserves trigger onClick handlers"
                                            >
                                                <Button
                                                    variant="muted"
                                                    leftIcon={<Info className="size-4" />}
                                                >
                                                    Hover Me
                                                </Button>
                                            </ItemTooltip>
                                            <ClickToCopy text="bun add @aure/ui" />
                                        </div>
                                    </SubGroup>

                                    <SubGroup label="Toast Queue">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Button
                                                size="xs"
                                                variant="success"
                                                onClick={() =>
                                                    toast.success("Saved successfully!")
                                                }
                                            >
                                                Success
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="destructive"
                                                onClick={() =>
                                                    toast.error("Something went wrong")
                                                }
                                            >
                                                Error
                                            </Button>
                                            <Button
                                                size="xs"
                                                variant="warning"
                                                onClick={() =>
                                                    toast.warning("Check your settings")
                                                }
                                            >
                                                Warning
                                            </Button>
                                            <Button
                                                size="xs"
                                                onClick={() =>
                                                    toast.info("Zero-Zustand toast stack")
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
                                                            loading: "Deploying package...",
                                                            success: "Package published!",
                                                            error: "Failed",
                                                        }
                                                    )
                                                }
                                            >
                                                Promise
                                            </Button>
                                        </div>
                                    </SubGroup>
                                </div>
                            </Section>
                        )}

                        {/* Accordion & Collapsible */}
                        {show("controls") && (
                            <Section
                                title="Accordion & Collapsible"
                                description="Animated expand/collapse sections built on Base UI Accordion and Collapsible."
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <SubGroup label="Accordion">
                                        <Accordion defaultValue={["item-1"]}>
                                            <AccordionItem value="item-1">
                                                <AccordionTrigger>
                                                    <Typography variant="sm" weight="medium">
                                                        Glass & Solid Modes
                                                    </Typography>
                                                </AccordionTrigger>
                                                <AccordionPanel>
                                                    <Typography variant="xs" className="text-muted-foreground">
                                                        Switches cleanly via data-style=&quot;solid&quot; with zero JS theme state.
                                                    </Typography>
                                                </AccordionPanel>
                                            </AccordionItem>
                                            <AccordionItem value="item-2">
                                                <AccordionTrigger>
                                                    <Typography variant="sm" weight="medium">
                                                        Smooth Height Animation
                                                    </Typography>
                                                </AccordionTrigger>
                                                <AccordionPanel>
                                                    <Typography variant="xs" className="text-muted-foreground">
                                                        Uses Base UI --accordion-panel-height and data-starting-style / data-ending-style.
                                                    </Typography>
                                                </AccordionPanel>
                                            </AccordionItem>
                                            <AccordionItem value="item-3" disabled>
                                                <AccordionTrigger>
                                                    <Typography variant="sm" weight="medium">
                                                        Disabled Item
                                                    </Typography>
                                                </AccordionTrigger>
                                                <AccordionPanel>
                                                    <Typography variant="xs" className="text-muted-foreground">
                                                        This item cannot be toggled.
                                                    </Typography>
                                                </AccordionPanel>
                                            </AccordionItem>
                                        </Accordion>
                                    </SubGroup>

                                    <SubGroup label="Collapsible">
                                        <div className="rounded-3xl glass p-4">
                                            <Collapsible defaultOpen>
                                                <CollapsibleTrigger>
                                                    <Typography variant="sm" weight="medium">
                                                        Chapter 1: Getting Started
                                                    </Typography>
                                                </CollapsibleTrigger>
                                                <CollapsiblePanel>
                                                    <div className="pt-3 flex flex-col gap-2">
                                                        <Typography variant="xs" className="text-muted-foreground">
                                                            Standalone collapsible for custom cards or chapter lists.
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
                            title="Glass Modal"
                            onClose={() => setModalOpen(false)}
                        />
                        <Typography variant="sm" className="text-muted-foreground">
                            Built on Base UI Dialog with blurred backdrop, keyboard Escape,
                            and outside-click handling.
                        </Typography>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setModalOpen(false)}>
                                Close
                            </Button>
                            <Button
                                onClick={() => {
                                    setModalOpen(false);
                                    toast.success("Confirmed from modal");
                                }}
                            >
                                Done
                            </Button>
                        </div>
                    </div>
                </Modal>

                {/* ConfirmDialog Demo */}
                <ConfirmDialog
                    open={confirmOpen}
                    onClose={() => setConfirmOpen(false)}
                    title="Delete item?"
                    description="Type anything below to enable confirmation."
                    confirmText="Delete"
                    cancelText="Cancel"
                    confirmVariant="destructive"
                    confirmIcon={<Trash2 className="size-4" />}
                    confirmInput={{
                        placeholder: "Type DELETE to confirm",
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
                        toast.success("Deleted!");
                    }}
                />
            </div>
        </UIProvider>
    );
}

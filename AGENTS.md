# `@aure/ui` — AI Agent Maintainer Guide

`@aure/ui` is a Glass/Solid UI component library for **React (`^18 || ^19`)**, **Next.js (App Router & Pages)**, and **TypeScript**, built on **Tailwind CSS v4** and **`@base-ui/react`**.

Use this document when **working on and maintaining** this repository. (For agents using `@aure/ui` in consumer applications, see `USAGE.md`.)

---

## 1. Key Architectural Characteristics

- **Tailwind CSS v4 native**: Uses `@theme`, `@utility`, `@custom-variant`, and CSS custom properties. All distributed CSS entry points include `@source ".";` so Tailwind v4 scans `dist/` automatically.
- **Dual surface modes (Glass & Solid)**:
  - **Glass** (default): Translucent surfaces with `backdrop-filter: blur(...)` and a 1px gradient glass rim (`::before` mask).
  - **Solid**: Opaque surfaces (`0px` blur, `backdrop-filter: none`) sharing the same component APIs and rim geometry.
- **Zero theme-provider JS / zero Zustand**: Theme (`dark`), surface style (`data-style`), accent (`data-accent`), and glass variables (`--glass-background`, `--glass-blur`, `--glass-saturation`) are controlled purely via CSS classes/attributes/variables. Toasts use a built-in `useSyncExternalStore` store.
- **SSR & Next.js App Router ready**: Interactive components include `"use client"` directives preserved during bundling; `Toaster` and portals guard against SSR (`typeof document === "undefined"`).
- **Host-inherited typography**: No fonts are bundled; components inherit the host app's `font-family`.
- **Tree-shakeable ESM**: Supports both root barrel imports (`@aure/ui`) and subpath imports (`@aure/ui/button`, `@aure/ui/modal`, etc.).

---

## 2. Installation & Setup in Consumer Apps

### Step 1: Import Styles in Global CSS

In your app's CSS entry (`src/index.css` for Vite, `app/globals.css` for Next.js), import Tailwind CSS v4 first, then **one** `@aure/ui` stylesheet:

```css
@import "tailwindcss";

/* Option A (recommended): Glass by default + runtime [data-style="solid"] switching */
@import "@aure/ui/styles.css";

/* Option B: Glass only (smaller CSS, no [data-style="solid"] rules) */
/* @import "@aure/ui/glass.css"; */

/* Option C: Solid only (unscoped to :root/.dark, no blur/opacity) */
/* @import "@aure/ui/solid.css"; */
```

Set base canvas colors on `html, body` (or root wrapper):

```css
html,
body {
  background: var(--background);
  color: var(--foreground);
}
```

### Step 2: Wrap Root with `UIProvider` & Mount `Toaster`

`UIProvider` is optional unless you want `<Button href="/internal">` to render your framework's router link (e.g., `next/link`). Mount `<Toaster />` once at the root if using `toast` or `ClickToCopy`.

```tsx
// Next.js App Router: app/providers.tsx
"use client";

import Link from "next/link";
import { UIProvider, Toaster } from "@aure/ui";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider linkComponent={Link}>
      {children}
      <Toaster />
    </UIProvider>
  );
}
```

---

## 3. Package Exports & Subpath Imports

Always prefer named imports (works identically from `@aure/ui` and every subpath):

| Import Path | Exports |
| --- | --- |
| `@aure/ui` | All components, `UIProvider`, `useUIContext`, `toast`, `useToasts`, `addToast`, `exitToast`, `cn`, tokens, and all TypeScript types |
| `@aure/ui/accordion` | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionPanel`, `AccordionProps`, `AccordionItemProps`, `AccordionTriggerProps`, `AccordionPanelProps` |
| `@aure/ui/avatar` | `Avatar`, `AvatarGroup`, `AvatarProps`, `AvatarGroupProps`, `AvatarSize`, `AvatarDirection` |
| `@aure/ui/badge` | `Badge`, `BadgeProps`, `BadgeSize`, `BadgeVariant` |
| `@aure/ui/breadcrumbs` | `Breadcrumbs`, `BreadcrumbsList`, `BreadcrumbsItem`, `BreadcrumbsLink`, `BreadcrumbsPage`, `BreadcrumbsSeparator`, `BreadcrumbsEllipsis`, `BreadcrumbsProps`, `BreadcrumbsListProps`, `BreadcrumbsItemProps`, `BreadcrumbsLinkProps`, `BreadcrumbsPageProps`, `BreadcrumbsSeparatorProps`, `BreadcrumbsEllipsisProps`, `BreadcrumbsSize`, `BreadcrumbsVariant`, `BreadcrumbItemData` |
| `@aure/ui/button` | `Button`, `ButtonProps`, `ButtonSize`, `ButtonVariant`, `LinkButtonProps`, `NativeButtonProps` |
| `@aure/ui/checkbox` | `Checkbox`, `CheckboxProps`, `CheckboxSize` |
| `@aure/ui/circular-progress-bar` | `CircularProgressBar`, `CircularProgressBarProps`, `CircularProgressSegment` |
| `@aure/ui/click-to-copy` | `ClickToCopy`, `ClickToCopyProps` |
| `@aure/ui/collapsible` | `Collapsible`, `CollapsibleTrigger`, `CollapsiblePanel`, `CollapsibleProps`, `CollapsibleTriggerProps`, `CollapsiblePanelProps` |
| `@aure/ui/color-picker` | `ColorPicker`, `ColorPickerProps`, `ColorOption` |
| `@aure/ui/dialog` | `ConfirmDialog`, `ConfirmDialogProps` |
| `@aure/ui/dropdown` | `Dropdown`, `DropdownProps`, `DropdownOption`, `DropdownValue`, `DropdownSize` |
| `@aure/ui/file-upload` | `FileUpload`, `FileUploadProps`, `ExistingFile`, `FilePreviewKind` |
| `@aure/ui/form-field` | `FormField`, `FormFieldProps` |
| `@aure/ui/item-tooltip` | `ItemTooltip`, `ItemTooltipProps` |
| `@aure/ui/label-input` | `LabelInput`, `LabelInputProps`, `LabelInputSize` |
| `@aure/ui/modal` | `Modal`, `ModalWrapper`, `ModalHeader`, `ModalProps`, `ModalSize`, `ModalHeaderProps` |
| `@aure/ui/pagination` | `Pagination`, `getPaginationItems`, `PaginationProps`, `PaginationSize`, `PaginationVariant`, `PaginationItem` |
| `@aure/ui/password-input` | `PasswordInput`, `PasswordInputProps` |
| `@aure/ui/popup` | `Popup`, `PopupProps` |
| `@aure/ui/progress-bar` | `ProgressBar`, `ProgressBarProps`, `ProgressBarSize` |
| `@aure/ui/provider` | `UIProvider`, `useUIContext`, `UIProviderProps`, `UIProviderValue`, `UILinkComponent`, `UILinkProps` |
| `@aure/ui/result` | `Result`, `ResultProps`, `ResultVariant` |
| `@aure/ui/skeleton` | `Skeleton`, `SkeletonProps` |
| `@aure/ui/slider` | `Slider`, `SliderProps` |
| `@aure/ui/table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `TableEmpty`, `TableLoading`, `TableToolbar`, `TablePagination`, `DataTable`, and all table/data-table TypeScript types |
| `@aure/ui/tabs` | `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`, `TabsProps`, `TabsListProps`, `TabsTabProps`, `TabsPanelProps`, `TabsSize`, `TabsOrientation` |
| `@aure/ui/text-area` | `TextArea`, `TextAreaProps` |
| `@aure/ui/text-input` | `TextInput`, `TextInputProps`, `TextInputSize` |
| `@aure/ui/toast` | `toast`, `useToasts`, `addToast`, `exitToast`, `Toast`, `ToastAction`, `ToastOptions`, `ToastStatus` |
| `@aure/ui/toaster` | `Toaster`, `ToasterProps` |
| `@aure/ui/toggle` | `Toggle`, `ToggleProps`, `ToggleSize` |
| `@aure/ui/typography` | `Typography`, `TypographyProps`, `TypographyVariant`, `TypographyWeight`, `TypographyPredefinedVariant` |
| `@aure/ui/cn` | `cn` |
| `@aure/ui/tokens` | `accentOptions`, `blurOptions`, `saturationOptions`, `glassDefaults`, `styleOptions`, `Accent`, `BlurSize`, `SaturationLevel`, `UIStyle` |
| `@aure/ui/styles.css` | Full stylesheet (Base + Glass + Solid `[data-style="solid"]` + Toaster animations) |
| `@aure/ui/glass.css` | Standalone Glass stylesheet |
| `@aure/ui/solid.css` | Standalone Solid stylesheet |

---

## 4. Styling, Theming & Design Tokens

### Theme Controls (HTML Attributes & Classes)

All theme switches work on `<html>` (`document.documentElement`) or on a scoped container:

1. **Dark Mode** (`@custom-variant dark (&:where(.dark, .dark *));`):
   - Add/remove `.dark` class on `<html>`.
2. **Surface Style** (when importing `@aure/ui/styles.css`):
   - `data-style="glass"` (default) or `data-style="solid"` on `<html>` or any container.
   - Individual components also accept `surfaceStyle?: UIStyle` (`"glass" | "solid"`) to override the global/inherited surface style (including on portaled overlays).
3. **Accent Color**:
   - `data-accent="<accent>"` where `<accent>` is one of:
     - `"default"` (Lavender, fallback when omitted)
     - `"cherry"`
     - `"tangerine"`
     - `"lime"`
     - `"ocean"`
     - `"orchid"`
     - `"golden"`
   - Updates `--primary`, `--primary-foreground`, and `--ring` automatically for light/dark and glass/solid modes.
4. **Glass Surface Variables** (Glass mode):
   - **Background Color**: Override `--glass-background` and `--glass-background-sm` (default `rgba(255, 255, 255, 0.08)` in both light and dark).
   - **Blur Intensity**: Override `--glass-blur` (used by `glass` / `app-blur`, default `12px`) and `--glass-blur-sm` (used by `glass-sm`, default `8px`). Predefined levels in `blurOptions` (`@aure/ui/tokens`): `none` (`0px`), `xs` (`2px`), `sm` (`4px`), `md` (`8px`), `lg` (`12px`), `xl` (`16px`), `2xl` (`24px`), `3xl` (`32px`).
   - **Saturation**: Override `--glass-saturation` (default `150%`). Predefined levels in `saturationOptions` (`@aure/ui/tokens`): `none` (`0%`), `muted` (`75%`), `normal` (`100%`), `default` (`150%`), `vivid` (`180%`), `rich` (`220%`), `max` (`300%`).

### Tailwind `@theme` Color Tokens

Available as standard Tailwind classes (`bg-*`, `text-*`, `border-*`, `ring-*`, etc.):

- **Core**: `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `border`, `input`, `ring`, `sidebar`, `sidebar-foreground`
- **Status**: `destructive`, `destructive-foreground`, `success`, `success-foreground`, `warning`, `warning-foreground`
- **Accents**: `cherry`, `tangerine`, `lime-accent` *(note: named `lime-accent` to avoid colliding with Tailwind's built-in `lime`)*, `ocean`, `orchid`, `golden`

### Custom `@utility` & Helper CSS Classes

- **Surface utilities**:
  - `glass` — Standard glass/solid container (`--glass-background`, `--glass-blur` `12px`, `--glass-shadow`, 1px corner-swept rim via `::before`). Always pair with a radius class like `rounded-3xl` (`::before` uses `border-radius: inherit`). Sets `position: relative` automatically unless `.fixed`, `.absolute`, or `.sticky` is present.
  - `glass-sm` — Compact glass/solid surface (`--glass-background-sm`, `--glass-blur-sm` `8px`, `--glass-shadow-sm`).
  - `app-blur` — Applies only backdrop blur (`--glass-backdrop-filter` / `--glass-blur`).
  - `glass-overlay` — Clamps `--glass-backdrop-filter` and `--glass-backdrop-filter-sm` to at least `8px` (`md`) blur in Glass mode (for floating overlays/popups/banners), while preserving higher blur settings and `none` in Solid mode.
- **Layout utilities**:
  - `flex-center` (`flex justify-center items-center`)
  - `flex-center-between` (`flex justify-between items-center`)
  - `flex-row-center` (`flex flex-row items-center`)
  - `dir-ltr` / `dir-rtl`
- **Other helpers**:
  - `.scrollbar-hide` / `.scrollbar-none` — Hides scrollbars across browsers.
  - `.app_gradient` — Vertical background gradient in Glass; solid `--background` in `[data-style="solid"]`.
  - `.app_shadow` / `.app_shadow_sm` — Inset highlights in Glass; `--glass-shadow` in `[data-style="solid"]`.

### Semantic Surface CSS Variables

Use these when building custom containers that must adapt cleanly between Glass/Solid and Light/Dark:

- `bg-(--aure-inset-background)!` — Recessed inputs, tracks, skeletons
- `bg-(--aure-thumb-background)!` — Progress thumbs

> **Important CSS Specificity Tip**: Because `glass` and `glass-sm` set `background-color`, append Tailwind's `!` important modifier (e.g., `bg-(--aure-inset-background)!`) when overriding the background of a `glass` / `glass-sm` element. Also avoid using Tailwind `before:*` classes on `glass` / `glass-sm` elements because `::before` renders the perimeter rim.

> **Nested `backdrop-filter` Tip (Glass Controls inside Glass Cards)**: In Chromium, an ancestor with `backdrop-filter` (such as `glass` on a card or `<section>` wrapper) creates a **Backdrop Root** that blocks nested `backdrop-filter` elements (like `Slider` or `Toggle` thumbs while grabbing/dragging) from blurring. When building a glass container that hosts `Slider`, `Toggle`, or other inner glass elements, keep the wrapper `relative` without `glass` and render `glass` on a sibling background layer (`<div aria-hidden="true" className="glass absolute inset-0 -z-10 rounded-[inherit] pointer-events-none" />`), as done in `Popup`. For custom tracks under a glass thumb, also disable `backdrop-filter` on the track (`[backdrop-filter:none]! [-webkit-backdrop-filter:none]!`) and inset inner fills (`inset-px`) so they don't paint over the 1px glass rim.

> **Animations & Backdrop Root Tip (Glass Overlays)**: Never put `opacity < 1` (including `opacity-0` → `opacity-100` enter/exit transitions), `isolate` (`isolation: isolate`), or `will-change: opacity` on an ancestor of a `glass` / `glass-sm` element, and avoid `opacity: 0` + `transform` transitions on the `glass` element itself. Those create a Backdrop Root or trigger Chromium compositor deferral, causing `backdrop-filter` to disappear until the animation finishes (or stay permanently unblurred). Animate `transform` (`scale` / `translate`) only, as in `Popup`, `Dropdown`, `LabelInput`, `ItemTooltip`, and `Toaster`.

### JS Token Exports (`@aure/ui/tokens`)

- `accentOptions`: Array of `{ id, label, light, dark, foreground, glass, solid }` (typed as `Accent`).
- `blurOptions`: Array of `{ key, label, value }` (typed as `BlurSize`).
- `saturationOptions`: Array of `{ key, label, value }` (typed as `SaturationLevel`).
- `glassDefaults`: Default values for `--glass-blur`, `--glass-blur-sm`, `--glass-saturation`, and light/dark `--glass-background` / `--glass-background-sm`.
- `styleOptions`: `[{ id: "glass", label: "Glass" }, { id: "solid", label: "Solid" }]` (typed as `UIStyle`).

### `cn` Utility (`@aure/ui/cn`)

`cn(...inputs: ClassValue[])` — wraps `clsx` + `tailwind-merge`.

---

## 5. Component Reference

> **Per-component `surfaceStyle`**: All UI components accept an optional `surfaceStyle?: UIStyle` (`"glass" | "solid"`) prop (when using `@aure/ui/styles.css`) to override the inherited surface style, including on portaled overlays.

### `UIProvider` & `useUIContext` (`@aure/ui/provider`)

Optional root context for router link integration.

- **Props (`UIProviderProps`)**:
  - `linkComponent?: UILinkComponent` (`ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode }>`)
  - `children: ReactNode`
- **Hook**: `useUIContext(): UIProviderValue`

---

### `Typography` (`@aure/ui/typography`)

Responsive text component driven by CSS custom properties (`--size-base` through `--size-2xl` at breakpoints `640px`, `768px`, `1024px`, `1280px`, `1536px`).

- **Props (`TypographyProps`, extends `Omit<HTMLAttributes<HTMLElement>, "color">`)**:
  - `variant?: TypographyVariant` (default `"md"`):
    - Predefined (`base-sm-md` px): `"xxs"` (`10-11-12`), `"xs"` (`11-12-14`), `"sm"` (`12-14-16`), `"md"` (`12-16-20`), `"lg"` (`14-18-24`), `"xl"` (`20-24-30`), `"2xl"` (`24-30-36`), `"3xl"` (`30-36-48`).
    - Custom dash scale (up to 6 hyphen-separated pixel numbers): e.g. `"12-14-16-18"` maps to `--size-base`, `--size-sm`, `--size-md`, `--size-lg`, `--size-xl`, `--size-2xl`.
  - `weight?: "thin" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold"`
    - Defaults: `"normal"` (`xxs`..`md` & custom), `"medium"` (`lg`), `"semibold"` (`xl`), `"bold"` (`2xl`), `"extrabold"` (`3xl`).
  - `as?: ElementType`
    - Defaults to `"p"` for `"md"`, `"lg"`, `"xl"`, `"2xl"`, `"3xl"`; defaults to `"span"` for `"xxs"`, `"xs"`, `"sm"` and custom string variants. Always pass `as="h1"`..`"h6"` or `as="p"` when using a custom string variant for block text.
  - `className?`, `style?`, `children?`

```tsx
<Typography as="h1" variant="2xl">Dashboard</Typography>
<Typography variant="14-16-18" weight="medium" as="p">Custom scale</Typography>
```

---

### `Button` (`@aure/ui/button`)

Pill-shaped button with optical edge spacing, concentric icon support, loading state, and automatic link rendering (`@base-ui/react/button` for native buttons; `linkComponent` or `<a>` when `href` is passed).

- **Props (`ButtonProps = LinkButtonProps | NativeButtonProps`)**:
  - `variant?: ButtonVariant` (default `"primary"`):
    - Glass/tinted: `"primary"`, `"primary-active"`, `"success"`, `"success-active"`, `"warning"`, `"warning-active"`, `"destructive"`, `"destructive-active"`
    - Solid/minimal: `"muted"`, `"ghost"`, `"ghost-destructive"`, `"ghost-warning"`, `"ghost-success"`, `"none"`
  - `size?: ButtonSize` (default `"sm"`):
    - Text/pill sizes: `"xs"` (`24px` min-h), `"sm"` (`32px`), `"md"` (`40px`), `"lg"` (`48px`)
    - Square icon-only sizes: `"icon-xs"`, `"icon-sm"`, `"icon"`, `"icon-lg"`
  - `loading?: boolean` — Replaces content with a spinning `Loader2`, sets `disabled`/`aria-disabled`, and keeps `focusableWhenDisabled` on native buttons.
  - `leftIcon?: ReactNode`, `rightIcon?: ReactNode`, `topIcon?: ReactNode`, `bottomIcon?: ReactNode` — Horizontal and/or vertical icon slots. Passing `topIcon` or `bottomIcon` stacks the button vertically (`.aure-button--vertical`) with balanced block/inline spacing and concentric corner curvature; if `leftIcon`/`rightIcon` are also present, the middle row wraps them inside `.aure-button__content`.
  - `href?: string` — Turns the button into a link (`disabled` is disallowed on `LinkButtonProps` by TypeScript). External URLs (`http(s)://`, `mailto:`, `tel:`, `tg:`, `chrome:`, `about:`, `moz-extension:`) always use `<a>`; internal paths use `UIProvider`'s `linkComponent` if provided.
  - All standard `<button>` attributes (when no `href`) or `<a>` attributes (when `href` is set).
- **Notes**:
  - Custom `p-*`/`px-*`/`pl-*`/`ps-*`/`pr-*`/`pe-*` classes in `className` automatically disable internal optical edge margins on the corresponding side so padding isn't doubled.
  - Supports `.aure-button__icon-container` on icon children for a concentric circular icon badge inside the pill.

```tsx
<Button variant="primary-active" size="md" leftIcon={<Plus className="size-4" />}>
  Create
</Button>
<Button topIcon={<ThumbsUp className="size-4" />}>42</Button>
<Button bottomIcon={<ThumbsDown className="size-4" />}>3</Button>
<Button size="icon" variant="ghost" aria-label="Settings">
  <Settings className="size-4" />
</Button>
<Button href="/docs" variant="muted">Docs</Button>
```

---

### `Avatar` & `AvatarGroup` (`@aure/ui/avatar`)

Circular user/icon avatar built on `@base-ui/react/avatar` (`Avatar.Root`, `Avatar.Image`, `Avatar.Fallback`) with `glass-sm` surface styling, automatic initials/icon fallback, and stacked `AvatarGroup` support.

- **Exports**: `Avatar`, `AvatarGroup`, `AvatarProps`, `AvatarGroupProps`, `AvatarSize`, `AvatarDirection`
- **`AvatarProps` (extends `HTMLAttributes<HTMLSpanElement>`)**:
  - `src?: string | null`
  - `alt?: string` (default `""`) — Used for image `alt` and automatic 1–2 character initials when `fallback` is omitted; empty `alt` falls back to `<User />`.
  - `fallback?: ReactNode`
  - `size?: AvatarSize` (`"xs" | "sm" | "md" | "lg" | "xl"`, default `"md"`; inherits from `AvatarGroup` context when omitted)
  - `fallbackClassName?: string`, `imageClassName?: string`
  - `imageProps?: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">`
  - `surfaceStyle?: UIStyle`
- **`AvatarGroupProps` (extends `HTMLAttributes<HTMLDivElement>`)**:
  - `children: ReactNode` (required)
  - `max?: number` (default `3`) — Truncates visible avatars and renders a `+N` overflow `Avatar`.
  - `size?: AvatarSize` (default `"md"`) — Propagated to child `Avatar`s via context and applied to the `+N` indicator.
  - `direction?: AvatarDirection` (`"horizontal" | "vertical"`, default `"horizontal"`)
  - `surfaceStyle?: UIStyle`
  - `overflowClassName?: string`

```tsx
<AvatarGroup size="sm" max={5}>
  <Avatar src="/react.svg" alt="React" />
  <Avatar src="/ts.svg" alt="TypeScript" />
  <Avatar alt="Tailwind CSS" />
</AvatarGroup>
```

---

### `Badge` (`@aure/ui/badge`)

Rounded status/tag pill using `glass-sm` (except `"ghost"`) and `Typography`.

- **Props (`BadgeProps`, extends `HTMLAttributes<HTMLDivElement>`)**:
  - `variant?: BadgeVariant` (default `"default"`):
    - Semantic: `"default"`, `"secondary"`, `"destructive"`, `"warning"`, `"success"`, `"ghost"`
    - Accent colors: `"cherry"`, `"tangerine"`, `"lime"`, `"ocean"`, `"orchid"`, `"golden"`
  - `size?: "xs" | "sm" | "md" | "lg"` (default `"md"`)
  - `withDot?: boolean` (default `false`) — Renders a colored leading dot.
  - `leftIcon?: ReactNode`, `rightIcon?: ReactNode` — Leading/trailing icons sized automatically by `size` (`10px`, `12px`, `14px`, `16px` for `xs`, `sm`, `md`, `lg`). Custom horizontal padding utilities (`p-*`, `px-*`, `pl-*`, `ps-*`, `pr-*`, `pe-*`) in `className` automatically disable internal optical edge margins on the corresponding side.
  - `children: ReactNode`

```tsx
<Badge variant="ocean" size="sm" withDot>Beta</Badge>
```

---

### `TextInput` (`@aure/ui/text-input`)

Single-line input wrapped in `@base-ui/react/field` (`Field.Root`) and `@base-ui/react/input`, with `glass-sm` container and error display.

- **Props (`TextInputProps`, extends `Omit<InputHTMLAttributes<HTMLInputElement>, "size">`)**:
  - `size?: TextInputSize` (`"xs" | "sm" | "md" | "lg"`, default `"md"` — `24px`, `32px`, `40px`, `48px` heights matching `Button`)
  - `leftIcon?: ReactNode`, `rightIcon?: ReactNode` — Non-interactive leading/trailing icon slots.
  - `leftAction?: ReactNode`, `rightAction?: ReactNode` — Interactive leading/trailing action slots (e.g., `Button`).
  - `error?: string` — Marks field invalid (`data-invalid:text-destructive`) and renders an error `Typography` below.
  - `errorClassName?: string` — Custom classes for the error `Typography` (e.g., `text-center`, `text-warning`).
  - `wrapperClassName?: string` — Classes for the `glass-sm` input container.
  - `children?: ReactNode` — Rendered inside the `glass-sm` wrapper after `rightAction`.
  - Forwards `ref` to `<input>`.

---

### `PasswordInput` (`@aure/ui/password-input`)

Password input built on `TextInput` with an embedded visibility toggle `Button` (`EyeIcon` / `EyeOffIcon`) and `forwardRef` support (`react-hook-form` compatible).

- **Props (`PasswordInputProps`, extends `TextInputProps`)**:
  - Supports all `TextInputProps` (`error`, `errorClassName`, `wrapperClassName`, `surfaceStyle`, and native `<input>` attributes).
  - Spreads `...props` before `type={isVisible ? "text" : "password"}` so passing `type="password"` does not break the visibility toggle.

---

### `FormField` (`@aure/ui/form-field`)

Form layout wrapper with label, optional required asterisk, right-aligned helper description, and string or `react-hook-form` `FieldError` error display.

- **Props (`FormFieldProps`, extends `HTMLAttributes<HTMLDivElement>`)**:
  - `label?: string`
  - `required?: boolean` (default `false`)
  - `hideLabel?: boolean` (default `false`)
  - `description?: string`
  - `error?: string | { message?: string } | null`
  - `htmlFor?: string`
  - `surfaceStyle?: UIStyle`
  - `children: ReactNode` (required)

---

### `FileUpload` (`@aure/ui/file-upload`)

Drag-and-drop and click-to-browse file uploader supporting single/multi-file modes, existing remote assets (`currentFile`), client-side `accept` and `maxSize` validation, inline previews (image/video/PDF/document), and an expandable `ModalWrapper` preview dialog.

- **Exports**: `FileUpload`, `FileUploadProps`, `ExistingFile`, `FilePreviewKind`
- **Props (`FileUploadProps`, extends `Omit<HTMLAttributes<HTMLDivElement>, "onChange">`)**:
  - `files?: File[]`, `onChange?: (files: File[]) => void`
  - `multiple?: boolean` (default `false`)
  - `accept?: string`, `maxSize?: number`
  - `currentFile?: string | ExistingFile | null`, `currentFileLabel?: string`, `onRemoveCurrentFile?: () => void`
  - `enablePreviewModal?: boolean` (default `true`)
  - `loading?: boolean`, `disabled?: boolean`
  - `placeholder?: string`, `dropzoneClassName?: string`, `topRightAction?: ReactNode`
  - `surfaceStyle?: UIStyle`

---

### `TextArea` (`@aure/ui/text-area`)

Multi-line textarea wrapped in `@base-ui/react/field` with `glass bg-(--aure-inset-background)!`, `resize-none`, and `scrollbar-none`.

- **Props (`TextAreaProps`, extends `TextareaHTMLAttributes<HTMLTextAreaElement>`)**:
  - `error?: string`
  - `errorClassName?: string`
  - `wrapperClassName?: string`
  - `children?: ReactNode` — Rendered inside the wrapper after `<textarea>`.
  - Forwards `ref` to `<textarea>`.

---

### `LabelInput` (`@aure/ui/label-input`)

Autocomplete / combobox text input built on `@base-ui/react/combobox` and `@base-ui/react/field`. Filters `options` case-insensitively by substring while allowing free-text values.

- **Props (`LabelInputProps`, extends `Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "size">`)**:
  - `value: string` (required)
  - `onChange: (value: string) => void` (required — **receives `string`, not `ChangeEvent`**)
  - `options: string[]` (required)
  - `size?: LabelInputSize` (`"xs" | "sm" | "md" | "lg"`, default `"md"`)
  - `leftIcon?: ReactNode`, `rightIcon?: ReactNode`, `leftAction?: ReactNode`, `rightAction?: ReactNode`
  - `error?: string`
  - `errorClassName?: string`
  - `wrapperClassName?: string`
  - Forwards `ref` to `<input>`.

```tsx
<LabelInput
  value={tag}
  onChange={setTag}
  options={["Design", "Engineering", "TypeScript"]}
  placeholder="Choose or type a tag..."
/>
```

---

### `Dropdown` (`@aure/ui/dropdown`)

Generic select menu built on `@base-ui/react/select` (`modal={false}`), using `Button` for trigger/items and a sibling `glass` popup at `z-9999`.

- **Props (`DropdownProps<T extends DropdownValue = DropdownValue>`, where `DropdownValue = string | number | boolean | undefined`)**:
  - `value: T` (required)
  - `options: readonly DropdownOption<T>[]` (required — `{ label: string; value: T }`)
  - `onValueChange?: (value: T) => void`
  - `placeholder?: string` (default `"Select..."`)
  - `triggerVariant?: "primary" | "ghost"` (default `"primary"`)
  - `hideLabel?: boolean` (default `false` — renders an `"icon-sm"` trigger button)
  - `icon?: ReactNode` — Replaces default animated `ChevronDownIcon`.
  - `leftIcon?: ReactNode` — Optional leading icon inside the trigger button.
  - `triggerClassName?: string`
  - `labelVariant?: TypographyVariant` (default `"xxs"`)
  - `side?: "top" | "right" | "bottom" | "left"` (default `"bottom"`)
  - `align?: "start" | "center" | "end"` (default `"end"`)
  - `sideOffset?: number` (default `4`)
  - `collisionPadding?: number` (default `8`)
  - `title?: string`
  - `disabled?: boolean` (default `false`)

---

### `Checkbox` (`@aure/ui/checkbox`)

Circular animated icon checkbox built on `Button` (`variant="success"`, `role="checkbox"`).

- **Props (`CheckboxProps`)**:
  - `checked: boolean` (required)
  - `onChange: () => void` (required — zero-argument callback; internally calls `e.stopPropagation()`)
  - `size?: "sm" | "md" | "lg"` (default `"lg"`)
  - `disabled?: boolean`
  - `className?: string`
  - `"aria-label"?: string`

---

### `Tabs` (`@aure/ui/tabs`)

Accessible pill tabs built on `@base-ui/react/tabs` with a sliding glass/solid active indicator, `Button`-backed tab items, optional side actions, and horizontal or vertical orientation.

- **Exports**: `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`
- **`TabsProps<T = string | number>`**: `value?: T`, `defaultValue?: T`, `onValueChange?: (value: T) => void`, `orientation?: "horizontal" | "vertical"` (default `"horizontal"`), `size?: "sm" | "md" | "lg"` (default `"md"`), `className?`, `children`
- **`TabsListProps`**: `activateOnFocus?: boolean` (default `false`), `loopFocus?: boolean` (default `true`), `fullWidth?: boolean` (default `false`), `leftAction?: ReactNode`, `rightAction?: ReactNode`, `indicatorClassName?: string`, `renderBeforeHydration?: boolean` (default `true`), `className?`, `children?` (plus standard `div` attributes such as `aria-label`)
- **`TabsTabProps<T = string | number>`**: `value: T` (required), `disabled?: boolean`, `iconOnly?: boolean` (default `false`), `leftIcon?: ReactNode`, `rightIcon?: ReactNode`, `className?`, `children?` (plus standard `button` attributes)
- **`TabsPanelProps<T = string | number>`**: `value: T` (required), `keepMounted?: boolean`, `className?`, `children`

---

### `Toggle` (`@aure/ui/toggle`)

Switch control built on `@base-ui/react/switch` with optional left/right labels, a wide pill thumb, and pointer drag-to-toggle with a scaling glass lens thumb while grabbing.

- **Props (`ToggleProps`)**:
  - `checked?: boolean`
  - `defaultChecked?: boolean` (default `false`)
  - `onCheckedChange?: (checked: boolean) => void`
  - `disabled?: boolean`
  - `size?: "sm" | "md" | "lg"` (default `"md"`)
  - `leftLabel?: ReactNode`
  - `rightLabel?: ReactNode`
  - `className?: string` (applied to `Switch.Root`)
  - Forwards `ref` to `<button>` (`Switch.Root`).

---

### `Slider` (`@aure/ui/slider`)

Stepped range slider with glass inset track, interval tick marks, and an expanding glass thumb while dragging.

- **Props (`SliderProps`)**:
  - `value: number` (required)
  - `onChange: (value: number) => void` (required)
  - `min: number` (required)
  - `max: number` (required)
  - `step: number` (required)
  - `disabled?: boolean`
  - `className?: string`
  - `"aria-label"?: string`

---

### `Tabs` (`@aure/ui/tabs`)

Accessible pill tabs built on `@base-ui/react/tabs` with a sliding glass/solid active indicator, `Button`-backed tab items, optional side actions, and horizontal or vertical orientation.

- **Exports**: `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`
- **`TabsProps<T = string | number>`**: `value?: T`, `defaultValue?: T`, `onValueChange?: (value: T) => void`, `orientation?: "horizontal" | "vertical"` (default `"horizontal"`), `size?: "sm" | "md" | "lg"` (default `"md"`), `className?`, `children`
- **`TabsListProps`**: `activateOnFocus?: boolean` (default `false`), `loopFocus?: boolean` (default `true`), `fullWidth?: boolean` (default `false`), `leftAction?: ReactNode`, `rightAction?: ReactNode`, `indicatorClassName?: string`, `renderBeforeHydration?: boolean` (default `true`), `className?`, `children?` (plus standard `div` attributes such as `aria-label`)
- **`TabsTabProps<T = string | number>`**: `value: T` (required), `disabled?: boolean`, `iconOnly?: boolean` (default `false`), `leftIcon?: ReactNode`, `rightIcon?: ReactNode`, `className?`, `children?` (plus standard `button` attributes)
- **`TabsPanelProps<T = string | number>`**: `value: T` (required), `keepMounted?: boolean`, `className?`, `children`

---

### `ColorPicker` (`@aure/ui/color-picker`)

Generic circular swatch picker rendering a wrapped row of `Button` (`size="icon"`) swatches with a `CheckIcon` on the selected option.

- **Props (`ColorPickerProps<T extends string = string>`)**:
  - `options: readonly ColorOption<T>[]` (required — `{ id: T; className?: string; style?: CSSProperties; foreground?: string; label?: string }`)
  - `selectedId: T` (required)
  - `onSelect: (id: T) => void` (required)
  - `className?: string`

```tsx
const options: ColorOption<Accent>[] = accentOptions.map((a) => ({
  id: a.id,
  label: a.label,
  style: { backgroundColor: a.glass.light },
  foreground: a.glass.foreground.light,
}));
<ColorPicker options={options} selectedId={accent} onSelect={setAccent} />
```

---

### `ProgressBar` (`@aure/ui/progress-bar`)

Linear progress bar (`0`–`100` clamped) with an optional floating glass percentage pill thumb.

- **Props (`ProgressBarProps`)**:
  - `value: number` (required)
  - `size?: ProgressBarSize` (`"sm" | "md" | "lg"`, default `"md"`)
  - `fillClassName?: string` (default `"bg-(--aure-progress-fill)"`)
  - `fillStyle?: CSSProperties`
  - `showThumb?: boolean` (default `true`)
  - `className?: string`

---

### `CircularProgressBar` (`@aure/ui/circular-progress-bar`)

SVG ring supporting single-value or multi-segment arcs, solid or dashed empty tracks, and centered `children`.

- **Props (`CircularProgressBarProps`)**:
  - `value?: number` — Single-segment fill value (ignored if non-empty `segments` is passed).
  - `fillColor?: string` — Inline stroke color for single-value mode.
  - `fillClassName?: string` (default `"text-primary"`).
  - `segments?: CircularProgressSegment[]` — `{ value: number; color?: string; className?: string; label?: string; strokeWidth?: number; key?: string | number }`.
  - `total?: number` — Defaults to `Math.max(sum, 100)`.
  - `size?: number` (default `160` px).
  - `strokeWidth?: number` (default `8` px).
  - `gap?: number` (default `6` degrees between segments/dashes).
  - `rounded?: boolean` (default `true`).
  - `showTrack?: boolean` (default `false`).
  - `trackDashed?: boolean` (default `false`).
  - `trackDashArray?: string` — Custom dash length hint (first numeric token sets target dash visual length).
  - `trackColor?: string`
  - `trackClassName?: string` (default `"text-(--aure-circular-track)"`).
  - `trackStrokeWidth?: number`
  - `children?: ReactNode` — Centered inside the ring.
  - `className?: string`

---

### `Result` (`@aure/ui/result`)

Glass/Solid status and empty-state card with optional `icon`, `title`, `description`, action `children`, and a `Skeleton`-based loading state.

- **Props (`ResultProps`, extends `Omit<HTMLAttributes<HTMLDivElement>, "title">`)**:
  - `variant?: ResultVariant` (`"default" | "success" | "error" | "warning"`, default `"default"`) — Tints the circular icon container.
  - `icon?: ReactNode`
  - `title?: ReactNode`
  - `description?: ReactNode`
  - `loading?: boolean` (default `false`) — Renders a `Skeleton` loading state with `role="status"` and `aria-busy="true"`.
  - `children?: ReactNode` — Optional action buttons or extra content rendered below the description.

---

### `Skeleton` (`@aure/ui/skeleton`)

Glass loading placeholder with horizontal shimmer animation.

- **Props (`SkeletonProps`, extends `HTMLAttributes<HTMLDivElement>`)**:
  - `duration?: number` (default `1.5` seconds)
  - Pass sizing via `className`, e.g., `<Skeleton className="h-4 w-2/3" />`.

---

### `Breadcrumbs` (`@aure/ui/breadcrumbs`)

Accessible navigation breadcrumb trail (`<nav aria-label="Breadcrumb">`) with `UIProvider` link adapter support, RTL-aware separators, optional `glass` pill container (`variant="glass" | "ghost"`), and either composable JSX or data-driven `items` with `maxItems` ellipsis collapsing.

- **Exports**: `Breadcrumbs`, `BreadcrumbsList`, `BreadcrumbsItem`, `BreadcrumbsLink`, `BreadcrumbsPage`, `BreadcrumbsSeparator`, `BreadcrumbsEllipsis`
- **`BreadcrumbsProps`**: `size?: "sm" | "md" | "lg"` (default `"md"`), `variant?: "glass" | "ghost"` (default `"glass"`), `separator?: ReactNode`, `items?: readonly BreadcrumbItemData[]`, `maxItems?: number`, `itemsBeforeCollapse?: number` (default `1`), `itemsAfterCollapse?: number` (default `2`), `listClassName?`, `surfaceStyle?`
- **`BreadcrumbsLinkProps`**: `href?` (uses `UIProvider`'s `linkComponent` for internal routes, `<button type="button">` when omitted), `leftIcon?`, `rightIcon?`, `disabled?`, `active?`, `surfaceStyle?`

---

### `Pagination` (`@aure/ui/pagination`)

Accessible range pagination bar (`<nav aria-label="Pagination">`) using `Button` controls with smart ellipsis collapsing, controlled or uncontrolled page state, RTL-aware arrows, and `compact` mode.

- **Exports**: `Pagination`, `getPaginationItems`
- **`PaginationProps`**: `page?`, `defaultPage?: number` (default `1`), `totalPages: number` (required), `onPageChange?: (page: number) => void`, `siblingCount?: number` (default `1`), `boundaryCount?: number` (default `1`), `size?: "xs" | "sm" | "md" | "lg"` (default `"sm"`), `variant?: "glass" | "ghost"` (default `"glass"`), `showFirstLast?: boolean` (default `false`), `showPrevNext?: boolean` (default `true`), `compact?: boolean` (default `false`), `disabled?`, `surfaceStyle?`

---

### `Table`, `TableToolbar`, `TablePagination` & `DataTable` (`@aure/ui/table`)

Composable Glass/Solid table primitives and a full-featured generic `DataTable<T>` supporting sorting, search filtering, `Checkbox` row selection with bulk actions, loading skeletons, empty state, and `TablePagination` (`Dropdown` rows-per-page + `Pagination`).

- **Table Primitives**: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `TableEmpty`, `TableLoading`
- **`TableProps`**: `size?: "sm" | "md" | "lg"` (default `"md"`), `variant?: "glass" | "ghost"` (default `"glass"`), `striped?: boolean` (default `false`), `hoverable?: boolean` (default `true`), `stickyHeader?: boolean` (default `false`), `wrapperClassName?`, `scrollClassName?`, `surfaceStyle?`
- **`TableHeadProps`**: `align?: "start" | "center" | "end"`, `sortable?: boolean`, `sortDirection?: "asc" | "desc" | false`, `onSort?: () => void`
- **`TableToolbarProps`**: `searchValue?`, `onSearchChange?`, `searchPlaceholder?`, `searchDebounceMs?` (default `0`), `showSearch?`, `filters?: TableFilter[]`, `filterValues?`, `onFiltersChange?`, `sortFields?: TableSortField[]`, `sortBy?`, `sortDirection?`, `onSortByChange?`, `onSortDirectionChange?`, `sortPlaceholder?`, `sortDirectionLabels?`, `defaultSortBy?`, `defaultSortDirection?`, `showReset?`, `onReset?`, `resetLabel?`, `selectedCount?`, `selectedLabel?`, `onClearSelection?`, `bulkActions?`, `leftContent?`, `rightContent?`, `variant?: "glass" | "ghost"`, `surfaceStyle?`
- **`TablePaginationProps`**: `page`, `totalPages?`, `totalItems?`, `pageSize?`, `pageSizeOptions?`, `onPageChange`, `onPageSizeChange?`, `formatSummary?`, `pageSizeLabel?`, `showPageSizeSelector?`, `size?`, `paginationVariant?`, `variant?: "glass" | "ghost"`, `showFirstLast?`, `compact?`, `loading?`, `disabled?`, `surfaceStyle?`
- **`DataTableProps<T>`**: `data`, `columns: DataTableColumn<T>[]`, `getRowId?`, `size?`, `variant?`, `layout?: "contained" | "detached"` (default `"contained"`), `striped?`, `hoverable?`, `stickyHeader?`, `loading?`, `loadingRows?`, `emptyIcon?`, `emptyTitle?`, `emptyDescription?`, `emptyAction?`, `sort?`, `defaultSort?`, `onSortChange?`, `manualSorting?`, `sortFields?`, `showToolbarSort?`, `sortPlaceholder?`, `sortDirectionLabels?`, `searchable?`, `searchValue?`, `onSearchChange?`, `searchPlaceholder?`, `searchDebounceMs?`, `manualFiltering?`, `filters?`, `filterValues?`, `defaultFilterValues?`, `onFiltersChange?`, `showReset?`, `onReset?`, `resetLabel?`, `toolbarLeft?`, `toolbarRight?`, `selectable?`, `selectedRowIds?`, `defaultSelectedRowIds?`, `onSelectedRowIdsChange?`, `bulkActions?`, `paginated?`, `page?`, `defaultPage?`, `pageSize?`, `defaultPageSize?`, `pageSizeOptions?`, `totalItems?`, `onPageChange?`, `onPageSizeChange?`, `manualPagination?`, `onRowClick?`, `surfaceStyle?`

---

### `Accordion` (`@aure/ui/accordion`)

Animated multi-item disclosure built on `@base-ui/react/accordion` with `glass` item surfaces and rotating `ChevronDownIcon` triggers.

- **Exports**: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionPanel`
- **`AccordionProps<T = string>`**: `value?: T[]`, `defaultValue?: T[]`, `onValueChange?: (value: T[]) => void`, `multiple?: boolean` (default `false`), `disabled?: boolean`, `keepMounted?: boolean`, `hiddenUntilFound?: boolean`, `className?`, `children`
- **`AccordionItemProps<T = string>`**: `value: T` (required), `disabled?: boolean`, `className?`, `children`
- **`AccordionTriggerProps`**: `children`, `hideIcon?: boolean`, `icon?: ReactNode`, `className?`
- **`AccordionPanelProps`**: `children`, `keepMounted?: boolean`, `hiddenUntilFound?: boolean`, `className?`

---

### `Collapsible` (`@aure/ui/collapsible`)

Standalone animated expand/collapse primitive built on `@base-ui/react/collapsible`.

- **Exports**: `Collapsible`, `CollapsibleTrigger`, `CollapsiblePanel`
- **`CollapsibleProps`**: `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `disabled?: boolean`, `className?`, `children`
- **`CollapsibleTriggerProps`**: `children`, `hideIcon?: boolean`, `icon?: ReactNode`, `className?`
- **`CollapsiblePanelProps`**: `children`, `keepMounted?: boolean`, `hiddenUntilFound?: boolean`, `className?`

---

### `Modal` / `ModalWrapper` & `ModalHeader` (`@aure/ui/modal`)

Responsive dialog overlay built on `@base-ui/react/dialog` (desktop `>= 640px`) and `@base-ui/react/drawer` (mobile `< 640px`). On mobile viewports, `Modal` automatically renders as a full-width rounded (`rounded-3xl`, `max-h-[85dvh]`) bottom drawer with a top drag handle, slide-up/down transitions, swipe-down-to-dismiss gesture, and virtual-keyboard-aware bottom inset. `ModalWrapper` is an alias for `Modal`.

> **Important**: `Modal` renders the blurred backdrop (`zIndex: 999`) and a responsive popup/drawer container (`Dialog.Popup` / `Drawer.Popup`), **without** background/padding styles. Always wrap your modal content in a styled card (typically `rounded-3xl glass p-4 md:p-5`).

- **`ModalProps`**:
  - `open: boolean` (required)
  - `onClose: () => void` (required)
  - `children: ReactNode` (required)
  - `size?: "sm" | "md" | "lg" | "xl"` (default `"md"`; maps to `max-w-sm`, `max-w-md`, `max-w-lg`, `max-w-2xl` on `>= 640px`; mobile drawers always span full width)
  - `className?: string`
- **`ModalHeaderProps`**:
  - `title: string` (required)
  - `onClose: () => void` (required)
  - `hideClose?: boolean`

```tsx
<Modal open={open} onClose={() => setOpen(false)} size="md">
  <div className="rounded-3xl glass p-4 md:p-5 flex flex-col gap-4 w-full">
    <ModalHeader title="Settings" onClose={() => setOpen(false)} />
    {/* body */}
  </div>
</Modal>
```

---

### `ConfirmDialog` (`@aure/ui/dialog`)

Ready-to-use confirmation modal built with `ModalWrapper`, `ModalHeader`, `TextInput`, and two action `Button`s. Automatically renders as a bottom drawer on mobile viewports (`< 640px`) with safe-area bottom padding and a scrollable body area.

- **Props (`ConfirmDialogProps`)**:
  - `open: boolean` (required)
  - `onClose: () => void` (required)
  - `title: string` (required)
  - `confirmText: string` (required)
  - `cancelText: string` (required)
  - `onConfirm: () => void` (required)
  - `onCancel: () => void` (required)
  - `description?: ReactNode`
  - `confirmVariant?: ButtonVariant` (default `"primary"`)
  - `cancelVariant?: ButtonVariant` (default `"ghost-destructive"`)
  - `confirmIcon?: ReactNode`
  - `cancelIcon?: ReactNode`
  - `confirmInput?: { placeholder: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void }` — When provided, disables the confirm button until `confirmInput.value.trim().length > 0`.

---

### `Popup` (`@aure/ui/popup`)

Popover built on `@base-ui/react/popover` with `rounded-3xl glass` at `z-9999`.

- **Props (`PopupProps`)**:
  - `trigger: (props: HTMLAttributes<HTMLElement>, state: { open: boolean }) => ReactElement` (required — spread `props` onto a single `ReactElement` such as `<Button {...props}>`)
  - `children: ReactNode` (required)
  - `open?: boolean`
  - `onOpenChange?: (open: boolean) => void`
  - `side?: "top" | "right" | "bottom" | "left"` (default `"bottom"`)
  - `align?: "start" | "center" | "end"` (default `"end"`)
  - `sideOffset?: number` (default `4`)
  - `className?: string`

---

### `ItemTooltip` (`@aure/ui/item-tooltip`)

Tooltip built on `@base-ui/react/tooltip` (`delay={100}`, `closeDelay={100}`, `side="bottom"`, `sideOffset={8}`, `zIndex: 9999`).

- **Props (`ItemTooltipProps`)**:
  - `title: string` (required — automatically truncated to 25 characters + `"..."`)
  - `subtitle?: string`
  - `subtitleLength?: number` (default `100` — truncates `subtitle`)
  - `children: ReactElement` (required — **must be a single ReactElement**, not a string or Fragment; clones element and merges `props` + `onClick`)
  - `onClick?: MouseEventHandler<HTMLElement>`

---

### `ClickToCopy` (`@aure/ui/click-to-copy`)

Compact `Button` (`size="xs"`) that copies `text` to `navigator.clipboard`, switches to `CopyCheckIcon` for 2 seconds, and optionally triggers `toast.success` / `toast.error`.

- **Props (`ClickToCopyProps`)**:
  - `text: string` (required)
  - `label?: string` (defaults to displaying `text`)
  - `className?: string`
  - `successMessage?: string` (default `"Copied to clipboard!"`)
  - `errorMessage?: string` (default `"Failed to copy to clipboard"`)
  - `showToast?: boolean` (default `true`)
  - `onCopy?: () => void`

---

### `Toaster` & `toast` (`@aure/ui/toaster`, `@aure/ui/toast`)

Zero-Zustand stacked toast notifications portaled to `document.body` (`z-9999`, bottom-right). Displays 1 front toast + up to 1 pushed-back toast simultaneously.

- **Imperative API (`toast`)**:
  - `toast(message: string, icon?: ReactNode, options?: ToastOptions): string`
  - `toast.success(message, options?)`
  - `toast.error(message, options?)`
  - `toast.info(message, options?)`
  - `toast.warning(message, options?)`
  - `toast.loading(message, options?)` — Defaults to `duration: Infinity`.
  - `toast.dismiss(id?: string)` — Dismisses one toast or all active toasts.
  - `toast.promise<T>(promise, { loading, success, error }, options?): Promise<T>` — `success` and `error` can be strings or `(val) => string`.
- **`ToastOptions`**:
  - `action?: { label: string; onClick: () => void }`
  - `duration?: number` (default `2500` ms; `Infinity` disables auto-dismiss)
  - `id?: string` (reusing an `id` updates the existing toast in place)
- **Lower-level exports**: `useToasts()`, `addToast()`, `exitToast()`.

---

## 6. Common Pitfalls for AI Agents

1. **Missing `@aure/ui` CSS import**: Components rely on `--aure-*`, `--glass-*`, `@utility glass`, `@utility glass-sm`, and `@theme` colors. Always ensure `@import "@aure/ui/styles.css";` (or `glass.css` / `solid.css`) follows `@import "tailwindcss";`.
2. **Missing `glass` background override `!` modifier**: If customizing the background of a `glass` / `glass-sm` container, include `!` (e.g. `bg-(--aure-inset-background)!`).
3. **`LabelInput` vs `TextInput` `onChange` signature**: `TextInput` uses native `(e: ChangeEvent<HTMLInputElement>) => void`, whereas `LabelInput` uses `(value: string) => void`, and `Checkbox` uses `() => void`.
4. **`ItemTooltip` and `Popup` single-element triggers**: `ItemTooltip` expects a single `ReactElement` child; `Popup` requires spreading `props` from `trigger={(props) => <Button {...props}>...</Button>}` onto a single `ReactElement`.
5. **Modal inner card**: `<Modal>` does not draw a card surface itself—put `<div className="rounded-3xl glass p-4 md:p-5">` inside it.
6. **Tailwind `lime` vs `lime-accent`**: Use `bg-lime-accent` / `text-lime-accent` when referencing `@aure/ui`'s `--accent-lime` token.
7. **Building CSS vs JS in this repo**: Running `vite build` alone does **not** generate `dist/styles.css`, `dist/glass.css`, or `dist/solid.css`—always use `bun run build` (which runs `vite build`, `tsc -p tsconfig.build.json`, and `bun scripts/build-css.mjs`).
8. **Build before committing and pushing**: Always run `bun run build` before committing and pushing changes so that `dist/` (ESM, `.d.ts`, and CSS bundles) is up to date with the latest components and edits.

---

## 7. Repository Structure & Development Commands

```text
src/
  index.ts                  # Public barrel exports
  tokens.ts                 # accentOptions, blurOptions, saturationOptions, glassDefaults, styleOptions
  lib/cn.ts                 # clsx + tailwind-merge helper
  provider/UIProvider.tsx   # Link adapter context
  toast/toastStore.ts       # External toast store + toast API
  styles/
    index.css               # Playground entry (imports base, glass, solid, toaster)
    base.css                # @theme tokens, accent vars, @utility glass/glass-sm/flex-*, button CSS
    glass.css               # Glass light & dark semantic tokens
    solid.css               # [data-style="solid"] light & dark semantic tokens
    toaster.css             # Toast keyframe animations
  components/               # React components + modal/ and table/ subdirectories
scripts/build-css.mjs       # Generates dist/styles.css, dist/glass.css, dist/solid.css
playground/                 # Interactive Vite app testing all components, themes, accents, blurs
```

Commands:

```bash
bun install       # Install dependencies
bun run dev       # Start interactive Vite playground (playground/)
bun run build     # Clean, build ESM + .d.ts + CSS bundles into dist/
bun run typecheck # Run tsc --noEmit
```

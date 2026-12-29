# `@aure/ui`

Glass & Solid UI component library for **React (`^18 || ^19`)**, **Next.js (App Router & Pages)**, and **TypeScript**, powered by **Tailwind CSS v4** and **`@base-ui/react`**.

- Dual **Glass** (translucent blur + gradient rim) and **Solid** surface modes
- Zero theme-provider JS or Zustand dependency (CSS classes, `data-style`, and `data-accent`)
- Host-inherited fonts (no bundled fonts) & full **RTL / LTR** support
- SSR-safe portals & `"use client"` module boundaries
- Tree-shakeable ESM + `.d.ts` + subpath imports (`@aure/ui/button`, `@aure/ui/typography`, etc.)

**Repository:** [github.com/alizs10/aure-ui](https://github.com/alizs10/aure-ui) · **Issues:** [Report a bug](https://github.com/alizs10/aure-ui/issues) · **License:** [MIT](./LICENSE)

---

## Installation

Install directly from GitHub:

```bash
bun add github:alizs10/aure-ui
# or
npm install github:alizs10/aure-ui
# or
pnpm add github:alizs10/aure-ui
```

<details>
<summary>Local development / monorepo linking</summary>

```bash
# Local path
bun add ../aure-ui

# Or link globally
cd ../aure-ui && bun link
cd your-app && bun link @aure/ui
```

</details>

### 1. Import Styles in Your App's CSS (Tailwind CSS v4)

In your `src/index.css` (Vite/React) or `app/globals.css` (Next.js), choose the surface style you want:

```css
@import "tailwindcss";

/* Default: Glass style (translucent surfaces + blur) with optional runtime data-style="solid" switching */
@import "@aure/ui/styles.css";

/* Or choose a single standalone style: */
/* @import "@aure/ui/glass.css"; */
/* @import "@aure/ui/solid.css"; */
```

- `@aure/ui/styles.css` — Glass style by default; also supports runtime switching by setting `data-style="solid"` (or `data-style="glass"`) on `<html>`, or per-component via `surfaceStyle="solid"` / `surfaceStyle="glass"`.
- `@aure/ui/glass.css` — Standalone Glass stylesheet (translucent backgrounds and backdrop blur).
- `@aure/ui/solid.css` — Standalone Solid stylesheet (opaque solid background colors with no opacity or blur).

All CSS entry points include `@source ".";` so Tailwind CSS v4 automatically scans the package's `dist/` classes without extra config.

### 2. Next.js Link Integration (Optional)

Wrap your Next.js root layout with `UIProvider` so `<Button href="/about">` uses `next/link` automatically (and falls back to `<a>` for external URLs or when no `linkComponent` is provided):

```tsx
// app/providers.tsx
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

### 3. Usage

```tsx
import { Button, Typography, TextInput, toast } from "@aure/ui";
// Or subpath imports:
import { Button } from "@aure/ui/button";
import { Typography } from "@aure/ui/typography";
```

---

## Development & Visual Playground

Run the built-in Vite playground to visually test every component over different backgrounds, light/dark classes, accents, and blur levels:

```bash
bun install
bun run dev
```

Build the publishable package (`dist/`):

```bash
bun run build
bun run typecheck
```

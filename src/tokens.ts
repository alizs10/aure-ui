export const accentOptions = [
    {
        id: "default",
        label: "Lavender",
        light: "hsl(248 78% 52%)",
        dark: "hsl(244 88% 74%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(248 78% 52%)",
            dark: "hsl(244 88% 74%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(248 80% 48.5%)",
            dark: "hsl(244 90% 77%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "cherry",
        label: "Cherry",
        light: "hsl(354 80% 35%)",
        dark: "hsl(0 84% 68%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(354 80% 35%)",
            dark: "hsl(0 84% 68%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(354 82% 32%)",
            dark: "hsl(0 86% 72%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "tangerine",
        label: "Tangerine",
        light: "hsl(20 90% 29%)",
        dark: "hsl(24 94% 61%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(20 90% 29%)",
            dark: "hsl(24 94% 61%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(20 92% 26.5%)",
            dark: "hsl(24 95% 65%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "lime",
        label: "Lime",
        light: "hsl(98 78% 20%)",
        dark: "hsl(84 78% 46%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(98 78% 20%)",
            dark: "hsl(84 78% 46%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(98 80% 18%)",
            dark: "hsl(84 78% 50%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "ocean",
        label: "Ocean",
        light: "hsl(217 90% 36.5%)",
        dark: "hsl(215 92% 66%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(217 90% 36.5%)",
            dark: "hsl(215 92% 66%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(217 92% 33.5%)",
            dark: "hsl(215 94% 70%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "orchid",
        label: "Orchid",
        light: "hsl(315 80% 32.5%)",
        dark: "hsl(315 84% 66%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(315 80% 32.5%)",
            dark: "hsl(315 84% 66%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(315 82% 30%)",
            dark: "hsl(315 86% 70%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
    {
        id: "golden",
        label: "Golden",
        light: "hsl(38 92% 22.5%)",
        dark: "hsl(43 96% 52%)",
        foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        glass: {
            light: "hsl(38 92% 22.5%)",
            dark: "hsl(43 96% 52%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
        solid: {
            light: "hsl(38 94% 20.5%)",
            dark: "hsl(43 96% 56%)",
            foreground: { light: "hsl(0 0% 100%)", dark: "hsl(0 0% 6%)" },
        },
    },
] as const;

export type Accent = (typeof accentOptions)[number]["id"];

export const blurOptions = [
    { key: "none", label: "Off", value: "0px" },
    { key: "xs", label: "Very Low", value: "2px" },
    { key: "sm", label: "Low", value: "4px" },
    { key: "md", label: "Medium", value: "8px" },
    { key: "lg", label: "High", value: "12px" },
    { key: "xl", label: "Very High", value: "16px" },
    { key: "2xl", label: "Ultra", value: "24px" },
    { key: "3xl", label: "Maximum", value: "32px" },
] as const;

export type BlurSize = (typeof blurOptions)[number]["key"];

export const saturationOptions = [
    { key: "none", label: "Grayscale", value: "0%" },
    { key: "muted", label: "Muted", value: "75%" },
    { key: "normal", label: "Normal", value: "100%" },
    { key: "vivid", label: "Vivid", value: "150%" },
    { key: "default", label: "Default", value: "180%" },
    { key: "rich", label: "Rich", value: "220%" },
    { key: "max", label: "Maximum", value: "300%" },
] as const;

export type SaturationLevel = (typeof saturationOptions)[number]["key"];

export const glassDefaults = {
    blur: "12px",
    blurSm: "8px",
    saturation: "180%",
    backgroundLight: "rgba(255, 255, 255, 0.08)",
    backgroundSmLight: "rgba(255, 255, 255, 0.08)",
    backgroundDark: "rgba(255, 255, 255, 0.08)",
    backgroundSmDark: "rgba(255, 255, 255, 0.08)",
} as const;

export const styleOptions = [
    { id: "glass", label: "Glass" },
    { id: "solid", label: "Solid" },
] as const;

export type UIStyle = (typeof styleOptions)[number]["id"];

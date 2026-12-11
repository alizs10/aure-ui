export declare const accentOptions: readonly [{
    readonly id: "default";
    readonly label: "Lavender";
    readonly light: "hsl(248 78% 52%)";
    readonly dark: "hsl(244 88% 74%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(248 78% 52%)";
        readonly dark: "hsl(244 88% 74%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(248 80% 48.5%)";
        readonly dark: "hsl(244 90% 77%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "cherry";
    readonly label: "Cherry";
    readonly light: "hsl(354 80% 35%)";
    readonly dark: "hsl(0 84% 68%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(354 80% 35%)";
        readonly dark: "hsl(0 84% 68%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(354 82% 32%)";
        readonly dark: "hsl(0 86% 72%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "tangerine";
    readonly label: "Tangerine";
    readonly light: "hsl(20 90% 29%)";
    readonly dark: "hsl(24 94% 61%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(20 90% 29%)";
        readonly dark: "hsl(24 94% 61%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(20 92% 26.5%)";
        readonly dark: "hsl(24 95% 65%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "lime";
    readonly label: "Lime";
    readonly light: "hsl(98 78% 20%)";
    readonly dark: "hsl(84 78% 46%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(98 78% 20%)";
        readonly dark: "hsl(84 78% 46%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(98 80% 18%)";
        readonly dark: "hsl(84 78% 50%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "ocean";
    readonly label: "Ocean";
    readonly light: "hsl(217 90% 36.5%)";
    readonly dark: "hsl(215 92% 66%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(217 90% 36.5%)";
        readonly dark: "hsl(215 92% 66%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(217 92% 33.5%)";
        readonly dark: "hsl(215 94% 70%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "orchid";
    readonly label: "Orchid";
    readonly light: "hsl(315 80% 32.5%)";
    readonly dark: "hsl(315 84% 66%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(315 80% 32.5%)";
        readonly dark: "hsl(315 84% 66%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(315 82% 30%)";
        readonly dark: "hsl(315 86% 70%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}, {
    readonly id: "golden";
    readonly label: "Golden";
    readonly light: "hsl(38 92% 22.5%)";
    readonly dark: "hsl(43 96% 52%)";
    readonly foreground: {
        readonly light: "hsl(0 0% 100%)";
        readonly dark: "hsl(0 0% 6%)";
    };
    readonly glass: {
        readonly light: "hsl(38 92% 22.5%)";
        readonly dark: "hsl(43 96% 52%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
    readonly solid: {
        readonly light: "hsl(38 94% 20.5%)";
        readonly dark: "hsl(43 96% 56%)";
        readonly foreground: {
            readonly light: "hsl(0 0% 100%)";
            readonly dark: "hsl(0 0% 6%)";
        };
    };
}];
export type Accent = (typeof accentOptions)[number]["id"];
export declare const blurOptions: readonly [{
    readonly key: "none";
    readonly label: "Off";
    readonly value: "0px";
}, {
    readonly key: "xs";
    readonly label: "Very Low";
    readonly value: "2px";
}, {
    readonly key: "sm";
    readonly label: "Low";
    readonly value: "4px";
}, {
    readonly key: "md";
    readonly label: "Medium";
    readonly value: "8px";
}, {
    readonly key: "lg";
    readonly label: "High";
    readonly value: "12px";
}, {
    readonly key: "xl";
    readonly label: "Very High";
    readonly value: "16px";
}, {
    readonly key: "2xl";
    readonly label: "Ultra";
    readonly value: "24px";
}, {
    readonly key: "3xl";
    readonly label: "Maximum";
    readonly value: "32px";
}];
export type BlurSize = (typeof blurOptions)[number]["key"];
export declare const saturationOptions: readonly [{
    readonly key: "none";
    readonly label: "Grayscale";
    readonly value: "0%";
}, {
    readonly key: "muted";
    readonly label: "Muted";
    readonly value: "75%";
}, {
    readonly key: "normal";
    readonly label: "Normal";
    readonly value: "100%";
}, {
    readonly key: "vivid";
    readonly label: "Vivid";
    readonly value: "150%";
}, {
    readonly key: "default";
    readonly label: "Default";
    readonly value: "180%";
}, {
    readonly key: "rich";
    readonly label: "Rich";
    readonly value: "220%";
}, {
    readonly key: "max";
    readonly label: "Maximum";
    readonly value: "300%";
}];
export type SaturationLevel = (typeof saturationOptions)[number]["key"];
export declare const glassDefaults: {
    readonly blur: "12px";
    readonly blurSm: "8px";
    readonly saturation: "180%";
    readonly backgroundLight: "rgba(255, 255, 255, 0.08)";
    readonly backgroundSmLight: "rgba(255, 255, 255, 0.08)";
    readonly backgroundDark: "rgba(255, 255, 255, 0.08)";
    readonly backgroundSmDark: "rgba(255, 255, 255, 0.08)";
};
export declare const styleOptions: readonly [{
    readonly id: "glass";
    readonly label: "Glass";
}, {
    readonly id: "solid";
    readonly label: "Solid";
}];
export type UIStyle = (typeof styleOptions)[number]["id"];
//# sourceMappingURL=tokens.d.ts.map
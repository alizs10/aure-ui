import pkg from "../../package.json";

export const PACKAGE_INFO = {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    license: pkg.license,
    author: pkg.author,
    authorUrl: "https://github.com/alizs10",
    repoDisplay: "github.com/alizs10/aure-ui",
    repoUrl: "https://github.com/alizs10/aure-ui",
    issuesUrl: "https://github.com/alizs10/aure-ui/issues",
    installCommands: {
        bun: "bun add github:alizs10/aure-ui",
        npm: "npm install github:alizs10/aure-ui",
        pnpm: "pnpm add github:alizs10/aure-ui",
    },
    cssImport: `@import "tailwindcss";\n@import "@aure/ui/styles.css";`,
} as const;

export const BACKDROP_IMAGES = [
    {
        id: "wave-violet" as const,
        src: "/backgrounds/wave-violet.webp",
    },
    {
        id: "wave-amber" as const,
        src: "/backgrounds/wave-amber.webp",
    },
] as const;

export type BackdropPreset =
    | "ambient"
    | "aurora"
    | "grid"
    | "clean"
    | "wave-violet"
    | "wave-amber"
    | "custom";

export type Category =
    | "all"
    | "typography"
    | "actions"
    | "avatars"
    | "inputs"
    | "controls"
    | "disclosure"
    | "feedback"
    | "result"
    | "overlays"
    | "navigation"
    | "table";

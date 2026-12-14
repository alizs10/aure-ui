import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve("src/styles");
const distDir = path.resolve("dist");

const readStyle = (name) => fs.readFileSync(path.join(srcDir, name), "utf8").trim();

const base = readStyle("base.css");
const glass = readStyle("glass.css");
const solid = readStyle("solid.css");
const toaster = readStyle("toaster.css");

// Unscope [data-style="solid"] selectors so dist/solid.css works standalone on :root/.dark
const solidStandalone = solid
    .replace(/:root\[data-style="solid"\],\s*\n?\s*\[data-style="solid"\]/g, ":root")
    .replace(/\.dark\[data-style="solid"\],\s*\n?\s*\[data-style="solid"\] \.dark,\s*\n?\s*\.dark \[data-style="solid"\]/g, ".dark")
    .replace(/\[data-style="solid"\]\s+/g, "");

const joinBundle = (...parts) => `@source ".";\n\n${parts.join("\n\n")}\n`;

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, "styles.css"), joinBundle(base, glass, solid, toaster));
fs.writeFileSync(path.join(distDir, "glass.css"), joinBundle(base, glass, toaster));
fs.writeFileSync(path.join(distDir, "solid.css"), joinBundle(base, solidStandalone, toaster));

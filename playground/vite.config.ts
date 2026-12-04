import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const playgroundDir = fileURLToPath(new URL(".", import.meta.url));
const rootDir = resolve(playgroundDir, "..");

export default defineConfig({
  root: playgroundDir,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@aure/ui/styles.css": resolve(rootDir, "src/styles/index.css"),
      "@aure/ui": resolve(rootDir, "src/index.ts"),
    },
  },
  server: {
    port: 5179,
  },
});

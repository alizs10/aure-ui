import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

/**
 * Preserves top-level `"use client"` directives in emitted ESM modules
 * when bundling library code with Vite/Rollup/Rolldown.
 */
function preserveUseClientDirective() {
  const clientFiles = new Set<string>();

  return {
    name: "preserve-use-client",
    transform(code: string, id: string) {
      const cleanId = id.split("?")[0];
      if (/^["']use client["'];?/.test(code.trimStart())) {
        clientFiles.add(cleanId);
      }
      return null;
    },
    renderChunk(code: string, chunk: { facadeModuleId?: string | null }) {
      const facadeId = chunk.facadeModuleId?.split("?")[0];
      if (facadeId && clientFiles.has(facadeId)) {
        if (!/^["']use client["']/.test(code.trimStart())) {
          return `"use client";\n${code}`;
        }
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [react(), preserveUseClientDirective()],
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      entry: {
        index: resolve(rootDir, "src/index.ts"),
        "components/modal/index": resolve(
          rootDir,
          "src/components/modal/index.ts"
        ),
        "components/table/index": resolve(
          rootDir,
          "src/components/table/index.ts"
        ),
      },
      formats: ["es"],
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@base-ui/react",
        /^@base-ui\/react\/.*/,
        "lucide-react",
        "clsx",
        "tailwind-merge",
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: resolve(rootDir, "src"),
        entryFileNames: "[name].js",
      },
    },
  },
});

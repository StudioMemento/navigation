import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => ({
  root,
  base: mode === "site" ? "./" : "/",
  plugins: [tailwindcss()],
  resolve: { alias: { "@": root } },
  publicDir: false,
  build: mode === "site" ? {
    outDir: "public/navigation",
    emptyOutDir: false,
    rollupOptions: {
      input: "styles/globals.css",
      output: {
        assetFileNames: file => file.names.some(name => name.endsWith(".css"))
          ? "liquid-glass.css" : "[name][extname]"
      }
    }
  } : {
    outDir: "dist-demo",
    rollupOptions: { input: "examples/liquid-glass/index.html" }
  }
}));
